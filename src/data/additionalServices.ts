import type { Service } from './types.ts';

/**
 * Leistungen, die mit dem Einsatzgebiet vom 30.12.2026 dazugekommen sind
 * (REGION-2026-01).
 *
 * Betreiberangabe: bis rund 120 km ab Berlin alle Leistungen, darüber hinaus
 * nur Großaufträge. Keine Preise, keine Lieferzeiten, keine Fahrzeugangaben
 * und kein Versicherungsversprechen: dafür liegen keine bestätigten Werte vor.
 */
export const additionalServices: Service[] = [
  {
    slug: 'fernumzug-berlin',
    status: 'published',
    h1: 'Fernumzug von und nach Berlin',
    navLabel: 'Fernumzug',
    metaTitle: 'Fernumzug Berlin: kompletter Haushalt über 120 km',
    metaDescription:
      'Fernumzug von Berlin oder nach Berlin: kompletter Haushalt, ein Ansprechpartner, Volumen und Termin vorab geklärt. So planen Sie Strecke, Halt und Aufbau.',
    answer:
      'Einen Fernumzug von oder nach Berlin übernehmen wir als kompletten Auftrag: Möbel abbauen, tragen, verladen, fahren und am Zielort wieder aufbauen. Bis rund 120 Kilometer fahren wir auch kleinere Umzüge. Darüber hinaus nehmen wir nur ganze Haushalte und andere größere Aufträge an, keine Einzelstücke. Umfang, Termin und Preis stehen vor der Beauftragung fest.',
    teaser: 'Kompletter Haushalt von oder nach Berlin, mit geplantem Volumen und beiden Adressen im Blick.',
    icon: 'truck',
    serviceType: 'Fernumzug',
    situations: [
      'Eine neue Arbeitsstelle führt aus Berlin in eine andere Stadt.',
      'Die Familie zieht nach Berlin und bringt den ganzen Haushalt mit.',
      'Die Eltern ziehen aus einem anderen Bundesland in die Nähe der Kinder.',
    ],
    includes: [
      'Einschätzung per Fotos, Video oder Besichtigung',
      'Möbelliste und Volumen als Grundlage des Angebots',
      'Abbau, Tragen und Verladen am Ausgangsort',
      'Transport des Haushalts zum Zielort',
      'Ausladen, Verteilen auf die Räume und Aufbau der vereinbarten Möbel',
      'Abstimmung der Halteverbotszonen an beiden Adressen',
    ],
    notIncluded: [
      'Beiladung und einzelne Möbelstücke über mehr als 120 Kilometer',
      'Umzüge ins Ausland ohne vorherige gesonderte Prüfung',
      'Ein- und Auspacken von Kartons, sofern nicht gesondert vereinbart',
      'Anschluss von Herd, Wasch- und Spülmaschine an Strom und Wasser',
    ],
    blocks: [
      {
        h: 'Was einen Fernumzug vom Stadtumzug unterscheidet',
        p: [
          'Innerhalb Berlins kann ein vergessenes Regal später geholt werden. Bei 200 oder 400 Kilometern geht das nicht. Das Volumen muss vor der Abfahrt stimmen, und an beiden Orten muss jemand mit Schlüssel bereitstehen.',
          'Dazu kommt die Zeit: Ein größerer Haushalt lässt sich nicht immer an einem Tag laden, fahren und ausladen. Wir sagen Ihnen bei der Planung, ob ein oder zwei Tage sinnvoll sind. Für kürzere Strecken lesen Sie die Seite [Umzug in Berlin](/leistungen/umzug-berlin/).',
        ],
      },
      {
        h: 'Welche Strecken wir übernehmen',
        table: {
          caption: 'Umzüge nach Entfernung ab Berlin',
          head: ['Entfernung', 'Was wir übernehmen', 'Beispiele'],
          rows: [
            ['Innerhalb Berlins und bis rund 120 km', 'Umzüge jeder Größe, auch kleine Haushalte und [Möbeltransporte](/leistungen/kleintransport-moebeltransport-berlin/)', 'Potsdam, Neuruppin, Frankfurt (Oder)'],
            ['Über 120 km', 'Komplette Haushalte, Häuser, Büros und andere größere Aufträge', 'Hamburg, Leipzig, Dresden, Rostock'],
            ['Außerhalb Deutschlands', 'Nur nach gesonderter Prüfung', 'Bitte vor der Planung anfragen'],
          ],
        },
      },
      {
        h: 'Zeitplan für Ihren Fernumzug',
        steps: [
          { title: 'Sechs Wochen vorher', text: 'Termin mit beiden Vermietern oder der Hausverwaltung abstimmen, Möbelliste schreiben und Fotos schicken.' },
          { title: 'Vier Wochen vorher', text: 'Aussortieren. Alles, was nicht mitfährt, senkt das Volumen und damit die Kosten.' },
          { title: 'Zwei bis drei Wochen vorher', text: 'Halteverbotszonen an beiden Adressen beantragen. Fristen und Gebühren legt jede Stadt selbst fest.' },
          { title: 'In der letzten Woche', text: 'Kartons mit Zielraum beschriften, Stellplan für die neue Wohnung ausdrucken, Kühlschrank abtauen.' },
          { title: 'Am Umzugstag', text: 'Papiere, Medikamente, Ladegeräte, Bettwäsche und Werkzeug im eigenen Auto oder Koffer mitnehmen.' },
        ],
      },
      {
        h: 'Alte Wohnung gleich mit auflösen',
        p: [
          'Bei großen Entfernungen will niemand für den Rest noch einmal zurückfahren. Deshalb lohnt es sich, Umzug und Räumung zusammen zu planen: Zuerst wird verladen, was mitkommt, danach wird die Wohnung geleert und für die Übergabe vorbereitet.',
          'Nennen Sie in der Anfrage, was bleiben muss, was entsorgt werden soll und wann die Schlüssel abgegeben werden. Einbauten, die zurückgebaut werden müssen, gehören ebenfalls dazu.',
        ],
      },
    ],
    priceFactors: [
      { name: 'Volumen', effect: 'hoch', why: 'Es bestimmt Laderaum, Team und Ladezeit. Bei langer Strecke wirkt sich jeder zusätzliche Kubikmeter stärker aus.' },
      { name: 'Entfernung', effect: 'hoch', why: 'Fahrzeit, Kraftstoff und gegebenenfalls Maut kommen dazu, ebenso der Rückweg.' },
      { name: 'Ein oder zwei Tage', effect: 'mittel bis hoch', why: 'Wird an getrennten Tagen geladen und ausgeladen, entstehen zusätzliche Arbeits- und Übernachtungskosten.' },
      { name: 'Etagen an beiden Adressen', effect: 'hoch', why: 'Tragen kostet an beiden Enden Zeit. Ein fehlender Aufzug zählt am Zielort genauso wie in Berlin.' },
      { name: 'Ab- und Aufbau', effect: 'mittel', why: 'Schrankwände, Betten und Küchen brauchen Werkzeug und Zeit. Nicht jedes Möbel übersteht einen zweiten Aufbau.' },
      { name: 'Termin', effect: 'mittel', why: 'Monatswechsel und Wochenenden sind gefragt. Ein flexibler Tag in der Monatsmitte erleichtert die Planung.' },
    ],
    faq: [
      {
        q: 'Machen Sie Umzüge von Berlin nach Hamburg, Leipzig oder München?',
        a: 'Ja, wenn es um einen kompletten Haushalt oder einen anderen größeren Auftrag geht. Für einzelne Möbel über mehr als 120 Kilometer sind wir nicht der richtige Anbieter. Schicken Sie beide Adressen und eine Möbelliste, dann sagen wir Ihnen, ob es passt.',
      },
      {
        q: 'Wie viel Vorlauf braucht ein Fernumzug?',
        a: 'Planen Sie vier bis sechs Wochen ein, zum Monatswechsel besser mehr. Die Zeit brauchen Sie für Möbelliste, Halteverbotszonen in zwei Städten und Schlüsseltermine. Kurzfristige Anfragen prüfen wir, zusagen können wir sie nicht pauschal.',
      },
      {
        q: 'Kann ich beim Fernumzug mitfahren?',
        a: 'Verlassen Sie sich bitte nicht darauf. Planen Sie Ihre Anreise mit Bahn oder eigenem Auto, damit Sie rechtzeitig am Zielort sind. Jemand muss dort die Tür öffnen und zeigen, wohin die Möbel kommen.',
      },
      {
        q: 'Was ist, wenn sich die Schlüsselübergabe verschiebt?',
        a: 'Sagen Sie uns sofort Bescheid. Je früher wir davon wissen, desto eher lässt sich der Ablauf ändern. Besser ist es, zwischen Schlüsselübergabe und Umzug mindestens einen Tag Luft zu lassen.',
      },
      {
        q: 'Welcher Versicherungsschutz gilt beim Transport?',
        a: 'Das klären wir vor der Beauftragung konkret mit Ihnen. Fragen Sie danach, bevor Sie zusagen, und nennen Sie besonders wertvolle Stücke einzeln. Viele Hausratversicherungen haben eigene Regeln für den Umzug, ein Anruf dort lohnt sich.',
      },
    ],
    related: ['umzug-berlin', 'seniorenumzug-berlin', 'haushaltsaufloesung-ueberregional'],
    guides: ['halteverbotszone-berlin-umzug', 'checkliste-wohnungsuebergabe'],
    updated: '2026-12-30',
  },
  {
    slug: 'haushaltsaufloesung-ueberregional',
    status: 'published',
    h1: 'Haushaltsauflösung überregional: Großaufträge ab 120 km',
    navLabel: 'Großaufträge über 120 km',
    metaTitle: 'Haushaltsauflösung überregional: Großaufträge ab Berlin',
    metaDescription:
      'Haus, Nachlass oder Betrieb weit entfernt auflösen lassen: Über 120 km ab Berlin übernehmen wir Großaufträge. Sichtung, Räumung und Übergabe aus der Ferne.',
    answer:
      'Bis rund 120 Kilometer um Berlin übernehmen wir jede Auftragsgröße. Weiter entfernt lösen wir große Objekte auf: komplette Häuser, Nachlässe mit Nebengebäuden, Büros, Betriebe oder mehrere Wohnungen an einem Ort. Sie haben eine Ansprechperson in Berlin, auch wenn das Objekt in Leipzig, Hamburg oder an der Ostsee steht. Ob sich die Fahrt rechnet, sagen wir vorher offen.',
    teaser: 'Häuser, Nachlässe und Betriebe auflösen, die weiter als 120 Kilometer von Berlin entfernt sind.',
    icon: 'home',
    serviceType: 'Überregionale Haushaltsauflösung',
    situations: [
      'Sie leben in Berlin, das Elternhaus steht in einem anderen Bundesland.',
      'Ein Haus mit Scheune, Werkstatt und Garten muss vor dem Verkauf leer werden.',
      'Ein Unternehmen gibt einen Standort außerhalb der Region auf.',
      'Eine Verwaltung hat mehrere Einheiten an derselben Adresse zu räumen.',
    ],
    includes: [
      'Erste Einschätzung anhand von Fotos, Video und Raumliste',
      'Besichtigung oder Sichtungstag vor Ort nach Absprache',
      'Sichern der Unterlagen und Gegenstände, die Sie benennen',
      'Räumung von Haus, Keller, Dachboden und Nebengebäuden',
      'Getrennte Zuführung zu Verwertung und Entsorgung',
      'Transport ausgewählter Möbel und Kartons nach Berlin auf Wunsch',
      'Besenreine Übergabe und Fotoprotokoll, wenn vereinbart',
    ],
    notIncluded: [
      'Einzelne Möbel, kleine Sperrmüllmengen und Teilräumungen über mehr als 120 Kilometer',
      'Abriss von Gebäuden und Ausbau asbesthaltiger Materialien',
      'Rechtliche Klärung von Erbe, Vollmacht oder Eigentum',
      'Wertgutachten für Antiquitäten, Kunst oder Sammlungen',
    ],
    blocks: [
      {
        h: 'Was als Großauftrag zählt',
        p: [
          'Es gibt keine starre Grenze in Kubikmetern. Entscheidend ist, dass sich Anfahrt und ein bis mehrere Arbeitstage vor Ort lohnen. Diese Beispiele helfen bei der Einordnung:',
        ],
        table: {
          caption: 'Einordnung nach Auftrag und Entfernung',
          head: ['Auftrag', 'Bis rund 120 km', 'Über 120 km'],
          rows: [
            ['Einzelne Möbel, Sperrmüll', 'Ja', 'Nein, hier hilft der kommunale Entsorger'],
            ['Keller, Garage, einzelner Raum', 'Ja', 'Nur zusammen mit einem größeren Auftrag'],
            ['Vollständige Wohnung', 'Ja', 'Auf Anfrage, abhängig von Größe und Strecke'],
            ['Haus mit Keller, Dachboden, Nebengebäuden', 'Ja', 'Ja'],
            ['[Büro](/leistungen/bueroaufloesung-berlin/), Praxis, Werkstatt, Lager', 'Ja', 'Ja'],
            ['Mehrere Einheiten für eine [Hausverwaltung](/hausverwaltungen-immobilienpartner/)', 'Ja', 'Ja'],
            ['Kompletter Umzug', 'Ja', 'Ja, siehe [Fernumzug](/leistungen/fernumzug-berlin/)'],
          ],
        },
      },
      {
        h: 'Elternhaus auflösen, ohne jede Woche hinzufahren',
        steps: [
          { title: 'Zugang und Befugnis klären', text: 'Wer darf beauftragen, wer hat Schlüssel? Bei mehreren Erben hilft eine schriftliche Zustimmung aller.' },
          { title: 'Eine Person vor Ort finden', text: 'Nachbarin, Verwandter oder Makler kann Fotos machen und die Tür öffnen. Das spart die erste Reise.' },
          { title: 'Sichtungstag', text: 'Sie nehmen mit, was Ihnen wichtig ist. Alles Weitere wird gekennzeichnet: behalten, verschenken, räumen.' },
          { title: 'Umfang schriftlich festlegen', text: 'Räume, Nebengebäude, Termine und der gewünschte Zustand stehen im Angebot.' },
          { title: 'Räumen und übergeben', text: 'Während der Räumung sind Sie telefonisch erreichbar. Am Ende folgen Abnahme vor Ort oder Fotoprotokoll.' },
        ],
      },
      {
        h: 'Entsorgung am Ort des Hauses',
        p: [
          'Abfall wird möglichst nicht quer durch Deutschland gefahren. Gebühren, Öffnungszeiten und Annahmeregeln unterscheiden sich aber von Landkreis zu Landkreis. Deshalb klären wir vor dem Angebot, welche Wege es am Ort gibt und was sie kosten.',
          'Das betrifft vor allem Altholz, Bauschutt, Grünschnitt, Reifen und Schadstoffe. Je genauer Sie diese Mengen zeigen, desto verlässlicher wird der Preis. Sind Räume so voll, dass man sie kaum betreten kann, planen wir wie beim [Räumen stark zugestellter Wohnungen](/leistungen/messiwohnung-raeumen/). Wie die Kosten grundsätzlich zusammenkommen, erklärt der Ratgeber zu den [Kosten einer Haushaltsauflösung](/kosten/kosten-haushaltsaufloesung-berlin/).',
        ],
      },
      {
        h: 'Was mit nach Berlin soll',
        p: [
          'Wenn das Fahrzeug ohnehin zurückfährt, können ausgewählte Möbel, Kisten mit Fotos oder die Werkbank des Vaters mitkommen. Legen Sie diese Stücke vor dem Räumungstag fest und nennen Sie die Berliner Adresse mit Etage und Aufzug.',
        ],
        note: {
          title: 'Wertvolles vorher prüfen lassen',
          text: 'Bei Kunst, Schmuck, Münzen oder Sammlungen holen Sie bitte vor der Räumung eine unabhängige Einschätzung ein. Wir erstellen keine Gutachten.',
          tone: 'info',
        },
      },
    ],
    priceFactors: [
      { name: 'Größe des Objekts', effect: 'hoch', why: 'Wohnhaus, Keller, Dachboden, Scheune und Garten bestimmen, wie viele Tage und Personen nötig sind.' },
      { name: 'Entfernung und Übernachtung', effect: 'hoch', why: 'Anreise, Rückweg und Unterkunft fallen unabhängig von der Menge an. Darum lohnen sich nur größere Aufträge.' },
      { name: 'Entsorgungsgebühren am Ort', effect: 'mittel bis hoch', why: 'Jeder Landkreis hat eigene Preise und Annahmeregeln.' },
      { name: 'Sichten und Sortieren', effect: 'mittel bis hoch', why: 'Papiere, Fotos und Wertgegenstände zu suchen braucht deutlich mehr Zeit als reines Räumen.' },
      { name: 'Zustand bei Übergabe', effect: 'mittel', why: 'Besenrein ist weniger Aufwand als eine Übergabe mit Rückbau von Küche, Teppichen oder Einbauten.' },
      { name: 'Transport nach Berlin', effect: 'gesondert', why: 'Stücke, die mitkommen, brauchen Laderaum, Schutz und das Tragen am Zielort.' },
    ],
    faq: [
      {
        q: 'Gilt das für ganz Deutschland?',
        a: 'Anfragen können Sie aus ganz Deutschland. Ob wir den Auftrag übernehmen, hängt von Größe, Entfernung und Termin ab. Wenn sich die Fahrt nicht rechnet, sagen wir das gleich und empfehlen einen Anbieter vor Ort zu suchen.',
      },
      {
        q: 'Muss ich zur Besichtigung anreisen?',
        a: 'Nicht unbedingt. Eine Person Ihres Vertrauens kann öffnen und Fragen beantworten. Bei einem Nachlass empfehlen wir trotzdem einen eigenen Sichtungstag, weil nur Sie wissen, was für die Familie Bedeutung hat.',
      },
      {
        q: 'Wie lange dauert die Auflösung eines Hauses?',
        a: 'Das hängt von Fläche, Nebengebäuden und Sortieraufwand ab. Ein Haus mit vollem Keller und Scheune braucht meist mehrere Tage. Nach Fotos und Besichtigung nennen wir Ihnen einen geplanten Zeitraum.',
      },
      {
        q: 'Lohnt sich ein Betrieb aus Berlin überhaupt?',
        a: 'Für kleine Mengen nein, dafür ist ein Betrieb am Ort besser. Für ein ganzes Haus kann es sinnvoll sein, wenn Sie in Berlin leben, sich hier persönlich abstimmen möchten und Möbel nach Berlin mitkommen sollen. Vergleichen Sie ruhig mit einem Angebot vor Ort.',
      },
      {
        q: 'Übernehmen Sie auch Betriebe und Büros außerhalb der Region?',
        a: 'Ja, das zählt als Großauftrag. Wir brauchen eine Inventarliste, Angaben zu Akten und Geräten, Übergabetermin und Ladezeiten. Gefahrstoffe und Spezialmaschinen werden vorab gesondert geklärt.',
      },
    ],
    related: ['haushaltsaufloesung-berlin', 'nachlassaufloesung-berlin', 'fernumzug-berlin', 'bueroaufloesung-berlin'],
    guides: ['kosten-haushaltsaufloesung-berlin', 'entruempelung-vorbereiten'],
    updated: '2026-12-30',
  },
  {
    slug: 'dachbodenentruempelung-berlin',
    status: 'published',
    h1: 'Dachboden entrümpeln lassen in Berlin',
    navLabel: 'Dachbodenentrümpelung',
    metaTitle: 'Dachboden entrümpeln Berlin: Speicher leerräumen lassen',
    metaDescription:
      'Dachboden entrümpeln in Berlin und Umland: Verschläge und Speicher räumen, über enge Treppen tragen, getrennt entsorgen. Was vor Ausbau oder Dämmung zählt.',
    answer:
      'Wir räumen Dachböden, Speicher und einzelne Bodenverschläge in Berlin und bis rund 120 Kilometer im Umland. Der Aufwand hängt vor allem vom Zugang ab: Eine Bodenluke mit Klapptreppe, niedrige Balken und fünf Etagen ohne Aufzug kosten mehr Zeit als die Menge selbst. Danach wird der geräumte Bereich gekehrt.',
    teaser: 'Dachböden, Speicher und Verschläge räumen, auch bei engen Zugängen.',
    icon: 'stairs',
    serviceType: 'Dachbodenentrümpelung',
    situations: [
      'Der Dachboden soll ausgebaut oder gedämmt werden.',
      'Die Hausverwaltung verlangt freie Flächen und Rettungswege.',
      'Nach einem Todesfall steht der Speicher noch voll.',
      'Vor dem Hausverkauf soll jeder Raum leer sein.',
    ],
    includes: [
      'Räumung von Dachboden, Speicher oder einzelnen Verschlägen',
      'Zerlegen sperriger Möbel und Regale, soweit für den Transport nötig',
      'Heruntertragen über Treppenhaus oder Bodentreppe',
      'Abtransport und getrennte Entsorgung',
      'Kehren der geräumten Fläche',
    ],
    notIncluded: [
      'Ausbau alter Mineralwolle, asbesthaltiger Platten und anderer Schadstoffe',
      'Beseitigung von Taubenkot, Schädlingen oder Schimmel',
      'Arbeiten an Dachstuhl, Dämmung oder Elektrik',
    ],
    blocks: [
      {
        h: 'Warum ein Dachboden anders ist als ein Keller',
        p: [
          'Aus dem Keller wird einmal nach oben getragen, vom Dachboden geht es durch das ganze Haus nach unten. Dazu kommen Schrägen, Balken auf Kopfhöhe und oft nur eine einzelne Glühbirne. Im Sommer ist die Hitze unter dem Dach ein echter Zeitfaktor, deshalb beginnen solche Einsätze besser früh am Tag.',
          'Auch der Boden zählt. Lose Dielen oder Dämmung ohne Lauffläche tragen nicht überall. Wenn Sie unsicher sind, wo man treten darf, sagen Sie es bitte vorher. Geht es um Kellerräume, lesen Sie die Seite [Kellerentrümpelung](/leistungen/kellerentruempelung-berlin/).',
        ],
      },
      {
        h: 'Diese Fotos reichen für eine erste Einschätzung',
        list: [
          'Der Zugang: Tür, Luke oder Klapptreppe, möglichst mit einem Zollstock im Bild',
          'Der Raum von zwei Seiten, bei Licht oder mit Taschenlampe',
          'Die größten Stücke einzeln, zum Beispiel Schrank, Truhe oder Bettgestell',
          'Das Treppenhaus mit der engsten Stelle',
          'Dämmung, Platten und alles, bei dem Sie das Material nicht kennen',
        ],
        note: {
          title: 'Staub nicht aufwirbeln',
          text: 'Alte Dämmwolle und beschädigte Platten können gesundheitsschädliche Fasern enthalten. Lassen Sie solche Stellen in Ruhe und schicken Sie uns nur ein Foto. Vor der Räumung muss geklärt sein, worum es sich handelt.',
          tone: 'caution',
        },
      },
      {
        h: 'Mietshaus: Wem gehört der Verschlag?',
        p: [
          'In Berliner Altbauten gibt es häufig nummerierte Bodenverschläge, die mit den Wohnungen vermietet werden. Schilder fehlen oder stimmen nach Jahrzehnten nicht mehr. Lassen Sie sich von der Hausverwaltung schriftlich bestätigen, welcher Verschlag zu welcher Wohnung gehört.',
          'Verwaltungen, die einen ganzen Dachboden freimachen wollen, sollten die Mieterschaft rechtzeitig informieren und eine Frist setzen. Wie Sammelaufträge ablaufen, steht unter [Hausverwaltungen und Immobilienpartner](/hausverwaltungen-immobilienpartner/). Wir räumen auf schriftlichen Auftrag der berechtigten Stelle und lassen gekennzeichnete Verschläge unberührt.',
        ],
      },
      {
        h: 'Vor dem Ausbau oder der Dämmung',
        p: [
          'Handwerksbetriebe brauchen freie Flächen und einen freien Weg. Planen Sie zwischen Räumung und Baubeginn ein paar Tage ein, dann fallen Schäden an Balken oder Dach noch rechtzeitig auf. Fenster, Türen und alte Öfen, die beim Ausbau wieder verwendet werden sollen, kennzeichnen Sie bitte deutlich.',
        ],
      },
    ],
    priceFactors: [
      { name: 'Zugang', effect: 'hoch', why: 'Eine feste Treppe mit breiter Tür ist schnell. Durch eine Luke passt vieles nur zerlegt.' },
      { name: 'Etagen bis zur Straße', effect: 'hoch', why: 'Jedes Stück wird durch das ganze Haus getragen. Ein Aufzug endet meist unter dem Dachgeschoss.' },
      { name: 'Menge und Material', effect: 'mittel bis hoch', why: 'Bücher, Zeitschriften und alte Fliesen sind klein, aber schwer. Holz, Metall und Elektrogeräte werden getrennt.' },
      { name: 'Boden und Licht', effect: 'mittel', why: 'Muss erst eine Lauffläche gelegt oder Licht aufgestellt werden, beginnt die eigentliche Arbeit später.' },
    ],
    faq: [
      {
        q: 'Räumen Sie auch einen einzelnen Bodenverschlag?',
        a: 'Ja. Günstiger wird es, wenn Keller oder Sperrmüll aus der Wohnung im selben Termin mitgehen, weil Anfahrt und Vorbereitung nur einmal anfallen. Nennen Sie deshalb gleich alles, was weg soll.',
      },
      {
        q: 'Was passiert mit alten Möbeln und Fundstücken?',
        a: 'Was Sie behalten möchten, kennzeichnen Sie vorher. Finden wir Fotos, Briefe oder Dokumente, legen wir sie zur Seite. Bei möglichen Antiquitäten empfehlen wir eine unabhängige Einschätzung vor dem Termin.',
      },
      {
        q: 'Nehmen Sie alte Dämmwolle mit?',
        a: 'Nein. Ältere Mineralwolle muss von Betrieben ausgebaut werden, die dafür eingerichtet sind. Dasselbe gilt für asbesthaltige Platten. Wir räumen den übrigen Inhalt, solange die Stellen nicht beschädigt sind.',
      },
      {
        q: 'Kann ohne Strom und Licht gearbeitet werden?',
        a: 'Wenn wir es vorher wissen, ja. Dann planen wir Akkulampen ein. Bitte schreiben Sie dazu, wo sich die nächste Steckdose befindet und ob das Treppenhaus beleuchtet ist.',
      },
    ],
    related: ['kellerentruempelung-berlin', 'entruempelung-berlin', 'haushaltsaufloesung-berlin'],
    guides: ['entruempelung-vorbereiten', 'was-kostet-eine-entruempelung-in-berlin'],
    updated: '2026-12-30',
  },
  {
    slug: 'kleintransport-moebeltransport-berlin',
    status: 'published',
    h1: 'Möbeltransport und Kleintransport in Berlin',
    navLabel: 'Möbeltransport',
    metaTitle: 'Möbeltransport Berlin: einzelne Möbel holen und bringen',
    metaDescription:
      'Möbeltransport und Kleintransport in Berlin und bis 120 km im Umland: Sofa, Schrank oder Waschmaschine abholen, tragen, liefern und auf Wunsch aufbauen.',
    answer:
      'Wir holen einzelne Möbel, Geräte und kleinere Mengen ab und bringen sie an die neue Adresse, in Berlin und bis rund 120 Kilometer im Umland. Typisch sind ein gebraucht gekauftes Sofa, eine Waschmaschine oder ein Schrank für die Kinder. Wir tragen in beiden Wohnungen und bauen nach Absprache ab und auf.',
    teaser: 'Sofa, Schrank oder Waschmaschine abholen, tragen und an die neue Adresse bringen.',
    icon: 'truck',
    serviceType: 'Möbeltransport',
    situations: [
      'Ein gebraucht gekauftes Möbelstück muss abgeholt werden.',
      'Möbel sollen von den Eltern zu den Kindern.',
      'Für einen ganzen Umzug ist es zu wenig, für das eigene Auto zu viel.',
    ],
    includes: [
      'Abholung an der vereinbarten Adresse',
      'Tragen aus der Wohnung und in die neue Wohnung',
      'Sicherung und Schutz der Möbel beim Transport',
      'Einfacher Ab- und Aufbau, wenn vorher vereinbart',
      'Mitnahme alter Stücke zur Entsorgung, wenn angefragt',
    ],
    notIncluded: [
      'Einzeltransporte über mehr als rund 120 Kilometer ab Berlin',
      'Kauf, Bezahlung oder Prüfung der Ware für Sie',
      'Gefahrgut, Tiere und Fahrzeuge',
      'Anschluss von Geräten an Wasser, Gas oder Starkstrom',
    ],
    blocks: [
      {
        h: 'Möbeltransport, Umzug oder Sperrmüll?',
        table: {
          caption: 'Welche Leistung passt?',
          head: ['Was Sie vorhaben', 'Passende Leistung'],
          rows: [
            ['Ein bis einige Stücke von A nach B', 'Möbeltransport'],
            ['Haushalt mit Kartons und allen Möbeln', '[Umzug](/leistungen/umzug-berlin/)'],
            ['Möbel sollen nur weg', '[Sperrmüllabholung](/leistungen/sperrmuellabholung-berlin/)'],
            ['Neue Möbel liegen verpackt in der Wohnung', '[Möbelmontage](/leistungen/moebelmontage-berlin/)'],
          ],
        },
      },
      {
        h: 'Gebraucht gekauft: so klappt die Abholung',
        steps: [
          { title: 'Maße erfragen', text: 'Breite, Tiefe und Höhe des Möbelstücks sowie die Frage, ob es sich zerlegen lässt.' },
          { title: 'Wege messen', text: 'Haustür, Treppenabsatz, Aufzug und Wohnungstür an der neuen Adresse. Das Sofa muss durch die engste Stelle passen.' },
          { title: 'Mit der Verkäuferseite absprechen', text: 'Zeitfenster, Name am Klingelschild, Etage und Bezahlung vorher klären. Wir übernehmen den Transport, nicht den Kauf.' },
          { title: 'Fotos schicken', text: 'Ein Bild aus der Anzeige genügt oft, dazu beide Adressen.' },
        ],
      },
      {
        h: 'Waschmaschine, Kühlschrank und schwere Einzelstücke',
        p: [
          'Bei der Waschmaschine sollte die Trommel mit den Transportschrauben gesichert sein. Ein Kühlschrank wird vorher abgetaut und nach dem Transport erst nach einer Ruhezeit eingeschaltet, die Dauer steht in der Anleitung.',
          'Klavier, Tresor, Aquarium und große Steinplatten sind keine normalen Möbel. Nennen Sie Gewicht und Hersteller, damit wir prüfen können, ob wir das Stück sicher bewegen können.',
        ],
      },
      {
        h: 'Wie sich ein kleiner Auftrag gut einplanen lässt',
        p: [
          'Bei einem einzelnen Möbelstück machen Anfahrt und Tragen den größten Teil der Arbeit aus, nicht die gefahrenen Kilometer in der Stadt. Wenn Sie beim Tag flexibel sind, können wir Ihren Transport mit einer anderen Fahrt verbinden. Schreiben Sie dazu, welche Tage möglich sind.',
          'Außerhalb Berlins gilt das noch stärker. Welche Orte dazugehören, sehen Sie unter [Einsatzgebiet Umland](/brandenburg/).',
        ],
      },
    ],
    priceFactors: [
      { name: 'Strecke', effect: 'mittel bis hoch', why: 'In der Stadt zählt vor allem die Fahrzeit. Ins Umland kommen Kilometer und Rückweg dazu.' },
      { name: 'Etagen und Trageweg', effect: 'hoch', why: 'Ein Sofa aus dem vierten Stock ohne Aufzug braucht mehr Kraft und Zeit als drei Kommoden im Erdgeschoss.' },
      { name: 'Größe und Gewicht', effect: 'hoch', why: 'Davon hängt ab, ob zwei Personen reichen und ob das Stück zerlegt werden muss.' },
      { name: 'Zeitfenster', effect: 'mittel', why: 'Ein fester Termin auf die Minute lässt sich schwer verbinden. Ein halber Tag Spielraum hilft.' },
    ],
    faq: [
      {
        q: 'Holen Sie auch nur ein einziges Möbelstück ab?',
        a: 'Ja, in Berlin und bis rund 120 Kilometer im Umland. Je weiter die Strecke, desto mehr hilft ein flexibler Termin, den wir mit einer anderen Fahrt verbinden können. Den Preis nennen wir vor der Zusage.',
      },
      {
        q: 'Muss ich beim Tragen helfen?',
        a: 'Nein, wenn das Tragen Teil des Auftrags ist. Sagen Sie uns Etage, Aufzug und Gewicht, damit genug Personen kommen. Ohne diese Angaben kann es passieren, dass ein schweres Stück nicht bewegt werden kann.',
      },
      {
        q: 'Muss ich bei der Abholung dabei sein?',
        a: 'Das ist bei privaten Verkäufen besser. Sie können den Zustand prüfen und bezahlen. Wenn Sie nicht kommen können, muss alles vorher mit der Verkäuferseite geklärt sein, auch wer die Übergabe bestätigt.',
      },
      {
        q: 'Können alte Möbel auf dem Rückweg mitgenommen werden?',
        a: 'Ja, wenn das vorher angefragt ist. Dann bringen wir das neue Sofa und nehmen das alte mit. Beides steht als eigene Position im Angebot, weil die Entsorgung gesondert berechnet wird.',
      },
    ],
    related: ['umzug-berlin', 'sperrmuellabholung-berlin', 'moebelmontage-berlin'],
    guides: ['sperrmuell-moebel-entsorgen-berlin', 'halteverbotszone-berlin-umzug'],
    updated: '2026-12-30',
  },
];
