/** Local integration test: synthetic requests, private temporary storage, loopback SMTP only. */
import {createServer} from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
import {mkdtempSync,mkdirSync,cpSync,writeFileSync,readdirSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve,dirname} from 'node:path';
import assert from 'node:assert/strict';
import {site} from '../src/config/site.ts';
const phpCandidate=['php',join(process.env.LOCALAPPDATA||'','Microsoft/WinGet/Packages/PHP.PHP.8.3_Microsoft.Winget.Source_8wekyb3d8bbwe/php.exe')].find(p=>spawnSync(p,['-r','echo 1;']).status===0);
assert.ok(phpCandidate,'PHP 8 required');
const php=spawnSync(phpCandidate,['-r','echo PHP_BINARY;'],{encoding:'utf8'}).stdout.trim();
const root=resolve(import.meta.dirname,'..');
const endpoint=readFileSync(join(root,'public/api/anfrage.php'),'utf8');
for(const field of ['recipient','from']){const line=endpoint.split(/\r?\n/).find(l=>l.trim().startsWith("'"+field+"'"));assert.equal(line?.match(/=>\s*'([^']+)'/)?.[1],site.email,'Public PHP contact must match central site.email');}
const dir=mkdtempSync(join(tmpdir(),'sh24-request-'));
const web=join(dir,'site');mkdirSync(web);cpSync(join(root,'public/api'),join(web,'api'),{recursive:true,filter:p=>!p.includes('_storage')&&!p.endsWith('config.local.php')});
const storage=join(dir,'private');let rejectMail=false,rejectPhotos=false,mailCount=0,connections=0,lastMail='';
const smtp=createServer(socket=>{connections++;let mail='';socket.on('error',()=>{});socket.setEncoding('utf8');socket.write('220 local-test\r\n');let buffer='',data=false,auth=0;socket.on('data',chunk=>{buffer+=chunk;let n;while((n=buffer.indexOf('\r\n'))>=0){const line=buffer.slice(0,n);buffer=buffer.slice(n+2);if(data){if(line==='.'){data=false;if(rejectPhotos&&mail.includes('multipart/mixed')){socket.write('552 too big\r\n');}else{mailCount++;lastMail=mail;socket.write('250 saved\r\n');}}else mail+=line+'\r\n';continue;}if(auth){socket.write(auth++===1?'334 password\r\n':'235 ok\r\n');if(auth===3)auth=0;continue;}if(line.startsWith('EHLO'))socket.write('250-local\r\n250 AUTH LOGIN\r\n');else if(line==='AUTH LOGIN'){auth=1;socket.write('334 username\r\n');}else if(line.startsWith('RCPT'))socket.write(rejectMail?'550 rejected\r\n':'250 ok\r\n');else if(line==='DATA'){data=true;socket.write('354 send\r\n');}else if(line==='QUIT'){socket.end('221 bye\r\n');}else socket.write('250 ok\r\n');}});});
await new Promise(r=>smtp.listen(0,'127.0.0.1',r));
const portProbe=createServer();await new Promise(r=>portProbe.listen(0,'127.0.0.1',r));const port=portProbe.address().port;await new Promise(r=>portProbe.close(r));
const config={recipient:'recipient@example.test',from:'sender@example.test',smtpUser:'sender@example.test',smtpPass:'synthetic-test-only',smtpHost:'127.0.0.1',smtpPort:smtp.address().port,smtpSecure:'none',smtpTimeout:2,storageDir:storage,siteUrl:'http://127.0.0.1:'+port,rateMax:100,minFillMs:0};
writeFileSync(join(web,'api/config.local.php'),'<?php return json_decode(base64_decode(\''+Buffer.from(JSON.stringify(config)).toString('base64')+'\'),true);');
const windows=process.platform==='win32';
const phpArgs=windows?['-d','extension_dir='+join(dirname(php),'ext'),...['mbstring','fileinfo','exif','gd'].flatMap(e=>['-d','extension='+e])]:[];
// Stand-in for sendmail: keeps each message as a file, refuses large ones while "refuse" exists.
const outbox=join(dir,'outbox');mkdirSync(outbox);
const sendmail=join(dir,'sendmail.sh');writeFileSync(sendmail,`f="${outbox}/$$.eml"; cat > "$f"; if [ -e "${dir}/refuse-all" ]; then rm "$f"; exit 69; fi; if [ -e "${dir}/refuse" ] && [ $(wc -c < "$f") -gt 50000 ]; then rm "$f"; exit 69; fi\n`);
// opcache off: it would serve a rewritten config.local.php from memory for up to two seconds.
const server=spawn(php,[...phpArgs,'-d','opcache.enable=0','-d','upload_max_filesize=8M','-d','post_max_size=64M',...(windows?[]:['-d','sendmail_path=sh '+sendmail]),'-S','127.0.0.1:'+port,'-t',web],{stdio:'ignore'});
let passed=0;
try{
for(let i=0;i<50;i++){try{await fetch(config.siteUrl+'/api/anfrage.php');break;}catch{await new Promise(r=>setTimeout(r,100));}}
const send=async(overrides={},attachment=false)=>{const form=new FormData();const values={leistung:'Möbelmontage',plz:'10115',objektart:'Wohnung',etage:'1. OG',aufzug:'Nein',zeitraum:'Flexibel',name:'Synthetischer Test',telefon:'0301234567',kontaktart:'Telefon',datenschutz:'ja',gestartet:String(Date.now()-10000),...overrides};for(const[k,v]of Object.entries(values))form.set(k,v);if(attachment===true)form.set('fotos[]',new Blob(['not an image'],{type:'image/jpeg'}),'invalid.jpg');else if(attachment)for(const[name,bytes]of attachment)form.append('fotos[]',new Blob([bytes]),name);return fetch(config.siteUrl+'/api/anfrage.php',{method:'POST',body:form,redirect:'manual'});};
const records=()=>readdirSync(join(storage,'anfragen')).filter(x=>x.endsWith('.json')).map(x=>JSON.parse(readFileSync(join(storage,'anfragen',x),'utf8')));
let r=await send();assert.equal(r.status,303,'Response: '+await r.text());assert.match(r.headers.get('location'),/ref=SH-\d{6}-[A-F0-9]{5}$/);assert.equal(records()[0].mailVersand,'ok');assert.equal(mailCount,1);passed++;
r=await send({kontaktart:'E-Mail'});assert.match(r.headers.get('location'),/unvollstaendig.*mail/);assert.equal(mailCount,1);passed++;
r=await send({plz:'wrong'});assert.match(r.headers.get('location'),/unvollstaendig.*plz/);assert.equal(mailCount,1);passed++;
// Mailbox refuses: the notification goes out through mail() instead and names the reason (OPS-2026-04).
const take=()=>{const files=readdirSync(outbox);assert.equal(files.length,1);const mail=readFileSync(join(outbox,files[0]),'utf8');rmSync(join(outbox,files[0]));return mail;};
rejectMail=true;r=await send();assert.equal(r.status,303);assert.equal(records().length,2);assert.equal(mailCount,1);let fallback=records().find(x=>x.mailErsatz);assert.match(fallback.mailErsatz,/^RCPT TO: 550/);assert.equal(fallback.mailWeg,'mail()');
if(!windows){assert.equal(fallback.mailVersand,'ok');const mail=take();assert.match(mail,/ACHTUNG: Der Versand über das eigene Postfach klappt nicht mehr/);assert.match(mail,/Grund: RCPT TO: 550 rejected/);assert.match(mail,/Neue Anfrage über/);assert.ok(!mail.includes(config.smtpPass));}passed++;
// Neither way works: stored all the same, and the confirmation page says so.
if(!windows){writeFileSync(join(dir,'refuse-all'),'');r=await send();assert.match(r.headers.get('location'),/versand=fehlgeschlagen/);assert.equal(records().length,3);assert.equal(records().filter(x=>x.mailVersand==='fehlgeschlagen'&&x.mailFehler).length,1);rmSync(join(dir,'refuse-all'));passed++;}
// Block only the request-record directory; upload/rate directories remain writable.
const blocked=join(dir,'blocked');mkdirSync(blocked);writeFileSync(join(blocked,'anfragen'),'blocked');config.storageDir=blocked;writeFileSync(join(web,'api/config.local.php'),'<?php return json_decode(base64_decode(\''+Buffer.from(JSON.stringify(config)).toString('base64')+'\'),true);');
r=await send();assert.match(r.headers.get('location'),/grund=speicher-nicht-verfuegbar/);assert.equal(mailCount,1);passed++;
config.storageDir=storage;writeFileSync(join(web,'api/config.local.php'),'<?php return json_decode(base64_decode(\''+Buffer.from(JSON.stringify(config)).toString('base64')+'\'),true);');
r=await send({},true);assert.equal(r.status,303);assert.match(r.headers.get('location'),/fotoHinweis=1/);if(!windows)take();assert.ok(records().some(x=>x.fotosAbgelehnt===1 && x.fotos.length===0));passed++;
delete config.recipient;delete config.from;rejectMail=false;writeFileSync(join(web,'api/config.local.php'),'<?php return json_decode(base64_decode(\''+Buffer.from(JSON.stringify(config)).toString('base64')+'\'),true);');
r=await send();assert.equal(r.status,303);assert.match(r.headers.get('location'),/versand=ok/);assert.equal(mailCount,2);passed++;

/* Fotos an der Mail (MAIL-2026-02). Alle Bilder sind erzeugt. */
const writeConfig=()=>writeFileSync(join(web,'api/config.local.php'),'<?php return json_decode(base64_decode(\''+Buffer.from(JSON.stringify(config)).toString('base64')+'\'),true);');
const bild=join(dir,'bild.jpg');
assert.equal(spawnSync(php,[...phpArgs,'-r','$i=imagecreatetruecolor(3000,2000);for($n=0;$n<9000;$n++)imagefilledellipse($i,rand(0,2999),rand(0,1999),60,60,rand(0,0xffffff));imagejpeg($i,$argv[1],90);',bild]).status,0,'GD required');
const jpeg=readFileSync(bild);
const heic=Buffer.concat([Buffer.from('\0\0\0\x18ftypheic\0\0\0\0mif1heic','latin1'),Buffer.alloc(20000,7)]);
const photos=[['Küche.jpg',jpeg],['Flur.heic',heic],['Bad.jpg',jpeg]];
const parse=mail=>{const boundary=mail.match(/boundary="([^"]+)"/)?.[1];const decode=part=>{const cut=part.indexOf('\n\n');return {head:part.slice(0,cut),data:Buffer.from(part.slice(cut),'base64')};};const text=mail.replace(/\r/g,'');return boundary?text.split('--'+boundary).slice(1,-1).map(decode):[decode(text)];};
const newest=ref=>records().find(x=>x.referenz===ref);
const submit=async(overrides,files)=>{const response=await send(overrides,files);assert.equal(response.status,303);const ref=response.headers.get('location').match(/ref=(SH-[\w-]+)/)[1];return {ref,record:newest(ref),location:response.headers.get('location')};};
const checkPhotos=(mail,ref)=>{const [text,...files]=parse(mail);assert.deepEqual(files.map(f=>f.head.match(/filename="([^"]+)"/)[1]),[ref+'-01.jpg',ref+'-02.heic',ref+'-03.jpg']);assert.ok(files[1].data.equals(heic));for(const n of [0,2]){assert.equal(files[n].data.readUInt16BE(0),0xffd8);assert.ok(files[n].data.length<jpeg.length);}const body=text.data.toString('utf8');assert.match(body,/Übernommen: {6}3\r?\nIm Anhang: {7}3/);assert.match(body,/also bis \d\d\.\d\d\.\d{4}\./);assert.match(body,/zweite Kopie/);};

let q=await submit({name:'Größe Müller'},photos);
assert.equal(q.record.mailVersand,'ok');assert.equal(q.record.mailFotos,3);assert.match(q.location,/fotos=3&fotoHinweis=0&versand=ok/);checkPhotos(lastMail,q.ref);
const month=readdirSync(join(storage,'uploads'))[0];assert.ok(readFileSync(join(storage,'uploads',month,q.record.fotos[0])).equals(jpeg),'Original on the server must stay untouched');passed++;

// Mail server refuses the size: the request must still arrive, without photos and saying so.
rejectPhotos=true;let before=mailCount;q=await submit({},photos);
assert.equal(mailCount,before+1);assert.equal(q.record.mailVersand,'ok');assert.equal(q.record.mailFotos,0);assert.match(q.record.mailFotosFehler,/^Annahme: 552/);assert.equal(q.record.fotos.length,3);
let plain=parse(lastMail);assert.equal(plain.length,1);assert.match(plain[0].data.toString('utf8'),/NICHT im Anhang: 3/);assert.doesNotMatch(plain[0].data.toString('utf8'),/zweite Kopie/);rejectPhotos=false;passed++;

// Refused recipient has nothing to do with the photos: one SMTP attempt only, then mail() with the photos.
rejectMail=true;let tries=connections;q=await submit({},photos);assert.equal(connections,tries+1);if(!windows){assert.equal(q.record.mailVersand,'ok');assert.equal(q.record.mailFotos,3);const mail=take();checkPhotos(mail,q.ref);assert.match(parse(mail)[0].data.toString('utf8'),/^ACHTUNG: Der Versand/);}rejectMail=false;passed++;

// Limit and switch from the private configuration.
config.mailFotosMaxBytes=heic.length+10;writeConfig();q=await submit({},photos);assert.equal(q.record.mailFotos,1);assert.match(parse(lastMail)[0].data.toString('utf8'),/NICHT im Anhang: 2/);
delete config.mailFotosMaxBytes;config.mailFotos=false;writeConfig();q=await submit({},photos);assert.equal(parse(lastMail).length,1);assert.equal(q.record.mailFotos,0);assert.equal(q.record.mailVersand,'ok');delete config.mailFotos;passed++;

// Same promises for mail(), the way the live server sends without SMTP settings.
if(!windows){
config.smtpHost='';writeConfig();q=await submit({mail:'kundin@example.test'},photos);assert.equal(q.record.mailWeg,'mail()');assert.equal(q.record.mailFotos,3);let mail=take();checkPhotos(mail,q.ref);assert.match(mail,/^Reply-To: kundin@example\.test\r?$/m);passed++;
writeFileSync(join(dir,'refuse'),'');q=await submit({},photos);mail=take();assert.equal(q.record.mailVersand,'ok');assert.equal(q.record.mailFotos,0);assert.ok(q.record.mailFotosFehler);assert.match(mail,/NICHT im Anhang: 3/);assert.match(mail,/^Content-Type: text\/plain; charset=UTF-8\r?$/m);rmSync(join(dir,'refuse'));passed++;
q=await submit({});mail=take();assert.match(mail,/^Content-Transfer-Encoding: 8bit\r?$/m);assert.match(mail,/Übernommen: {6}0/);assert.doesNotMatch(mail,/multipart/);passed++;

// The typo of 30.12.2026 in sh24-config.php: form keeps working, request lands in the safe folder, the mail says so.
const safe=join(dir,'sh24-daten');mkdirSync(safe);writeFileSync(join(dir,'sh24-config.php'),"<?php\nreturn [\n'smtpUser' => 'a@b.test',',\n'smtpPass' => 'GeHeim-1234',\n];");
r=await send({},photos);assert.equal(r.status,303);assert.match(r.headers.get('location'),/versand=ok/);const saved=readdirSync(join(safe,'anfragen'));assert.equal(saved.length,1);const raw=readFileSync(join(safe,'anfragen',saved[0]),'utf8');assert.match(raw,/"configFehler": "Schreibfehler in oder kurz vor Zeile 4"/);
mail=parse(take())[0].data.toString('utf8');assert.match(mail,/^ACHTUNG: sh24-config\.php auf dem Server ist fehlerhaft/);assert.ok(!mail.includes('GeHeim')&&!raw.includes('GeHeim'));passed++;
}else console.log('mail() cases need a sendmail stand-in and are skipped on Windows.');
console.log(passed+' request integration cases passed; no external mail; synthetic files: '+dir);
}finally{const stopped=new Promise(r=>server.once('exit',r));server.kill();await stopped;await new Promise(r=>smtp.close(r));}
