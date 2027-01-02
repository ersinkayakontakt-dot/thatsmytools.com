import type { Guide } from './types.ts';

/**
 * RATGEBER UND KOSTENSEITEN
 * =========================
 * Wenige, dafür wirklich hilfreiche Inhalte statt vieler dünner Artikel.
 *
 * Jeder Text beantwortet die Hauptfrage direkt unter der H1 (Feld `answer`,
 * 40–100 Wörter). Das ist der Absatz, den Antwortsysteme zitieren können.
 *
 * Preise stehen bewusst nirgends als Zahl, solange keine ausgewerteten
 * Auftragsdaten vorliegen (siehe src/data/costs.ts).
 */

export const guides: Guide[] = [
  {
    slug: 'innenausbau-angebote-vergleichen', status: 'published', hub: 'ratgeber',
    h1: 'Innenausbau-Angebote vergleichen: Was muss drinstehen?', navLabel: 'Ausbau-Angebote vergleichen',
    metaTitle: 'Innenausbau-Angebote vergleichen: Umfang und Kosten prüfen',
    metaDescription: 'Angebote für Innenausbau vergleichen: Flächen, Vorbereitung, Material, Entsorgung und Zuständigkeiten prüfen. Mit konkreter Checkliste vor der Beauftragung.',
    answer: 'Innenausbau-Angebote sind erst vergleichbar, wenn sie dieselben Räume, Flächen und Arbeiten beschreiben. Prüfen Sie vor allem Untergrundvorbereitung, Material, Abtransport, Zugang, Auftragnehmer und offene Zusatzleistungen.\n\nEin kleinerer Gesamtbetrag kann einen anderen Umfang enthalten. Klären Sie die Unterschiede schriftlich, bevor Sie einen Auftrag erteilen.',
    teaser: 'Eine praktische Prüfliste für Leistungsumfang, Materialien, offene Positionen und Zuständigkeiten.',
    blocks: [
      {h:'Zuerst denselben Umfang beschreiben',p:['Notieren Sie je Raum den jetzigen Zustand und das gewünschte Ergebnis. Ein Bodenwechsel ist noch nicht eindeutig: Gehören Altbelag, Untergrund, Sockelleisten und Entsorgung dazu? Bei Wänden muss klar sein, ob alte Tapete bleibt, entfernt wird oder Vorarbeiten nötig sind.','Nutzen Sie für rechteckige Räume den [Wandflächenrechner](/werkzeuge/wandflaechenrechner/). Er trennt geometrische Wand- und Deckenflächen. Vereinbarte Abrechnungsregeln und das tatsächliche Aufmaß sind anschließend mit dem ausführenden Betrieb zu klären.']},
      {h:'Diese Positionen nebeneinanderlegen',table:{head:['Position','Konkrete Frage an den Betrieb'],rows:[['Fläche und Einheit','Welche Wände, Decken oder Böden sind gemeint – und in welcher Einheit?'],['Vorbereitung','Was muss vor Arbeitsbeginn entfernt, abgedeckt oder vorbereitet werden?'],['Material','Welche Produkte sind vorgesehen, wer liefert sie und in welcher Qualität?'],['Zugang und Anfahrt','Sind Etage, Aufzug, Trageweg, Parken und Anfahrt berücksichtigt?'],['Entsorgung','Welche Altmaterialien werden mitgenommen und welche nicht?'],['Auftragnehmer','Wer führt welches Gewerk aus und stellt dafür die Rechnung?'],['Offene Positionen','Welche Annahmen sind noch ungeprüft und wie werden Änderungen abgestimmt?']]}},
      {h:'Rechenbeispiel ohne erfundene Preise',p:['Angebot A nennt 40 m² Wandfläche. Angebot B nennt 40 m² Wohnfläche. Die Zahlen sehen gleich aus, beschreiben aber unterschiedliche Mengen. Bitten Sie beide Betriebe um dieselbe Raum- und Flächenliste. Dieses Beispiel vergleicht Einheiten, keine tatsächlichen Kundenangebote.','Vergleichen Sie auch, ob Material und Vorbereitung enthalten sind. Ein Angebot ohne diese Positionen ist nicht automatisch günstiger, sondern zunächst unvollständig vergleichbar. Bei einem Stundenmodell müssen Arbeitsumfang, voraussichtlicher Zeitbedarf und Umgang mit Mehrarbeit besprochen werden.']},
      {h:'Wer übernimmt welche Arbeit?',p:['Beim [Innenausbau in Berlin](/leistungen/innenausbau-berlin/) stimmen wir die Arbeitsschritte und Zuständigkeiten zuerst ab. [Trockenbau](/leistungen/trockenbau-berlin/), [Bodenverlegung](/leistungen/bodenbelag-verlegen-berlin/) und Montage brauchen unterschiedliche Voraussetzungen. Malerarbeiten führen wir selbst aus; Tapezierarbeiten führen wir ebenfalls selbst aus.','Notieren Sie für jedes Gewerk den tatsächlichen Auftragnehmer, die enthaltenen Arbeiten und den Übergabepunkt zum nächsten Gewerk. Eine allgemeine Aussage wie „alles komplett“ ersetzt diese Liste nicht. Bei einer Gewerbefläche klären Sie vorher, ob Inventar bleibt, umzieht oder im Rahmen einer [Büroauflösung](/leistungen/bueroaufloesung-berlin/) entfernt werden soll.']},
      {h:'Räumung, Transport und Ausbau getrennt planen',p:['Wenn vor dem Ausbau alte Möbel entfernt werden sollen, unterscheiden Sie zwischen einzelnen Stücken und einer vollständigen Räumung. Für die [Abholung einzelner Sperrmöbel](/leistungen/sperrmuellabholung-berlin/) nennen Sie die konkreten Gegenstände und den Trageweg. Das Entfernen von Bodenbelägen oder Einbauten ist eine andere Position und gehört gesondert ins Angebot.','Bei einem Wechsel in eine kleinere Wohnung oder ins betreute Wohnen müssen Möbel, die mitkommen, vor der Räumung feststehen. Der [Seniorenumzug](/leistungen/seniorenumzug-berlin/) verbindet die Planung für den neuen Wohnort mit der Abstimmung des verbleibenden Haushalts. Prüfen Sie, welches Angebot Transport und Aufbau enthält und welches nur die Arbeiten in der bisherigen Wohnung.','Wenn eine Verwaltung mehrere Einheiten vorbereitet, braucht jede Einheit ihren eigenen Umfang und eine benannte Freigabe. Unter [Hausverwaltungen und Immobilienpartner](/hausverwaltungen-immobilienpartner/) finden Sie den Ablauf für Objektlisten, Schlüsselverantwortung und dokumentierte Übergaben. Diese Angaben gehören in die gemeinsame Vorbereitung, statt bei jedem Gewerk neu geklärt zu werden.']},
      {h:'Ihre Checkliste vor der Anfrage',list:['Räume und Maße getrennt aufnehmen; unbekannte Angaben als offen kennzeichnen.','Fotos vom Gesamtzustand und von betroffenen Anschlüssen oder Oberflächen auswählen.','Vorbereitung, Material und Entsorgung je Gewerk zuordnen.','Wunschtermin, Zugang und Nutzung während der Arbeiten beschreiben.','Offene Punkte vor Beauftragung schriftlich klären.'],p:['Diese Angaben helfen bei der Anfrage und beim anschließenden Vergleich. Sie müssen noch keine Preise oder fertige Ausführungsplanung kennen. Prüfen Sie bei der Antwort zuerst den Umfang, danach den Betrag.']}
    ],
    faq:[{q:'Kann ich unterschiedliche Gesamtpreise direkt vergleichen?',a:'Nur wenn Leistungsumfang, Mengen, Material, Vorbereitung und Zusatzpositionen tatsächlich übereinstimmen. Lassen Sie offene oder nicht enthaltene Punkte erst ergänzen. Ein Vergleich des Gesamtbetrags allein kann sonst die Unterschiede verdecken.'},{q:'Ist eine Rechnerfläche bereits ein verbindliches Aufmaß?',a:'Nein. Der Rechner zeigt geometrische Werte anhand Ihrer Eingaben. Ausführung, örtliche Maße und vereinbarte Abrechnungsregeln müssen mit dem tatsächlichen Auftragnehmer geklärt werden. Die Planung unterstützt die Anfrage und ersetzt weder ein Angebot noch die fachliche Prüfung.'}],
    related:['welche-fotos-fuer-ein-angebot','checkliste-wohnungsuebergabe'],services:['innenausbau-berlin'],published:'2026-10-22',updated:'2026-10-22',
  },
  /* ============================ KOSTEN ============================== */
  {
    slug: 'was-kostet-eine-entruempelung-in-berlin',
    status: 'published',
    hub: 'kosten',
    h1: 'Was kostet eine Entrümpelung in Berlin?',
    navLabel: 'Kosten Entrümpelung',
    metaTitle: 'Was kostet eine Entrümpelung in Berlin? Die Faktoren erklärt',
    metaDescription:
      'Wie sich der Preis einer Entrümpelung in Berlin zusammensetzt: Volumen, Etage, Trageweg, Materialart und Zusatzarbeiten. Mit Hinweisen zu unseriösen Angeboten.',
    answer:
      'Der Preis einer Entrümpelung in Berlin ergibt sich aus fünf Größen: Volumen, Etage und Aufzug, Trageweg, Materialart und Zusatzarbeiten.\n\nVerwertbares wird gegengerechnet. Eine seriöse Zahl entsteht erst nach Fotos oder einer Besichtigung, weil sich das tatsächliche Volumen von außen nicht zuverlässig schätzen lässt.',
    teaser: 'Woraus sich der Preis zusammensetzt und woran Sie ein unseriöses Angebot erkennen.',
    blocks: [
      {
        "h": "Warum besondere Räumungen getrennt aufgenommen werden",
        "p": [
          "Eine [Büroauflösung](/leistungen/bueroaufloesung-berlin/) erfordert die Unterscheidung zwischen weitergenutztem Inventar, Entsorgung und gesondert zu behandelnden Akten. Bei einer [Messiwohnungs-Räumung](/leistungen/messiwohnung-raeumen/) sind Zugang, Zustand und Materialtrennung ebenfalls vor einer belastbaren Kalkulation zu klären.",
          "Die Auflösung eines geerbten Haushalts wird unter [Nachlassauflösung](/leistungen/nachlassaufloesung-berlin/) mit der vorherigen Sicherung persönlicher Dinge beschrieben. Ein niedriger Einzelpreis ohne diese Abgrenzung sagt noch nicht, ob tatsächlich derselbe Umfang angeboten wird."
        ]
      },
      {
        h: 'Warum wir hier keine Pauschalpreise nennen',
        p: [
          'Auf vielen Websites stehen Preistabellen der Art "2-Zimmer-Wohnung ab 690 Euro". Solche Zahlen sind bequem, aber sie sagen wenig, weil sie den entscheidenden Faktor auslassen: wie viel tatsächlich in der Wohnung ist.',
          'Wir nennen deshalb keine Beträge, die wir nicht aus echten abgerechneten Aufträgen belegen können. Sobald genügend ausgewertete Aufträge vorliegen, veröffentlichen wir Spannen an dieser Stelle, zusammen mit der Fallzahl, dem Zeitraum und dem, was in diesen Aufträgen enthalten war.',
          'Was Sie stattdessen hier finden: die vollständige Logik, nach der kalkuliert wird. Damit können Sie jedes Angebot prüfen, auch das von anderen Betrieben.',
        ],
      },
      {
        h: 'Die fünf Faktoren im Einzelnen',
        steps: [
          {
            title: 'Volumen in Kubikmetern',
            text: 'Der bestimmende Faktor. Gerechnet wird, wie viele Kubikmeter herausgetragen und entsorgt werden. Die Raumgröße allein sagt nicht, wie viel tatsächlich herausgetragen werden muss. Möbelgröße, Füllgrad und Nebenräume müssen deshalb gesondert aufgenommen werden.',
          },
          {
            title: 'Etage und Aufzug',
            text: 'Jeder Kubikmeter wird von Hand bewegt. Ohne Aufzug steigt die Arbeitszeit pro Kubikmeter mit jeder Etage. Das ist der Grund, warum wir bei jeder Anfrage zuerst nach Etage und Aufzug fragen.',
          },
          {
            title: 'Trageweg und Halteposition',
            text: 'Vom Hauseingang zum Fahrzeug. Ein Hinterhof oder eine entfernte Halteposition können zusätzliche Tragearbeit verursachen. Der konkrete Weg und eine geeignete Haltemöglichkeit sollten vor dem Angebot geklärt sein.',
          },
          {
            title: 'Art des Materials',
            text: 'Restmüll, Sperrmüll, Holz, Elektroaltgeräte, Matratzen, Metall und Bauschutt gehen über getrennte Entsorgungswege mit unterschiedlichen Gebühren. Bauschutt wird nach Gewicht abgerechnet und ist deshalb pro Kubikmeter besonders teuer.',
          },
          {
            title: 'Zusatzarbeiten',
            text: 'Küche demontieren, Teppichboden aufnehmen, Einbauschrank ausbauen, Lampen abklemmen, Dübel entfernen. Diese Positionen sollten im Angebot einzeln stehen, nicht in einer Pauschale verschwinden.',
          },
        ],
      },
      {
        h: 'Wie Wertanrechnung wirklich funktioniert',
        p: [
          'Verwertbares senkt den Rechnungsbetrag. In der Praxis betrifft das gut erhaltene Möbel, funktionierende Elektrogeräte, Werkzeug, Fahrräder und Metall. Der angerechnete Betrag sollte als eigene Position auf der Rechnung stehen.',
          'Vorsicht bei Angeboten, die mit "kostenloser Entrümpelung bei Wertanrechnung" werben. Dass der Wert eines durchschnittlichen Haushalts die Kosten einer Räumung deckt, ist selten. Wer damit wirbt, muss den Wert am Einsatztag irgendwo wieder hereinholen, häufig über Nachforderungen.',
        ],
      },
      {
        h: 'Woran Sie ein unseriöses Angebot erkennen',
        list: [
          'Ein Festpreis wird am Telefon genannt, ohne dass jemand Fotos gesehen oder die Wohnung besichtigt hat.',
          'Der Preis ist auffällig niedriger als bei allen anderen und wird mit Wertanrechnung begründet.',
          'Das Angebot besteht aus einer einzigen Zeile ohne aufgeschlüsselte Positionen.',
          'Auf Nachfrage nach Versicherungsschutz und Entsorgungsweg kommt keine konkrete Antwort.',
          'Es gibt kein vollständiges Impressum mit ladungsfähiger Anschrift.',
          'Es wird auf sofortige Beauftragung gedrängt oder mit angeblich knappen Terminen gearbeitet.',
          'Anzahlung in bar vor Beginn wird verlangt, ohne dass ein schriftlicher Auftrag vorliegt.',
        ],
        note: {
          title: 'Der wichtigste Punkt',
          text: 'Lassen Sie sich vor Beginn schriftlich geben, was enthalten ist und was zusätzlich berechnet wird. Ein seriöser Betrieb hat damit kein Problem.',
          tone: 'info',
        },
      },
      {
        h: 'Wie Sie den Preis selbst beeinflussen können',
        list: [
          'Beim Termin flexibel sein: Ein Dienstag Mitte des Monats ist günstiger als der Monatsletzte.',
          'Vollständige Fotos schicken, inklusive Keller, Dachboden und Balkon. Das verhindert Nachträge.',
          'Selbst vorsortieren, was verkauft, verschenkt oder mitgenommen wird.',
          'Halteverbotszone rechtzeitig beantragen, statt am Einsatztag Zeit im Trageweg zu verlieren.',
          'Mehrere Räume oder Abteile in einem Termin zusammenlegen statt einzeln beauftragen.',
          'Klären, ob wirklich alles weg muss. Ein Teilauftrag ist günstiger als eine Vollräumung.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich einen Festpreis bekommen?',
        a: 'Ja, nach einer Besichtigung oder einer vollständigen Fotoeinschätzung. Dann halten wir schriftlich fest, was enthalten ist und was der Einsatz kostet. Was wir nicht machen: einen Festpreis am Telefon nennen, bevor jemand die Räume gesehen hat. Solche Zahlen halten in der Praxis nicht und führen zu Nachforderungen.',
      },
      {
        q: 'Ist eine Entrümpelung steuerlich absetzbar?',
        a: 'Für Privathaushalte kommt eine Anrechnung als haushaltsnahe Dienstleistung nach § 35a EStG in Betracht. Voraussetzung ist in der Regel eine Rechnung mit ausgewiesenem Arbeitslohn und unbare Zahlung, also Überweisung statt Bargeld. Wir weisen den Arbeitsanteil auf Wunsch gesondert aus. Die steuerliche Beurteilung liegt bei Ihrem Finanzamt oder Steuerberater.',
      },
      {
        q: 'Was kostet es, wenn mehr da ist als gedacht?',
        a: 'Wenn am Einsatztag deutlich mehr Volumen auftaucht als in der Einschätzung, sprechen wir Sie an, bevor wir weiterarbeiten. Sie entscheiden dann, ob der Mehraufwand beauftragt wird. Was wir nicht tun: stillschweigend weiterräumen und die Mehrkosten auf die Rechnung setzen.',
      },
      {
        q: 'Warum ist Bauschutt so teuer?',
        a: 'Bauschutt wird nach Gewicht abgerechnet, nicht nach Volumen. Ein Kubikmeter Fliesen oder Beton wiegt ein Vielfaches eines Kubikmeters Sperrmüll. Dazu kommen andere Entsorgungswege und höhere Deponiegebühren. Deshalb sollte Bauschutt bei der Anfrage immer gesondert genannt werden.',
      },
    ],
    related: ['kosten-haushaltsaufloesung-berlin', 'welche-fotos-fuer-ein-angebot', 'entruempelung-vorbereiten'],
    services: ['entruempelung-berlin', 'kellerentruempelung-berlin'],
    published: '2026-07-29',
    updated: '2026-10-22',
  },

  /* ================================================================== */
  {
    slug: 'kosten-haushaltsaufloesung-berlin',
    status: 'published',
    hub: 'kosten',
    h1: 'Was kostet eine Haushalts- oder Wohnungsauflösung in Berlin?',
    navLabel: 'Kosten Haushalts- und Wohnungsauflösung',
    metaTitle: 'Kosten Wohnungsauflösung & Haushaltsauflösung Berlin',
    metaDescription:
      'Wovon der Preis einer Haushalts- oder Wohnungsauflösung in Berlin abhängt: Sortieraufwand, Übergabezustand, Nebenräume und was Wertanrechnung bringt.',
    answer:
      'Bei einer Haushaltsauflösung entsteht der größte Kostenblock oft durch das Sortieren, nicht durch das Tragen. Bei einer Wohnungsauflösung kommt hinzu, in welchem Zustand die Wohnung übergeben werden muss.\n\nDer Preis hängt von Volumen, Sichtungsaufwand, Etage, Aufzug, Nebenräumen und Übergabeanforderungen ab. Verwertbares wird angerechnet, deckt die Kosten aber nur in Ausnahmefällen.',
    teaser: 'Warum der Sortieraufwand mehr kostet als das Tragen und was Wertanrechnung wirklich bringt.',
    blocks: [
      {
        h: 'Der Unterschied zur reinen Entrümpelung',
        p: [
          'Bei einer Entrümpelung ist vorher klar, dass alles weg soll. Bei einer Haushaltsauflösung ist genau das die Frage. Jeder Schrank wird geöffnet, jede Schublade durchgesehen, jedes Kästchen geprüft. Das dauert.',
          'In der Kalkulation heißt das: Zwei Aufträge mit identischem Volumen können sich im Preis deutlich unterscheiden, wenn bei einem sortiert werden muss und beim anderen nicht. Wer eine Haushaltsauflösung mit einem reinen Entrümpelungspreis vergleicht, vergleicht zwei verschiedene Leistungen.',
        ],
      },
      {
        h: 'Welche Positionen in ein Angebot gehören',
        table: {
          caption: 'Ein prüffähiges Angebot für eine Haushaltsauflösung',
          head: ['Position', 'Wonach abgerechnet wird', 'Sollte im Angebot stehen'],
          rows: [
            ['Räumung und Sortierung', 'Arbeitsstunden × Personenanzahl', 'Ja, mit geplanter Stundenzahl'],
            ['Abtransport', 'Anzahl Fahrten und Fahrzeuggröße', 'Ja'],
            ['Entsorgung', 'Kubikmeter oder Tonnen je Fraktion', 'Ja, getrennt nach Materialart'],
            ['Demontage', 'Aufwand je Einbaute', 'Ja, einzeln aufgeführt'],
            ['Besenreine Übergabe', 'Pauschal oder nach Fläche', 'Ja, wenn beauftragt'],
            ['Wertanrechnung', 'Gutschrift', 'Ja, als eigene Position mit Betrag'],
            ['Anfahrt', 'Pauschal oder nach Entfernung', 'Ja'],
          ],
        },
        p: [
          'Wenn ein Angebot nur aus einer Zeile und einer Summe besteht, fragen Sie nach der Aufschlüsselung. Nicht, weil die Summe falsch sein muss, sondern weil Sie sonst nicht prüfen können, was passiert, wenn sich etwas ändert.',
        ],
      },
      {
        h: 'Was Wertanrechnung realistisch einbringt',
        p: [
          'Anrechenbar ist, was sich tatsächlich weitergeben lässt: gut erhaltene, gängige Möbel, funktionierende Haushaltsgeräte jüngeren Datums, Werkzeug, Fahrräder, Metall.',
          'Nicht anrechenbar ist der Großteil dessen, was in einem durchschnittlichen Haushalt steht. Massivholzschränke aus den Siebzigern, Polstermöbel, Geschirr, Bücher und Kleidung haben auf dem Gebrauchtmarkt kaum noch Wert, obwohl sie in gutem Zustand sind.',
          'Realistisch ist deshalb: Die Wertanrechnung reduziert den Betrag, sie hebt ihn selten auf. Wenn Ihnen jemand vorab eine kostenlose Auflösung in Aussicht stellt, ohne die Wohnung gesehen zu haben, ist Skepsis angebracht.',
        ],
      },
      {
        h: 'Nebenräume sind der häufigste Kalkulationsfehler',
        p: [
          'Wenn eine Einschätzung am Einsatztag nicht mehr stimmt, liegt es fast immer an Räumen, die bei der Anfrage nicht erwähnt wurden. In der Reihenfolge ihrer Häufigkeit: Keller, Dachboden, Balkon, Garage, Gartenhaus, Abstellraum im Treppenhaus.',
          'Das ist kein Vorwurf. Man denkt bei einer Wohnung an die Wohnung. Aber ein voller Kellerraum kann leicht ein Drittel des Gesamtvolumens ausmachen. Schicken Sie Fotos von allem, was zur Wohnung gehört.',
        ],
      },
      {
        h: 'Was bei einer Wohnungsauflösung zusätzlich in den Preis eingeht',
        p: [
          'Eine Wohnungsauflösung endet nicht mit der leeren Wohnung, sondern mit der Übergabe an Vermieter oder Verwaltung. Was dafür verlangt wird, steht im Mietvertrag oder im Übergabeprotokoll – und jede dieser Anforderungen ist eine eigene Position im Angebot.',
          'Häufig sind das der Rückbau von Einbauküche oder Einbauschränken, das Entfernen von Teppichboden, das Schließen von Dübellöchern und eine Endreinigung. Sollen die Wände gestrichen werden, übernehmen wir das nach Vereinbarung selbst. Wer die Anforderungen schon bei der Anfrage nennt, bekommt ein Angebot, das am Übergabetag nicht nachgebessert werden muss.',
          'Der zweite Faktor ist der Termin. Ein fester Übergabetag mit wenig Vorlauf kann bedeuten, dass mehr Personen gleichzeitig arbeiten müssen. Mit ausreichend Vorlauf lassen sich Räumung und Arbeiten ruhiger planen. Wie das abläuft, beschreibt die [Wohnungsauflösung in Berlin](/leistungen/wohnungsaufloesung-berlin/); den Übergabetermin und die Anforderungen können Sie direkt im [Übergabe-Einstieg der Anfrage](/angebot-anfragen/?leistung=wohnungsaufloesung-berlin&vorhaben=uebergabe) angeben.',
        ],
      },
      {
        h: 'Wer die Kosten trägt',
        list: [
          'Bei einer Mietwohnung: die Person, die den Mietvertrag hat, oder bei einem Erbfall die Erbengemeinschaft.',
          'Bei einem Nachlass: Die Kosten sind Nachlassverbindlichkeiten und werden aus dem Nachlass beglichen, soweit er reicht.',
          'Bei einer Erbausschlagung: Nicht die ausschlagenden Erben, sondern das Nachlassgericht bzw. der Nachlasspfleger regelt die weitere Abwicklung.',
          'Bei Einzug ins Pflegeheim: Je nach Fall kommt eine Beteiligung des Sozialamts in Betracht, immer nur nach vorheriger Antragstellung.',
          'Bei Zwangsräumung: Zunächst der Gläubiger, der die Räumung betreibt, mit Kostenerstattungsanspruch gegen den Schuldner.',
        ],
        note: {
          title: 'Vor der Beauftragung klären',
          text: 'Wenn ein Kostenträger beteiligt sein soll, muss der Antrag vor der Beauftragung gestellt und bewilligt sein. Wer zuerst beauftragt, bleibt in der Regel auf den Kosten sitzen.',
          tone: 'caution',
        },
      },
    ],
    faq: [
      {
        q: 'Ist eine Wohnungsauflösung teurer als eine Haushaltsauflösung?',
        a: 'Nicht grundsätzlich. Bei einer Wohnungsauflösung wird oft weniger sortiert, weil Bewohner das Wichtige bereits mitgenommen haben. Dafür kommen die Anforderungen an die Übergabe hinzu, etwa Rückbau, Dübellöcher oder Reinigung. Welcher Teil überwiegt, zeigt erst die Einschätzung des konkreten Falls.',
      },
      {
        q: 'Ist eine Haushaltsauflösung teurer als eine Entrümpelung?',
        a: 'Bei gleichem Volumen in der Regel ja, weil der Sortieraufwand dazukommt. Der Unterschied liegt in der Arbeitszeit vor Ort, nicht im Abtransport. Wenn Sie selbst vorsortieren und nur noch abgeräumt werden muss, nähert sich der Preis dem einer Entrümpelung an.',
      },
      {
        q: 'Kann ich die Kosten aus dem Nachlass bezahlen?',
        a: 'Ja, Auflösungskosten gehören zu den Nachlassverbindlichkeiten und werden aus dem Nachlass beglichen, soweit dieser reicht. Für die Abwicklung brauchen Sie eine Rechnung mit einzeln ausgewiesenen Positionen. Bei einer Erbengemeinschaft sollten sich alle Beteiligten vorher über die Beauftragung einig sein.',
      },
      {
        q: 'Was ist mit Möbeln, die noch gut sind?',
        a: 'Was sich weitergeben lässt, rechnen wir an und weisen es auf der Rechnung aus. Realistisch betrifft das nur einen Teil des Hausrats. Wenn Ihnen einzelne Stücke wichtig sind, verkaufen oder verschenken Sie sie vor der Auflösung selbst, dafür erzielen Sie meist mehr als über die Anrechnung.',
      },
      {
        q: 'Wie lange im Voraus sollte ich anfragen?',
        a: 'Für eine Haushaltsauflösung planen Sie am besten zwei bis vier Wochen ein. Diese Zeit brauchen Sie ohnehin, um Unterlagen zu sichten und zu entscheiden, was bleiben soll. Wenn ein Übergabetermin drängt, sagen Sie das bei der ersten Anfrage, dann richten wir die Planung danach aus.',
      },
    ],
    related: ['was-kostet-eine-entruempelung-in-berlin', 'haushaltsaufloesung-nach-todesfall', 'checkliste-wohnungsuebergabe'],
    services: ['haushaltsaufloesung-berlin', 'nachlassaufloesung-berlin', 'wohnungsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-10-28',
  },

  /* ================================================================== */
  {
    slug: 'kosten-sperrmuellabholung-berlin',
    status: 'published',
    hub: 'kosten',
    h1: 'Was kostet eine Sperrmüllabholung in Berlin?',
    navLabel: 'Kosten Sperrmüll',
    metaTitle: 'Sperrmüll Berlin: Kosten, BSR-Abholung und private Abholung',
    metaDescription:
      'Sperrmüll in Berlin: BSR-Gebühren von 50 bis 100 Euro im Überblick, kostenloser Recyclinghof und private Abholung. Wann sich welcher Weg lohnt.',
    answer:
      'Für Sperrmüll in Berlin gibt es drei Wege: BSR-Abholung, Selbstanlieferung auf einem Recyclinghof oder private Abholung aus der Wohnung.\n\nDie BSR nimmt für Privathaushalte bis 5 Kubikmeter 100 Euro, mit längerem Vorlauf 50 Euro (Stand 2. Januar 2027). Ein privater Abholservice lohnt sich, wenn mehr zu tun ist als Abholen: ausräumen, mehrere Räume, gemischtes Material oder ein fester Übergabetermin.',
    teaser: 'BSR, Recyclinghof oder private Abholung: Was wann der sinnvollere Weg ist.',
    blocks: [
      {
        h: 'Die drei Wege im Vergleich',
        table: {
          caption: 'Sperrmüllentsorgung in Berlin',
          head: ['Weg', 'Kosten', 'Sie müssen', 'Sinnvoll wenn'],
          rows: [
            [
              'BSR-Abholung',
              '50, 96 oder 100 Euro pauschal, je nach Frist und Menge',
              'Möbel zerlegen oder Demontage dazubuchen, Termin buchen',
              'es nur um Sperrmüll geht und die Frist passt',
            ],
            [
              'Recyclinghof',
              'für Privathaushalte in bestimmtem Umfang kostenfrei',
              'selbst transportieren',
              'Sie ein passendes Fahrzeug haben',
            ],
            [
              'Private Abholung',
              'Festpreis nach Fotos',
              'zeigen, was weg soll',
              'auch ausgeräumt, sortiert oder besenrein übergeben werden soll',
            ],
          ],
        },
        p: [
          'Prüfen Sie beide Wege, bevor Sie beauftragen. Wenn die BSR für Ihre Situation passt, sagen wir Ihnen das auch.',
        ],
      },
      {
        h: 'Was kostet die Sperrmüllabholung bei der BSR?',
        table: {
          caption: 'BSR-Gebühren für Privathaushalte, geprüft am 2. Januar 2027',
          head: ['Gebühr', 'Abholung', 'Pauschale', 'Jeder weitere angefangene Kubikmeter'],
          rows: [
            ['Spargebühr', 'ab dem 16. Werktag', '50 Euro bis 5 Kubikmeter', '10 Euro'],
            ['Standardgebühr', 'in 6 bis 15 Werktagen', '100 Euro bis 5 Kubikmeter', '20 Euro'],
            ['Expressgebühr', 'innerhalb von 5 Werktagen', '96 Euro bis 2 Kubikmeter', '48 Euro'],
          ],
        },
        p: [
          'Die BSR holt nach eigenen Angaben aus jeder Etage ab. Die Möbel müssen zerlegt sein, eine Demontage kann dazugebucht werden. Bauabfälle, Autoreifen und Schadstoffe nimmt sie dabei nicht mit. Maßgeblich sind die aktuellen Angaben auf bsr.de.',
        ],
      },
      {
        h: 'Wann sich eine private Abholung wirklich lohnt',
        list: [
          'Wenn Schränke, Regale oder Kellerräume erst ausgeräumt und sortiert werden müssen',
          'Wenn ein Übergabetermin feststeht, der nicht in die Fristen der BSR passt',
          'Wenn verschiedene Materialarten zusammenkommen, die getrennt entsorgt werden müssen',
          'Wenn ein Möbelstück zerlegt werden muss, um durch die Tür zu passen',
          'Wenn Elektrogroßgeräte dabei sind, die stehend transportiert werden müssen',
          'Wenn die Menge zu groß für den eigenen Pkw, aber zu klein für einen Container ist',
        ],
      },
      {
        h: 'Was den Preis einer privaten Abholung bestimmt',
        steps: [
          {
            title: 'Mindestpauschale',
            text: 'Anfahrt, Fahrzeug und zwei Personen fallen auch für ein einzelnes Sofa an. Deshalb gibt es eine Untergrenze, unterhalb derer eine Abholung nicht wirtschaftlich ist.',
          },
          {
            title: 'Menge über der Pauschale',
            text: 'Darüber wird nach Volumen gerechnet. Mehrere Stücke in einem Termin sind pro Stück deutlich günstiger als einzelne Fahrten.',
          },
          {
            title: 'Etage und Aufzug',
            text: 'Der Unterschied zwischen Erdgeschoss und viertem Stock ohne Aufzug ist bei einem Kleiderschrank erheblich.',
          },
          {
            title: 'Demontage',
            text: 'Wenn ein Stück zerlegt werden muss, kommt Arbeitszeit dazu. Bei Schrankwänden und Boxspringbetten ist das die Regel.',
          },
          {
            title: 'Terminbindung',
            text: 'Ein flexibler Zeitraum lässt sich mit anderen Fahrten in Ihrer Gegend kombinieren und ist günstiger als ein fester Wunschtermin.',
          },
        ],
      },
      {
        h: 'Was nicht in den Sperrmüll darf',
        list: [
          'Farben, Lacke, Lösungsmittel und Altöl gehören zur Schadstoffsammlung',
          'Autobatterien und Reifen nimmt der Handel oder ein Recyclinghof',
          'Asbesthaltige Platten dürfen nur zugelassene Fachbetriebe entsorgen',
          'Medikamente gehören in die Apotheke oder den Restmüll, nicht in den Sperrmüll',
          'Elektrogeräte werden getrennt gesammelt, nicht mit dem Sperrmüll',
          'Bauschutt in größeren Mengen braucht einen eigenen Container',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist die BSR-Abholung immer günstiger?',
        a: 'In den Gebühren ja, in der Gesamtrechnung nicht immer. Wenn Sie das Stück nicht selbst nach unten tragen können, brauchen Sie Hilfe, und die kostet ebenfalls. Wenn ein Übergabetermin drängt, kann die Wartezeit auf einen Termin teurer werden als die Abholung. Prüfen Sie beides für Ihre Situation.',
      },
      {
        q: 'Nehmen Sie einzelne Möbelstücke mit?',
        a: 'Ja, dafür gilt eine Mindestpauschale, weil Anfahrt und Personal auch für ein einzelnes Sofa anfallen. Wenn Sie beim Termin flexibel sind, kombinieren wir die Abholung mit einer anderen Fahrt in Ihrer Gegend, das ist günstiger als ein fester Wunschtermin.',
      },
      {
        q: 'Was kostet die Entsorgung einer Matratze?',
        a: 'Matratzen werden getrennt entsorgt und nach Stück berechnet. Sie sind sperrig, lassen sich nicht gut stapeln und gehen über einen eigenen Entsorgungsweg. Bei einer Abholung zusammen mit anderen Möbeln fällt der Aufwand kaum ins Gewicht, als Einzelabholung greift die Mindestpauschale.',
      },
    ],
    related: ['sperrmuell-moebel-entsorgen-berlin', 'was-kostet-eine-entruempelung-in-berlin'],
    services: ['sperrmuellabholung-berlin', 'kellerentruempelung-berlin'],
    published: '2026-07-29',
    updated: '2027-01-02',
  },

  /* ================================================================== */
  {
    slug: 'kosten-seniorenumzug-berlin',
    status: 'published',
    hub: 'kosten',
    h1: 'Was kostet ein Seniorenumzug in Berlin?',
    navLabel: 'Kosten Seniorenumzug',
    metaTitle: 'Kosten Seniorenumzug Berlin: Umfang, Zuschüsse, Reihenfolge',
    metaDescription:
      'Was einen Seniorenumzug in Berlin teurer oder günstiger macht, wann Pflegekasse oder Sozialamt beteiligt sein können und welche Reihenfolge Sie einhalten müssen.',
    answer:
      'Die Kosten eines Seniorenumzugs hängen vor allem davon ab, wie viel mitkommt und ob zusätzlich eingerichtet oder die alte Wohnung aufgelöst wird.\n\nEine Beteiligung von Pflegekasse oder Sozialamt ist im Einzelfall möglich. Der Antrag muss jedoch vor der Beauftragung gestellt und bewilligt werden.',
    teaser: 'Was den Preis bestimmt und in welcher Reihenfolge Sie bei Kostenträgern vorgehen müssen.',
    blocks: [
      {
        h: 'Drei typische Fälle mit sehr unterschiedlichem Aufwand',
        steps: [
          {
            title: 'Umzug ins Pflegeheim',
            text: 'Meist nur ein Zimmer: Bett, Schrank, Sessel, persönliche Dinge. Der reine Transport ist klein. Zeit kostet das Einrichten vor Ort und die anschließende Auflösung der alten Wohnung. Die Mietwohnung läuft bis zum Ende der Kündigungsfrist weiter – was dabei gilt, steht unter [Wohnung kündigen bei Umzug ins Pflegeheim](/ratgeber/wohnung-kuendigen-pflegeheim/).',
          },
          {
            title: 'Umzug ins betreute Wohnen',
            text: 'Eine kleinere, vollständige Wohnung. Vergleichbar mit einem normalen Umzug, aber mit mehr Absprache darüber, was mitkommt und was nicht.',
          },
          {
            title: 'Umzug in eine kleinere Mietwohnung',
            text: 'Der aufwendigste Fall, weil in der Regel etwa die Hälfte des Hausrats bleibt und getrennt entsorgt oder verwertet werden muss.',
          },
        ],
      },
      {
        h: 'Was den Preis nach oben treibt',
        list: [
          'Wenn erst am Umzugstag entschieden wird, was mitkommt. Das kostet Arbeitszeit für das ganze Team.',
          'Etagen ohne Aufzug an einer oder beiden Adressen.',
          'Sehr große alte Möbel, die im neuen Zuhause keinen Platz finden und trotzdem transportiert werden.',
          'Ein enges Zeitfenster für den Einzug ins Heim, weil dann parallel gearbeitet werden muss.',
        ],
      },
      {
        h: 'Was den Preis senkt',
        list: [
          'Vor dem Termin gemeinsam festlegen, was mitkommt, und die Stücke markieren.',
          'Umzug und Wohnungsauflösung als einen Auftrag planen: Fahrten und Team lassen sich zusammenlegen.',
          'Einen Termin unter der Woche und nicht zum Monatswechsel wählen.',
          'Kleidung und Kleinteile vorher in beschriftete Kartons packen, wenn das möglich ist.',
        ],
      },
      {
        h: 'Pflegekasse, Sozialamt, Jobcenter: die Reihenfolge entscheidet',
        p: [
          'Wenn ein Kostenträger beteiligt sein soll, gilt in aller Regel: erst Antrag, dann Bewilligung, dann Beauftragung. Wer diese Reihenfolge umdreht, bekommt die Kosten häufig nicht erstattet, auch wenn die Voraussetzungen sonst vorgelegen hätten.',
          'Was Sie dafür brauchen, ist meist ein Kostenvoranschlag in prüffähiger Form, teils mehrere Vergleichsangebote. Wir erstellen den Kostenvoranschlag so, dass er bei der jeweiligen Stelle eingereicht werden kann, und helfen beim Zusammenstellen der Unterlagen.',
          'Was wir nicht tun: eine Kostenübernahme zusagen. Darüber entscheidet ausschließlich die zuständige Stelle nach Prüfung Ihres Einzelfalls.',
        ],
        note: {
          title: 'Fristen im Blick behalten',
          text: 'Bearbeitungszeiten bei Kostenträgern können mehrere Wochen betragen. Wenn ein Heimplatz zu einem festen Datum frei wird, stellen Sie den Antrag so früh wie möglich.',
          tone: 'caution',
        },
      },
    ],
    faq: [
      {
        q: 'Zahlt die Pflegekasse den Umzug ins Heim?',
        a: 'Die Pflegeversicherung kennt Zuschüsse für wohnumfeldverbessernde Maßnahmen, die je nach Situation auch einen pflegebedingten Umzug betreffen können. Ob das in Ihrem Fall greift, hängt vom Einzelfall ab und entscheidet die Kasse. Wichtig ist die Antragstellung vor der Beauftragung. Wir liefern den Kostenvoranschlag dafür.',
      },
      {
        q: 'Brauche ich mehrere Angebote?',
        a: 'Wenn ein Kostenträger beteiligt ist, verlangen viele Stellen zwei oder drei Vergleichsangebote. Fragen Sie bei der zuständigen Stelle nach, wie viele nötig sind und in welcher Form sie eingereicht werden müssen, bevor Sie die Angebote einholen.',
      },
      {
        q: 'Können Sie die alte Wohnung gleich mit auflösen?',
        a: 'Ja, und in einem Auftrag geplant ist es meist günstiger, weil Fahrten und Team zusammengelegt werden können. Wir empfehlen, ein paar Tage zwischen Umzug und Räumung zu lassen. Erfahrungsgemäß fällt in den ersten Tagen im neuen Zuhause auf, dass noch etwas fehlt.',
      },
    ],
    related: ['wohnung-kuendigen-pflegeheim', 'umzugskosten-jobcenter-berlin', 'kosten-haushaltsaufloesung-berlin'],
    services: ['seniorenumzug-berlin', 'umzug-berlin', 'haushaltsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-07-29',
  },

  /* =========================== RATGEBER ============================= */
  {
    slug: 'welche-fotos-fuer-ein-angebot',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Welche Fotos brauchen wir für ein Angebot?',
    navLabel: 'Die richtigen Fotos',
    metaTitle: 'Welche Fotos brauchen wir für ein Angebot? Anleitung',
    metaDescription:
      'Anleitung für Fotos, mit denen sich eine Entrümpelung oder ein Umzug zuverlässig einschätzen lässt. Was fotografiert werden muss und was oft vergessen wird.',
    answer:
      'Für eine belastbare Einschätzung brauchen wir Übersichtsfotos aller Räume, geöffnete Schränke, Nebenräume, Treppenhaus und die Straße vor dem Haus.\n\nZwölf gute Fotos genügen meistens. Zeigen Sie auch Keller, Dachboden oder Balkon: Fehlen diese Bereiche, können Aufwand und Preis am Einsatztag von der ersten Einschätzung abweichen.',
    teaser: 'Zwölf Fotos genügen. Diese zwölf sollten es sein.',
    blocks: [
      {
        "h": "Welche Fotos helfen bei Montage und Innenausbau?",
        "p": [
          "Für die [Möbelmontage](/leistungen/moebelmontage-berlin/) helfen Modellbezeichnung, Paketetiketten, Beschläge und ein Foto des geplanten Aufstellorts. Beim [Trockenbau](/leistungen/trockenbau-berlin/) werden Raumübersicht, Maße, Anschlüsse und spätere Befestigungspunkte benötigt. Persönliche Dokumente und unnötige Personenaufnahmen sollten auf den Bildern nicht zu sehen sein.",
          "Für [Malerarbeiten](/leistungen/malerarbeiten-berlin/) und [Tapezieren](/leistungen/tapezieren-berlin/) zeigen Sie die vorhandene Wandoberfläche und erkennbare Schäden zusätzlich zur gesamten Fläche. Malerarbeiten führen wir selbst aus, Tapezierarbeiten führen wir ebenfalls selbst aus. Fotos ersetzen keine notwendige Prüfung des Untergrunds."
        ]
      },
      {
        h: 'Die Foto-Checkliste',
        steps: [
          {
            title: 'Ein Übersichtsfoto pro Raum',
            text: 'Von der Tür aus, mit Blick in den Raum. Wichtig ist, dass der ganze Raum drauf ist, nicht ein Detail. Bei großen Räumen zwei Aufnahmen aus gegenüberliegenden Ecken.',
          },
          {
            title: 'Volle Schränke geöffnet',
            text: 'Ein Kleiderschrank sieht von außen aus wie ein Kleiderschrank. Ob er voll oder leer ist, macht mehrere Kubikmeter Unterschied. Türen auf, ein Foto pro Schrank.',
          },
          {
            title: 'Keller, Dachboden, Balkon',
            text: 'Der häufigste Grund, warum eine Einschätzung nicht mehr stimmt. Auch wenn es dort dunkel und unordentlich ist: fotografieren Sie es.',
          },
          {
            title: 'Das Treppenhaus',
            text: 'Ein Foto vom Treppenhaus aus dem Stockwerk der Wohnung nach unten. Wir sehen daran Breite, Wendelung und ob ein Aufzug vorhanden ist.',
          },
          {
            title: 'Der Hauseingang',
            text: 'Zeigt, wie breit die Tür ist und ob Stufen zu überwinden sind.',
          },
          {
            title: 'Die Straße vor dem Haus',
            text: 'Ein Foto aus dem Fenster oder von der gegenüberliegenden Straßenseite. Daran beurteilen wir, ob eine Halteverbotszone nötig ist und wie weit das Fahrzeug entfernt stehen muss.',
          },
        ],
      },
      {
        h: 'Was zusätzlich hilft',
        list: [
          'Ein Foto von allem, was besonders schwer oder sperrig ist: Klavier, Tresor, großes Aquarium, Werkbank',
          'Ein Foto der Einbauküche, wenn sie ausgebaut werden soll',
          'Ein Foto vom Bodenbelag, wenn Teppich aufgenommen werden soll',
          'Bei Häusern zusätzlich Garage, Schuppen, Gartenhaus und Garten',
          'Für eine [Büroauflösung](/leistungen/bueroaufloesung-berlin/): Raumübersichten, Möblierung, Lastenaufzug und Anlieferzone; keine lesbaren Akten oder Bildschirme fotografieren',
        ],
      },
      {
        h: 'Wie Sie fotografieren sollten',
        list: [
          'Licht anmachen, auch tagsüber. Dunkle Fotos verschlucken die Hälfte.',
          'Nicht aufräumen vorher. Wir müssen den echten Zustand sehen, nicht den aufgeräumten.',
          'Quer statt hoch fotografieren, dann passt mehr ins Bild.',
          'Nichts schönfärben. Eine zu niedrige Einschätzung hilft niemandem, sie führt nur zu Nachträgen.',
          'Nummerieren oder benennen Sie die Fotos nach Raum, wenn es viele sind.',
        ],
        note: {
          title: 'Was mit Ihren Fotos passiert',
          text: 'Fotos aus Wohnungen sind sensibel. Sie werden ausschließlich für die Einschätzung Ihrer Anfrage verwendet, nicht veröffentlicht und nach der Bearbeitung gelöscht. Näheres steht in der Datenschutzerklärung.',
          tone: 'info',
        },
      },
      {
        h: 'Wann Fotos nicht ausreichen',
        p: [
          'Bei einer kompletten Haushaltsauflösung, bei Häusern mit Grundstück und bei stark zugestellten Wohnungen empfehlen wir eine Besichtigung. Fotos zeigen solche Objekte erfahrungsgemäß deutlich harmloser, als sie sind. Was bei stark zugestellten Räumen anders geplant wird, steht unter [Messiwohnung räumen](/leistungen/messiwohnung-raeumen/).',
          'Eine Besichtigung kostet Sie nichts und dauert je nach Objekt zwanzig bis sechzig Minuten. Sie führt zu einer Zahl, auf die Sie sich verlassen können.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wie viele Fotos brauchen Sie?',
        a: 'Für eine normale Wohnung reichen zehn bis fünfzehn Fotos. Wichtiger als die Anzahl ist die Vollständigkeit: jeder Raum, jeder Nebenraum, das Treppenhaus und die Straße. Ein einzelnes Foto vom Wohnzimmer reicht für keine Einschätzung.',
      },
      {
        q: 'Kann ich die Fotos per WhatsApp schicken?',
        a: 'Ja, das ist der einfachste Weg und für die meisten Menschen schneller als ein Formular. Über das Anfrageformular können Sie die Fotos ebenfalls direkt hochladen, dann kommen die Angaben zu Etage, Aufzug und Termin gleich mit an.',
      },
      {
        q: 'Was, wenn ich keine Fotos machen kann?',
        a: 'Dann vereinbaren wir eine Besichtigung. Wenn Sie nicht vor Ort sind, kann auch eine Nachbarin, eine Angehörige oder die Hausverwaltung aufschließen. Sagen Sie uns, was am einfachsten für Sie ist.',
      },
    ],
    related: ['entruempelung-vorbereiten', 'was-kostet-eine-entruempelung-in-berlin'],
    services: ['entruempelung-berlin', 'haushaltsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-10-22',
  },

  /* ================================================================== */
  {
    slug: 'entruempelung-vorbereiten',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Eine Entrümpelung richtig vorbereiten',
    navLabel: 'Entrümpelung vorbereiten',
    metaTitle: 'Entrümpelung vorbereiten: Checkliste für den Einsatztag',
    metaDescription:
      'Was Sie vor einer Entrümpelung erledigen sollten: markieren, sichern, Zugang klären, Halteverbot beantragen. Damit am Einsatztag nichts schiefgeht.',
    answer:
      'Vor einer Entrümpelung sollten Sie drei Dinge klären: Was bleibt, wer aufschließt und wo das Fahrzeug stehen kann.\n\nMarkieren Sie Gegenstände, die nicht mitgehen, und sichern Sie Dokumente, Schlüssel und Wertsachen selbst. Angaben zu Etage, Aufzug und Halteposition verhindern die meisten Überraschungen am Einsatztag.',
    teaser: 'Drei Dinge klären, dann läuft der Einsatztag ohne Überraschungen.',
    blocks: [
      {
        "h": "Den passenden Umfang vor dem Sortieren festlegen",
        "p": [
          "Bei einer [Messiwohnungs-Räumung](/leistungen/messiwohnung-raeumen/) sollten Zugang, stark zugestellte Bereiche und erkennbare Auffälligkeiten zuerst abgestimmt werden. Niemand muss für eine Anfrage allein schwere oder unbekannte Materialien bewegen.",
          "Für den Wechsel ins betreute Wohnen werden die mitgenommenen Möbel im [Seniorenumzug](/leistungen/seniorenumzug-berlin/) vor der Räumung festgelegt. Bei betrieblichen Räumen trennt die [Büroauflösung](/leistungen/bueroaufloesung-berlin/) Möbel und Inventar von Akten sowie Datenträgern."
        ]
      },
      {
        h: 'Zwei Wochen vorher',
        list: [
          'Termin bestätigen und den Übergabetermin der Wohnung gegenprüfen',
          'Halteverbotszone beantragen, falls nötig. Kurzfristige Genehmigungen sind teurer.',
          'Klären, ob Nebenräume dazugehören: Keller, Dachboden, Balkon, Garage',
          'Mit dem Vermieter klären, ob Einbauküche, Teppichboden oder Lampen bleiben sollen',
          'Wenn Nachbarn betroffen sind, kurz Bescheid geben. Das erspart Diskussionen im Treppenhaus.',
        ],
      },
      {
        h: 'Eine Woche vorher',
        list: [
          'Dokumente, Ausweise, Verträge und Fotoalben zusammensuchen und an einen sicheren Ort bringen',
          'Wertsachen, Schmuck und Bargeld selbst sichern. Nicht in Schubladen liegen lassen.',
          'Alles, was bleiben soll, in einen Raum stellen oder deutlich markieren',
          'Medikamente und persönliche Pflegemittel gesondert wegräumen',
          'Digitale Geräte prüfen: alte Handys, Festplatten und Laptops enthalten Daten',
        ],
        note: {
          title: 'Markieren, nicht mündlich absprechen',
          text: 'Ein Zettel auf dem Schrank ist zuverlässiger als ein Satz am Telefon. Am Einsatztag arbeiten mehrere Personen parallel, und nicht jede war beim Gespräch dabei.',
          tone: 'info',
        },
      },
      {
        h: 'Am Tag davor',
        list: [
          'Zugang klären: Wer schließt auf, wo liegt der Schlüssel, wer nimmt am Ende ab?',
          'Halteverbotsschilder prüfen. Stehen sie? Ist der Bereich frei?',
          'Kühlschrank abtauen, wenn er mitgeht',
          'Wasser und Strom müssen am Einsatztag noch an sein, jedenfalls das Licht',
          'Telefon erreichbar halten, falls unterwegs Rückfragen kommen',
        ],
      },
      {
        h: 'Am Einsatztag',
        p: [
          'Nehmen Sie sich am Anfang zwanzig Minuten Zeit, um durch die Räume zu gehen und zu zeigen, was bleibt und was mitgeht. Diese zwanzig Minuten sparen erfahrungsgemäß mehr Zeit, als sie kosten.',
          'Danach müssen Sie nicht dabeibleiben. Wichtig ist nur, dass Sie erreichbar sind und zur Abnahme wieder da sind oder jemanden benennen, der das übernimmt.',
        ],
      },
      {
        h: 'Was Sie nicht vorbereiten müssen',
        list: [
          'Möbel zerlegen. Das machen wir und wir machen es schneller.',
          'Sachen nach unten tragen. Das ist Teil des Auftrags.',
          'Sortieren nach Materialart. Getrennt wird beim Verladen.',
          'Putzen. Besenrein übernehmen wir, wenn es beauftragt ist.',
        ],
      },
    ],
    faq: [
      {
        q: 'Muss ich vorher aufräumen?',
        a: 'Nein. Für die Fotos sollten Sie sogar ausdrücklich nicht aufräumen, damit die Einschätzung stimmt. Was Sie tun sollten: alles markieren oder wegstellen, was nicht mitgehen darf, und persönliche Wertsachen selbst sichern.',
      },
      {
        q: 'Wie lange dauert eine Entrümpelung?',
        a: 'Ein Keller oder ein einzelner Raum ist oft in wenigen Stunden erledigt. Eine Zweizimmerwohnung dauert meist einen Tag, größere Wohnungen mit Nebenräumen ein bis drei Tage. Nach Fotos oder Besichtigung sagen wir Ihnen konkret, mit welchem Zeitfenster Sie rechnen sollten.',
      },
      {
        q: 'Kann ich Möbel behalten, die ich später abholen möchte?',
        a: 'Ja, aber stellen Sie sie zusammen und markieren Sie sie deutlich. Am besten in einen Raum, dessen Tür wir geschlossen lassen. Wenn Stücke über die Wohnung verteilt sind und nur mündlich benannt wurden, geht erfahrungsgemäß etwas schief.',
      },
    ],
    related: ['welche-fotos-fuer-ein-angebot', 'checkliste-wohnungsuebergabe', 'was-kostet-eine-entruempelung-in-berlin'],
    services: ['entruempelung-berlin', 'kellerentruempelung-berlin', 'haushaltsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-10-21',
  },

  /* ================================================================== */
  {
    slug: 'checkliste-wohnungsuebergabe',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Checkliste für die Wohnungsübergabe',
    navLabel: 'Wohnungsübergabe',
    metaTitle: 'Wohnungsübergabe Checkliste: was vorher erledigt sein muss',
    metaDescription:
      'Checkliste für die Wohnungsübergabe in Berlin: Zählerstände, Schlüssel, Protokoll, besenrein und was Vermieter verlangen dürfen und was nicht.',
    answer:
      'Vor der Wohnungsübergabe sollte die Wohnung geräumt und besenrein sein. Lesen Sie alle Zählerstände ab, sammeln Sie sämtliche Schlüssel und dokumentieren Sie vorhandene Mängel.\n\nBestehen Sie auf einem schriftlichen Übergabeprotokoll mit Datum, Zählerständen und Schlüsselanzahl. Prüfen Sie alles vor der Unterschrift und fotografieren Sie den Zustand jedes Raums.',
    teaser: 'Zählerstände, Schlüssel, Protokoll: was am Übergabetag erledigt sein muss.',
    blocks: [
      {
        "h": "Räumung, Wohnwechsel und Ausbau getrennt aufnehmen",
        "p": [
          "Eine [Nachlassauflösung](/leistungen/nachlassaufloesung-berlin/) beginnt mit der Zuordnung von Unterlagen, Erinnerungsstücken und weiterzugebendem Hausrat. Bei einem [Seniorenumzug](/leistungen/seniorenumzug-berlin/) muss vor der Übergabe klar sein, welche Möbel am neuen Wohnort gebraucht und aufgebaut werden.",
          "Bei stark zugestellten Räumen wird der Umfang über [Messiwohnung räumen](/leistungen/messiwohnung-raeumen/) gesondert abgestimmt. Weitere Bau- oder Oberflächenarbeiten sind eigene Leistungspositionen und gehören ausdrücklich in die Vereinbarung. Sollen Wände vor der Übergabe gestrichen oder neu tapeziert werden, werden [Malerarbeiten](/leistungen/malerarbeiten-berlin/) von uns selbst ausgeführt und [Tapezieren](/leistungen/tapezieren-berlin/) ebenfalls von uns ausgeführt. Wiederkehrende Objektübergaben finden [Hausverwaltungen und Immobilienpartner](/hausverwaltungen-immobilienpartner/) im Ablauf für Verwaltungen."
        ]
      },
      {
        h: 'Vor dem Übergabetermin',
        list: [
          'Wohnung vollständig geräumt, einschließlich Keller, Dachboden, Balkon und Garage',
          'Besenrein: gefegt, grober Schmutz entfernt',
          'Dübel entfernt und Löcher verschlossen, sofern geschuldet',
          'Lampen abgenommen und Deckenauslässe gesichert',
          'Alle Schlüssel gesammelt: Wohnung, Haustür, Briefkasten, Keller, Garage, Fahrradraum',
          'Nachsendeauftrag bei der Post eingerichtet',
          'Strom, Gas, Wasser, Internet und Rundfunkbeitrag ummelden oder kündigen',
        ],
      },
      {
        h: 'Am Übergabetag',
        steps: [
          {
            title: 'Zählerstände ablesen',
            text: 'Strom, Gas, Wasser, Warmwasser und Heizung. Fotografieren Sie jeden Zähler mit sichtbarer Zählernummer. Das ist Ihr Beweis, falls später abweichende Werte auftauchen.',
          },
          {
            title: 'Gemeinsam durch alle Räume gehen',
            text: 'Mit dem Vermieter oder der Hausverwaltung. Jeden Raum ansehen, auch Nebenräume. Nichts unter Zeitdruck abhaken.',
          },
          {
            title: 'Mängel eintragen lassen',
            text: 'Alles, was der Vermieter beanstandet, gehört ins Protokoll. Ebenso alles, was Sie beanstanden, etwa vorhandene Schäden, die nicht von Ihnen stammen.',
          },
          {
            title: 'Schlüssel zählen und eintragen',
            text: 'Die Anzahl jedes Schlüsseltyps gehört ins Protokoll. Fehlende Schlüssel können teuer werden, wenn eine Schließanlage getauscht werden muss.',
          },
          {
            title: 'Protokoll prüfen und unterschreiben',
            text: 'Lesen Sie es vollständig, auch wenn es unangenehm ist, jemanden warten zu lassen. Lassen Sie sich eine unterschriebene Kopie geben oder fotografieren Sie das Protokoll.',
          },
          {
            title: 'Fotos machen',
            text: 'Jeder Raum leer, Böden, Wände, Fenster, Sanitär. Datum ist auf dem Foto ohnehin gespeichert.',
          },
        ],
      },
      {
        h: 'Was Vermieter verlangen dürfen und was nicht',
        p: [
          'Sie schulden die Rückgabe in vertragsgemäßem Zustand. Normale Abnutzung durch vertragsgemäßen Gebrauch ist damit abgegolten, dafür zahlen Sie Miete. Abgelaufene Teppichböden, vergilbte Tapeten und Gebrauchsspuren am Parkett fallen in der Regel darunter.',
          'Ob Schönheitsreparaturen geschuldet sind, hängt vom Mietvertrag ab. Viele ältere Klauseln sind unwirksam, insbesondere starre Fristenpläne und Klauseln, die eine Renovierung unabhängig vom tatsächlichen Zustand verlangen. Auch wer eine unrenovierte Wohnung übernommen hat, schuldet oft keine Endrenovierung.',
          'Diese Seite ersetzt keine Rechtsberatung. Wenn im Übergabeprotokoll erhebliche Forderungen stehen, lassen Sie den Mietvertrag prüfen, bevor Sie zahlen oder Arbeiten beauftragen. Mietervereine und Fachanwältinnen für Mietrecht helfen dabei.',
        ],
        note: {
          title: 'Nicht unter Druck unterschreiben',
          text: 'Wenn Sie sich bei einem Punkt im Protokoll unsicher sind, lassen Sie eintragen, dass Sie ihn nicht anerkennen. Unterschreiben Sie nicht pauschal, um den Termin zu beenden.',
          tone: 'caution',
        },
      },
      {
        h: 'Was besenrein wirklich bedeutet',
        p: [
          'Besenrein heißt: leer, gefegt, grober Schmutz entfernt. Es heißt nicht: geputzt, Fenster gewischt, Bad desinfiziert, Küche entfettet.',
          'Wenn Ihr Vermieter mehr erwartet, klären Sie das vor der Übergabe. Eine Endreinigung ist eine eigene Leistung und wird gesondert beauftragt. Sagen Sie uns bei der Anfrage, was verlangt wird, dann planen wir es ein.',
        ],
      },
    ],
    faq: [
      {
        q: 'Was passiert, wenn ein Schlüssel fehlt?',
        a: 'Bei einer normalen Schließung wird ein Ersatzschlüssel nachgemacht. Kritisch wird es bei einer zertifizierten Schließanlage: Dann kann der Vermieter unter Umständen den Austausch der gesamten Anlage verlangen, was erheblich teurer ist. Suchen Sie fehlende Schlüssel vor dem Termin und melden Sie einen Verlust frühzeitig.',
      },
      {
        q: 'Muss ich die Wohnung streichen?',
        a: 'Das hängt vom Mietvertrag und dessen Wirksamkeit ab. Viele Klauseln zu Schönheitsreparaturen sind unwirksam, besonders bei unrenoviert übernommenen Wohnungen und starren Fristenplänen. Lassen Sie den Vertrag prüfen, bevor Sie Malerarbeiten beauftragen. Ein Mieterverein kann das kostengünstig beurteilen.',
      },
      {
        q: 'Kann jemand anderes die Übergabe für mich machen?',
        a: 'Ja, mit schriftlicher Vollmacht. Das ist üblich, wenn Sie nicht in Berlin sind. Wir übernehmen die Übergabe nach Absprache, dokumentieren den Zustand mit Fotos und leiten Ihnen das Protokoll und die Schlüsselzahl weiter.',
      },
      {
        q: 'Wann bekomme ich die Kaution zurück?',
        a: 'Der Vermieter darf die Kaution eine angemessene Zeit einbehalten, um offene Forderungen zu prüfen, insbesondere die Betriebskostenabrechnung. Ein Teil wird oft bis zur nächsten Abrechnung zurückgehalten. Feste Fristen gibt es nicht, mehrere Monate sind aber üblich und meist zulässig.',
      },
    ],
    related: ['wohnungsaufloesung-checkliste-pdf', 'entruempelung-vorbereiten', 'kosten-haushaltsaufloesung-berlin'],
    services: ['wohnungsaufloesung-berlin', 'umzug-berlin', 'haushaltsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-10-21',
  },

  /* ================================================================== */
  {
    slug: 'haushaltsaufloesung-nach-todesfall',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Haushaltsauflösung nach einem Todesfall',
    navLabel: 'Nach einem Todesfall',
    metaTitle: 'Haushaltsauflösung nach Todesfall: Reihenfolge und Fristen',
    metaDescription:
      'Was nach einem Todesfall in welcher Reihenfolge zu tun ist, bevor die Wohnung aufgelöst wird: Erbschaft, Mietvertrag, Fristen und Unterlagen.',
    answer:
      'Nach einem Todesfall sollte die Wohnung erst geräumt werden, wenn geklärt ist, wer verfügungsberechtigt ist und wie mit dem Erbe umgegangen wird.\n\nDer Mietvertrag läuft zunächst weiter. Sichten Sie zuerst die Unterlagen, klären Sie danach die Kündigung und planen Sie die Haushaltsauflösung rückwärts vom Übergabetermin.',
    teaser: 'Was zuerst zu klären ist, bevor die Wohnung geräumt wird.',
    blocks: [
      {
        h: 'Die richtige Reihenfolge',
        steps: [
          {
            title: 'Unterlagen sichten',
            text: 'Bevor irgendetwas bewegt wird: Verträge, Versicherungen, Bankunterlagen, Testament, Mietvertrag. Diese Papiere brauchen Sie für alle weiteren Schritte, und sie sind in einer geräumten Wohnung nicht mehr auffindbar.',
          },
          {
            title: 'Erbschaft klären',
            text: 'Wer erbt, und wird das Erbe angenommen? Die Ausschlagungsfrist beträgt in der Regel sechs Wochen ab Kenntnis. Wer die Wohnung vorher räumt und Gegenstände an sich nimmt, kann das Erbe faktisch angenommen haben. Bei Zweifeln an der Werthaltigkeit des Nachlasses zuerst rechtlich beraten lassen.',
          },
          {
            title: 'Mietvertrag beenden',
            text: 'Das Mietverhältnis endet nicht mit dem Tod. Es geht auf die Erben über. In der Regel besteht ein Sonderkündigungsrecht mit gesetzlicher Frist. Fristen und ein Musterschreiben stehen im Ratgeber [Mietvertrag nach einem Todesfall kündigen](/ratgeber/mietvertrag-kuendigen-todesfall/).',
          },
          {
            title: 'Übergabetermin abstimmen',
            text: 'Erst wenn das Ende des Mietverhältnisses feststeht, können Sie rückwärts planen. Zwischen Räumung und Übergabe sollten einige Tage Puffer liegen.',
          },
          {
            title: 'Räumung beauftragen',
            text: 'Jetzt, nicht früher. Ein seriöser Betrieb wird Sie ohnehin fragen, ob die Erbfolge geklärt ist. Wie Räumung, gesicherte Unterlagen und Übergabe abgestimmt werden können, erfahren Sie unter [Nachlassauflösung in Berlin](/leistungen/nachlassaufloesung-berlin/).',
          },
        ],
        note: {
          title: 'Wichtiger Hinweis',
          text: 'Dies ist eine praktische Orientierung, keine Rechtsberatung. Bei Unsicherheiten zur Erbschaft, zur Haftung für Nachlassverbindlichkeiten oder zur Ausschlagung wenden Sie sich an eine Fachanwältin oder einen Fachanwalt für Erbrecht oder an das Nachlassgericht.',
          tone: 'caution',
        },
      },
      {
        h: 'Was Sie in der Wohnung suchen sollten',
        list: [
          'Testament oder Erbvertrag, auch handschriftliche Notizen',
          'Mietvertrag mit allen Nachträgen',
          'Versicherungspolicen, besonders Sterbegeld-, Lebens- und Hausratversicherung',
          'Renten- und Sozialversicherungsunterlagen',
          'Kontoauszüge und Bankunterlagen, Zugangsdaten',
          'Verträge über Strom, Gas, Telefon, Zeitungsabos, Mitgliedschaften',
          'Grabnutzungsrecht und Unterlagen zu einer Bestattungsvorsorge',
          'Schlüssel, auch für Bankschließfächer',
        ],
      },
      {
        h: 'Wenn Sie nicht in Berlin wohnen',
        p: [
          'Ein großer Teil der Nachlassauflösungen wird von Angehörigen beauftragt, die weit entfernt wohnen. Das ist gut machbar, wenn drei Dinge geklärt sind: Wer hat einen Schlüssel, wer darf beauftragen und wie werden Entscheidungen dokumentiert.',
          'Praktisch bewährt hat sich: eine Besichtigung mit Fotoprotokoll, eine schriftliche Absprache darüber, was gesichert wird, und eine Fotodokumentation der Fundstücke, bevor endgültig entschieden wird. Die Übergabe an den Vermieter können wir mit Vollmacht übernehmen.',
          'Umgekehrt geht es auch: Sie leben in Berlin, das Elternhaus steht in einem anderen Bundesland. Wie eine [Auflösung über 120 Kilometer Entfernung](/leistungen/haushaltsaufloesung-ueberregional/) abläuft, steht auf der Leistungsseite.',
        ],
      },
      {
        h: 'Wenn der Nachlass überschuldet ist',
        p: [
          'Wenn absehbar ist, dass die Schulden das Vermögen übersteigen, sollten Sie keine Räumung beauftragen, bevor die erbrechtliche Lage geklärt ist. Sonst kann es passieren, dass Sie die Kosten privat tragen.',
          'In solchen Fällen kommen eine Erbausschlagung, eine Nachlassverwaltung oder ein Nachlassinsolvenzverfahren in Betracht. Die Wohnungsräumung wird dann von der zuständigen Stelle veranlasst, nicht von Ihnen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Darf ich die Wohnung räumen, bevor der Erbschein da ist?',
        a: 'Wenn klar ist, dass Sie erben und Sie das Erbe annehmen wollen, können Sie handeln. Solange Sie über eine Ausschlagung nachdenken, sollten Sie nichts aus der Wohnung entfernen, weil das als Annahme des Erbes gewertet werden kann. Bei Unsicherheit erst beraten lassen.',
      },
      {
        q: 'Wer zahlt die Auflösung?',
        a: 'Die Kosten sind Nachlassverbindlichkeiten und werden aus dem Nachlass beglichen, soweit dieser reicht. Bei einer Erbengemeinschaft sollten sich alle Beteiligten vorher über die Beauftragung einigen. Für die Abrechnung stellen wir eine Rechnung mit einzeln ausgewiesenen Positionen aus.',
      },
      {
        q: 'Wie schnell muss die Wohnung geräumt sein?',
        a: 'Maßgeblich ist das Ende des Mietverhältnisses nach der Sonderkündigung. Bis dahin läuft die Miete weiter, das ist der eigentliche Zeitdruck. Sprechen Sie mit dem Vermieter, viele zeigen sich bei einer Verlängerung um wenige Wochen entgegenkommend, wenn Sie früh das Gespräch suchen.',
      },
      {
        q: 'Können Sie warten, bis wir so weit sind?',
        a: 'Ja. Wir drängen bei Nachlässen nicht auf schnelle Termine. Melden Sie sich, wenn Sie eine Einschätzung brauchen, auch wenn der Termin noch offen ist. Eine Besichtigung jetzt und eine Räumung in sechs Wochen ist ein normaler Ablauf.',
      },
    ],
    related: ['mietvertrag-kuendigen-todesfall', 'wohnungsaufloesung-checkliste-pdf', 'kosten-haushaltsaufloesung-berlin'],
    services: ['nachlassaufloesung-berlin', 'haushaltsaufloesung-berlin', 'wohnungsaufloesung-berlin'],
    published: '2026-07-29',
    updated: '2026-12-30',
  },

  /* ================================================================== */
  {
    slug: 'mietvertrag-kuendigen-todesfall',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Mietvertrag nach einem Todesfall kündigen',
    navLabel: 'Mietvertrag nach Todesfall',
    metaTitle: 'Mietvertrag kündigen nach Todesfall: Frist und Muster',
    metaDescription:
      'Wohnung eines Verstorbenen kündigen: wer kündigen darf, die Monatsfrist nach § 564 BGB, die Kündigungsfrist und ein Musterschreiben für Erben.',
    answer:
      'Ein Mietvertrag endet nicht mit dem Tod des Mieters. Lebte niemand mit im Haushalt, geht er auf die Erben über. Sie können binnen eines Monats ab Kenntnis außerordentlich kündigen, meist zum Ende des übernächsten Monats.\n\nDie Kündigung muss schriftlich und eigenhändig unterschrieben sein. Bei mehreren Erben ist es am sichersten, wenn alle unterschreiben oder eine bevollmächtigte Person die Vollmacht im Original beilegt.',
    teaser: 'Wer kündigen darf, welche Fristen gelten und ein Musterschreiben.',
    blocks: [
      {
        h: 'Wer nach dem Tod im Mietvertrag steht',
        p: [
          'Bevor gekündigt wird, ist zu klären, wer überhaupt Vertragspartei ist. Das Gesetz regelt das in einer festen Reihenfolge.',
        ],
        table: {
          caption: 'Wer den Mietvertrag nach dem Tod übernimmt (§§ 563, 563a, 564 BGB)',
          head: ['Situation', 'Was mit dem Vertrag passiert', 'Wie man wieder herauskommt'],
          rows: [
            ['Ehe- oder Lebenspartner lebte mit in der Wohnung', 'Tritt in den Mietvertrag ein (§ 563 BGB)', 'Binnen eines Monats ab Kenntnis vom Tod gegenüber dem Vermieter erklären, den Vertrag nicht fortzusetzen'],
            ['Kinder oder andere Personen führten dauerhaft einen gemeinsamen Haushalt', 'Treten ein, wenn kein Ehe- oder Lebenspartner eintritt (§ 563 BGB)', 'Ebenfalls Erklärung binnen eines Monats ab Kenntnis vom Tod'],
            ['Ein Mitmieter stand mit im Vertrag', 'Vertrag läuft mit dem überlebenden Mitmieter weiter (§ 563a BGB)', 'Außerordentliche Kündigung mit gesetzlicher Frist binnen eines Monats ab Kenntnis'],
            ['Die verstorbene Person lebte allein', 'Vertrag geht auf die Erben über (§ 564 BGB)', 'Außerordentliche Kündigung mit gesetzlicher Frist binnen eines Monats ab Kenntnis vom Tod und davon, dass niemand eintritt'],
          ],
        },
        note: {
          title: 'Wenn Sie über eine Ausschlagung nachdenken',
          text: 'Wer nicht Erbe ist, kann den Mietvertrag nicht kündigen. Wer überlegt, das Erbe auszuschlagen, sollte sich vor Kündigung und Räumung beraten lassen. Die Ausschlagungsfrist beträgt in der Regel sechs Wochen.',
          tone: 'caution',
        },
      },
      {
        h: 'Welche Fristen gelten',
        p: [
          '**Die Monatsfrist** bestimmt, bis wann das Sonderkündigungsrecht ausgeübt werden muss. Sie beginnt, sobald die Erben vom Tod wissen und davon, dass niemand in den Vertrag eintritt. Wichtig ist sie vor allem dann, wenn der Mietvertrag eine feste Laufzeit oder einen Kündigungsverzicht enthält: Das Sonderkündigungsrecht gilt trotzdem.',
          '**Die Kündigungsfrist** ist die gesetzliche Frist nach § 573d Abs. 2 BGB: Geht die Kündigung spätestens am dritten Werktag eines Monats beim Vermieter ein, endet das Mietverhältnis mit Ablauf des übernächsten Monats. Damit es nicht auf den Tag ankommt, sollte das Schreiben spätestens am ersten oder zweiten Werktag ankommen.',
        ],
        table: {
          caption: 'Beispiele für das Mietende',
          head: ['Kündigung geht beim Vermieter ein', 'Mietverhältnis endet am'],
          rows: [
            ['bis zum 3. Werktag im März', '31. Mai'],
            ['bis zum 3. Werktag im April', '30. Juni'],
            ['nach dem 3. Werktag im April', '31. Juli'],
          ],
        },
      },
      {
        h: 'So kündigen Sie wirksam',
        list: [
          '**Schriftlich auf Papier**, eigenhändig unterschrieben (§ 568 BGB). E-Mail, Fax oder Messenger genügen nicht.',
          '**Tod und Rechtsgrundlage nennen:** Name der verstorbenen Person, Sterbedatum und den Hinweis auf § 564 BGB.',
          '**Alle Erben einbeziehen:** Am sichersten unterschreiben alle. Unterschreibt eine bevollmächtigte Person, gehört die Vollmacht im Original dazu – eine Kopie kann der Vermieter zurückweisen (§ 174 BGB).',
          '**Zugang beweisbar machen:** Einwurf durch eine Begleitperson, die den Inhalt kennt und ein kurzes Protokoll schreibt, oder Einwurf-Einschreiben.',
          '**Nachweise beilegen:** Kopie der Sterbeurkunde und, sobald vorhanden, den Erbnachweis.',
          '**Um Bestätigung bitten:** Eingang und Datum des Mietendes schriftlich bestätigen lassen.',
        ],
      },
      {
        h: 'Musterschreiben für Erben',
        p: [
          '**Absender:** Vor- und Nachnamen aller Erben mit Anschrift',
          '**Empfänger:** Vermieter oder Hausverwaltung mit Anschrift',
          '**Betreff:** Kündigung des Mietverhältnisses über die Wohnung (Straße, Hausnummer, Lage) – Mieterin oder Mieter (Name), verstorben am (Datum)',
          'Sehr geehrte Damen und Herren,',
          '(Name) ist am (Datum) verstorben. Wir sind die Erben. In das Mietverhältnis ist niemand nach § 563 oder § 563a BGB eingetreten.',
          'Hiermit kündigen wir das Mietverhältnis über die oben genannte Wohnung außerordentlich mit der gesetzlichen Frist nach § 564 Satz 2 BGB zum nächstmöglichen Termin, nach unserer Berechnung zum (Datum).',
          'Bitte bestätigen Sie uns den Eingang dieser Kündigung und das Ende des Mietverhältnisses schriftlich. Für die Übergabe der Wohnung schlagen wir einen Termin in der Woche vor dem Mietende vor.',
          'Mit freundlichen Grüßen – Ort, Datum, eigenhändige Unterschriften aller Erben',
          '**Anlagen:** Kopie der Sterbeurkunde, Erbnachweis (falls schon vorhanden), gegebenenfalls Vollmacht im Original',
        ],
        note: {
          title: 'Keine Rechtsberatung',
          text: 'Das Muster ist eine Orientierung für den häufigsten Fall. Bei Mitmietern, eintrittsberechtigten Angehörigen, Streit unter Erben oder einem möglicherweise überschuldeten Nachlass helfen ein Mieterverein, das Nachlassgericht oder eine Fachanwältin bzw. ein Fachanwalt.',
          tone: 'info',
        },
      },
      {
        h: 'Bis zum Mietende: Wohnung auflösen und übergeben',
        p: [
          'Mit dem Datum des Mietendes steht der Termin fest, auf den alles Weitere hinläuft. Was in welcher Reihenfolge geklärt werden sollte, bevor geräumt wird, beschreibt der Ratgeber zur [Haushaltsauflösung nach einem Todesfall](/ratgeber/haushaltsaufloesung-nach-todesfall/).',
          'Für die Räumung selbst planen wir rückwärts vom Übergabetermin: Unterlagen sichern, Verwertbares anrechnen, den Rest getrennt entsorgen und die Wohnung besenrein übergeben. Wie das abläuft, steht bei der [Nachlassauflösung in Berlin](/leistungen/nachlassaufloesung-berlin/). Für den Termin mit dem Vermieter hilft die [Checkliste für die Wohnungsübergabe](/ratgeber/checkliste-wohnungsuebergabe/).',
        ],
      },
    ],
    faq: [
      {
        q: 'Muss die Miete bis zum Ende weitergezahlt werden?',
        a: 'Ja. Bis zum Ende des Mietverhältnisses bleibt die Miete geschuldet. Für Erben ist sie eine Nachlassverbindlichkeit. Wer befürchtet, dass der Nachlass überschuldet ist, sollte vor der Kündigung klären lassen, wie sich die Haftung auf den Nachlass beschränken lässt.',
      },
      {
        q: 'Geht es auch schneller als mit der gesetzlichen Frist?',
        a: 'Nur mit Zustimmung des Vermieters, also über einen schriftlichen Mietaufhebungsvertrag. Einen Anspruch darauf gibt es nicht. Viele Vermieter sind eher bereit, wenn die Wohnung früh geräumt übergeben werden kann.',
      },
      {
        q: 'Was passiert, wenn noch nicht feststeht, wer erbt?',
        a: 'Dann kann das Nachlassgericht einen Nachlasspfleger bestellen. Er sichert den Nachlass und kann auch das Mietverhältnis abwickeln. Den Antrag stellen häufig der Vermieter oder andere Gläubiger.',
      },
      {
        q: 'Kann der Vermieter den Vertrag ebenfalls kündigen?',
        a: 'Ja. Auch der Vermieter kann das Mietverhältnis mit den Erben innerhalb eines Monats ab Kenntnis außerordentlich mit gesetzlicher Frist kündigen. Einen besonderen Grund braucht er dafür gegenüber Erben nicht.',
      },
    ],
    related: ['haushaltsaufloesung-nach-todesfall', 'checkliste-wohnungsuebergabe', 'kosten-haushaltsaufloesung-berlin'],
    services: ['nachlassaufloesung-berlin', 'wohnungsaufloesung-berlin', 'haushaltsaufloesung-berlin'],
    sources: [
      { label: '§ 563 BGB – Eintrittsrecht bei Tod des Mieters', url: 'https://www.gesetze-im-internet.de/bgb/__563.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 563a BGB – Fortsetzung mit überlebenden Mietern', url: 'https://www.gesetze-im-internet.de/bgb/__563a.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 564 BGB – Fortsetzung mit dem Erben, außerordentliche Kündigung', url: 'https://www.gesetze-im-internet.de/bgb/__564.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 573d BGB – Außerordentliche Kündigung mit gesetzlicher Frist', url: 'https://www.gesetze-im-internet.de/bgb/__573d.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 568 BGB – Form der Kündigung', url: 'https://www.gesetze-im-internet.de/bgb/__568.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 174 BGB – Einseitiges Rechtsgeschäft eines Bevollmächtigten', url: 'https://www.gesetze-im-internet.de/bgb/__174.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
    ],
    published: '2026-11-02',
    updated: '2026-11-02',
  },

  /* ================================================================== */
  {
    slug: 'wohnung-kuendigen-pflegeheim',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Wohnung kündigen bei Umzug ins Pflegeheim',
    navLabel: 'Kündigen beim Heimeinzug',
    metaTitle: 'Wohnung kündigen bei Umzug ins Pflegeheim: Frist & Vollmacht',
    metaDescription:
      'Beim Umzug ins Pflegeheim gibt es kein Sonderkündigungsrecht. Was für Frist, Vollmacht und Betreuer gilt und wie die Wohnung rechtzeitig aufgelöst wird.',
    answer:
      'Ein Umzug ins Pflegeheim gibt kein Sonderkündigungsrecht. Es gilt die normale Kündigungsfrist für Mieter von drei Monaten: Geht die Kündigung spätestens am dritten Werktag eines Monats beim Vermieter ein, endet das Mietverhältnis mit Ablauf des übernächsten Monats.\n\nKündigen kann der Mieter selbst, eine bevollmächtigte Person mit der Vollmacht im Original oder ein rechtlicher Betreuer. Ein Betreuer braucht dafür vorher die Genehmigung des Betreuungsgerichts.',
    teaser: 'Frist, Vollmacht, Betreuer: was beim Heimeinzug für die Mietwohnung gilt.',
    blocks: [
      {
        h: 'Kündigungsfrist und Mietende',
        p: [
          'Der Auszug allein beendet den Mietvertrag nicht. Bis zum Mietende fallen Miete und Heimkosten gleichzeitig an – deshalb lohnt es sich, die Kündigung abzuschicken, sobald Heimplatz und Einzugstermin feststehen.',
          'Für Mieter gilt die Frist nach § 573c BGB, sofern der Vertrag keine kürzere vorsieht. Enthält er einen Kündigungsverzicht oder eine feste Laufzeit, sollte er vor der Kündigung geprüft werden, etwa beim Mieterverein.',
        ],
        table: {
          caption: 'Beispiele für das Mietende bei drei Monaten Frist',
          head: ['Kündigung geht beim Vermieter ein', 'Mietverhältnis endet am'],
          rows: [
            ['bis zum 3. Werktag im März', '31. Mai'],
            ['bis zum 3. Werktag im April', '30. Juni'],
            ['nach dem 3. Werktag im April', '31. Juli'],
          ],
        },
      },
      {
        h: 'Wer die Kündigung unterschreiben darf',
        table: {
          caption: 'Wer kündigt, wenn der Mieter ins Heim zieht',
          head: ['Situation', 'Wer unterschreibt', 'Worauf es ankommt'],
          rows: [
            ['Die Mieterin oder der Mieter kann selbst entscheiden', 'Sie oder er selbst', 'Schriftlich auf Papier, eigenhändig unterschrieben (§ 568 BGB)'],
            ['Es gibt eine Vorsorgevollmacht', 'Die bevollmächtigte Person', 'Vollmacht im Original beilegen, eine Kopie kann der Vermieter zurückweisen (§ 174 BGB). Die Vollmacht sollte Wohnungs- und Mietangelegenheiten umfassen'],
            ['Es gibt eine rechtliche Betreuung', 'Der Betreuer mit dem Aufgabenkreis Wohnungsangelegenheiten', 'Vorherige Genehmigung des Betreuungsgerichts (§ 1833 Abs. 3 BGB). Ohne sie ist die Kündigung unwirksam; das gilt auch für einen Aufhebungsvertrag'],
            ['Weder Vollmacht noch Betreuung, eigene Entscheidung nicht mehr möglich', 'Zunächst niemand', 'Angehörige können beim Betreuungsgericht eine Betreuung anregen. Das dauert, die Miete läuft weiter'],
          ],
        },
        note: {
          title: 'Zeit für die Genehmigung einplanen',
          text: 'Vor der Genehmigung hört das Betreuungsgericht die betroffene Person an. Wer als Betreuer kündigen muss, stellt den Antrag deshalb so früh wie möglich und spricht die Kündigung erst aus, wenn die Genehmigung vorliegt. Eine nachträgliche Genehmigung macht eine bereits ausgesprochene Kündigung nicht wirksam.',
          tone: 'caution',
        },
      },
      {
        h: 'Ablauf: rückwärts vom Mietende planen',
        steps: [
          { title: 'Heimplatz bestätigen lassen', text: 'Erst wenn Einzugstermin und Vertrag mit der Einrichtung feststehen, die Wohnung kündigen.' },
          { title: 'Kündigung abschicken', text: 'Mit Originalvollmacht oder nach der Genehmigung des Betreuungsgerichts. Eingang und Mietende schriftlich bestätigen lassen.' },
          { title: 'Mit dem Heim klären, was mitkommen darf', text: 'Größe des Zimmers erfragen und welche eigenen Möbel erlaubt sind. Ein vertrauter Sessel oder eine Kommode erleichtern das Ankommen.' },
          { title: 'Gemeinsam sortieren', text: 'Mitnehmen, an Angehörige geben, verkaufen oder spenden, entsorgen. Persönliche Unterlagen, Fotos und Wertsachen zuerst sichern.' },
          { title: 'Umzug ins Heim, danach die Auflösung', text: 'Oft ist es entlastender, zuerst die ausgewählten Möbel ins Heim zu bringen und die Wohnung anschließend ohne Zeitdruck für die betroffene Person aufzulösen.' },
          { title: 'Wohnung übergeben', text: 'Zählerstände, Schlüssel und Übergabeprotokoll – Einzelheiten in der [Checkliste für die Wohnungsübergabe](/ratgeber/checkliste-wohnungsuebergabe/).' },
        ],
      },
      {
        h: 'Wenn Miete und Heimkosten zusammen nicht tragbar sind',
        p: [
          'Reichen Einkommen und Vermögen für Heim und Wohnung nicht aus, kann beim Sozialamt Hilfe zur Pflege beantragt werden. Ob und wie lange die Miete der bisherigen Wohnung berücksichtigt wird, entscheidet das Amt im Einzelfall. Stellen Sie den Antrag so früh wie möglich – Sozialhilfe setzt in der Regel erst ein, wenn das Amt vom Bedarf weiß.',
          'Was ein Umzug ins Heim kosten kann und welche Posten hineinspielen, steht bei den [Kosten eines Seniorenumzugs](/kosten/kosten-seniorenumzug-berlin/). Umzug und Auflösung der alten Wohnung planen wir auf Wunsch zusammen: [Seniorenumzug in Berlin](/leistungen/seniorenumzug-berlin/) und [Wohnungsauflösung in Berlin](/leistungen/wohnungsaufloesung-berlin/).',
        ],
      },
    ],
    faq: [
      {
        q: 'Gibt es wirklich kein Sonderkündigungsrecht beim Heimeinzug?',
        a: 'Nein, nicht allein wegen des Heimeinzugs. Möglich sind die ordentliche Kündigung mit drei Monaten Frist, eine kürzere im Vertrag vereinbarte Frist oder eine einvernehmliche Aufhebung mit dem Vermieter.',
      },
      {
        q: 'Muss der Vermieter einen Nachmieter akzeptieren?',
        a: 'Nur wenn der Mietvertrag eine Nachmieterklausel enthält oder der Vermieter zustimmt. Einen allgemeinen Anspruch auf vorzeitige Entlassung gibt es nicht; bei langen festen Laufzeiten kann es Ausnahmen geben, das sollte geprüft werden. Passende Interessenten erhöhen aber oft die Bereitschaft zu einer Aufhebung.',
      },
      {
        q: 'Was passiert mit den Möbeln, die nicht mitkommen?',
        a: 'Was niemand übernehmen möchte, wird bei der Wohnungsauflösung getrennt: Verwertbares kann angerechnet werden, der Rest wird fachgerecht entsorgt. Persönliche Unterlagen und Fotos werden nicht entsorgt, sondern gesammelt übergeben.',
      },
      {
        q: 'Kann die Wohnung schon vor dem Mietende geräumt werden?',
        a: 'Ja, das ist üblich. Wichtig ist nur, dass alle Beteiligten mit der Räumung einverstanden sind und wichtige Unterlagen vorher gesichert wurden. Die Miete läuft trotzdem bis zum Mietende weiter, sofern der Vermieter keiner früheren Aufhebung zustimmt.',
      },
    ],
    related: ['kosten-seniorenumzug-berlin', 'checkliste-wohnungsuebergabe', 'wohnungsaufloesung-checkliste-pdf'],
    services: ['seniorenumzug-berlin', 'wohnungsaufloesung-berlin', 'haushaltsaufloesung-berlin'],
    sources: [
      { label: '§ 573c BGB – Fristen der ordentlichen Kündigung', url: 'https://www.gesetze-im-internet.de/bgb/__573c.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 568 BGB – Form der Kündigung', url: 'https://www.gesetze-im-internet.de/bgb/__568.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 174 BGB – Einseitiges Rechtsgeschäft eines Bevollmächtigten', url: 'https://www.gesetze-im-internet.de/bgb/__174.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
      { label: '§ 1833 BGB – Aufgabe von Wohnraum des Betreuten', url: 'https://www.gesetze-im-internet.de/bgb/__1833.html', publisher: 'Bundesministerium der Justiz', checked: '2026-11-02' },
    ],
    published: '2026-11-02',
    updated: '2026-11-02',
  },

  /* ================================================================== */
  {
    slug: 'halteverbotszone-berlin-umzug',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Halteverbotszone für den Umzug in Berlin',
    navLabel: 'Halteverbotszone',
    metaTitle: 'Halteverbotszone Berlin: beantragen, aufstellen, Vorlauf',
    metaDescription:
      'Wie eine Halteverbotszone für den Umzug in Berlin beantragt wird, welcher Vorlauf nötig ist und warum sie sich in den meisten Innenstadtlagen rechnet.',
    answer:
      'Eine Halteverbotszone reserviert die Fläche vor dem Haus für den Umzugstag. In Berlin wird sie bei der zuständigen Straßenverkehrsbehörde des Bezirks oder über einen Dienstleister beantragt.\n\nPlanen Sie ausreichend Vorlauf ein. Die Schilder müssen fristgerecht stehen, damit das Verbot auch gegenüber bereits geparkten Fahrzeugen wirksam werden kann.',
    teaser: 'Vorlauf, Antrag und warum sie sich in der Innenstadt fast immer rechnet.',
    blocks: [
      {
        h: 'Warum sich die Zone in Berlin meistens lohnt',
        p: [
          'Ohne reservierte Fläche steht das Fahrzeug dort, wo gerade Platz ist. In dicht bebauten Berliner Lagen sind das schnell 60 bis 100 Meter vom Hauseingang entfernt.',
          'Bei einem durchschnittlichen Umzug werden mehrere hundert Wege zwischen Wohnung und Fahrzeug zurückgelegt. Bei 80 Metern zusätzlich pro Weg summiert sich das auf mehrere Kilometer und damit auf Stunden. Die Kosten der Zone liegen fast immer unter den Kosten dieser Zeit.',
          'Hinzu kommt: Möbel über eine längere Strecke durch den öffentlichen Raum zu tragen erhöht das Risiko von Schäden, besonders bei Regen.',
        ],
      },
      {
        h: 'So läuft der Antrag',
        steps: [
          {
            title: 'Zuständigkeit klären',
            text: 'Zuständig ist das Straßen- und Grünflächenamt bzw. die Straßenverkehrsbehörde des Bezirks, in dem die Adresse liegt. Bei einem Umzug innerhalb Berlins mit zwei Adressen in verschiedenen Bezirken brauchen Sie zwei Anträge. Beim [Fernumzug](/leistungen/fernumzug-berlin/) gelten am anderen Ort die Fristen der dortigen Stadt.',
          },
          {
            title: 'Antrag stellen',
            text: 'Sie brauchen Adresse, Datum, Uhrzeit, benötigte Länge in Metern und den Grund. Für einen Umzugstransporter werden meist 15 bis 20 Meter beantragt, damit auch das Rangieren möglich ist.',
          },
          {
            title: 'Genehmigung abwarten',
            text: 'Die Bearbeitungszeit unterscheidet sich je nach Bezirk. Zwei Wochen Vorlauf sind ein realistischer Richtwert, kurzfristige Anträge kosten mehr und sind nicht überall möglich.',
          },
          {
            title: 'Schilder aufstellen',
            text: 'Die Schilder müssen mit ausreichendem Vorlauf vor dem Termin aufgestellt werden. Wer sie zu spät aufstellt, kann bereits parkende Fahrzeuge nicht abschleppen lassen. Achten Sie darauf, dass Datum und Uhrzeit auf den Schildern korrekt eingetragen sind.',
          },
          {
            title: 'Fahrzeuge dokumentieren',
            text: 'Fotografieren Sie die aufgestellten Schilder mit Datum und die Kennzeichen der Fahrzeuge, die dann noch parken. Das ist die Grundlage, falls abgeschleppt werden muss.',
          },
        ],
      },
      {
        h: 'Wenn trotzdem jemand parkt',
        p: [
          'Steht am Umzugstag ein Fahrzeug in der Zone, das vor dem Aufstellen der Schilder dort geparkt hat, kann es unter Umständen nicht sofort umgesetzt werden. Genau deshalb ist der Vorlauf beim Aufstellen so wichtig.',
          'Steht ein Fahrzeug dort, das nach dem Aufstellen geparkt hat, verständigen Sie die Polizei oder das Ordnungsamt. Fotografieren Sie vorher die Schilder mit Datum und das Fahrzeug mit Kennzeichen.',
        ],
        note: {
          title: 'Praktischer Tipp',
          text: 'Blockieren Sie die Zone am Abend vorher mit eigenen Fahrzeugen oder Fahrrädern, wenn das möglich ist. Das ist zuverlässiger als jede Diskussion am Umzugsmorgen.',
          tone: 'info',
        },
      },
      {
        h: 'Wann Sie keine Zone brauchen',
        list: [
          'Wenn Sie einen eigenen Hof oder eine Einfahrt haben, in die der Transporter passt',
          'In ruhigen Wohnstraßen am Stadtrand mit ausreichend Parkraum',
          'In Einfamilienhausgebieten im Umland, etwa in Falkensee oder Mahlsdorf',
          'Bei Wohnanlagen mit ausgewiesener Anlieferzone, häufig in Marzahn und Hellersdorf',
          'Bei sehr kleinen Transporten, bei denen nur wenige Wege anfallen',
        ],
      },
    ],
    faq: [
      {
        q: 'Wie viel Vorlauf brauche ich?',
        a: 'Planen Sie mindestens zwei Wochen ein, besser drei. Die Bearbeitungszeiten unterscheiden sich je nach Bezirk erheblich. Kurzfristige Genehmigungen sind teurer und in manchen Bezirken gar nicht möglich. Wenn Ihr Umzugstermin feststeht, beantragen Sie die Zone als Nächstes.',
      },
      {
        q: 'Kümmern Sie sich um die Halteverbotszone?',
        a: 'Ja, nach Absprache übernehmen wir Antrag und Aufstellung. Sagen Sie uns die Adressen und das Datum, dann klären wir den Rest. Sie können es auch selbst beantragen, das ist meist etwas günstiger, kostet aber Zeit und erfordert, dass Sie sich um das Aufstellen kümmern.',
      },
      {
        q: 'Wie lang muss die Zone sein?',
        a: 'Für einen Umzugstransporter werden üblicherweise 15 bis 20 Meter beantragt. Das klingt viel für ein Fahrzeug von sieben Metern, ist aber nötig, um einzuparken, die Hecktüren zu öffnen und eine Ladefläche nutzbar zu machen. Zu kurz beantragt bringt die Zone wenig.',
      },
      {
        q: 'Gilt die Zone auch für Anwohner mit Parkausweis?',
        a: 'Ja. Ein Anwohnerparkausweis berechtigt nicht zum Parken in einem eingerichteten Halteverbot. Wenn ein Fahrzeug nach dem ordnungsgemäßen Aufstellen der Schilder dort parkt, kann es kostenpflichtig umgesetzt werden.',
      },
    ],
    related: ['umzugskosten-jobcenter-berlin', 'checkliste-wohnungsuebergabe', 'entruempelung-vorbereiten'],
    services: ['umzug-berlin', 'seniorenumzug-berlin'],
    published: '2026-07-29',
    updated: '2026-12-30',
  },

  /* ================================================================== */
  {
    slug: 'umzugskosten-jobcenter-berlin',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Jobcenter-Umzugskosten in Berlin: Antrag und Ablauf',
    navLabel: 'Jobcenter und Umzugskosten',
    metaTitle: 'Jobcenter Umzugskosten Berlin: Antrag, Zusicherung, Angebote',
    metaDescription:
      'Jobcenter-Umzugskosten in Berlin: Wann eine Zusicherung nötig ist, welche Unterlagen verlangt werden und warum der Antrag vor der Beauftragung gestellt wird.',
    answer:
      'Das Jobcenter kann notwendige und angemessene Umzugskosten übernehmen, wenn die zuständige Stelle die Kosten vor dem Umzug schriftlich zugesichert hat.\n\nStimmen Sie den neuen Mietvertrag und die Beauftragung deshalb vorher mit dem Jobcenter ab. Häufig werden eine Begründung und mehrere Kostenvoranschläge verlangt; entschieden wird immer im Einzelfall.',
    teaser:
      'Zusicherung, Zuständigkeit, Kostenvoranschläge und die richtige Reihenfolge vor dem Umzug.',
    blocks: [
      {
        h: 'Was hat sich seit Juli 2026 geändert?',
        p: [
          'Seit dem 1. Juli 2026 heißt das bisherige Bürgergeld **Grundsicherungsgeld**. Die Berliner Jobcenter weisen darauf hin, dass vorhandene Formulare und Online-Dienste weiter genutzt werden können und bereits erlassene Bescheide gültig bleiben.',
          'Viele Menschen suchen weiterhin nach „Bürgergeld Umzugskosten“. Gemeint ist dieselbe praktische Frage: Welche Kosten erkennt das Jobcenter an und welche Zustimmung ist vor dem Umzug notwendig?',
          'Für die Entscheidung zählt nicht die Bezeichnung der Leistung, sondern die vorherige Abstimmung mit der zuständigen Leistungsstelle. Die [Bundesagentur für Arbeit](https://www.arbeitsagentur.de/grundsicherung/wohnen) empfiehlt ausdrücklich, einen neuen Mietvertrag erst nach dieser Abstimmung zu unterschreiben.',
        ],
      },
      {
        h: 'Welche Reihenfolge schützt vor abgelehnten Kosten?',
        steps: [
          {
            title: 'Umzugsgrund schriftlich erklären',
            text: 'Beschreiben Sie konkret, warum der Wohnungswechsel erforderlich ist. Je nach Grund können Nachweise sinnvoll sein, etwa eine Kündigung, ein ärztlicher Hinweis, Unterlagen zur Familiengröße oder Angaben zur bisherigen Wohnung.',
          },
          {
            title: 'Neue Wohnung prüfen lassen',
            text: 'Reichen Sie das Wohnungsangebot ein, bevor Sie den Mietvertrag unterschreiben. Das Jobcenter prüft insbesondere, ob die Aufwendungen der neuen Unterkunft anerkannt werden können.',
          },
          {
            title: 'Umzugskosten gesondert beantragen',
            text: 'Die Zustimmung zur neuen Wohnung ersetzt nicht automatisch die Zusicherung der Umzugskosten. Beantragen Sie Mietfahrzeug, Hilfsmittel oder Firmenumzug ausdrücklich und schriftlich.',
          },
          {
            title: 'Geforderte Kostenvoranschläge einreichen',
            text: 'Für einen Umzug durch ein Unternehmen verlangen Berliner Jobcenter regelmäßig Vergleichsangebote. Das Jobcenter Treptow-Köpenick nennt drei Kostenvoranschläge und eine Begründung, warum ein Firmenumzug notwendig ist.',
          },
          {
            title: 'Erst nach schriftlicher Entscheidung beauftragen',
            text: 'Lösen Sie keine Kosten aus, solange die Zusicherung fehlt. Eine telefonische Auskunft ist für eine spätere Erstattung deutlich schwerer nachzuweisen als eine schriftliche Entscheidung.',
          },
        ],
        note: {
          title: 'Der entscheidende Satz',
          text: 'Wohnungsbeschaffungs-, Umzugs- und Kautionskosten werden grundsätzlich nur übernommen, wenn die zuständige Stelle vorher zugestimmt hat. Reichen Sie deshalb zuerst Antrag und Unterlagen ein und beauftragen Sie erst danach.',
          tone: 'caution',
        },
      },
      {
        h: 'Welche Kosten können berücksichtigt werden?',
        table: {
          caption: 'Mögliche Kostenarten – die Bewilligung bleibt eine Einzelfallentscheidung',
          head: ['Kostenart', 'Was dazu gehören kann', 'Wichtig'],
          rows: [
            [
              'Selbst organisierter Umzug',
              'Mietfahrzeug, notwendige Kartons und Hilfsmittel',
              'Vorher beantragen und Belege aufbewahren',
            ],
            [
              'Helfende Personen',
              'In Berlin kann eine Verpflegungspauschale anerkannt werden',
              'Höhe und Personenzahl vorher klären',
            ],
            [
              'Umzugsunternehmen',
              'Transport des Umzugsguts bei begründetem Ausnahmefall',
              'Notwendigkeit begründen und Vergleichsangebote einreichen',
            ],
            [
              'Mietkaution',
              'Kaution oder Genossenschaftsanteile häufig als Darlehen',
              'Beim zuständigen Jobcenter des neuen Wohnorts beantragen',
            ],
            [
              'Weitere Wohnungswechselkosten',
              'Im Einzelfall Wohnungsbeschaffung oder unvermeidbare Doppelmiete',
              'Nur nach vorheriger Prüfung und Zusicherung',
            ],
          ],
        },
        p: [
          'Die Berliner Ausführungshinweise unterscheiden zwischen den Kosten der neuen Unterkunft und den einmaligen Kosten des Wohnungswechsels. Deshalb sollten Sie im Antrag genau benennen, welche Positionen Sie beantragen.',
          'Ein Kostenvoranschlag sollte die Leistung nachvollziehbar aufschlüsseln. Für eine [Umzugsanfrage bei Schnellhelfer24](/angebot-anfragen/) können Sie den Anlass „Kostenträger“ auswählen. Wir erstellen damit eine prüfbare Kalkulationsgrundlage; über die Bewilligung entscheidet ausschließlich Ihre Leistungsstelle.',
        ],
      },
      {
        h: 'Welches Jobcenter ist zuständig?',
        p: [
          'Bei einem Umzug innerhalb Berlins erteilt in der Regel die Stelle die Zusicherung zu den Umzugskosten, die Ihre bisherigen Leistungen bewilligt. Für die Anerkennung der neuen Unterkunft kann zusätzlich die Stelle am neuen Wohnort beteiligt sein.',
          'Bei einem Zuzug nach Berlin oder einem Wegzug aus Berlin kann die Zuständigkeit zwischen bisherigem und künftigem Träger aufgeteilt sein. Lassen Sie sich deshalb schriftlich bestätigen, wohin Wohnungsangebot, Kautionsantrag und Umzugskostenantrag gehören.',
          'Die Berliner Senatsverwaltung beschreibt die Zuständigkeit und Voraussetzungen in ihren [Fragen und Antworten zu den Kosten der Unterkunft](https://www.berlin.de/sen/soziales/soziale-sicherung/kosten-der-unterkunft-av-wohnen/kosten-der-unterkunft-fragen-und-antworten/).',
        ],
      },
      {
        h: 'Was sollte im Kostenvoranschlag stehen?',
        list: [
          'vollständiger Name und Anschrift des Umzugsunternehmens',
          'Abhol- und Zieladresse sowie geplanter Zeitraum',
          'Wohnungsgröße, Etagen, Aufzüge und relevante Tragewege',
          'Umfang des Umzugsguts und voraussichtliche Fahrzeuggröße',
          'Anzahl der eingesetzten Personen und kalkulierte Arbeitszeit',
          'vereinbarte Zusatzleistungen wie Demontage oder Halteverbotszone',
          'Gesamtbetrag und erkennbare Gültigkeitsdauer des Angebots',
        ],
        note: {
          title: 'Keine Bewilligungsgarantie',
          text: 'Ein vollständiger Kostenvoranschlag verbessert die Prüfbarkeit, garantiert aber keine Kostenübernahme. Maßgeblich bleiben Erforderlichkeit, Angemessenheit und die schriftliche Entscheidung der zuständigen Stelle.',
          tone: 'info',
        },
      },
    ],
    faq: [
      {
        q: 'Zahlt das Jobcenter immer ein Umzugsunternehmen?',
        a: 'Nein. Berliner Jobcenter gehen grundsätzlich davon aus, dass ein Umzug zunächst selbst organisiert wird. Ein Firmenumzug kann in einem begründeten Ausnahmefall berücksichtigt werden, beispielsweise wenn Selbsthilfe nicht möglich oder nicht zumutbar ist. Die Notwendigkeit muss vor der Beauftragung erklärt und durch die Leistungsstelle anerkannt werden.',
      },
      {
        q: 'Wie viele Kostenvoranschläge werden benötigt?',
        a: 'Das Jobcenter Treptow-Köpenick verlangt für einen Firmenumzug drei Kostenvoranschläge. Andere Berliner Stellen können vergleichbar verfahren, die konkrete Anforderung sollten Sie jedoch bei Ihrem zuständigen Jobcenter erfragen. Reichen Sie nur Angebote ein, die denselben Leistungsumfang abbilden, damit sie tatsächlich vergleichbar sind.',
      },
      {
        q: 'Darf ich den Mietvertrag schon unterschreiben?',
        a: 'Die Bundesagentur für Arbeit und die Berliner Stellen empfehlen, den neuen Mietvertrag erst nach der Abstimmung und Zusicherung zu unterschreiben. Andernfalls besteht das Risiko, dass die neue Miete oder weitere Umzugskosten nicht vollständig anerkannt werden. Lassen Sie sich die Entscheidung schriftlich geben.',
      },
      {
        q: 'Rechnet Schnellhelfer24 direkt mit dem Jobcenter ab?',
        a: 'Eine direkte Abrechnung ist derzeit nicht pauschal zugesagt. Schnellhelfer24 kann einen nachvollziehbaren Kostenvoranschlag für die Prüfung erstellen. Ob eine Direktzahlung, Erstattung an Sie oder eine andere Abwicklung möglich ist, muss vor der Beauftragung mit dem zuständigen Jobcenter und im konkreten Angebot geklärt werden.',
      },
    ],
    related: ['halteverbotszone-berlin-umzug', 'kosten-seniorenumzug-berlin', 'welche-fotos-fuer-ein-angebot'],
    services: ['umzug-berlin', 'seniorenumzug-berlin'],
    sources: [
      {
        label: 'Wohnen und Miete beim Grundsicherungsgeld',
        url: 'https://www.arbeitsagentur.de/grundsicherung/wohnen',
        publisher: 'Bundesagentur für Arbeit',
        checked: '2026-07-30',
      },
      {
        label: 'Kosten der Unterkunft – Fragen und Antworten',
        url: 'https://www.berlin.de/sen/soziales/soziale-sicherung/kosten-der-unterkunft-av-wohnen/kosten-der-unterkunft-fragen-und-antworten/',
        publisher: 'Land Berlin',
        checked: '2026-07-30',
      },
      {
        label: 'Umzugskosten',
        url: 'https://www.berlin.de/jobcenter-treptow-koepenick/wegweiser/artikel.1530795.php',
        publisher: 'Jobcenter Berlin Treptow-Köpenick',
        checked: '2026-07-30',
      },
    ],
    published: '2026-07-30',
    updated: '2026-07-30',
  },

  /* ================================================================== */
  {
    slug: 'sperrmuell-moebel-entsorgen-berlin',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Sofa, Matratze und Möbel in Berlin entsorgen',
    navLabel: 'Möbel und Sperrmüll entsorgen',
    metaTitle: 'Möbel entsorgen Berlin: Sofa, Matratze und Sperrmüll',
    metaDescription:
      'Matratze, Sofa oder Schrank in Berlin entsorgen: kostenlos am Recyclinghof, BSR-Abholung ab 50 Euro oder direkt aus der Wohnung. Alle Wege im Vergleich.',
    answer:
      'Einzelne Möbel, Matratzen und haushaltsübliche Mengen Sperrmüll können Berliner Privathaushalte selbst zu einem BSR-Recyclinghof bringen. Alternativen sind die BSR-Abholung ab 50 Euro und ein privater Abholservice.\n\nFür einzelne Möbel genügt oft die BSR, die nach eigenen Angaben aus jeder Etage abholt. Für volle Räume, gemischtes Material oder eine besenreine Übergabe ist ein Komplettservice meist passender.',
    teaser:
      'Recyclinghof, BSR-Abholung und Komplettservice – welche Lösung zu Menge und Aufwand passt.',
    blocks: [
      {
        h: 'Welche Entsorgungsmöglichkeit passt zu meiner Situation?',
        table: {
          caption: 'Die drei üblichen Wege für sperrige Gegenstände in Berlin',
          head: ['Situation', 'Passender Weg', 'Was Sie selbst erledigen'],
          rows: [
            [
              'Wenige Teile, eigenes Fahrzeug',
              'BSR-Recyclinghof',
              'Tragen, verladen, transportieren und vor Ort sortieren',
            ],
            [
              'Einzelne Möbel, keine Eile',
              'BSR-Sperrmüllabholung',
              'Termin buchen, Möbel zerlegen oder Demontage dazubuchen, Angaben vollständig machen',
            ],
            [
              'Möbel sind noch voll oder es kommt mehr dazu',
              'Abhol- oder Räumungsservice',
              'Umfang zeigen; Demontage, Tragen und Abtransport vereinbaren',
            ],
            [
              'Ganzer Raum oder mehrere Bereiche',
              'Entrümpelung oder Wohnungsauflösung',
              'Festlegen, was bleibt, verwertet, gespendet oder entsorgt wird',
            ],
          ],
        },
        p: [
          'Die günstigste Lösung ist nicht automatisch die passende. Ein kostenloser Recyclinghof hilft nur, wenn Fahrzeug, Tragende und Zeit vorhanden sind. Bei einem schweren Sofa aus dem vierten Stock kann der Transportaufwand größer sein als die eigentliche Entsorgung.',
          'Für eine einzelne Abholung bietet Schnellhelfer24 die [Sperrmüllabholung in Berlin](/leistungen/sperrmuellabholung-berlin/) an. Wenn zusätzlich Schränke geleert, Möbel demontiert oder mehrere Räume geräumt werden, passt eher eine [Entrümpelung](/leistungen/entruempelung-berlin/).',
          'Sollen Sofa oder Matratze direkt aus der Wohnung abgeholt werden? Nennen Sie bei der [Abholanfrage](/angebot-anfragen/?leistung=sperrmuellabholung-berlin) die Stücke, Etage und den Aufzug. Fotos der Möbel und des Transportwegs helfen bei der Einschätzung.',
        ],
      },
      {
        h: 'Matratze entsorgen in Berlin: Was kostet das?',
        p: [
          'Kostenlos geht es nur selbst: Private Haushalte können eine Matratze auf einem BSR-Recyclinghof abgeben. Wer sie abholen lässt, zahlt bei der BSR die Sperrmüllpauschale, also 50 Euro ab dem 16. Werktag, 100 Euro in 6 bis 15 Werktagen oder 96 Euro innerhalb von 5 Werktagen (Stand 2. Januar 2027).',
          'Die Pauschale gilt nicht je Matratze, sondern für bis zu 5 Kubikmeter, beim Expresstermin für bis zu 2. Es lohnt sich deshalb, Lattenrost, Bettgestell und andere sperrige Stücke gleich mit anzumelden. In die Hausmülltonne oder neben die Tonne gehört eine Matratze nicht.',
        ],
      },
      {
        h: 'Sofa entsorgen in Berlin: Was ist zu beachten?',
        p: [
          'Ein Sofa zählt als Sperrmüll. Die BSR verlangt, dass Möbel zur Abholung zerlegt sind, und bietet die Demontage als Zusatzleistung an. Messen Sie vorher Türen, Treppenhaus und Aufzug: Viele Ecksofas sind geteilt in die Wohnung gekommen und passen am Stück nicht mehr hinaus.',
          'Ist das Sofa noch gut, sind Verschenken oder Verkaufen die bessere Wahl. Soll mit dem Sofa auch der Rest des Zimmers weg, ist ein gemeinsamer Termin einfacher. Dann passt eine [Abholung direkt aus der Wohnung](/leistungen/sperrmuellabholung-berlin/) oder eine Entrümpelung.',
        ],
      },
      {
        h: 'Was nimmt die BSR als Sperrmüll an?',
        list: [
          'zerlegte große und kleine Möbel, darunter Betten, Schränke, Tische und Sofas',
          'Teppiche und Matratzen',
          'Hölzer aus dem Wohnbereich',
          'Schrott wie Fahrräder oder Kinderwagen',
          'Laminat, Türblätter und bestimmte Kunststoffteile',
          'Elektrogeräte bei der Abholung nur in Verbindung mit Sperrmüll',
          'Alttextilien in getrennten, beschrifteten Säcken',
          'begrenzte Mengen verpackten Restabfalls nach den Vorgaben der BSR',
        ],
        note: {
          title: 'Nicht zum normalen Sperrmüll',
          text: 'Bauabfälle, Autoreifen, Autobatterien und Schadstoffe wie Farben oder Lacke nimmt die reguläre BSR-Sperrmüllabholung nicht mit. Solche Stoffe benötigen den jeweils vorgesehenen Entsorgungsweg.',
          tone: 'caution',
        },
      },
      {
        h: 'Wie entsorge ich Sofa, Matratze und Schrank?',
        steps: [
          {
            title: 'Weiterverwendung prüfen',
            text: 'Gut erhaltene Möbel zuerst verschenken, verkaufen oder einer geeigneten Annahmestelle anbieten. Fotografieren Sie Zustand, Maße und erkennbare Schäden ehrlich.',
          },
          {
            title: 'Maße und Transportweg aufnehmen',
            text: 'Notieren Sie Breite, Höhe und Tiefe. Prüfen Sie Treppenhaus, Aufzug, Haustür und Weg bis zur möglichen Fahrzeugposition. Bei Schränken zählt außerdem, ob sie demontiert werden müssen.',
          },
          {
            title: 'Menge vollständig angeben',
            text: 'Nennen Sie alle Teile, nicht nur das größte Möbelstück. Ein Sofa plus Matratze plus Schrankteile ist ein anderer Auftrag als eine einzelne Couch.',
          },
          {
            title: 'Termin und Bereitstellung klären',
            text: 'Bei der BSR gelten deren Buchungs- und Bereitstellungsbedingungen. Bei einem privaten Service sollte schriftlich feststehen, ob Abbau, Tragen, Verladen und Entsorgung enthalten sind.',
          },
        ],
      },
      {
        h: 'Was gilt für Waschmaschine und andere Elektrogeräte?',
        p: [
          'Elektroaltgeräte gehören nicht in den Hausmüll. Die BSR nimmt große und kleine Geräte auf ihren Recyclinghöfen kostenlos an. Eine Abholung ist nach Angaben der BSR in Verbindung mit einer Sperrmüllbestellung möglich.',
          'Strom- und Wasseranschlüsse müssen vor der Abholung bereits getrennt sein. Arbeiten an festen Elektro-, Gas- oder Wasseranschlüssen gehören in fachkundige Hände.',
          'Bei einer Anfrage sollten Sie Gerätetyp, ungefähres Gewicht, Etage, Aufzug und Anschlusszustand nennen. So lässt sich vorab klären, ob Tragen und Mitnahme möglich sind.',
        ],
      },
      {
        h: 'Warum darf Sperrmüll nicht einfach an die Straße?',
        p: [
          'Sperrmüll darf nur entsprechend einer vereinbarten Abholung oder an einer zugelassenen Annahmestelle abgegeben werden. Eine Ablage auf Gehweg, Straße oder Grundstücksrand ohne geregelte Abholung ist illegal.',
          'Die BSR weist darauf hin, dass illegale Ablagerungen erhebliche Bußgelder und bei gefährlichen Bestandteilen weitere strafrechtliche Folgen haben können. Fremden Sperrmüll sollten Sie dem Ordnungsamt melden, nicht dazustellen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Kann ich eine Matratze kostenlos entsorgen?',
        a: 'Berliner Privathaushalte können Sperrmüll in haushaltsüblichen Mengen selbst zu einem BSR-Recyclinghof bringen; die BSR nennt bis zu drei Kubikmeter pro Anlieferung. Sie benötigen dafür ein geeignetes Fahrzeug und müssen die Matratze selbst tragen und transportieren. Eine Abholung durch die BSR kostet pauschal ab 50 Euro (Stand 2. Januar 2027).',
      },
      {
        q: 'Holt die BSR Möbel aus der Wohnung?',
        a: 'Bei der Buchung fragt die BSR unter anderem Gebäudeteil, Stockwerk, Treppen, Transportweg, Dachboden und Aufzug ab und bietet bestimmte Zusatzleistungen an. Welche Hilfe für Ihren konkreten Auftrag verfügbar ist, ergibt sich aus dem aktuellen BSR-Buchungsportal. Prüfen Sie die Angaben dort vor dem Abschluss.',
      },
      {
        q: 'Was kostet eine private Möbelabholung?',
        a: 'Der Preis hängt vor allem von Anzahl und Größe der Teile, Etage, Aufzug, Trageweg, Demontage und Entsorgungsart ab. Ohne diese Angaben ist ein Festpreis nicht belastbar. Fotos von Möbeln, Treppenhaus und Zugang ermöglichen eine deutlich genauere Einschätzung.',
      },
      {
        q: 'Kann eine Waschmaschine zusammen mit Möbeln abgeholt werden?',
        a: 'Grundsätzlich kann eine Elektrogeräte-Mitnahme zusammen mit Sperrmüll möglich sein. Das Gerät muss vorher fachgerecht von Strom und Wasser getrennt sein. Geben Sie Gerät, Etage und Aufzug bei der Buchung ausdrücklich an; versteckte oder unangekündigte Zusatzteile können den geplanten Transport verändern.',
      },
    ],
    related: ['kosten-sperrmuellabholung-berlin', 'entruempelung-vorbereiten', 'welche-fotos-fuer-ein-angebot'],
    services: ['sperrmuellabholung-berlin', 'entruempelung-berlin', 'kellerentruempelung-berlin'],
    sources: [
      {
        label: 'Sperrmüllabfuhr: Annahme, Termine und Alternativen',
        url: 'https://www.bsr.de/sperrmuell-buchen',
        publisher: 'Berliner Stadtreinigung',
        checked: '2027-01-02',
      },
      {
        label: 'Elektroaltgeräte richtig entsorgen',
        url: 'https://www.bsr.de/elektrogeraete',
        publisher: 'Berliner Stadtreinigung',
        checked: '2026-07-30',
      },
    ],
    published: '2026-07-30',
    updated: '2027-01-02',
  },

  /* ================================================================== */
  {
    slug: 'wohnungsaufloesung-checkliste-pdf',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Wohnungsauflösung: Checkliste zum Ausdrucken',
    navLabel: 'Checkliste Wohnungsauflösung',
    metaTitle: 'Wohnungsauflösung Checkliste: kostenloses PDF für Berlin',
    metaDescription:
      'Kostenlose Checkliste für die Wohnungsauflösung: Unterlagen, Sortierung, Termine, Entsorgung und Wohnungsübergabe in der richtigen Reihenfolge planen.',
    answer:
      'Eine Wohnungsauflösung beginnt mit Terminen, Vollmachten und einer klaren Sortierung. Sichern Sie zuerst Unterlagen und persönliche Gegenstände, bevor etwas abgeholt oder entsorgt wird.\n\nDanach folgen Räumung, Abmeldungen und Wohnungsübergabe. Die kostenlose PDF-Checkliste führt in der richtigen Reihenfolge durch alle Schritte und bietet Platz für Termine, Zuständigkeiten und Notizen.',
    teaser:
      'Alle Schritte von den Unterlagen bis zur Schlüsselübergabe – als Seite und kostenlose Druck-PDF.',
    blocks: [
      {
        h: 'Die fünf Phasen einer Wohnungsauflösung',
        steps: [
          {
            title: 'Auftrag und Fristen klären',
            text: 'Mietende, Übergabetermin, Vollmacht und entscheidungsberechtigte Personen festhalten. Bei einem Nachlass zuerst die Erb- und Verfügungsberechtigung klären.',
          },
          {
            title: 'Unterlagen und Persönliches sichern',
            text: 'Verträge, Urkunden, Fotos, Schlüssel, Wertsachen, Medikamente und digitale Geräte aus der späteren Sortierung herausnehmen.',
          },
          {
            title: 'Bestand sichtbar entscheiden',
            text: 'Mit vier eindeutigen Kategorien arbeiten: behalten, verkaufen oder verschenken, spenden, entsorgen. Unklare Dinge bekommen eine begrenzte Prüfzone statt vieler verteilter Stapel.',
          },
          {
            title: 'Räumung und Zusatzarbeiten planen',
            text: 'Volumen, Etage, Aufzug, Keller, Dachboden, Demontage, Bodenbeläge und Trageweg vollständig aufnehmen. Erst danach Angebote vergleichen.',
          },
          {
            title: 'Übergabe vorbereiten',
            text: 'Zählerstände, Schlüssel, Zustand und offene Arbeiten dokumentieren. Zwischen Räumung und Übergabe möglichst einen Puffertag lassen.',
          },
        ],
      },
      {
        h: 'Was muss vor der ersten Entsorgung gesichert werden?',
        list: [
          'Personalausweise, Geburts- und Heiratsurkunden, Testamente und Vollmachten',
          'Mietvertrag, Übergabeprotokolle, Betriebskosten- und Versorgerunterlagen',
          'Bank-, Versicherungs-, Renten- und Steuerunterlagen',
          'Schlüssel für Wohnung, Keller, Briefkasten, Garage und Schließfächer',
          'Medikamente, Hilfsmittel und sensible Gesundheitsunterlagen',
          'Fotos, Briefe, Schmuck, Sammlungen und Erinnerungsstücke',
          'Computer, Telefone, Datenträger und Zugangsdaten',
          'Gegenstände, über die mehrere Angehörige gemeinsam entscheiden müssen',
        ],
        note: {
          title: 'Bei einem Todesfall',
          text: 'Nichts endgültig verwerten oder entsorgen, solange nicht geklärt ist, wer verfügen darf und ob eine Erbausschlagung erwogen wird. Die [Reihenfolge nach einem Todesfall](/ratgeber/haushaltsaufloesung-nach-todesfall/) ist gesondert erklärt.',
          tone: 'caution',
        },
      },
      {
        h: 'Welche Angaben braucht ein vergleichbares Angebot?',
        table: {
          caption: 'Diese Angaben sollten bei allen angefragten Betrieben identisch sein',
          head: ['Bereich', 'Benötigte Angabe', 'Typischer Nachweis'],
          rows: [
            ['Objekt', 'Räume, Keller, Dachboden, Balkon und Nebenflächen', 'Raumliste und Übersichtsfotos'],
            ['Zugang', 'Etage, Aufzug, Treppenhaus und Trageweg', 'Fotos von Zugang und Straße'],
            ['Bestand', 'Füllgrad, große Möbel, Elektrogeräte, Sondermaterial', 'Fotos bei geöffneten Schränken'],
            ['Leistungsumfang', 'Demontage, Bodenbeläge, Reinigung, Übergabe', 'schriftliche Aufgabenliste'],
            ['Termin', 'Räumungsfenster und späteste Übergabe', 'bestätigter Terminplan'],
            ['Abrechnung', 'enthaltene Arbeiten und mögliche Zusatzkosten', 'schriftliches Angebot'],
          ],
        },
        p: [
          'Wenn jeder Betrieb andere Informationen erhält, sind die Preise nicht vergleichbar. Schicken Sie deshalb dieselbe Raumliste und dieselben Fotos an alle angefragten Unternehmen.',
          'Die Anleitung [Welche Fotos braucht ein Angebot?](/ratgeber/welche-fotos-fuer-ein-angebot/) zeigt, welche Aufnahmen Volumen und Arbeitsweg sichtbar machen.',
        ],
      },
      {
        h: 'Was gehört in die letzte Übergabeprüfung?',
        list: [
          'alle vereinbarten Räume und Nebenflächen vollständig kontrolliert',
          'Fenster, Türen, Einbauten und sichtbare Schäden fotografiert',
          'Strom-, Gas-, Wasser- und Heizungszähler abgelesen und fotografiert',
          'Anzahl und Art aller übergebenen Schlüssel notiert',
          'offene Arbeiten nur konkret und mit Zuständigkeit ins Protokoll aufgenommen',
          'Protokoll vollständig gelesen und eine unterschriebene Kopie erhalten',
          'Versorger, Versicherungen und relevante Vertragspartner informiert',
          'Nachsendeauftrag und neue Kontaktadresse eingerichtet, falls erforderlich',
        ],
        p: [
          'Ein Übergabeprotokoll dokumentiert den Zustand und kann spätere Streitpunkte reduzieren. Unterschreiben Sie keine pauschalen Zusatzpflichten, die Sie nicht geprüft haben. Bei Unsicherheit hilft eine unabhängige Mietrechtsberatung.',
          'Eine ausführlichere Vorbereitung steht in der [Checkliste zur Wohnungsübergabe](/ratgeber/checkliste-wohnungsuebergabe/).',
        ],
      },
      {
        h: 'Wie benutze ich die PDF-Checkliste?',
        p: [
          'Drucken Sie die Liste aus und tragen Sie oben Objekt, Übergabetermin und verantwortliche Person ein. Jede Aufgabe hat ein Kontrollkästchen sowie Platz für Termin oder Notiz.',
          'Bei mehreren Beteiligten empfiehlt sich eine Farbe pro Person. Fotografieren Sie die ausgefüllte Liste nach jedem Termin, damit keine Information nur auf einem einzelnen Blatt bleibt.',
          'Die PDF enthält bewusst keine Preise und keine pauschalen rechtlichen Aussagen. Sie ist ein Arbeitsplan, der sich für Umzug, Haushaltsauflösung, Nachlassauflösung und Übergabe anpassen lässt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wie früh sollte eine Wohnungsauflösung beginnen?',
        a: 'Sobald der Übergabetermin feststeht, sollte rückwärts geplant werden. Bei einer vollständig eingerichteten Wohnung sind mehrere Wochen Vorlauf sinnvoll. Zwischen Räumung und Übergabe sollte möglichst mindestens ein Puffertag liegen, damit vergessene Bereiche oder offene Arbeiten nicht am Übergabetermin auffallen.',
      },
      {
        q: 'Muss die Wohnung besenrein übergeben werden?',
        a: 'Maßgeblich sind Mietvertrag, wirksame Vereinbarungen und der konkrete Zustand. Besenrein bedeutet üblicherweise grob gereinigt und frei von zurückgelassenem Besitz, ist aber keine pauschale Renovierungspflicht. Bei Streit über Schönheitsreparaturen sollten Sie den Vertrag unabhängig prüfen lassen.',
      },
      {
        q: 'Kann ich die Checkliste auch für einen Nachlass verwenden?',
        a: 'Ja, aber erst nachdem geklärt ist, wer über den Nachlass verfügen darf. Ergänzen Sie bei einer Erbengemeinschaft die entscheidungsberechtigten Personen und dokumentieren Sie Freigaben. Persönliche Unterlagen und Erinnerungsstücke sollten vor jeder Verkaufs- oder Entsorgungsentscheidung gesondert gesichert werden.',
      },
    ],
    related: ['checkliste-wohnungsuebergabe', 'haushaltsaufloesung-nach-todesfall', 'welche-fotos-fuer-ein-angebot'],
    services: ['wohnungsaufloesung-berlin', 'haushaltsaufloesung-berlin', 'nachlassaufloesung-berlin'],
    sources: [
      {
        label: '10 Fragen zur Wohnungsrückgabe',
        url: 'https://www.berliner-mieterverein.de/magazin/online/hintergrund/10-fragen-zur-wohnungsrueckgabe-wie-eine-gute-uebergabe-gelingt-121822.htm',
        publisher: 'Berliner Mieterverein',
        checked: '2026-07-30',
      },
      {
        label: 'Hinweise zu Übergabeprotokoll und Zählerständen',
        url: 'https://www.verbraucherzentrale.de/sites/default/files/2021-12/energiefuhrerschein_unterrichtsvorschlag_uberarbeitet.pdf',
        publisher: 'Verbraucherzentrale',
        checked: '2026-07-30',
      },
    ],
    download: {
      href: '/downloads/wohnungsaufloesung-checkliste.pdf',
      label: 'Wohnungsauflösung-Checkliste als PDF',
      description:
        'Vier Seiten mit Aufgaben, Kontrollkästchen, Zuständigkeiten und Platz für Übergabetermin, Zählerstände und Schlüssel.',
    },
    published: '2026-07-30',
    updated: '2026-07-30',
  },
  /* ================================================================== */
  {
    slug: 'geerbte-wohnung-verkaufsfertig-machen',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Geerbte Wohnung verkaufs- oder vermietfertig machen',
    navLabel: 'Wohnung verkaufsfertig machen',
    metaTitle: 'Geerbte Wohnung verkaufsfertig machen: Reihenfolge in Berlin',
    metaDescription:
      'Geerbte Wohnung in Berlin verkaufen oder vermieten: in welcher Reihenfolge Räumung, Rückbau, Wände, Boden und Küche geplant werden und was vorher geklärt sein muss.',
    answer:
      'Eine geerbte Wohnung wird in einer festen Reihenfolge hergerichtet: zuerst klären, wer verfügen darf, dann räumen, zurückbauen, Wände erneuern, Boden verlegen und zuletzt Küche und Möbel montieren.\n\nWer diese Schritte in einem Zeitplan bündelt, vermeidet Leerstand zwischen den Arbeiten. Ob verkauft oder vermietet wird, bestimmt, wie weit die Arbeiten gehen sollten.',
    teaser: 'Von der Räumung bis zur Küche: welche Arbeiten in welcher Reihenfolge anstehen.',
    blocks: [
      {
        h: 'Was vor dem ersten Handgriff geklärt sein muss',
        p: [
          'Solange nicht feststeht, wer über den Nachlass verfügen darf, sollte weder geräumt noch umgebaut werden. Was in welcher Reihenfolge zu klären ist, beschreibt der Ratgeber zur [Haushaltsauflösung nach einem Todesfall](/ratgeber/haushaltsaufloesung-nach-todesfall/).',
          'Danach entscheidet das Ziel über den Umfang. Bei einem Verkauf kann es genügen, die Wohnung zu räumen und den Zustand zu dokumentieren, wenn Käufer ohnehin selbst umbauen wollen. Ob sich Arbeiten vor dem Verkauf lohnen, kann eine Maklerin oder ein Sachverständiger einschätzen. Bei einer Neuvermietung muss die Wohnung dagegen in einem bewohnbaren Zustand übergeben werden.',
        ],
      },
      {
        h: 'Die Reihenfolge: von grob nach fein',
        steps: [
          {
            title: 'Räumen und sichern',
            text: 'Unterlagen, Erinnerungsstücke und Wertsachen werden vor der Räumung gesichert. Wie das abläuft, steht unter [Nachlassauflösung](/leistungen/nachlassaufloesung-berlin/). War die Wohnung stark zugestellt, gilt ein eigenes Vorgehen, siehe [Messiwohnung räumen](/leistungen/messiwohnung-raeumen/).',
          },
          {
            title: 'Zurückbauen',
            text: 'Alte Teppiche, Einbauschränke, Küchen und Lampen kommen heraus, bevor neu gebaut wird. Das ist die [Demontage und der Rückbau](/leistungen/demontage-rueckbau/).',
          },
          {
            title: 'Räume verändern',
            text: 'Soll eine Raumtrennung entstehen oder eine Wand verkleidet werden, folgt der [Trockenbau](/leistungen/trockenbau-berlin/), solange noch kein neuer Boden liegt.',
          },
          {
            title: 'Wände erneuern',
            text: 'Streichen und Tapezieren kommen vor dem Boden, damit Farbe und Kleister nicht auf den neuen Belag gelangen. [Malerarbeiten](/leistungen/malerarbeiten-berlin/) führen wir selbst aus; [Tapezieren](/leistungen/tapezieren-berlin/) führen wir ebenfalls selbst aus.',
          },
          {
            title: 'Boden verlegen',
            text: 'Laminat, Klick-Vinyl oder Teppichboden werden auf den geprüften Untergrund gelegt, siehe [Bodenbelag verlegen](/leistungen/bodenbelag-verlegen-berlin/).',
          },
          {
            title: 'Küche und Möbel montieren',
            text: 'Zuletzt kommen die [Küchenmontage](/leistungen/kuechenmontage-berlin/) und, wenn die Wohnung möbliert übergeben wird, die [Möbelmontage](/leistungen/moebelmontage-berlin/).',
          },
          {
            title: 'Reinigen und übergeben',
            text: 'Am Ende stehen Endreinigung, Zählerstände und Schlüssel. Was dabei nicht fehlen darf, steht in der [Checkliste zur Wohnungsübergabe](/ratgeber/checkliste-wohnungsuebergabe/).',
          },
        ],
      },
      {
        h: 'Warum ein gemeinsamer Zeitplan Leerstand spart',
        p: [
          'Jeder Schritt wartet auf den vorherigen. Werden Räumung, Rückbau, Boden und Küche an verschiedene Betriebe vergeben, entstehen zwischen den Terminen Lücken, in denen die Wohnung leer steht.',
          'Während dieser Zeit laufen Kosten wie Hausgeld, Grundsteuer oder Versorgungsverträge weiter. Ein abgestimmter Ablauf mit festen Übergaben zwischen den Arbeitsschritten verkürzt diese Phase, auch wenn einzelne Arbeiten über einen Fachbetrieb laufen.',
        ],
      },
      {
        h: 'Was in Berliner Altbau- und Plattenbauwohnungen zu prüfen ist',
        list: [
          'Unter altem Teppich können Holzdielen, Estrich, Betonplatten oder mehrere frühere Beläge liegen. Der Untergrund entscheidet, ob ein neuer Boden direkt verlegt werden kann.',
          'Feuchte Stellen und Schimmel werden vor Wand- und Bodenarbeiten geklärt, nicht überdeckt.',
          'Arbeiten an Elektro-, Gas- und Wasserleitungen gehören zu einer zugelassenen Fachfirma.',
          'Bei älteren Häusern Zugang, Treppenhaus und Parkmöglichkeit für Material und Abtransport vorab klären.',
        ],
        note: {
          title: 'Verdacht auf Schadstoffe',
          text: 'Alte Bodenplatten und dunkle Kleberschichten können Asbest oder andere Schadstoffe enthalten. Bei Verdacht nichts aufnehmen oder anbohren, bevor das Material von einer Fachfirma geprüft ist.',
          tone: 'caution',
        },
      },
      {
        h: 'Was Sie für eine Anfrage zusammenstellen sollten',
        list: [
          'Ziel: Verkauf, Neuvermietung oder Eigennutzung',
          'Fester Termin, etwa ein Notar- oder Mietbeginn',
          'Fotos aller Räume, auch von Böden und Wänden. Hinweise dazu stehen im Ratgeber [Welche Fotos für ein Angebot?](/ratgeber/welche-fotos-fuer-ein-angebot/)',
          'Welche Arbeiten anstehen und welche Sie selbst oder andere Betriebe übernehmen',
          'Wer Schlüssel hat und wer Entscheidungen treffen darf',
        ],

        p: ['Übernimmt eine Verwaltung oder ein Makler die Vorbereitung mehrerer Einheiten, sollten Objektliste, Freigaben und Schlüsselzuständigkeit je Einheit festgehalten werden. Der Ablauf für [Hausverwaltungen und Immobilienpartner](/hausverwaltungen-immobilienpartner/) hilft, Räumung und Übergabe gemeinsam zu beschreiben, ohne pauschal jede Renovierungsarbeit mitzubestellen.'],
      },
    ],
    faq: [
      {
        q: 'Muss eine geerbte Wohnung vor dem Verkauf renoviert werden?',
        a: 'Eine allgemeine Pflicht dazu gibt es nicht. Ob sich Arbeiten vor dem Verkauf lohnen, hängt von Lage, Zustand und Käuferkreis ab. Eine Maklerin oder ein Sachverständiger kann einschätzen, welche Maßnahmen sinnvoll sind.',
      },
      {
        q: 'Kann alles in einem Auftrag geplant werden?',
        a: 'Räumung, Rückbau, Trockenbau, Bodenverlegung sowie Küchen- und Möbelmontage können in einem gemeinsamen Ablauf geplant werden. Malerarbeiten führen wir selbst aus. Tapezierarbeiten führen wir selbst aus. Beide Positionen werden im Angebot getrennt ausgewiesen.',
      },
      {
        q: 'Wie lange dauert es, eine Wohnung herzurichten?',
        a: 'Das hängt vom Umfang ab und lässt sich erst nach einer Besichtigung oder aussagekräftigen Fotos seriös einschätzen. Planen Sie zwischen den Arbeitsschritten Puffer ein, etwa für Lieferzeiten von Boden und Küche.',
      },
    ],
    related: ['haushaltsaufloesung-nach-todesfall', 'checkliste-wohnungsuebergabe', 'laminat-oder-vinyl-mietwohnung'],
    services: ['nachlassaufloesung-berlin', 'innenausbau-berlin', 'bodenbelag-verlegen-berlin'],
    published: '2026-10-21',
    updated: '2026-10-22',
  },

  /* ================================================================== */
  {
    slug: 'laminat-oder-vinyl-mietwohnung',
    status: 'published',
    hub: 'ratgeber',
    h1: 'Laminat oder Klick-Vinyl in der Mietwohnung?',
    navLabel: 'Laminat oder Vinyl',
    metaTitle: 'Laminat oder Vinyl in der Mietwohnung? Vergleich für Vermieter',
    metaDescription:
      'Laminat oder Klick-Vinyl für eine Mietwohnung in Berlin: Unterschiede bei Feuchtigkeit, Raumschall, Untergrund und Austausch – und wann welcher Belag passt.',
    answer:
      'Für Küche, Flur und stark genutzte Mietwohnungen ist Klick-Vinyl mit Kunststoffkern meist die robustere Wahl, weil es Feuchtigkeit besser verträgt. Laminat bewährt sich in trockenen Wohn- und Schlafräumen.\n\nEntscheidend sind außerdem Untergrund, Trittschalldämmung und die Nutzungsklasse des Produkts. Diese Punkte werden vor dem Verlegen geprüft.',
    teaser: 'Feuchtigkeit, Raumschall, Untergrund: worin sich die beiden Beläge im Alltag unterscheiden.',
    blocks: [
      {
        h: 'Worin sich Laminat und Klick-Vinyl unterscheiden',
        table: {
          caption: 'Laminat und Klick-Vinyl im Vergleich',
          head: ['Merkmal', 'Laminat', 'Klick-Vinyl'],
          rows: [
            ['Aufbau', 'Trägerplatte aus Holzwerkstoff mit Dekor- und Schutzschicht', 'Kunststoffbelag, je nach Produkt mit Kunststoff- oder Holzwerkstoffkern'],
            ['Feuchtigkeit', 'An Fugen und Kanten empfindlich gegen stehendes Wasser', 'Mit Kunststoffkern deutlich unempfindlicher, mit Holzwerkstoffkern ähnlich wie Laminat'],
            ['Geräusch im Raum', 'Härter, beim Gehen hörbarer', 'Weicher, im Raum meist leiser'],
            ['Untergrund', 'Verzeiht kleine Unebenheiten eher', 'Dünne Dielen zeichnen Unebenheiten ab, Untergrund muss sehr eben sein'],
            ['Einzelne Diele tauschen', 'Möglich, Klickreihen werden vom Rand her aufgenommen', 'Möglich, gleiches Vorgehen'],
          ],
        },
      },
      {
        h: 'Welcher Belag in welchen Raum gehört',
        p: [
          'In Küche und Flur, wo Wasser verschüttet und nasse Schuhe abgestellt werden, ist Klick-Vinyl mit Kunststoffkern die sicherere Wahl. In Wohn- und Schlafräumen ohne Feuchtebelastung ist Laminat eine bewährte Lösung.',
          'Ein einheitlicher Belag in der ganzen Wohnung wirkt ruhiger und spart Übergangsprofile. Wer das will, wählt das Material nach dem anspruchsvollsten Raum. Für Bäder gilt: nur Produkte, die der Hersteller ausdrücklich für Nassbereiche freigibt.',
        ],
      },
      {
        h: 'Worauf Vermieter beim Kauf achten sollten',
        list: [
          '**Nutzungsklasse:** Die Einstufung nach EN ISO 10874 zeigt, für welche Beanspruchung ein Belag gedacht ist. Bei wechselnden Mietern kann sich eine Klasse lohnen, die auch für leichte gewerbliche Nutzung ausgewiesen ist.',
          '**Kern bei Vinyl:** Nicht jedes Klick-Vinyl ist wasserfest. Steht dort eine Trägerplatte aus Holzwerkstoff, reagiert es an den Fugen ähnlich wie Laminat.',
          '**Fußbodenheizung:** Nur Produkte verwenden, die der Hersteller für Fußbodenheizung freigibt, samt passender Dämmunterlage.',
          '**Trittschall:** Im Mehrfamilienhaus gehört eine Dämmunterlage dazu, die der Hersteller für den Belag vorsieht. In Eigentumswohnungen kann die Gemeinschaftsordnung zusätzliche Vorgaben machen.',
          '**Reserve:** Ein Paket derselben Charge aufbewahren. Spätere Nachkäufe weichen in Farbe oder Klickprofil oft ab.',
        ],
      },
      {
        h: 'Was der Untergrund entscheidet',
        p: [
          'Beide Beläge werden schwimmend verlegt, also nicht verklebt. Der Untergrund muss trotzdem fest, trocken und eben sein. Alte Holzdielen im Altbau dürfen nicht federn oder knarren, neuer Estrich muss ausreichend trocken sein.',
          'Ob ein Ausgleich nötig ist, zeigt sich erst, wenn der alte Belag entfernt ist. Deshalb wird der Untergrund vor dem Verlegen geprüft und ein nötiger Ausgleich vorher benannt. Wie Aufnahme, Prüfung und Verlegung ablaufen, steht unter [Bodenbelag verlegen](/leistungen/bodenbelag-verlegen-berlin/).',
          'Der alte Teppich oder eine Einbauküche werden vorher im selben Ablauf ausgebaut und entsorgt. Parkett-, Estrich- und Fliesenarbeiten gehören nicht zu unserem Leistungsumfang.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist Klick-Vinyl immer wasserfest?',
        a: 'Nein. Produkte mit Kunststoffkern vertragen Feuchtigkeit deutlich besser. Klick-Vinyl mit einer Trägerplatte aus Holzwerkstoff kann an den Fugen ähnlich wie Laminat aufquellen. Maßgeblich ist die Angabe des Herstellers.',
      },
      {
        q: 'Kann man Laminat oder Vinyl auf alte Dielen legen?',
        a: 'Häufig ja, wenn die Dielen fest, trocken und eben genug sind. Lose oder stark unebene Dielen müssen vorher befestigt oder ausgeglichen werden. Das wird vor dem Angebot am Untergrund geprüft.',
      },
      {
        q: 'Wird auch Parkett verlegt?',
        a: 'Nein. Parkett- und Estricharbeiten gehören nicht zu unserem Leistungsumfang. Verlegt werden Laminat, Klick-Vinyl und Teppichboden.',
      },
    ],
    related: ['geerbte-wohnung-verkaufsfertig-machen', 'checkliste-wohnungsuebergabe', 'welche-fotos-fuer-ein-angebot'],
    services: ['bodenbelag-verlegen-berlin'],
    published: '2026-10-21',
    updated: '2026-10-21',
  },
];

export const publishedGuides = guides.filter((g) => g.status === 'published');
export const costGuides = publishedGuides.filter((g) => g.hub === 'kosten');
export const adviceGuides = publishedGuides.filter((g) => g.hub === 'ratgeber');

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

/** Nur veröffentlichte verwandte Ratgeber – verhindert tote Links. */
export function relatedGuides(slugs: string[] | undefined): Guide[] {
  if (!slugs) return [];
  return slugs
    .map((s) => getGuide(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g) && g!.status === 'published');
}
