import type { Town } from './types.ts';

/**
 * Weitere Orte im Einsatzgebiet bis rund 120 Kilometer ab Berlin (REGION-2026-01).
 *
 * Die Texte beschreiben öffentlich nachvollziehbare Ortsgliederung, Bebauung
 * und Entsorgungswege. Quellen je Ort: docs/QUELLEN-ORTSSEITEN.md.
 * Sie behaupten bewusst keine Einsätze, Fahrzeiten, Referenzen oder Preise.
 * Entfernungen sind Luftlinie ab Berlin-Mitte, gerundet.
 */
export const additionalTowns: Town[] = [
  /* ------------------------------------------------ Direkt um Berlin */
  {
    slug: 'hennigsdorf',
    status: 'published',
    ring: 'nah',
    nearby: ['oranienburg', 'falkensee', 'bernau-bei-berlin'],
    name: 'Hennigsdorf',
    county: 'Landkreis Oberhavel',
    h1: 'Entrümpelung und Umzug in Hennigsdorf',
    metaTitle: 'Entrümpelung & Umzug Hennigsdorf: Wohnung, Haus, Keller',
    metaDescription:
      'Entrümpelung, Wohnungsauflösung und Umzug in Hennigsdorf, Nieder Neuendorf und Stolpe-Süd. Was bei Mietwohnung, Genossenschaft und Haus zu klären ist.',
    answer:
      'In Hennigsdorf räumen wir Wohnungen, Häuser und Keller und übernehmen Umzüge von und nach Berlin. Die Stadt grenzt an Berlin-Heiligensee und hat zwei Gesichter: Mehrfamilienhäuser in der Kernstadt und viele Häuser in Nieder Neuendorf und Stolpe-Süd. In der Kernstadt zählen Etage und Übergabetermin, in den Siedlungen Keller, Garage und Garten.',
    quarters: ['Kernstadt', 'Hennigsdorf Nord', 'Fontanesiedlung', 'Nieder Neuendorf', 'Stolpe-Süd', 'Papenberge', 'Neubrück'],
    intro: [
      'Hennigsdorf liegt nordwestlich von Berlin an der Havel, rund 20 Kilometer Luftlinie vom Berliner Zentrum entfernt. Weil die Stadt direkt an Reinickendorf anschließt, lassen sich auch kleinere Abholungen gut mit Terminen im Berliner Norden verbinden.',
      'Anders als in vielen Umlandgemeinden wohnt hier ein großer Teil der Menschen zur Miete oder in einer Genossenschaftswohnung. Bei einer Wohnungsauflösung geht es deshalb oft um dieselben Fragen wie in Berlin: Was verlangt die Vermieterseite bei der Rückgabe, muss der Keller leer sein, dürfen Einbauten bleiben?',
    ],
    buildings: [
      'Mehrfamilienhäuser in der Kernstadt, je nach Baujahr mit oder ohne Aufzug',
      'Neuere Wohnanlagen im Zentrum, zum Beispiel die Fontanehöfe',
      'Nieder Neuendorf: Wohnhäuser und Reihenhäuser nahe Havel und Havelkanal',
      'Stolpe-Süd: Siedlung mit Einfamilienhäusern und Gärten',
      'Kellerabteile in den Geschosswohnungen, Garagen und Schuppen bei den Häusern',
    ],
    access: [
      'Von Berlin aus führt der Weg durch Heiligensee oder die A111 nach Hennigsdorf.',
      'Vor Mehrfamilienhäusern ist zu klären, ob das Fahrzeug vor dem Eingang oder nur am Straßenrand stehen darf.',
      'Bei Wohnanlagen mit langen Fußwegen zählt die Strecke vom Eingang bis zur Straße. Ein Foto davon erspart Rückfragen.',
      'In Nieder Neuendorf und Stolpe-Süd ist die Zufahrt bis ans Grundstück meist möglich.',
    ],
    blocks: [
      {
        h: 'Genossenschafts- oder Mietwohnung zurückgeben',
        p: [
          'Klären Sie vor der Räumung schriftlich, was bei der Rückgabe erwartet wird. Typische Punkte sind Einbauküche, Deckenverkleidung, Bodenbelag, Markise und das Kellerabteil. Was entfernt werden muss, gehört mit in die Anfrage, weil es Zeit und eine eigene Entsorgung braucht.',
          'Nennen Sie uns den Übergabetermin zuerst. Wir planen die [Wohnungsauflösung](/leistungen/wohnungsaufloesung-berlin/) dann rückwärts, damit zwischen Räumung und Schlüsselabgabe noch Luft bleibt.',
          'Sind Sie selbst Vermieterin, Genossenschaft oder Verwaltung und haben mehrere Einheiten? Für Sie gibt es die Seite [Räumungen für Hausverwaltungen](/hausverwaltungen-immobilienpartner/).',
        ],
      },
      {
        h: 'Sperrmüll über den Landkreis oder eine Räumung?',
        p: [
          'Für einzelne Möbel gibt es in Oberhavel eine kommunale Abholung: Haushalte können ihren Sperrmüll einmal im Jahr kostenlos abholen lassen, angemeldet über den Landkreis. Seit Ende Januar 2026 nehmen außerdem die Recyclinghöfe in Germendorf und Gransee haushaltsübliche Mengen ohne Anmeldung an.',
          'Dieser Weg passt, wenn Sie die Sachen selbst an die Straße stellen oder hinfahren können. Eine Räumung lohnt sich, wenn aus der Wohnung oder dem Keller getragen werden muss, der Termin feststeht oder mehr als ein paar Einzelstücke wegmüssen.',
        ],
      },
      {
        h: 'Umzug zwischen Hennigsdorf und Berlin',
        list: [
          'Beide Adressen mit Postleitzahl, Etage und Aufzug angeben',
          'Für die Berliner Seite früh klären, ob eine Halteverbotszone nötig ist',
          'Sperrige Stücke wie Wohnwand, Sofa und Waschmaschine einzeln nennen',
          'Sagen, was nicht mitkommt: Transport und Entsorgung lassen sich an einem Tag verbinden',
        ],
      },
    ],
    cases: [],
    focusServices: ['wohnungsaufloesung-berlin', 'umzug-berlin', 'entruempelung-berlin'],
    faq: [
      {
        q: 'Kommen Sie auch für kleinere Mengen nach Hennigsdorf?',
        a: 'Ja. Hennigsdorf liegt direkt an der Stadtgrenze, deshalb lassen sich auch ein Keller oder einzelne Möbel einplanen. Wenn Sie beim Tag flexibel sind, verbinden wir die Fahrt mit einem Termin im Berliner Norden.',
      },
      {
        q: 'Was muss ich bei einer Wohnung mit Kellerabteil angeben?',
        a: 'Nummer und ungefähre Größe des Abteils, die Kellertreppe und ob das Licht funktioniert. Am besten schicken Sie ein Foto vom geöffneten Abteil. So ist der Keller von Anfang an Teil der Einschätzung und nicht erst am Einsatztag Thema.',
      },
      {
        q: 'Räumen Sie auch in Nieder Neuendorf und Stolpe-Süd?',
        a: 'Ja, beide Ortsteile gehören zu Hennigsdorf und damit zum Einsatzgebiet. Bei Häusern fragen wir zusätzlich nach Garage, Schuppen und Garten, weil dort oft genauso viel steht wie in den Wohnräumen.',
      },
      {
        q: 'Können Sie eine Einbauküche mit ausbauen?',
        a: 'Ja, wenn sie bei der Anfrage genannt ist. Wasser und Strom müssen vorher fachgerecht getrennt sein. Schicken Sie ein Foto der Küche und sagen Sie dazu, ob sie entsorgt werden oder mit in die neue Wohnung soll.',
      },
    ],
    differentiator:
      'Umlandstadt mit hohem Anteil an Miet- und Genossenschaftswohnungen direkt an Heiligensee. Schwerpunkt Rückgabe der Wohnung; Vergleich mit der kommunalen Sperrmüllabholung in Oberhavel.',
    updated: '2026-12-30',
  },
  {
    slug: 'oranienburg',
    status: 'published',
    ring: 'nah',
    nearby: ['hennigsdorf', 'bernau-bei-berlin', 'eberswalde'],
    name: 'Oranienburg',
    county: 'Landkreis Oberhavel',
    h1: 'Entrümpelung und Umzug in Oranienburg',
    metaTitle: 'Entrümpelung & Umzug Oranienburg und alle Ortsteile',
    metaDescription:
      'Haushaltsauflösung, Entrümpelung und Umzug in Oranienburg, Lehnitz, Sachsenhausen und den übrigen Ortsteilen. Mit Tipps zu Termin, Sperrkreis und Nebengebäuden.',
    answer:
      'In Oranienburg lösen wir Haushalte auf, räumen Häuser und Wohnungen und übernehmen Umzüge. Zur Stadt gehören neben der Kernstadt acht Ortsteile, von Lehnitz bis Zehlendorf. Nennen Sie deshalb immer den Ortsteil: Er entscheidet, ob es um eine Etagenwohnung oder um ein Haus mit Scheune, Schuppen und Garten geht.',
    quarters: ['Kernstadt', 'Friedrichsthal', 'Germendorf', 'Lehnitz', 'Malz', 'Sachsenhausen', 'Schmachtenhagen', 'Wensickendorf', 'Zehlendorf'],
    intro: [
      'Oranienburg liegt knapp 30 Kilometer Luftlinie nördlich vom Berliner Zentrum. Das Stadtgebiet ist weitläufig: Zwischen der Kernstadt an der Havel und Dörfern wie Wensickendorf oder Zehlendorf liegen Wald, Wasser und einige Kilometer Landstraße.',
      'Für eine Räumung heißt das: Die Adresse sagt mehr als der Stadtname. In der Kernstadt geht es häufig um Wohnungen mit Kellerabteil. In den Ortsteilen kommen Nebengebäude dazu, in denen sich über Jahrzehnte Werkzeug, Holz und Gartengerät gesammelt haben.',
    ],
    buildings: [
      'Mehrfamilienhäuser in der Kernstadt, zum Beispiel im Quartier Weiße Stadt',
      'Einfamilienhäuser und Siedlungshäuser in Lehnitz, Sachsenhausen und Friedrichsthal',
      'Dörfliche Grundstücke mit Scheune oder Stall in Schmachtenhagen, Wensickendorf und Zehlendorf',
      'Garagen und Schuppen, die bei der ersten Schätzung oft vergessen werden',
    ],
    access: [
      'Die Anfahrt führt über die A111 und die B96. Für die östlichen Ortsteile kommt Landstraße dazu.',
      'In der Kernstadt ist vor manchen Häusern kein freier Stellplatz sicher. Dann ist eine Halteverbotszone sinnvoll.',
      'Auf dörflichen Grundstücken zählt die Durchfahrt: Breite des Tors, Untergrund und der Weg bis zum hinteren Gebäude.',
      'Bei Bombenentschärfungen können Straßen und Wohnungen kurzfristig gesperrt sein. Dafür braucht es einen Ausweichtermin.',
    ],
    blocks: [
      {
        h: 'Warum ein Ausweichtermin in Oranienburg sinnvoll ist',
        p: [
          'Der Boden in Oranienburg ist noch stark mit Blindgängern aus dem Zweiten Weltkrieg belastet. Im Dezember 2026 wurde nach Angaben der Stadt die 240. Bombe seit 1990 geborgen. Bei einer Entschärfung wird ein Sperrkreis eingerichtet, der mehrere tausend Menschen betreffen kann. Solange er gilt, kommt niemand in die Wohnung.',
          'Die Stadt kündigt Sperrkreise an, manchmal aber nur kurz vorher. Planen Sie die Räumung deshalb nicht auf den letzten Tag vor der Schlüsselübergabe. Liegt Ihre Adresse in einem Sperrkreis, sagen Sie uns gleich Bescheid, damit wir den Termin verschieben können.',
        ],
      },
      {
        h: 'Haus im Ortsteil: so wird die Einschätzung brauchbar',
        steps: [
          {
            title: 'Wohnhaus aufnehmen',
            text: 'Jeden Raum von der Tür aus fotografieren, dazu Keller und Dachboden.',
          },
          {
            title: 'Nebengebäude öffnen',
            text: 'Scheune, Stall, Werkstatt und Garage einzeln zeigen, auch die hinteren Ecken.',
          },
          {
            title: 'Besonderes nennen',
            text: 'Farben, Altöl, Reifen, Bauschutt und Wellplatten gehören ausdrücklich in die Anfrage, weil sie eigene Entsorgungswege haben. Asbesthaltiges Material nehmen wir nicht mit.',
          },
          {
            title: 'Behalten und Weggeben trennen',
            text: 'Was in der Familie bleibt, vorher kennzeichnen oder in einen Raum stellen, der nicht geräumt wird.',
          },
        ],
      },
      {
        h: 'Kleine Mengen selbst wegbringen',
        p: [
          'Der Recyclinghof im Ortsteil Germendorf nimmt seit Ende Januar 2026 Sperrmüll aus Haushalten in üblicher Menge ohne Anmeldung an. Zusätzlich holt der Landkreis einmal im Jahr Sperrmüll kostenlos ab. Für ein altes Sofa ist das der günstigste Weg. Für ein ganzes Haus hilft eine [Haushaltsauflösung](/leistungen/haushaltsaufloesung-berlin/) mit einem festen Umfang.',
        ],
      },
    ],
    cases: [],
    focusServices: ['haushaltsaufloesung-berlin', 'nachlassaufloesung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Fahren Sie auch in die Ortsteile wie Schmachtenhagen oder Zehlendorf?',
        a: 'Ja, alle acht Ortsteile gehören zum Einsatzgebiet. Bitte schreiben Sie bei Zehlendorf dazu, dass der Oranienburger Ortsteil gemeint ist, sonst wird er leicht mit dem Berliner Ortsteil verwechselt.',
      },
      {
        q: 'Was passiert, wenn am Räumungstag eine Bombe entschärft wird?',
        a: 'Dann verschieben wir. Innerhalb eines Sperrkreises darf niemand arbeiten. Geben Sie uns Bescheid, sobald die Stadt den Bereich bekannt gibt, und planen Sie bei festen Übergaben von Anfang an einen zweiten Termin ein.',
      },
      {
        q: 'Räumen Sie auch Scheunen und Ställe?',
        a: 'Ja, wenn das Gebäude sicher betreten werden kann. Wir brauchen Fotos vom Inhalt, vom Tor und vom Dach. Morsche Böden oder lose Dachteile müssen vorher bekannt sein, weil sie über den Ablauf entscheiden.',
      },
      {
        q: 'Lohnt sich eine Besichtigung oder reichen Fotos?',
        a: 'Für eine Wohnung reichen gute Fotos meistens. Bei einem Haus mit mehreren Nebengebäuden empfehlen wir eine Besichtigung, weil Fotos die Menge in Scheune und Schuppen oft zu klein wirken lassen.',
      },
    ],
    differentiator:
      'Weitläufiges Stadtgebiet mit acht Ortsteilen und dörflichen Nebengebäuden. Eigener Abschnitt zu Bombenentschärfungen und Ausweichterminen, der nur hier relevant ist.',
    updated: '2026-12-30',
  },
  {
    slug: 'bernau-bei-berlin',
    status: 'published',
    ring: 'nah',
    nearby: ['ahrensfelde', 'eberswalde', 'oranienburg'],
    name: 'Bernau bei Berlin',
    county: 'Landkreis Barnim',
    h1: 'Entrümpelung und Umzug in Bernau bei Berlin',
    metaTitle: 'Entrümpelung & Umzug Bernau: Altstadt, Wohnung, Haus',
    metaDescription:
      'Entrümpelung, Wohnungsauflösung und Seniorenumzug in Bernau bei Berlin. Was in der Altstadt, in Friedenstal, Schönow und Ladeburg zu beachten ist.',
    answer:
      'In Bernau übernehmen wir Entrümpelungen, Wohnungsauflösungen und Umzüge, auch den Wechsel in eine kleinere Wohnung. Die Altstadt ist ungewöhnlich: Innerhalb der mittelalterlichen Mauer stehen viele Wohnhäuser aus der DDR-Zeit, meist mit drei Geschossen. Dort zählen Treppe und Halteplatz. In Schönow, Ladeburg und Birkholz geht es eher um Häuser mit Grundstück.',
    quarters: ['Altstadt', 'Friedenstal', 'Nibelungen', 'Bernau Süd', 'Schönow', 'Ladeburg', 'Birkholz', 'Birkholzaue', 'Börnicke', 'Lobetal', 'Waldfrieden', 'Birkenhöhe'],
    intro: [
      'Bernau liegt gut 20 Kilometer Luftlinie nordöstlich vom Berliner Zentrum, am Ende der S-Bahn-Linie S2. Die Stadt ist in den vergangenen Jahren stark gewachsen. Neben der Altstadt gibt es große Wohngebiete, neue Quartiere und acht Ortsteile.',
      'Ab 1975 ließ die DDR viele alte Häuser in der Bernauer Altstadt abreißen und durch meist dreigeschossige Neubauten ersetzen. Wer dort heute eine Wohnung räumt, hat es deshalb selten mit engen Altbautreppen zu tun. Aufwand entsteht eher durch Etagen ohne Aufzug und kurze Haltemöglichkeiten.',
    ],
    buildings: [
      'Altstadt: meist dreigeschossige Wohnhäuser der 1970er und 1980er Jahre, dazwischen einzelne historische Gebäude',
      'Wohngebiete mit Mehrfamilienhäusern, zum Beispiel in Bernau Süd und Friedenstal',
      'Neuere Quartiere mit Aufzug und Tiefgarage',
      'Schönow, Ladeburg und Waldfrieden: Einfamilienhäuser mit Garten, Garage und Schuppen',
      'Dorflagen wie Börnicke und Birkholz mit älteren Höfen und Nebengebäuden',
    ],
    access: [
      'Die Anfahrt läuft über die B2 oder die A10 und A11.',
      'In der Altstadt sind Straßen und Halteplätze knapp. Für einen Umzug sollte früh geklärt werden, wo das Fahrzeug stehen kann.',
      'Drei Geschosse ohne Aufzug sind für schwere Möbel machbar, kosten aber deutlich mehr Zeit als Erdgeschoss.',
      'In Neubauquartieren die Durchfahrtshöhe der Tiefgarage und die Regeln zur Aufzugnutzung vorher erfragen.',
    ],
    blocks: [
      {
        h: 'Vom Haus in Schönow in die Wohnung mit Aufzug',
        p: [
          'Viele Umzüge im Alter führen vom Haus mit Garten in eine Wohnung, die weniger Wege macht. Der schwierige Teil ist selten der Transport, sondern die Auswahl: Was passt in die neue Wohnung, was bekommt die Familie, was kommt weg?',
          'Beim [Seniorenumzug](/leistungen/seniorenumzug-berlin/) lässt sich beides zusammen planen, der Umzug und die Auflösung des bisherigen Haushalts. Messen Sie die Stellflächen in der neuen Wohnung aus, bevor Sie Möbel zusagen.',
        ],
      },
      {
        h: 'Checkliste für eine Wohnung in der Altstadt',
        list: [
          'Etage und Zahl der Treppenstufen bis zur Wohnungstür',
          'Foto des Treppenhauses mit dem engsten Absatz',
          'Halteplatz vor dem Haus und Entfernung bis zum Eingang',
          'Kellerabteil oder Dachboden, der zur Wohnung gehört',
          'Größte Möbelstücke mit Breite und Höhe, vor allem Wohnwand und Kleiderschrank',
        ],
        note: {
          title: 'Halteverbot rechtzeitig beantragen',
          text: 'In Brandenburg soll der Antrag mindestens 14 Tage vor dem Umzug gestellt werden. Die Schilder müssen außerdem einige Tage vorher stehen.',
          tone: 'info',
        },
      },
    ],
    cases: [],
    focusServices: ['wohnungsaufloesung-berlin', 'seniorenumzug-berlin', 'umzug-berlin', 'entruempelung-berlin'],
    faq: [
      {
        q: 'Räumen Sie auch Wohnungen ohne Aufzug in Bernau?',
        a: 'Ja. Wir tragen auch aus dem dritten Geschoss. Wichtig ist, dass Etage und Treppenhaus bei der Anfrage genannt sind, weil sie die Zahl der Helferinnen und Helfer und die Dauer bestimmen.',
      },
      {
        q: 'Ist in der Bernauer Altstadt eine Halteverbotszone nötig?',
        a: 'Bei einem kompletten Umzug oder einer Wohnungsauflösung ist sie meist sinnvoll. Für eine einzelne Abholung reicht oft ein kurzer Halt. Ein Foto der Straße vor dem Haus hilft bei der Entscheidung.',
      },
      {
        q: 'Gehören Lobetal, Börnicke und Birkholz zum Einsatzgebiet?',
        a: 'Ja, alle Bernauer Ortsteile gehören dazu. Bei älteren Höfen geben Sie bitte auch Scheune, Stall und Werkstatt an, damit die Menge von Anfang an stimmt.',
      },
      {
        q: 'Können Räumung und Umzug am selben Tag stattfinden?',
        a: 'Bei einer kleineren Wohnung ja. Zuerst wird verladen, was mitkommt, danach wird der Rest geräumt. Bei einem Haus planen wir zwei getrennte Termine, damit niemand unter Zeitdruck entscheidet, was behalten wird.',
      },
    ],
    differentiator:
      'Mittelalterliche Altstadt mit DDR-Neubauten innerhalb der Mauer, dreigeschossig statt Berliner Altbau. Schwerpunkt Wechsel vom Haus in die Wohnung und Checkliste für die Altstadt.',
    updated: '2026-12-30',
  },
  {
    slug: 'ahrensfelde',
    status: 'published',
    ring: 'nah',
    nearby: ['bernau-bei-berlin', 'hoppegarten', 'strausberg'],
    name: 'Ahrensfelde',
    county: 'Landkreis Barnim',
    h1: 'Entrümpelung und Umzug in Ahrensfelde',
    metaTitle: 'Entrümpelung & Umzug Ahrensfelde: Haus, Garage, Garten',
    metaDescription:
      'Hausentrümpelung und Umzug in Ahrensfelde, Blumberg, Eiche, Lindenberg und Mehrow. So bereiten Sie den Verkauf oder die Übergabe eines Hauses vor.',
    answer:
      'In Ahrensfelde räumen wir vor allem das, was zu einem Haus gehört: Wohnräume, Keller, Garage, Schuppen und Garten. Die Gemeinde liegt direkt hinter Marzahn und besteht aus Ahrensfelde, Blumberg, Eiche, Lindenberg und Mehrow. Einfamilienhäuser prägen das Bild. Auch Umzüge aus einer Berliner Wohnung ins eigene Haus übernehmen wir.',
    quarters: ['Ahrensfelde', 'Blumberg', 'Eiche', 'Lindenberg', 'Mehrow', 'Elisenau', 'Neu-Lindenberg', 'Trappenfelde'],
    intro: [
      'Ahrensfelde beginnt dort, wo die Hochhäuser von Marzahn enden, etwa 13 Kilometer Luftlinie vom Berliner Zentrum. Die fünf Ortsteile waren früher eigene Dörfer und liegen verstreut entlang der Stadtgrenze. Zwischen Lindenberg im Westen und Mehrow im Osten liegt ein gutes Stück Weg.',
      'Neben älteren Dorfkernen gibt es Siedlungen, die nach 1990 gewachsen sind. Wer damals gebaut hat, denkt heute oft über Verkauf oder Übergabe an die Kinder nach. Dann muss ein Haus leer werden, in dem sich seit dreißig Jahren etwas angesammelt hat.',
    ],
    buildings: [
      'Einfamilien- und Doppelhäuser in den Siedlungen von Eiche, Blumberg und Neu-Lindenberg',
      'Ältere Häuser und Höfe in den Dorfkernen von Ahrensfelde, Lindenberg und Mehrow',
      'Garagen, Carports und Gerätehäuser auf fast jedem Grundstück',
      'Ausgebaute Dachgeschosse mit schmalen Raumspar- oder Wendeltreppen',
    ],
    access: [
      'Ahrensfelde und Blumberg liegen an der B158, Lindenberg an der B2, dazu kommt die A10.',
      'In den Siedlungen kann das Fahrzeug meist vor dem Haus stehen. Schmale Wohnstraßen und Wendehammer bitte erwähnen.',
      'Raumspartreppen sind der häufigste Engpass im Haus: Betten und Schränke müssen dort zerlegt werden.',
      'Wenn der Vorgarten gepflastert ist, sollte klar sein, ob ein Transporter darauf stehen darf.',
    ],
    blocks: [
      {
        h: 'Haus vor dem Verkauf räumen: eine sinnvolle Reihenfolge',
        steps: [
          {
            title: 'Unterlagen sichern',
            text: 'Bauakte, Grundriss, Wartungsnachweise und Rechnungen zum Haus zuerst herausnehmen. Käuferinnen und Käufer fragen danach.',
          },
          {
            title: 'Mit Makler oder Käufer klären, was bleibt',
            text: 'Einbauküche, Markise, Gartenhaus und Kamin werden oft mitverkauft. Das gehört schriftlich in die Absprache.',
          },
          {
            title: 'Nebengebäude vor den Wohnräumen planen',
            text: 'Garage und Schuppen brauchen wegen der vielen Materialarten häufig länger als ein Schlafzimmer.',
          },
          {
            title: 'Räumen und kehren',
            text: 'Danach lassen sich Fotos für das Inserat machen und Schäden erkennen, die vorher verdeckt waren.',
          },
        ],
      },
      {
        h: 'Aus der Berliner Wohnung ins Haus',
        p: [
          'Beim Umzug nach Ahrensfelde ist die Berliner Seite meist die aufwendigere: Etage, Aufzug und Halteplatz entscheiden dort über die Dauer. Am Haus geht das Ausladen schneller, wenn vorher feststeht, welcher Karton in welchen Raum kommt.',
          'Beschriften Sie Kartons mit dem Zielraum statt mit dem Inhalt allein. Wenn im neuen Haus noch gearbeitet wird, reservieren Sie einen trockenen Raum als Zwischenlager. Das alte Sofa oder der Schrank von den Eltern kommen auch einzeln als [Möbeltransport](/leistungen/kleintransport-moebeltransport-berlin/).',
        ],
      },
    ],
    cases: [],
    focusServices: ['entruempelung-berlin', 'haushaltsaufloesung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Wie lange vor dem Hausverkauf sollte ich die Räumung anfragen?',
        a: 'Am besten, sobald der Verkauf feststeht, und nicht erst nach dem Notartermin. Dann bleibt Zeit zum Aussortieren. Ein leeres Haus lässt sich außerdem leichter zeigen und fotografieren.',
      },
      {
        q: 'Räumen Sie nur die Garage oder den Schuppen?',
        a: 'Ja, auch ein einzelnes Nebengebäude ist möglich. Schicken Sie ein Foto mit offenem Tor und nennen Sie Reifen, Farben, Öl und Bauschutt gesondert, weil dafür andere Entsorgungswege gelten.',
      },
      {
        q: 'Gehört Eiche zu Ahrensfelde oder zu Berlin?',
        a: 'Eiche gehört zu Ahrensfelde, obwohl der Ort unmittelbar an Hellersdorf und Marzahn grenzt. Für uns macht das keinen Unterschied. Mit der richtigen Postleitzahl vermeiden Sie nur Verwechslungen beim Termin.',
      },
    ],
    differentiator:
      'Fünf verstreute Ortsteile mit Einfamilienhäusern direkt hinter Marzahn. Schwerpunkt Haus vor dem Verkauf räumen, mit Reihenfolge und Engpass Raumspartreppe.',
    updated: '2026-12-30',
  },
  {
    slug: 'hoppegarten',
    status: 'published',
    ring: 'nah',
    nearby: ['ahrensfelde', 'strausberg', 'fuerstenwalde'],
    name: 'Hoppegarten',
    county: 'Landkreis Märkisch-Oderland',
    h1: 'Entrümpelung und Umzug in Hoppegarten',
    metaTitle: 'Entrümpelung & Umzug Hoppegarten, Hönow, Münchehofe',
    metaDescription:
      'Entrümpelung, Sperrmüllabholung und Umzug in Hoppegarten, Hönow, Birkenstein und Münchehofe. Kosten der kommunalen Abholung kennen und richtig vergleichen.',
    answer:
      'In Hoppegarten räumen wir Häuser, Wohnungen und Grundstücke und holen auch einzelne Möbel ab. Wichtig ist der genaue Ortsteil: Hönow liegt getrennt vom übrigen Gemeindegebiet, dazwischen verläuft ein Streifen Berlin. Dahlwitz-Hoppegarten mit Birkenstein und Waldesruh sowie Münchehofe erreichen Sie auf ganz anderen Wegen.',
    quarters: ['Dahlwitz-Hoppegarten', 'Birkenstein', 'Waldesruh', 'Hönow', 'Münchehofe'],
    intro: [
      'Hoppegarten schließt östlich an Hellersdorf und Mahlsdorf an, nur etwa 16 bis 18 Kilometer Luftlinie vom Berliner Zentrum. Bekannt ist der Ort für seine Galopprennbahn. Gewohnt wird überwiegend in Siedlungen mit Einfamilienhäusern, dazu kommen Mehrfamilienhäuser vor allem in Hönow.',
      'Für die Planung sind es zwei Orte mit einer Verwaltung. Nach Hönow führt die Landsberger Chaussee, am Rand liegt die Endstation der U5. Dahlwitz-Hoppegarten erreicht man über die B1. Steht in der Anfrage nur „Hoppegarten", fragen wir deshalb immer nach.',
    ],
    buildings: [
      'Hönow: Einfamilienhäuser und Reihenhäuser, dazu Wohnanlagen mit mehreren Geschossen',
      'Birkenstein und Waldesruh: gewachsene Siedlungen mit unterschiedlich großen Grundstücken',
      'Dahlwitz-Hoppegarten: ältere Häuser im Ortskern und Gebäude rund um die Rennbahn',
      'Münchehofe: Dorflage mit Höfen, Scheunen und Nebengebäuden',
    ],
    access: [
      'Für Hönow Landsberger Chaussee, für Dahlwitz-Hoppegarten B1: Die Postleitzahl allein reicht nicht, sie gilt für die ganze Gemeinde.',
      'Kleine Siedlungsstraßen haben teils keinen befestigten Rand. Nach Regen sollte ein schweres Fahrzeug dort nicht im Grünen stehen.',
      'An Renntagen kann es rund um die Rennbahn voller werden. Ein Blick in den Rennkalender hilft bei der Terminwahl.',
      'In den Wohnanlagen von Hönow bitte Stellplatzregeln und den Weg zum Eingang nennen.',
    ],
    blocks: [
      {
        h: 'Kommunale Abholung oder wir: was sich wann lohnt',
        table: {
          caption: 'Entscheidungshilfe für Hoppegarten',
          head: ['Situation', 'Meist passend', 'Warum'],
          rows: [
            ['Ein oder zwei Möbel, Sie können selbst tragen', 'Abholung über den Landkreis', 'In Märkisch-Oderland ist Sperrmüll gebührenpflichtig. Fragen Sie den Betrag vorher beim Entsorgungsbetrieb EMO ab.'],
            ['Möbel stehen im Obergeschoss oder Keller', '[Sperrmüllabholung mit Tragen](/leistungen/sperrmuellabholung-berlin/)', 'Bereitstellen am Straßenrand entfällt, wir holen aus den Räumen.'],
            ['Garage, Schuppen und Keller zusammen', 'Entrümpelung', 'Viele Materialarten in einem Termin, getrennt abgefahren.'],
            ['Das ganze Haus soll leer werden', 'Haushaltsauflösung', 'Sortieren, sichern, räumen und übergeben als ein Auftrag.'],
            ['Räume sind so voll, dass Wege fehlen', '[Messiwohnung räumen](/leistungen/messiwohnung-raeumen/)', 'Braucht mehr Zeit, Schutzausrüstung und eine ruhige Absprache.'],
          ],
        },
      },
      {
        h: 'Grundstück mit alten Bäumen und langer Zufahrt',
        p: [
          'In Birkenstein und Waldesruh stehen viele Häuser weit hinten auf dem Grundstück. Der Weg vom Haus zur Straße ist dann länger als in mancher Berliner Hofanlage. Ein Foto vom Gartentor bis zur Haustür zeigt, ob das Fahrzeug hineinfahren kann oder ob getragen werden muss.',
          'Nennen Sie auch, was im Garten liegt: Bretter, Betonplatten, alte Zäune, Teichfolie. Grünschnitt und Bauschutt gehen getrennte Wege und werden gesondert berechnet.',
        ],
      },
    ],
    cases: [],
    focusServices: ['entruempelung-berlin', 'sperrmuellabholung-berlin', 'haushaltsaufloesung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Holen Sie in Hönow auch einzelne Möbel ab?',
        a: 'Ja. Hönow liegt direkt neben Hellersdorf, deshalb passen auch kleine Abholungen in die Planung. Nennen Sie Stückzahl, Etage und ob das Möbelstück noch zerlegt werden muss.',
      },
      {
        q: 'Ist die Sperrmüllabholung in Märkisch-Oderland kostenlos?',
        a: 'Nein, Sperrmüll ist dort gebührenpflichtig. Den aktuellen Betrag nennt der Entsorgungsbetrieb Märkisch-Oderland. Vergleichen Sie auch den Aufwand: Bei der kommunalen Abholung müssen Sie die Sachen selbst bereitstellen.',
      },
      {
        q: 'Warum fragen Sie so genau nach dem Ortsteil?',
        a: 'Weil Hönow und Dahlwitz-Hoppegarten nicht zusammenhängen und über verschiedene Straßen angefahren werden. Mit Straße, Hausnummer und Ortsteil steht das Team zur vereinbarten Zeit am richtigen Haus.',
      },
    ],
    differentiator:
      'Zwei getrennte Gemeindeteile mit verschiedenen Anfahrten. Entscheidungstabelle zur gebührenpflichtigen kommunalen Abholung in Märkisch-Oderland, lange Wege auf den Grundstücken.',
    updated: '2026-12-30',
  },
  {
    slug: 'schoenefeld',
    status: 'published',
    ring: 'nah',
    nearby: ['koenigs-wusterhausen', 'teltow', 'ludwigsfelde'],
    name: 'Schönefeld',
    county: 'Landkreis Dahme-Spreewald',
    h1: 'Entrümpelung und Umzug in Schönefeld',
    metaTitle: 'Umzug & Entrümpelung Schönefeld, Großziethen, Waltersdorf',
    metaDescription:
      'Umzug, Entrümpelung und Wohnungsauflösung in Schönefeld, Großziethen und Waltersdorf. Neubauwohnung beziehen: Tiefgarage, Aufzug und Lieferzone klären.',
    answer:
      'In Schönefeld geht es häufig ums Einziehen: Die Gemeinde am Flughafen BER wächst, neue Mietwohnungen entstehen nahe der Berliner Stadtgrenze. Wir übernehmen Umzüge, bauen Möbel auf und räumen Wohnungen, Häuser und Gewerbeflächen. In den Neubauten entscheiden Aufzug, Tiefgarage und Hausregeln, in Großziethen und den Dörfern die Nebengebäude.',
    quarters: ['Schönefeld', 'Großziethen', 'Waltersdorf', 'Waßmannsdorf', 'Selchow', 'Kiekebusch'],
    intro: [
      'Die Gemeinde Schönefeld entstand 2003 aus sechs früher selbstständigen Orten und schließt südlich an Rudow, Buckow und Bohnsdorf an. Bis ins Berliner Zentrum sind es rund 16 Kilometer Luftlinie. Größter Wohnstandort ist nach Angaben der Gemeinde Großziethen.',
      'Kaum ein Ort im Umland verändert sich so schnell. Im Wehrmathen Quartier entstehen 483 Mietwohnungen, dazu kommt die Neue Mitte Schönefeld. Wer dort einzieht, plant anders als beim Umzug in einen Altbau: Der Weg ist bequem, aber die Hausverwaltung gibt Zeiten und Zufahrten vor.',
    ],
    buildings: [
      'Schönefeld: neue Wohnanlagen mit Aufzug, Tiefgarage und geregelten Einzugsterminen',
      'Großziethen: Einfamilien- und Reihenhäuser, ergänzt durch Mehrfamilienhäuser',
      'Waltersdorf: Wohnhäuser neben großen Gewerbe- und Einkaufsflächen',
      'Waßmannsdorf, Selchow und Kiekebusch: Dorflagen mit älteren Häusern und Höfen',
      'Büros, Lager und Betriebsräume im Umfeld des Flughafens',
    ],
    access: [
      'Die A113 und die A117 führen in die Gemeinde. Bei Flughafenverkehr und Baustellen braucht die Anfahrt einen Puffer.',
      'Tiefgaragen sind für Transporter fast immer zu niedrig. Es braucht eine Fläche am Haus oder am Straßenrand.',
      'In neuen Quartieren sind manche Wege noch nicht fertig. Aktuelle Zufahrt kurz vor dem Umzug prüfen.',
      'Für Gewerbeflächen Schranke, Anmeldung und Ladezeiten nennen.',
    ],
    blocks: [
      {
        h: 'Einzug in eine Neubauwohnung vorbereiten',
        list: [
          'Bei der Hausverwaltung nach dem Einzugstermin, der Haltefläche und der Nutzung des Aufzugs fragen',
          'Innenmaße des Aufzugs notieren, vor allem Tiefe und Türhöhe',
          'Klären, ob Aufzug und Flure mit Decken oder Pappe geschützt werden müssen',
          'Vor dem Aufbau prüfen, wo Leitungen in der Wand liegen dürfen und ob gebohrt werden darf',
          'Verpackungen und alte Möbel einplanen, die nicht in die neuen Müllräume gehören',
        ],
        note: {
          title: 'Möbel direkt mit aufbauen',
          text: 'Neue Schränke, Betten und Regale können wir am Einzugstag montieren. Mehr dazu steht auf der Seite [Möbelmontage](/leistungen/moebelmontage-berlin/).',
          tone: 'info',
        },
      },
      {
        h: 'Alte Wohnung, neue Wohnung: beides in einem Ablauf',
        p: [
          'Beim Umzug nach Schönefeld bleibt in der alten Berliner Wohnung oft etwas zurück, das nicht mehr passt. Sinnvoll ist, das vor dem Umzugstag festzulegen. Dann fährt das eine Fahrzeug zum neuen Zuhause, und der Rest wird geräumt, damit Sie die alte Wohnung übergeben können.',
          'Zieht ein Betrieb um oder gibt eine Fläche am Flughafen auf, gehört das zur [Büroauflösung](/leistungen/bueroaufloesung-berlin/). Akten und Technik werden dabei gesondert geplant.',
          'Für einzelne Stücke bietet der zuständige Abfallverband SBAZV eine kostenlose Abholung an, die online angemeldet wird. Das Tragen aus der Wohnung kostet dort extra. Bei wenigen Teilen und genug Zeit ist das eine gute Alternative.',
        ],
      },
    ],
    cases: [],
    focusServices: ['umzug-berlin', 'moebelmontage-berlin', 'wohnungsaufloesung-berlin', 'bueroaufloesung-berlin'],
    faq: [
      {
        q: 'Kann der Umzugstransporter in die Tiefgarage fahren?',
        a: 'In der Regel nicht, die Einfahrt ist zu niedrig. Fragen Sie die Hausverwaltung nach einer Haltefläche am Eingang. Gibt es keine, sollte rechtzeitig eine Halteverbotszone beantragt werden.',
      },
      {
        q: 'Bauen Sie Möbel beim Einzug auf?',
        a: 'Ja, wenn Anzahl und Art der Möbel vorher bekannt sind. Schicken Sie Modellnamen oder Links mit. Bei neuen Wänden klären Sie bitte mit der Vermieterseite, ob und womit gebohrt werden darf.',
      },
      {
        q: 'Räumen Sie auch Büros und Lager in Schönefeld?',
        a: 'Ja, Gewerberäume gehören zum Angebot. Wir brauchen eine Liste der Möbel und Geräte, Angaben zu Akten und Datenträgern sowie die Zufahrtsregeln. Bei Akten wird vorab festgelegt, wie sie behandelt werden.',
      },
      {
        q: 'Fahren Sie auch nach Selchow und Kiekebusch?',
        a: 'Ja, alle sechs Ortsteile gehören zum Einsatzgebiet. In den Dorflagen fragen wir nach Scheune, Garage und Durchfahrtsbreite, weil dort häufig mehr lagert als im Wohnhaus.',
      },
    ],
    differentiator:
      'Schnell wachsende Gemeinde am Flughafen. Schwerpunkt Einzug in Neubauwohnungen mit Aufzug, Tiefgarage und Hausregeln statt Hausräumung; dazu Gewerbeflächen.',
    updated: '2026-12-30',
  },
  {
    slug: 'koenigs-wusterhausen',
    status: 'published',
    ring: 'nah',
    nearby: ['schoenefeld', 'ludwigsfelde', 'fuerstenwalde'],
    name: 'Königs Wusterhausen',
    county: 'Landkreis Dahme-Spreewald',
    h1: 'Entrümpelung und Umzug in Königs Wusterhausen',
    metaTitle: 'Entrümpelung & Umzug Königs Wusterhausen, Zeesen, Senzig',
    metaDescription:
      'Entrümpelung, Haushaltsauflösung und Umzug in Königs Wusterhausen. Auch Wochenendhaus, Bungalow und Laube in Zeesen, Senzig, Zernsdorf oder Kablow.',
    answer:
      'In Königs Wusterhausen räumen wir Wohnungen und Häuser, aber auch Bungalows, Lauben und Wochenendgrundstücke. Die Stadt liegt an der Dahme und zwischen mehreren Seen. In Zeesen, Senzig, Zernsdorf und Kablow stehen viele Häuser am Wasser oder im Wald. Dort ist der Weg zum Fahrzeug oft die wichtigste Frage.',
    quarters: ['Kernstadt', 'Neue Mühle', 'Deutsch Wusterhausen', 'Diepensee', 'Kablow', 'Niederlehme', 'Senzig', 'Wernsdorf', 'Zeesen', 'Zernsdorf'],
    intro: [
      'Königs Wusterhausen liegt knapp 30 Kilometer Luftlinie südöstlich vom Berliner Zentrum und hat fast 40.000 Einwohnerinnen und Einwohner. Rund um die Kernstadt mit Schloss und Bahnhof liegen Ortsteile, die meist erst 2003 dazukamen und ihren eigenen Charakter behalten haben.',
      'Das Wasser prägt die Aufträge. Grundstücke an Seen und Kanälen sind schmal, die Häuser liegen weit hinten, und zwischen Haus und Straße steht oft noch ein Bungalow. Was früher nur am Wochenende genutzt wurde, ist heute mancherorts ein richtiges Zuhause mit allem, was sich dazu ansammelt.',
    ],
    buildings: [
      'Kernstadt: Mehrfamilienhäuser und Wohnanlagen, ältere Häuser rund um das Zentrum',
      'Zeesen, Senzig und Zernsdorf: Einfamilienhäuser, teils auf langen Wassergrundstücken',
      'Bungalows, Lauben und Bootsschuppen auf Wochenendgrundstücken',
      'Niederlehme und Wernsdorf: Siedlungshäuser neben Gewerbeflächen',
      'Diepensee: wegen des Flughafens umgezogener, neu gebauter Ortsteil',
    ],
    access: [
      'Die Stadt ist über die A10 und die A113 mit A13 gut zu erreichen.',
      'Waldwege und schmale Uferstraßen sind nicht für jedes Fahrzeug geeignet. Ein Foto der letzten 100 Meter hilft mehr als eine Wegbeschreibung.',
      'Auf Pacht- und Vereinsgrundstücken gelten oft Ruhezeiten und eigene Regeln für die Zufahrt.',
      'Bei Hanglage zum Wasser zählen Stufen im Garten genauso wie Treppen im Haus.',
    ],
    blocks: [
      {
        h: 'Wochenendhaus oder Laube räumen',
        p: [
          'Ein Bungalow wirkt klein, enthält aber oft eine komplette Einrichtung: Küche, Schlafsofa, Werkzeug, Gartenmöbel, Grill und die alten Sachen aus der Stadtwohnung. Dazu kommen Schuppen und Holzstapel.',
          'Klären Sie vor der Räumung, ob nur der Inhalt wegsoll oder ob der Pachtvertrag mehr verlangt. Abriss, Fundament und Anschlüsse sind eigene Themen. Wir räumen den Inhalt und bauen auf Absprache leichte Einbauten zurück.',
        ],
        note: {
          title: 'Wellplatten auf dem Dach',
          text: 'Alte Wellplatten an Lauben und Schuppen können Asbest enthalten. Solche Platten dürfen nur zugelassene Fachbetriebe ausbauen und entsorgen. Wir nehmen sie nicht mit und räumen auch nicht unter beschädigten Platten.',
          tone: 'caution',
        },
      },
      {
        h: 'Was wir für ein Wassergrundstück wissen müssen',
        list: [
          'Kann ein Transporter bis ans Haus fahren, oder endet der Weg am Tor?',
          'Wie viele Meter und Stufen liegen zwischen Bungalow und Fahrzeug?',
          'Gibt es Boot, Trailer, Steg oder Bootsschuppen, die geräumt werden sollen?',
          'Sind Strom und Wasser abgestellt, wenn im Winter geräumt wird?',
          'Wer gibt das Grundstück frei: Eigentümerin, Verpächter oder Verein?',
        ],
      },
      {
        h: 'Einzelne Stücke über den Abfallverband',
        p: [
          'Für private Haushalte holt der Südbrandenburgische Abfallzweckverband Sperrmüll nach Anmeldung kostenlos ab, ein Recyclinghof liegt im Ortsteil Niederlehme. Für zwei alte Sessel genügt das. Sobald ein ganzes Grundstück leer werden soll, ist eine [Entrümpelung](/leistungen/entruempelung-berlin/) der ruhigere Weg.',
        ],
      },
    ],
    cases: [],
    focusServices: ['entruempelung-berlin', 'haushaltsaufloesung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Räumen Sie Bungalows und Gartenlauben?',
        a: 'Ja, inklusive Schuppen und Terrasse. Schicken Sie Fotos von innen, vom Dach und vom Weg zur Straße. Wenn alte Wellplatten verbaut sind, muss vorher geklärt sein, ob sie asbesthaltig sein können.',
      },
      {
        q: 'Ist eine Räumung auch im Winter möglich?',
        a: 'Ja, oft sogar einfacher, weil weniger Betrieb auf den Wegen ist. Der Untergrund muss aber tragen. Bei aufgeweichten Waldwegen warten wir lieber auf Frost oder trockenes Wetter, als uns festzufahren.',
      },
      {
        q: 'Nehmen Sie auch ein altes Boot mit?',
        a: 'Das hängt von Größe und Material ab. Kunststoffboote müssen gesondert entsorgt werden. Nennen Sie Länge, Gewicht und Standort und schicken Sie ein Foto, dann sagen wir Ihnen, ob wir es übernehmen können.',
      },
      {
        q: 'Fahren Sie auch nach Wernsdorf und Kablow?',
        a: 'Ja, alle Ortsteile von Königs Wusterhausen gehören zum Einsatzgebiet. Wernsdorf liegt etwas abseits in Richtung Schmöckwitz, das berücksichtigen wir bei der Anfahrt.',
      },
    ],
    differentiator:
      'Seen, Wald und Wochenendgrundstücke. Schwerpunkt Bungalow, Laube und Wassergrundstück mit Asbesthinweis und Fragen zu Pacht und Zufahrt.',
    updated: '2026-12-30',
  },
  {
    slug: 'teltow',
    status: 'published',
    ring: 'nah',
    nearby: ['kleinmachnow', 'potsdam', 'ludwigsfelde'],
    name: 'Teltow',
    county: 'Landkreis Potsdam-Mittelmark',
    h1: 'Entrümpelung und Umzug in Teltow',
    metaTitle: 'Entrümpelung & Umzug Teltow: Altstadt, Neubau, Ruhlsdorf',
    metaDescription:
      'Umzug, Entrümpelung und Haushaltsauflösung in Teltow. Denkmalgeschützte Altstadt, neue Wohngebiete und Ruhlsdorf: was Sie vor dem Termin klären sollten.',
    answer:
      'In Teltow übernehmen wir Umzüge, Entrümpelungen und Haushaltsauflösungen, von der Altstadtwohnung bis zum Haus in Ruhlsdorf. Die Stadt liegt am Teltowkanal gegenüber von Lichterfelde und Zehlendorf. Die Altstadt steht vollständig unter Denkmalschutz, wenige Straßen weiter beginnen neue Wohngebiete. Je nach Adresse braucht derselbe Auftrag eine andere Vorbereitung.',
    quarters: ['Altstadt', 'Seehof', 'Sigridshorst', 'Birkengrund', 'Mühlendorf', 'Ruhlsdorf'],
    intro: [
      'Teltow liegt rund 16 Kilometer Luftlinie südwestlich vom Berliner Zentrum. Gemeinsam mit Kleinmachnow und Stahnsdorf bildet die Stadt ein zusammenhängendes Siedlungsgebiet, dessen Grenzen man auf der Straße kaum bemerkt.',
      'Die kleine Altstadt wurde zwischen 1994 und 2011 weitgehend saniert und steht seit 1997 unter Denkmalschutz. Drumherum sind Wohngebiete aus sehr verschiedenen Jahrzehnten entstanden. Viele Familien ziehen innerhalb der Region um, zum Beispiel aus Steglitz oder Lichterfelde in ein Reihenhaus.',
    ],
    buildings: [
      'Altstadt: sanierte Bürger- und Ackerbürgerhäuser mit Höfen und Toreinfahrten',
      'Wohngebiete mit Mehrfamilienhäusern aus der Zeit der Teltower Industriebetriebe',
      'Neuere Quartiere wie das Mühlendorf mit Reihenhäusern und Wohnungen',
      'Seehof und Sigridshorst: Einfamilienhäuser in Siedlungslage',
      'Ruhlsdorf: Dorfkern mit größeren Grundstücken und Neubaugebieten',
    ],
    access: [
      'Zwischen Berlin und Teltow liegt der Teltowkanal. Die Fahrt hängt deshalb von wenigen Brücken ab und dauert im Berufsverkehr länger.',
      'In der Altstadt sind Straßen und Toreinfahrten schmal. Höhe und Breite der Einfahrt bitte messen.',
      'In Reihenhausgebieten führen oft nur Fußwege zu den mittleren Häusern. Dann wird vom Parkplatz aus getragen.',
      'Im Ortsteil Ruhlsdorf kann das Fahrzeug meist auf oder direkt vor dem Grundstück stehen.',
    ],
    blocks: [
      {
        h: 'Reihenhaus beziehen: auf den Fußweg achten',
        p: [
          'Bei Reihenhäusern entscheidet die Lage in der Zeile. Ein Endhaus an der Straße ist schnell beladen, ein Mittelhaus am Wohnweg kann 60 Meter Trageweg bedeuten. Zählen Sie die Schritte vom Parkplatz bis zur Haustür und schreiben Sie die Zahl in die Anfrage.',
          'Drinnen folgt die Treppe: Boxspringbetten, große Schränke und Sofas passen nicht immer durch die Kehre ins Obergeschoss. Messen Sie die engste Stelle, bevor der Umzug beginnt.',
        ],
      },
      {
        h: 'In der denkmalgeschützten Altstadt arbeiten',
        list: [
          'Türen, Geländer und Steinstufen vor dem Tragen abdecken',
          'Nichts an Wänden oder Balken ausbauen, bevor geklärt ist, ob es zum Denkmal gehört',
          'Ladezeit so legen, dass Nachbarn und Läden erreichbar bleiben',
          'Bei Funden auf Dachböden, etwa alten Türen oder Beschlägen, erst die Eigentümerseite fragen',
        ],
      },
      {
        h: 'Abholung über die Abfallwirtschaft',
        p: [
          'Im Landkreis Potsdam-Mittelmark melden private Haushalte Sperrmüll und alte Elektrogeräte bei der APM zur Abholung an. Die Sachen müssen am vereinbarten Tag bereitstehen. Wenn niemand tragen kann oder der Termin nicht zur Übergabe passt, übernehmen wir das Räumen.',
        ],
      },
    ],
    cases: [],
    focusServices: ['umzug-berlin', 'haushaltsaufloesung-berlin', 'entruempelung-berlin'],
    faq: [
      {
        q: 'Übernehmen Sie Umzüge zwischen Berlin und Teltow?',
        a: 'Ja, in beide Richtungen. Wir brauchen beide Adressen mit Etage, Aufzug und Halteplatz. Für die Berliner Seite ist häufig eine Halteverbotszone sinnvoll, in Teltower Siedlungen seltener.',
      },
      {
        q: 'Was ist in der Teltower Altstadt anders?',
        a: 'Die Häuser stehen unter Denkmalschutz und die Zufahrten sind schmal. Wir arbeiten dort mit Schutzdecken und planen mehr Zeit ein. Einbauten entfernen wir erst, wenn die Eigentümerseite das freigegeben hat.',
      },
      {
        q: 'Kann ich Teltow, Kleinmachnow und Stahnsdorf in einem Termin verbinden?',
        a: 'Ja, zum Beispiel wenn Möbel von einem Haushalt in den anderen sollen und der Rest entsorgt wird. Nennen Sie alle Adressen in einer Anfrage, damit die Strecke von Anfang an eingeplant ist.',
      },
    ],
    differentiator:
      'Denkmalgeschützte Altstadt neben Reihenhausgebieten, Kanalbrücken als Nadelöhr. Schwerpunkt Umzug ins Reihenhaus mit Trageweg über Wohnwege.',
    updated: '2026-12-30',
  },
  {
    slug: 'kleinmachnow',
    status: 'published',
    ring: 'nah',
    nearby: ['teltow', 'potsdam', 'ludwigsfelde'],
    name: 'Kleinmachnow',
    county: 'Landkreis Potsdam-Mittelmark',
    h1: 'Entrümpelung und Umzug in Kleinmachnow',
    metaTitle: 'Entrümpelung & Umzug Kleinmachnow: Haus und Nachlass',
    metaDescription:
      'Nachlassauflösung, Haushaltsauflösung und Umzug in Kleinmachnow. Wie Sie ein Haus mit Büchern, Papieren und Erinnerungsstücken geordnet räumen.',
    answer:
      'In Kleinmachnow lösen wir Haushalte und Nachlässe auf, räumen Häuser und begleiten Umzüge. Die Gemeinde grenzt an Zehlendorf und besteht überwiegend aus Häusern auf bewachsenen Grundstücken, darunter viele aus den 1930er Jahren. Bei solchen Häusern dauert das Sichten von Büchern, Bildern und Papieren oft länger als das Tragen.',
    quarters: ['Ortszentrum', 'Bürgerhaussiedlung', 'Düppelpfuhl', 'Eigenherd', 'Dreilinden'],
    intro: [
      'Kleinmachnow liegt rund 17 Kilometer Luftlinie südwestlich vom Berliner Zentrum, zwischen Zehlendorf und Teltowkanal. Der Ort wuchs in der ersten Hälfte des 20. Jahrhunderts vom Gutsdorf zur Wohngemeinde am Rand von Berlin.',
      'Der Unternehmer Adolf Sommerfeld kaufte hier 1927 rund 100 Hektar Land und ließ ab 1932 am Düppelpfuhl die ersten 150 Häuser seiner Bürgerhaussiedlung bauen. Diese Häuser sind klein geschnitten: schmale Treppen, niedrige Keller, verwinkelte Dachräume. Darin steht oft das Leben von zwei oder drei Generationen.',
    ],
    buildings: [
      'Siedlungshäuser der 1930er Jahre mit schmalen Treppen, Keller und ausgebautem Dach',
      'Villen und Landhäuser auf großen, alt bewachsenen Grundstücken',
      'Neuere Einfamilien- und Doppelhäuser, die nach 1990 dazukamen',
      'Wohnungen und Geschäftshäuser rund um den Rathausmarkt',
      'Gartenhäuser, Garagen und Gewächshäuser hinter Hecken und Bäumen',
    ],
    access: [
      'Die Anfahrt führt über Zehlendorf oder die A115.',
      'Viele Wohnstraßen sind schmal und von Bäumen gesäumt. Tief hängende Äste begrenzen die Höhe des Fahrzeugs.',
      'Durchfahrten zum hinteren Garten sind oft nur für Schubkarren gedacht. Aus Gartenhäusern wird dann getragen.',
      'Kellertreppen in Siedlungshäusern sind steil und niedrig. Große Stücke müssen unten zerlegt werden.',
    ],
    blocks: [
      {
        h: 'Zuerst sichten, dann räumen',
        p: [
          'In lange bewohnten Häusern liegt Wichtiges selten dort, wo man es sucht. Verträge stecken in Büchern, Fotos in Schuhkartons, Schmuck in der Nähmaschine. Deshalb steht bei einer [Nachlassauflösung](/leistungen/nachlassaufloesung-berlin/) das Sichten am Anfang.',
          'Legen Sie fest, wonach gesucht werden soll, zum Beispiel Sparbücher, Urkunden, Grundbuchunterlagen, Briefe oder Orden. Was wir beim Räumen finden, legen wir beiseite, statt es einfach mit wegzubringen.',
        ],
      },
      {
        h: 'Bilder, Bücher und Möbel: wer den Wert einschätzt',
        p: [
          'Wir sind keine Sachverständigen und geben keine Wertgutachten ab. Bei Gemälden, Antiquitäten, Teppichen oder größeren Buchbeständen empfehlen wir, vor der Räumung eine unabhängige Einschätzung einzuholen.',
          'Dafür braucht es Zeit. Wenn Sie den Räumungstermin erst nach dieser Einschätzung festlegen, muss niemand am Einsatztag unter Druck entscheiden. Manche Häuser sind über die Jahre so voll geworden, dass man erst Wege freiräumen muss. Wie das abläuft, steht unter [Messiwohnung räumen](/leistungen/messiwohnung-raeumen/).',
        ],
      },
      {
        h: 'Wenn mehrere Angehörige beteiligt sind',
        steps: [
          { title: 'Eine Ansprechperson bestimmen', text: 'Sie beauftragt, beantwortet Rückfragen und ist am Tag erreichbar.' },
          { title: 'Einen Raum für Erinnerungsstücke freihalten', text: 'Dort kommt hinein, was geteilt werden soll. Der Raum wird zuletzt oder gar nicht geräumt.' },
          { title: 'Farbige Punkte vergeben', text: 'Jede Person bekommt eine Farbe. So ist ohne lange Listen klar, was wohin gehört.' },
          { title: 'Fristen abgleichen', text: 'Verkauf, Vermietung oder Übergabe bestimmen, wann das Haus leer sein muss.' },
        ],
      },
    ],
    cases: [],
    focusServices: ['nachlassaufloesung-berlin', 'haushaltsaufloesung-berlin', 'seniorenumzug-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Muss ich bei einer Nachlassauflösung in Kleinmachnow dabei sein?',
        a: 'Nicht die ganze Zeit. Wichtig sind eine gemeinsame Absprache zu Beginn, eine erreichbare Ansprechperson und eine Liste der Dinge, die gesichert werden sollen. Schlüsselübergabe und Abschluss stimmen wir vorher ab.',
      },
      {
        q: 'Kaufen Sie Antiquitäten an?',
        a: 'Verlassen Sie sich dafür nicht auf eine Räumungsfirma allein. Holen Sie bei Stücken mit möglichem Wert eine unabhängige Einschätzung ein. Was sich verwerten lässt, kann als eigene Position im Angebot stehen.',
      },
      {
        q: 'Räumen Sie auch schmale Siedlungshäuser?',
        a: 'Ja. Wir brauchen dafür ein Foto der Treppe und der engsten Tür. Schränke, die im Zimmer aufgebaut wurden, werden meist dort wieder zerlegt.',
      },
      {
        q: 'Was passiert mit persönlichen Papieren?',
        a: 'Papiere werden getrennt gesammelt und Ihnen übergeben, wenn Sie das wünschen. Was vernichtet werden soll, wird vorher ausdrücklich festgelegt und nicht mit dem normalen Altpapier entsorgt.',
      },
    ],
    differentiator:
      'Wohngemeinde mit Siedlungshäusern der 1930er Jahre und Villen. Schwerpunkt Nachlass: Sichten, Wertfragen, mehrere Angehörige.',
    updated: '2026-12-30',
  },
  {
    slug: 'ludwigsfelde',
    status: 'published',
    ring: 'nah',
    nearby: ['teltow', 'kleinmachnow', 'koenigs-wusterhausen'],
    name: 'Ludwigsfelde',
    county: 'Landkreis Teltow-Fläming',
    h1: 'Entrümpelung und Umzug in Ludwigsfelde',
    metaTitle: 'Entrümpelung & Umzug Ludwigsfelde: Wohnung und Betrieb',
    metaDescription:
      'Entrümpelung, Wohnungsauflösung, Betriebsräumung und Umzug in Ludwigsfelde. Kernstadt Nord und Süd, elf Ortsteile und Gewerbeflächen an der A10.',
    answer:
      'In Ludwigsfelde räumen wir Wohnungen, Häuser und Betriebsräume und übernehmen Umzüge. Der Berliner Ring A10 teilt die Kernstadt in Nord und Süd, dazu kommen elf dörfliche Ortsteile und große Gewerbegebiete. Die meisten Menschen wohnen in der Kernstadt, viele davon in Mehrfamilienhäusern. Für Betriebe ist die Lage direkt an der Autobahn praktisch.',
    quarters: ['Ludwigsfelde-Nord', 'Ludwigsfelde-Süd', 'Ahrensdorf', 'Genshagen', 'Gröben', 'Groß Schulzendorf', 'Jütchendorf', 'Kerzendorf', 'Löwenbruch', 'Mietgendorf', 'Schiaß', 'Siethen', 'Wietstock'],
    intro: [
      'Ludwigsfelde liegt gut 25 Kilometer Luftlinie südlich vom Berliner Zentrum. Die Stadt ist mit ihrer Fahrzeugindustrie gewachsen: Als das Automobilwerk ausgebaut wurde, plante man ab 1963 ganze Wohngebiete dazu. Rund vier Fünftel der Bevölkerung leben heute in der Kernstadt.',
      'Daraus ergeben sich zwei sehr verschiedene Arten von Aufträgen. In den Wohngebieten geht es um Wohnungen mit festem Übergabetermin. In Genshagen und den Gewerbegebieten geht es um Büros, Werkstätten und Lager, die nach einem Umzug oder einer Betriebsaufgabe leer sein müssen.',
    ],
    buildings: [
      'Geschosswohnungen der 1950er bis 1980er Jahre in der Kernstadt, häufig ohne Aufzug',
      'Einfamilienhäuser und Reihenhäuser am Rand der Kernstadt und in Ahrensdorf',
      'Dorflagen wie Gröben, Siethen und Löwenbruch mit Höfen und Scheunen',
      'Hallen, Werkstätten und Büros in den Gewerbegebieten',
    ],
    access: [
      'Die A10 und die B101 führen direkt in die Stadt. Bei Stau auf dem Ring braucht der Termin einen Puffer.',
      'Beim Termin angeben, ob die Adresse nördlich oder südlich der Autobahn liegt. Sie lässt sich nur an bestimmten Stellen queren.',
      'In den Wohngebieten sind Parkplätze abends voll und vormittags eher frei. Das spricht für einen frühen Beginn.',
      'Bei Gewerbeflächen zählen Rampe, Torhöhe, Ladezeiten und Anmeldung am Werkstor.',
    ],
    blocks: [
      {
        h: 'Büro, Werkstatt oder Lager räumen',
        p: [
          'Bei Betriebsräumen steckt der Aufwand in der Vielfalt: Regale, Werkbänke, Computer, Akten, Farben, Öle, Metall. Eine Inventarliste mit Fotos spart mehr Zeit als jede andere Vorbereitung.',
          'Gefahrstoffe, Kältemittel und Maschinen mit Betriebsflüssigkeit müssen gesondert abgestimmt werden, zum Teil mit Fachbetrieben. Was zu einer [Büroauflösung](/leistungen/bueroaufloesung-berlin/) gehört und wie Akten behandelt werden, steht auf der Leistungsseite.',
        ],
      },
      {
        h: 'Diese Angaben helfen bei Gewerbeflächen',
        table: {
          caption: 'Vorbereitung einer Betriebsräumung',
          head: ['Bereich', 'Was wir wissen müssen'],
          rows: [
            ['Vertrag', 'Übergabetermin und der Zustand, den die Vermieterseite verlangt'],
            ['Regale und Einbauten', 'Zahl der Felder, Höhe und ob sie im Boden verankert sind'],
            ['Geräte', 'Gewicht, Anschluss und Zustand, bei Maschinen das Typenschild'],
            ['Akten und Datenträger', 'Menge und ob sie aufbewahrt, übergeben oder vernichtet werden'],
            ['Zufahrt', 'Rampe, Tor, Aufzug und erlaubte Ladezeiten'],
          ],
        },
      },
      {
        h: 'Wohnung in der Kernstadt',
        p: [
          'In einer Wohnung ohne Aufzug bestimmen Etage und Möbelgröße den Tag. Geben Sie an, ob ein Keller, ein Trockenboden oder eine Garage dazugehört. Manche Garagen liegen nicht am Haus, sondern in einem eigenen Garagenhof. Dann brauchen wir auch diese Adresse.',
        ],
      },
    ],
    cases: [],
    focusServices: ['bueroaufloesung-berlin', 'wohnungsaufloesung-berlin', 'entruempelung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Räumen Sie auch Werkstätten und Hallen in Ludwigsfelde?',
        a: 'Ja, nach einer Besichtigung. Wir klären vorher, welche Stoffe und Maschinen vorhanden sind. Gefahrstoffe und Teile, für die ein eigener Nachweis nötig ist, werden nicht nebenbei mitgenommen, sondern gesondert geregelt.',
      },
      {
        q: 'Fahren Sie auch in die Ortsteile wie Gröben oder Siethen?',
        a: 'Ja, alle elf Ortsteile gehören zum Einsatzgebiet. Bei Höfen schicken Sie bitte zusätzlich Fotos von Scheune, Stall und Zufahrt.',
      },
      {
        q: 'Kann außerhalb der Betriebszeiten geräumt werden?',
        a: 'Das prüfen wir im Einzelfall. Entscheidend sind Hausordnung, Lärmschutz und unsere Auslastung. Nennen Sie das gewünschte Zeitfenster gleich in der Anfrage.',
      },
      {
        q: 'Wie bekomme ich eine Rechnung für den Betrieb?',
        a: 'Geben Sie Firmenname, Rechnungsanschrift und eine Ansprechperson an. Die vereinbarten Leistungen stehen als einzelne Positionen auf der Rechnung, damit Sie sie intern zuordnen können.',
      },
    ],
    differentiator:
      'Industriestadt, vom Berliner Ring in zwei Hälften geteilt. Schwerpunkt Betriebs-, Werkstatt- und Lagerräumung mit Vorbereitungstabelle.',
    updated: '2026-12-30',
  },

  /* ------------------------------------------ Weiter draußen, bis 120 km */
  {
    slug: 'strausberg',
    status: 'published',
    ring: 'weiter',
    nearby: ['hoppegarten', 'fuerstenwalde', 'eberswalde'],
    name: 'Strausberg',
    county: 'Landkreis Märkisch-Oderland',
    h1: 'Entrümpelung und Umzug in Strausberg',
    metaTitle: 'Entrümpelung & Umzug Strausberg: Räumung mit Verteilen',
    metaDescription:
      'Entrümpelung, Haushaltsauflösung und Umzug in Strausberg. Möbel für die Familie nach Berlin bringen und den Rest räumen: so läuft es in einem Auftrag.',
    answer:
      'In Strausberg räumen wir Wohnungen, Häuser und Keller und bringen auf Wunsch Möbel gleich an ihre neue Adresse. Die Stadt liegt etwa 33 Kilometer Luftlinie östlich vom Berliner Zentrum am Straussee. Viele Angehörige wohnen in Berlin. Deshalb lohnt es sich, Räumung, Transport einzelner Stücke und Übergabe zusammen zu planen.',
    quarters: ['Altstadt', 'Vorstadt', 'Hegermühle', 'Strausberg Nord', 'Schillerhöhe', 'Gartenstadt', 'Fasanenpark', 'Postbruch', 'Neue Mühle', 'Hohenstein', 'Ruhlsdorf', 'Gladowshöhe'],
    intro: [
      'Strausberg ist mit vier Haltepunkten der S5 eng an Berlin angebunden, vom Bahnhof in der Vorstadt bis Strausberg Nord. Das Stadtgebiet zieht sich am Ostufer des Straussees entlang und besteht aus neun Bereichen. Im Umland gehören Hohenstein, Ruhlsdorf und Gladowshöhe dazu.',
      'Die Wohnlagen unterscheiden sich stark. In der Altstadt liegen kleine Häuser an schmalen Straßen, in Hegermühle und Strausberg Nord stehen große Wohngebiete, in der Gartenstadt und im Postbruch Häuser mit Garten. Der genaue Bereich gehört deshalb in jede Anfrage.',
    ],
    buildings: [
      'Altstadt: kleinteilige Häuser mit Höfen, schmalen Durchgängen und Kellern',
      'Hegermühle und Strausberg Nord: Geschosswohnungen in größeren Wohngebieten',
      'Gartenstadt, Postbruch und Fasanenpark: Einfamilienhäuser mit Garten und Garage',
      'Hohenstein, Ruhlsdorf und Gladowshöhe: Dörfer mit Höfen und Nebengebäuden',
    ],
    access: [
      'Von Berlin aus führen die B1 und die Landsberger Chaussee nach Osten, dazwischen kreuzt die A10.',
      'In der Altstadt ist die Fahrbahn stellenweise eng. Ein kleineres Fahrzeug kann dort schneller sein als ein großes, das weit entfernt steht.',
      'In den Wohngebieten liegen Eingänge oft an Fußwegen hinter dem Haus. Die Strecke bis zur Straße bitte angeben.',
      'In den Dörfern sind Zufahrt und Untergrund wichtiger als der Halteplatz.',
    ],
    blocks: [
      {
        h: 'Ein Auftrag, drei Ziele',
        p: [
          'Bei einer Haushaltsauflösung in Strausberg gibt es oft drei Wege für den Inhalt: Einiges geht zu den Kindern nach Berlin, einiges ins Pflegeheim oder in die neue Wohnung, der Rest wird verwertet oder entsorgt. Werden diese Wege getrennt organisiert, fahren drei Fahrzeuge an drei Tagen.',
          'Einfacher ist eine Reihenfolge: erst kennzeichnen, dann die Stücke für die Familie verladen, danach räumen. Schreiben Sie uns die Zieladressen und die Liste der Möbel dazu. Zieht die Person selbst um, ist der [Seniorenumzug](/leistungen/seniorenumzug-berlin/) der passende Rahmen.',
        ],
      },
      {
        h: 'So kennzeichnen Sie ohne Missverständnisse',
        steps: [
          { title: 'Grün: kommt mit', text: 'Mit Name und Zieladresse beschriften, am besten auf Malerkrepp statt auf Klebeband.' },
          { title: 'Gelb: noch offen', text: 'Diese Dinge kommen in einen Raum, der beim ersten Termin unberührt bleibt.' },
          { title: 'Ohne Punkt: kann weg', text: 'Nur was keinen Punkt hat, wird geräumt. Das schützt vor Verwechslungen.' },
        ],
      },
      {
        h: 'Sperrmüll in Märkisch-Oderland',
        p: [
          'Der Entsorgungsbetrieb des Landkreises hat seinen Sitz in Strausberg. Sperrmüll ist gebührenpflichtig, die aktuellen Beträge stehen im Abfallratgeber des Landkreises. Für einzelne Möbel, die Sie selbst bereitstellen können, ist das ein guter Vergleichswert zu einem Angebot von uns.',
        ],
      },
    ],
    cases: [],
    focusServices: ['haushaltsaufloesung-berlin', 'entruempelung-berlin', 'umzug-berlin', 'seniorenumzug-berlin'],
    faq: [
      {
        q: 'Bringen Sie Möbel aus Strausberg zu Angehörigen nach Berlin?',
        a: 'Ja, wenn die Stücke und Zieladressen vor dem Termin feststehen. Wir planen dann den Laderaum so, dass Sachen für die Familie und Sachen für die Entsorgung nicht durcheinandergeraten.',
      },
      {
        q: 'Räumen Sie auch in Hegermühle und Strausberg Nord?',
        a: 'Ja. Bei Geschosswohnungen brauchen wir Etage, Aufzug und den Weg vom Eingang bis zur Haltestelle des Fahrzeugs. Dazu bitte das Kellerabteil fotografieren.',
      },
      {
        q: 'Lohnt sich eine kleine Abholung bei dieser Entfernung?',
        a: 'Wir kommen auch für kleine Mengen. Die Anfahrt ist Teil der Kalkulation und wird vorher genannt. Wenn Sie beim Tag flexibel sind, lässt sich die Abholung mit einem anderen Termin in der Gegend verbinden, das senkt den Aufwand.',
      },
      {
        q: 'Können Sie ohne uns vor Ort arbeiten?',
        a: 'Nach einer genauen Absprache ja. Es braucht eine Schlüsselübergabe, klare Kennzeichnung und eine erreichbare Person für Rückfragen. Fotos vorher und nachher können vereinbart werden.',
      },
    ],
    differentiator:
      'Stadt am See mit neun Bereichen und vier S-Bahn-Halten. Schwerpunkt Verteilen: Möbel zur Familie, Rest räumen, mit Farbpunkten.',
    updated: '2026-12-30',
  },
  {
    slug: 'eberswalde',
    status: 'published',
    ring: 'weiter',
    nearby: ['bernau-bei-berlin', 'oranienburg', 'strausberg'],
    name: 'Eberswalde',
    county: 'Landkreis Barnim',
    h1: 'Entrümpelung und Umzug in Eberswalde',
    metaTitle: 'Entrümpelung & Umzug Eberswalde, Finow und Umgebung',
    metaDescription:
      'Entrümpelung, Wohnungsauflösung und Umzug in Eberswalde, Finow und im Brandenburgischen Viertel. So reicht eine Anfahrt für den ganzen Auftrag.',
    answer:
      'In Eberswalde übernehmen wir Wohnungsauflösungen, Entrümpelungen und Umzüge. Die Kreisstadt des Barnim liegt rund 45 Kilometer Luftlinie nordöstlich vom Berliner Zentrum und zieht sich lang am Finowkanal entlang, von Finow bis Ostend. Bei dieser Entfernung zählt gute Vorbereitung: Je vollständiger die Anfrage, desto eher reicht eine einzige Anfahrt.',
    quarters: ['Stadtmitte', 'Leibnizviertel', 'Nordend', 'Ostend', 'Südend', 'Westend', 'Brandenburgisches Viertel', 'Finow', 'Clara-Zetkin-Siedlung', 'Sommerfelde', 'Tornow', 'Spechthausen'],
    intro: [
      'Eberswalde ist keine Stadt mit einem Zentrum und Rand drumherum, sondern ein langes Band im Tal des Finowkanals. Finow am westlichen Ende war bis 1970 eine eigene Stadt. Zwischen beiden Polen liegen Industrieorte, Siedlungen und das Brandenburgische Viertel.',
      'Für Räumungen bedeutet das sehr verschiedene Gebäude auf wenigen Kilometern: Gründerzeithäuser in der Stadtmitte, große Wohnblöcke im Brandenburgischen Viertel, alte Werkssiedlungen am Kanal und Einfamilienhäuser in Nordend. Etage und Zugang lassen sich nicht aus dem Stadtteil ableiten, wir fragen immer danach.',
    ],
    buildings: [
      'Stadtmitte: Gründerzeithäuser mit Hof, Dachboden und Keller',
      'Brandenburgisches Viertel: Wohnblöcke in Plattenbauweise mit langen Hauszeilen',
      'Finow und die Kanalzone: Werkssiedlungen und Häuser aus der Zeit der Metallindustrie',
      'Nordend, Ostend und Clara-Zetkin-Siedlung: Siedlungshäuser mit Garten und Schuppen',
      'Sommerfelde, Tornow und Spechthausen: Dorflagen mit größeren Nebengebäuden',
    ],
    access: [
      'Die Anfahrt führt über die A11 und die B167 oder über die B2.',
      'Durch die Längsausdehnung der Stadt sind zwei Adressen in Eberswalde manchmal weiter auseinander, als man denkt.',
      'In der Stadtmitte brauchen größere Einsätze einen gesicherten Halteplatz.',
      'Im Brandenburgischen Viertel liegt der Stellplatz oft nicht direkt am Eingang. Bitte die Entfernung nennen.',
    ],
    blocks: [
      {
        h: 'Damit eine Anfahrt reicht',
        p: [
          'Ab einer gewissen Entfernung wird jede zusätzliche Fahrt teuer. Deshalb lohnt es sich, alles zu bündeln: Wohnung, Keller, Garage, die alte Küche und die Sachen, die noch bei der Nachbarin stehen.',
        ],
        list: [
          'Alle Räume und Nebenräume auf Fotos zeigen, auch wenn sie fast leer sind',
          'Schlüssel für Keller, Dachboden, Garage und Tor vorher testen und beschriften',
          'Farben, Batterien und Chemikalien getrennt zusammenstellen',
          'Festlegen, was mitgenommen und was abgegeben wird, bevor das Team losfährt',
          'Eine Telefonnummer angeben, unter der am Einsatztag jemand entscheiden kann',
        ],
      },
      {
        h: 'Dachboden im Gründerzeithaus',
        p: [
          'In älteren Mietshäusern der Stadtmitte gehört zur Wohnung oft ein Verschlag auf dem Dachboden. Der Weg dorthin ist länger als in den Keller, und im Sommer wird es dort sehr heiß. Prüfen Sie, welcher Verschlag wirklich zu Ihrer Wohnung gehört, bevor er geräumt wird.',
          'Bei unklaren Verhältnissen hilft die Hausverwaltung. Ist ein ganzer Dachboden betroffen, kann die Verwaltung selbst beauftragen, siehe [Räumungen für Hausverwaltungen](/hausverwaltungen-immobilienpartner/). Wir räumen nur, was eindeutig beauftragt ist. Worauf es bei Bodenräumen sonst ankommt, steht unter [Dachbodenentrümpelung](/leistungen/dachbodenentruempelung-berlin/).',
        ],
      },
    ],
    cases: [],
    focusServices: ['wohnungsaufloesung-berlin', 'entruempelung-berlin', 'dachbodenentruempelung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Kommen Sie wirklich bis nach Eberswalde?',
        a: 'Ja, Eberswalde liegt deutlich innerhalb der rund 120 Kilometer, in denen wir alle Leistungen anbieten. Die Anfahrt geht in die Kalkulation ein und wird Ihnen vor der Beauftragung genannt.',
      },
      {
        q: 'Brauchen Sie vor dem Termin eine Besichtigung?',
        a: 'Bei einer Wohnung reichen meist Fotos oder ein kurzes Video. Bei Häusern mit mehreren Nebengebäuden schauen wir lieber vorher hin. Das kostet eine Fahrt, verhindert aber, dass am Einsatztag Platz oder Personal fehlt.',
      },
      {
        q: 'Räumen Sie auch Wohnungen im Brandenburgischen Viertel?',
        a: 'Ja. Nennen Sie Etage, Aufzug und die Entfernung bis zum nächsten möglichen Stellplatz. Bei Genossenschaft oder Wohnungsgesellschaft klären Sie bitte auch, welche Einbauten entfernt werden müssen.',
      },
    ],
    differentiator:
      'Lang gestreckte Kreisstadt am Finowkanal, 45 Kilometer entfernt. Schwerpunkt Bündeln: alles in einer Anfahrt, dazu Dachbodenverschläge im Gründerzeithaus.',
    updated: '2026-12-30',
  },
  {
    slug: 'fuerstenwalde',
    status: 'published',
    ring: 'weiter',
    nearby: ['frankfurt-oder', 'koenigs-wusterhausen', 'strausberg'],
    name: 'Fürstenwalde',
    county: 'Landkreis Oder-Spree',
    h1: 'Entrümpelung und Umzug in Fürstenwalde',
    metaTitle: 'Entrümpelung & Umzug Fürstenwalde (Spree): auch Garage',
    metaDescription:
      'Entrümpelung, Garagenräumung, Haushaltsauflösung und Umzug in Fürstenwalde/Spree. Nord, Mitte, Süd und Trebus: Zufahrt, Entsorgung und Termin planen.',
    answer:
      'In Fürstenwalde räumen wir Wohnungen, Häuser, Keller und Garagen und übernehmen Umzüge von und nach Berlin. Die Stadt liegt knapp 50 Kilometer Luftlinie südöstlich vom Berliner Zentrum an der Spree. Mitte und Nord liegen nördlich des Flusses, Süd auf der anderen Seite. Für zwei Adressen in der Stadt ist das bei der Planung wichtig.',
    quarters: ['Mitte', 'Nord', 'Süd (Ketschendorf)', 'Trebus', 'Molkenberg', 'Heideland', 'Rauensche Ziegelei'],
    intro: [
      'Fürstenwalde an der Spree gliedert sich in die Stadtteile Mitte, Nord und Süd. Süd ist das frühere Ketschendorf und liegt jenseits des Flusses. Weiter draußen gehören Trebus, Molkenberg, Heideland und die Rauensche Ziegelei zur Stadt.',
      'Rund um die Stadt gibt es Wald, Seen und viele Grundstücke mit Garage, Werkstatt und Garten. Dazu kommen Garagenhöfe, die nicht am Wohnhaus liegen. Bei einer Haushaltsauflösung wird so eine Garage leicht vergessen, obwohl der Pachtvertrag weiterläuft.',
    ],
    buildings: [
      'Mitte: Wohn- und Geschäftshäuser rund um Dom und Markt, dazu Nachkriegsbauten',
      'Nord: Geschosswohnungen und Siedlungshäuser',
      'Süd: Einfamilienhäuser, ältere Siedlungen und Gewerbe',
      'Trebus und Molkenberg: dörfliche Grundstücke am Wasser und am Wald',
      'Einzelgaragen und Garagenhöfe, oft einige Minuten vom Wohnhaus entfernt',
    ],
    access: [
      'Die Anfahrt aus Berlin läuft über die A12.',
      'Zwischen Nord und Süd führt der Weg über die Spree. Baustellen an den Brücken wirken sich sofort auf die Fahrzeit aus.',
      'In Garagenhöfen ist der Fahrweg schmal. Meist kann nur ein Fahrzeug gleichzeitig laden.',
      'Auf Waldgrundstücken bitte Zufahrt, Untergrund und Wendemöglichkeit fotografieren.',
    ],
    blocks: [
      {
        h: 'Garage räumen und an den Verpächter zurückgeben',
        p: [
          'Eine Garage hat wenig Fläche und viel Inhalt: Reifen, Dachbox, Werkbank, Farbdosen, Kanister, Fahrräder, vielleicht ein altes Moped. Vor der Rückgabe sollte klar sein, wem die Garage gehört, ob nur das Grundstück gepachtet ist und was laut Vertrag zurückgebaut werden muss.',
          'Altöl, Kraftstoffreste, Batterien und Lacke stellen Sie bitte getrennt zusammen und nennen sie vorher. Diese Stoffe gehören zur Schadstoffsammlung und nicht zum Sperrmüll. Ob wir Ihnen dabei etwas abnehmen können, klären wir vor dem Termin.',
        ],
      },
      {
        h: 'Was zur Garage in die Anfrage gehört',
        list: [
          'Adresse und Nummer der Garage, nicht nur die Wohnanschrift',
          'Foto bei offenem Tor, möglichst mit Licht',
          'Zahl der Reifen, mit oder ohne Felge',
          'Grube, Regale und Werkbank: bleiben oder ausbauen?',
          'Fahrzeuge oder Mopeds mit Papieren gesondert erwähnen',
        ],
      },
      {
        h: 'Selbst anliefern im Landkreis Oder-Spree',
        p: [
          'Private Haushalte können Sperrmüll online beim kommunalen Entsorger KWU anmelden und den Abholtag wählen. Die Wertstoffhöfe des Landkreises nehmen Sperrmüll aus Haushalten kostenlos an, zum Beispiel in Alt Golm. Wer einen Anhänger und Zeit hat, kommt damit bei kleinen Mengen gut zurecht.',
          'Für eine ganze Wohnung oder ein Haus sind mehrere Fahrten nötig. Dann ist eine Entrümpelung mit festem Termin oft die einfachere Lösung. Räumt ein Betrieb seine Fläche, hilft die Seite [Büroauflösung](/leistungen/bueroaufloesung-berlin/) weiter.',
        ],
      },
    ],
    cases: [],
    focusServices: ['entruempelung-berlin', 'haushaltsaufloesung-berlin', 'kellerentruempelung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Räumen Sie auch eine einzelne Garage in Fürstenwalde?',
        a: 'Ja. Wegen der Entfernung ist es günstiger, wenn sich die Garage mit Keller, Wohnung oder einem anderen Termin in der Gegend verbinden lässt. Schreiben Sie dazu, wie flexibel Sie beim Datum sind.',
      },
      {
        q: 'Nehmen Sie alte Reifen und Farbdosen mit?',
        a: 'Nicht ohne vorherige Klärung. Reifen nimmt der Handel oder der Wertstoffhof, Farben und Lacke gehören zur Schadstoffsammlung. Schicken Sie ein Foto mit den Etiketten, dann sagen wir Ihnen, was davon wir übernehmen können und was nicht.',
      },
      {
        q: 'Gibt es noch ein anderes Fürstenwalde?',
        a: 'Ja, deshalb ist die Postleitzahl 15517 wichtig. Sie gehört zu Fürstenwalde an der Spree. Ein gleichnamiger Ort liegt im Erzgebirge und damit außerhalb des Gebiets für kleinere Aufträge.',
      },
      {
        q: 'Übernehmen Sie Umzüge von Fürstenwalde nach Berlin?',
        a: 'Ja, ebenso in die Gegenrichtung. Geben Sie beide Adressen, Etagen und den Halteplatz in Berlin an. Was nicht mit umzieht, kann im selben Auftrag geräumt werden.',
      },
    ],
    differentiator:
      'Von der Spree geteilte Stadt mit Garagenhöfen. Schwerpunkt Garage räumen und zurückgeben, dazu kostenlose Selbstanlieferung bei der KWU.',
    updated: '2026-12-30',
  },
  {
    slug: 'brandenburg-an-der-havel',
    status: 'published',
    ring: 'weiter',
    nearby: ['potsdam', 'falkensee', 'ludwigsfelde'],
    name: 'Brandenburg an der Havel',
    county: 'kreisfreie Stadt',
    h1: 'Entrümpelung und Umzug in Brandenburg an der Havel',
    metaTitle: 'Entrümpelung & Umzug Brandenburg an der Havel',
    metaDescription:
      'Entrümpelung, Haushaltsauflösung und Umzug in Brandenburg an der Havel: Altstadt, Neustadt, Dominsel, Nord, Hohenstücken, Görden, Kirchmöser und Plaue.',
    answer:
      'In Brandenburg an der Havel lösen wir Haushalte auf, räumen Wohnungen und Häuser und übernehmen Umzüge. Die Stadt liegt rund 60 Kilometer Luftlinie westlich vom Berliner Zentrum und hat drei alte Kerne: Altstadt, Neustadt und Dominsel. Dazwischen fließt die Havel. Brücken, enge Gassen und große Wohngebiete verlangen jeweils einen anderen Ablauf.',
    quarters: ['Altstadt', 'Neustadt', 'Dom', 'Nord', 'Hohenstücken', 'Görden', 'Kirchmöser', 'Plaue', 'Göttin', 'Schmerzke', 'Wust', 'Klein Kreutz'],
    intro: [
      'Brandenburg an der Havel ist eine kreisfreie Stadt mit acht Stadtteilen. Die größte Zahl von Menschen lebt in der Neustadt, gefolgt von der Altstadt. Kirchmöser und Plaue liegen einige Kilometer westlich der Innenstadt an den Seen und wirken wie eigene Orte.',
      'Nord war das erste neue Wohngebiet, das die DDR in der Stadt baute. In den 1970er Jahren folgte Hohenstücken nordwestlich des Silokanals. In beiden Gebieten geht es um Geschosswohnungen. In den historischen Kernen stehen dagegen schmale Häuser mit steilen Treppen und kleinen Höfen.',
    ],
    buildings: [
      'Altstadt, Neustadt und Dominsel: historische Häuser mit engen Treppen, Höfen und niedrigen Kellern',
      'Nord und Hohenstücken: Geschosswohnungen aus der DDR-Zeit, mit und ohne Aufzug',
      'Görden: Siedlungshäuser und Mehrfamilienhäuser im Grünen',
      'Kirchmöser: Werkssiedlungen aus der Zeit der Industrie- und Bahnbetriebe',
      'Plaue, Göttin, Schmerzke und Wust: Einfamilienhäuser und Dorflagen',
    ],
    access: [
      'Die Anfahrt führt über die A2 oder die B1.',
      'Viele Wege in der Stadt führen über Brücken. Sperrungen und Gewichtsgrenzen müssen bei größeren Fahrzeugen geprüft werden.',
      'In den alten Stadtkernen sind Gassen schmal und Halteplätze selten. Eine Halteverbotszone wird bei der Stadt beantragt und braucht Vorlauf.',
      'Kopfsteinpflaster und Bordsteine machen den Transport auf Rollen langsamer. Das zählt vor allem bei Klavier, Tresor und Waschmaschine.',
    ],
    blocks: [
      {
        h: 'Haushalt auflösen, wenn die Familie weiter weg wohnt',
        p: [
          'Wer in Berlin oder noch weiter entfernt lebt, möchte für eine Wohnungsauflösung nicht fünfmal anreisen. Mit guter Vorbereitung reichen oft zwei Termine: einer zum Sichten und Kennzeichnen, einer zum Räumen und Übergeben.',
          'Beim ersten Termin nehmen Sie Unterlagen und Erinnerungsstücke mit. Danach vereinbaren wir den Umfang schriftlich. Zum Abschluss kann ein Fotoprotokoll vereinbart werden, damit Sie den leeren Zustand auch aus der Ferne sehen.',
          'Ist die Wohnung stark zugestellt, sagen Sie das bitte offen. Dann gilt ein anderer Ablauf mit mehr Zeit, beschrieben unter [Messiwohnung räumen](/leistungen/messiwohnung-raeumen/).',
        ],
      },
      {
        h: 'Drei Stadtkerne, drei Wohngebiete: was jeweils zählt',
        table: {
          caption: 'Vorbereitung nach Lage',
          head: ['Lage', 'Engpass', 'Was Sie angeben sollten'],
          rows: [
            ['Altstadt, Neustadt, Dominsel', 'Gasse, Haustür, Treppe', 'Breite der Haustür, Foto der Treppe, möglicher Halteplatz'],
            ['Nord, Hohenstücken', 'Etage und Weg zum Eingang', 'Etage, Aufzug mit Innenmaß, Kellerabteil'],
            ['Görden', 'Länge der Wege im Grünen', 'Entfernung von der Straße, Stufen am Haus'],
            ['Kirchmöser, Plaue', 'Zusätzliche Fahrstrecke', 'Vollständige Adresse, Nebengebäude und Garten'],
          ],
        },
      },
      {
        h: 'Brandenburg ist nicht gleich Brandenburg',
        p: [
          'Schreiben Sie in die Anfrage bitte „Brandenburg an der Havel" und die Postleitzahl. „Brandenburg" allein kann auch das Bundesland meinen. Eine Übersicht aller Orte in unserem Gebiet finden Sie unter [Einsatzgebiet Umland](/brandenburg/).',
        ],
      },
    ],
    cases: [],
    focusServices: ['haushaltsaufloesung-berlin', 'wohnungsaufloesung-berlin', 'nachlassaufloesung-berlin', 'umzug-berlin'],
    faq: [
      {
        q: 'Ist Brandenburg an der Havel für Sie noch normales Einsatzgebiet?',
        a: 'Ja. Die Stadt liegt innerhalb der rund 120 Kilometer, in denen wir jede Auftragsgröße übernehmen. Bei sehr kleinen Mengen hilft ein flexibler Termin, damit die Anfahrt nicht den größten Teil des Preises ausmacht.',
      },
      {
        q: 'Wie läuft die Einschätzung, wenn ich nicht vor Ort bin?',
        a: 'Eine Person mit Schlüssel macht Fotos oder ein Video von allen Räumen, dem Keller und dem Treppenhaus. Bei einem größeren Haushalt vereinbaren wir eine Besichtigung. Danach erhalten Sie den Umfang schriftlich.',
      },
      {
        q: 'Räumen Sie auch in Kirchmöser und Plaue?',
        a: 'Ja, beide Stadtteile gehören dazu. Weil sie einige Kilometer außerhalb der Innenstadt liegen, planen wir die Strecke gesondert ein, vor allem wenn zwei Adressen in der Stadt angefahren werden.',
      },
      {
        q: 'Was ist bei Wohnungen auf der Dominsel zu beachten?',
        a: 'Zufahrt und Halten sind dort begrenzt, und viele Gebäude sind alt. Fragen Sie früh bei der Stadt oder der Hausverwaltung nach, wo ein Fahrzeug stehen darf. Im Haus arbeiten wir mit Schutz für Treppen und Türen.',
      },
    ],
    differentiator:
      'Drei historische Kerne im Wasser, dazu DDR-Wohngebiete und Industrieorte. Schwerpunkt Auflösung aus der Ferne mit zwei Terminen, Tabelle nach Lage.',
    updated: '2026-12-30',
  },
  {
    slug: 'frankfurt-oder',
    status: 'published',
    ring: 'weiter',
    nearby: ['fuerstenwalde', 'strausberg'],
    name: 'Frankfurt (Oder)',
    county: 'kreisfreie Stadt',
    h1: 'Entrümpelung und Umzug in Frankfurt (Oder)',
    metaTitle: 'Entrümpelung & Umzug Frankfurt (Oder) | Berlin und zurück',
    metaDescription:
      'Wohnungsauflösung, Entrümpelung und Umzug in Frankfurt (Oder). Altberesinchen, Neuberesinchen, Nord, Süd und West: Etagen, Termine und Fahrt planen.',
    answer:
      'In Frankfurt (Oder) übernehmen wir Wohnungsauflösungen, Entrümpelungen und Umzüge, vor allem zwischen der Oderstadt und Berlin. Die Strecke beträgt rund 80 Kilometer Luftlinie, liegt also innerhalb unseres Gebiets für Aufträge jeder Größe. Am günstigsten wird es, wenn alles in eine Fahrt passt: ein klarer Umfang, eine vollständige Liste, ein fester Termin.',
    quarters: ['Stadtmitte', 'Altberesinchen', 'Neuberesinchen', 'Nord', 'Süd', 'West', 'Booßen', 'Güldendorf', 'Lossow', 'Markendorf', 'Hohenwalde', 'Lichtenberg', 'Kliestow'],
    intro: [
      'Frankfurt (Oder) liegt an der Grenze zu Polen und ist eine kreisfreie Stadt mit mehreren Ortsteilen im Umland. Altberesinchen ist für seine älteren Mietshäuser bekannt, Neuberesinchen für große Wohnblöcke aus der DDR-Zeit. Booßen, Güldendorf und Lossow sind ländlich geprägt.',
      'Zwischen Frankfurt und Berlin wird viel umgezogen: zum Studium an die Viadrina, für die Arbeit oder zurück zur Familie. Weil eine Strecke fast durch das ganze östliche Brandenburg führt, muss der Laderaum beim ersten Mal passen. Eine vollständige Möbelliste ist hier wichtiger als anderswo.',
    ],
    buildings: [
      'Altberesinchen: Mietshäuser aus der Gründerzeit mit Hof, Keller und Dachboden',
      'Neuberesinchen, Süd und Nord: Plattenbauten und andere Geschosswohnungen, teils mit Aufzug',
      'Stadtmitte: Nachkriegsbauten, Hochhaus und Geschäftshäuser',
      'Booßen, Güldendorf, Lossow und Markendorf: Häuser mit Grundstück und Nebengebäuden',
    ],
    access: [
      'Hauptstrecke ist die A12. Vor der Grenze staut es sich dort häufig, deshalb braucht der Termin einen Puffer.',
      'In den Straßen von Altberesinchen ist am Abend kaum ein Stellplatz frei. Ein Beginn am Vormittag und eine Halteverbotszone helfen.',
      'In den Wohnblöcken zählt, ob der Aufzug auf jeder Etage oder nur auf bestimmten Etagen hält.',
      'Für ländliche Ortsteile bitte Zufahrt und Wendemöglichkeit nennen.',
    ],
    blocks: [
      {
        h: 'Umzug Frankfurt (Oder) nach Berlin: das Volumen muss stimmen',
        p: [
          'Bei kurzen Wegen lässt sich ein vergessener Schrank mit einer zweiten Fahrt holen. Bei dieser Strecke nicht. Gehen Sie deshalb Raum für Raum durch und zählen Sie auch Kellerregale, Fahrräder, Pflanzen und Balkonmöbel mit.',
          'Entscheiden Sie vorher, was sich mitzunehmen lohnt. Ein altes Regal 80 Kilometer zu fahren und dann doch zu entsorgen, kostet zweimal. Was nicht mitkommt, räumen wir auf Wunsch im selben Auftrag. Den Ablauf erklärt die Seite [Umzug](/leistungen/umzug-berlin/).',
        ],
      },
      {
        h: 'Zeitplan für einen Umzugstag mit langer Strecke',
        steps: [
          { title: 'Am Vortag', text: 'Kartons schließen, Möbel leeren, Lampen und Gardinen abnehmen. Werkzeug und Schlüssel griffbereit halten.' },
          { title: 'Morgens laden', text: 'Schwere Möbel und Geräte zuerst, danach Kartons. Das Wichtigste für die erste Nacht kommt zuletzt hinein.' },
          { title: 'Fahrt mit Puffer', text: 'Zwischen Abfahrt und Halteverbotszone in Berlin genug Zeit lassen, falls die Autobahn voll ist.' },
          { title: 'Ausladen und übergeben', text: 'Möbel in die Zielräume, Bett zuerst aufbauen, Schäden sofort gemeinsam notieren.' },
        ],
      },
      {
        h: 'Wohnung in Frankfurt auflösen, ohne ständig hinzufahren',
        p: [
          'Leben Sie in Berlin und müssen die Wohnung der Eltern auflösen, lohnt sich ein Sichtungstag zu Beginn. Danach können Schlüssel, Kennzeichnung und Übergabe so abgesprochen werden, dass Sie nur noch zur Abnahme kommen. Die Vermieterseite sollte früh wissen, wann die Wohnung leer ist.',
          'Ziehen die Eltern dabei in Ihre Nähe, lassen sich Auswahl, Umzug und Auflösung als [Seniorenumzug](/leistungen/seniorenumzug-berlin/) zusammen planen.',
        ],
      },
    ],
    cases: [],
    focusServices: ['umzug-berlin', 'wohnungsaufloesung-berlin', 'haushaltsaufloesung-berlin', 'entruempelung-berlin'],
    faq: [
      {
        q: 'Machen Sie auch kleine Abholungen in Frankfurt (Oder)?',
        a: 'Ja, Frankfurt (Oder) liegt im Gebiet, in dem wir jede Auftragsgröße übernehmen. Wegen der Strecke macht die Anfahrt bei Einzelstücken aber viel aus. Günstiger wird es mit einem flexiblen Termin oder wenn Keller, Garage und Möbel zusammen abgeholt werden.',
      },
      {
        q: 'Wie früh sollte ich den Umzug nach Berlin planen?',
        a: 'Drei bis sechs Wochen Vorlauf sind gut, vor allem zum Monatswechsel und vor Semesterbeginn. In dieser Zeit lassen sich Halteverbotszonen an beiden Adressen beantragen und das Volumen in Ruhe klären.',
      },
      {
        q: 'Fahren Sie auch nach Słubice?',
        a: 'Adressen auf der polnischen Seite müssen gesondert geprüft werden, weil dort andere Regeln für Transport und Entsorgung gelten. Fragen Sie bitte vorher an. Fest zugesagt ist unser Gebiet nur auf der deutschen Seite.',
      },
      {
        q: 'Ist das Frankfurt am Main?',
        a: 'Nein, diese Seite gilt für Frankfurt an der Oder in Brandenburg. Für Adressen in Frankfurt am Main kommen nur größere Aufträge infrage, weil die Stadt weit außerhalb der 120 Kilometer liegt.',
      },
    ],
    differentiator:
      'Entferntester Ort mit eigener Seite, an der polnischen Grenze. Schwerpunkt Umzug Frankfurt–Berlin mit Volumenplanung und Zeitplan für die lange Strecke.',
    updated: '2026-12-30',
  },
];
