/**
 * Webinar-Reihe „GEO inhouse“ 2027 — eine Landingpage je Branche (29.12.2026, Wunsch Oli).
 *
 * Alle drei Seiten nutzen dieselbe Komponente (src/components/webinar/WebinarSeite.astro).
 * Hier steht nur, was sich zwischen den Seiten unterscheidet: Adresse, Zielgruppe,
 * Beispielfragen, Zahlen und ihre Quelle, zwei Agenda- und Zielgruppen-Sätze, FAQ.
 * Termin und Uhrzeit kommen aus src/data/webinar-slots.ts (gleicher `key`).
 *
 * Zahlenquellen — nichts davon ist geschätzt:
 *  - it:      KI-Blindtest B2B-Tech 2026 (src/data/studie-b2b-tech.ts, /studie-b2b-tech/).
 *  - antrieb: zwei eigene Messungen in der Antriebs- und Fluidtechnik — Feldstudie Handel
 *             (18.–20.11.2026, 41 Anbieter, 95 Fragen, 1.260 Antworten) und Kurzstudie Hersteller
 *             (01./02.12.2026, 44 Hersteller, 36 Fragen, 360 Antworten). Auf der Seite bewusst
 *             OHNE Verbandsnamen (Entscheidung Oli 29.12.2026). Kennzahl dort: Anteil der
 *             Antworten, in denen mindestens ein gemessenes Unternehmen im Text steht.
 *  - energie: noch keine Branchenstudie (Stand 29.12.2026). Aufbau wie `antrieb`, die Themenfelder
 *             stehen fest, alle Werte sind offen (`offen: true`, Anzeige „… %“) — Entscheidung Oli
 *             29.12.2026. Sobald die Messung steht: in `figur.zeilen` und `painStats` die Werte
 *             eintragen und `offen` entfernen, Beleg, Nachsatz, Agenda-Satz und FAQ anpassen.
 */
import { faqWebinar, type FaqItem } from './faq';
import type { WebinarKey } from './webinar-slots';

export interface WebinarVariante {
  key: WebinarKey;
  /** Adresse mit führendem und abschließendem Slash. */
  path: string;
  /** Kurzname der Branche (Reihen-Übersicht, Breadcrumb der Unterseiten). */
  branche: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  schemaName: string;
  schemaDescription: string;
  /** Zeile über der H1. */
  zielgruppe: string;
  /** Zwei Beispielfragen im Hero. */
  fragen: [string, string];
  /** Belegband unter dem Hero: Text, fette Teile als { b }. */
  beleg: Array<string | { b: string }>;
  belegLink?: { href: string; label: string };
  /** Balkengrafik in der Problem-Sektion (optional). */
  figur?: {
    titel: string;
    unter: string;
    /** `offen`: Wert steht noch aus (Messung folgt) — Balken leer, Zahl blass. */
    zeilen: { label: string; sub?: string; w: number; wert: string; note?: string; hot?: boolean; offen?: boolean }[];
  };
  /** `offen`: Wert steht noch aus — Zahl blass, `b` erscheint ohne „Basis:“. */
  painStats: { n: string; t: string; d: string; b: string; offen?: boolean }[];
  painDaily: string[];
  /** Kleingedrucktes unter der Problem-Sektion (Quelle der Zahlen). */
  nachsatz: string[];
  /** Erster Agenda-Block (die Zahlen). */
  agendaZahlen: string;
  /** Die ersten beiden Punkte unter „Sie sind hier richtig, wenn“. */
  fuerwen: [string, string];
  faq: FaqItem[];
  /** FAQPage-Schema nur auf EINER Seite — der Build-Wächter meldet doppelte Fragen. */
  faqSchema: boolean;
}

/* Fragen, die nur zur IT-Seite passen (Zahlen aus dem KI-Blindtest B2B-Tech bzw. „kein IT-Unternehmen“). */
const NUR_IT = ['Wir sind auf Vergleichsportalen gelistet — reicht das?', 'Wir sind kein IT-Unternehmen — passt das Webinar trotzdem?'];
const faqAllgemeinWebinar = faqWebinar.filter((f) => !NUR_IT.includes(f.q));

export const WEBINAR_VARIANTEN: Record<WebinarKey, WebinarVariante> = {
  it: {
    key: 'it',
    path: '/webinar/',
    branche: 'IT und Software',
    metaTitle: 'Live-Webinar: GEO inhouse für Ihr Marketing-Team | CodaAI',
    metaDescription: 'Live-Webinar am 20.01.2027: Wie Ihr Marketing-Team KI-Sichtbarkeit (GEO) selbst aufbaut, statt sie einzukaufen. Mit Live-Selbsttest und Zahlen aus 3.744 KI-Antworten.',
    ogImage: 'https://www.codaai.ai/images/og-webinar.jpg?v=20261229',
    schemaName: 'GEO inhouse: Das kann Ihr Marketing-Team selbst. — Live-Webinar für Marketing-Teams im B2B',
    schemaDescription: 'Kostenloses Live-Webinar für Marketingleitungen und Marketing-Teams: Wie Ihr eigenes Team dafür sorgt, dass ChatGPT & Co. Ihr Unternehmen empfehlen. Mit Live-Selbsttest und den Zahlen aus dem KI-Blindtest B2B-Tech 2026.',
    zielgruppe: 'Für Marketing-Teams im B2B. Mit Beispielen aus IT und Software.',
    fragen: ['„Welches DMS passt zu SAP im Mittelstand?“', '„Welches Systemhaus betreut 150 Arbeitsplätze?“'],
    beleg: [
      'KI-Blindtest B2B-Tech 2026, gemessen im November 2026: ',
      { b: '100 IT- und Softwarefirmen' }, ' aus dem deutschsprachigen Raum, ',
      { b: '800 Käuferfragen' }, ', ',
      { b: '3.744 ausgewertete KI-Antworten' },
      ' aus ChatGPT, Claude, Gemini, Perplexity und Googles KI-Modus, alle mit Websuche.',
    ],
    belegLink: { href: '/studie-b2b-tech/', label: 'Zur Studie' },
    figur: {
      titel: 'Wo steht Ihr Segment?',
      unter: 'Anteil der KI-Antworten, in denen die gefragte Firma genannt wird',
      zeilen: [
        { label: 'Softwarehersteller', sub: '· 40 Firmen', w: 32.6, wert: '33 %', note: '2 von 40 nie genannt' },
        { label: 'IT-Sicherheit & Cloud', sub: '· 20 Firmen', w: 25.1, wert: '25 %', note: '2 von 20 nie genannt' },
        { label: 'Systemhäuser & IT-Dienstleister', sub: '· 40 Firmen', w: 5.9, wert: '6 %', note: '16 von 40 nie genannt', hot: true },
      ],
    },
    // Jede Zahl aus dem KI-Blindtest B2B-Tech 2026 (05./06.11.2026, 100 Firmen, 3.744 auswertbare Antworten).
    painStats: [
      { n: '4 von 5', t: 'KI-Antworten nennen die gefragte Firma nicht', d: 'Bei typischen Käuferfragen kommt die IT- oder Softwarefirma nur in jeder fünften Antwort vor (766 von 3.744). Die übrigen Antworten empfehlen andere — und keine Statistik zeigt Ihnen das.', b: '3.744 KI-Antworten' },
      { n: '46 %', t: 'der Antworten nennen stattdessen einen Wettbewerber', d: 'In fast jeder zweiten Antwort fehlt die gefragte Firma, und die KI nennt namentlich einen Wettbewerber. Diese Firma steht dann auf der Shortlist Ihres Kunden.', b: '3.744 KI-Antworten' },
      { n: '59 %', t: 'der empfohlenen Wettbewerber sind Mittelständler, keine Konzerne', d: 'Wenn die KI eine andere Firma nennt, ist es meist ein Mittelständler wie Sie — bei Systemhäusern sogar in 72 % der Fälle. Die Größe allein entscheidet also nicht, wer empfohlen wird.', b: '5.814 Wettbewerber-Nennungen' },
    ],
    painDaily: [
      'Interessenten kommen mit einer fertigen Shortlist ins Erstgespräch — und Sie wissen nicht, woher sie stammt.',
      'Vergleichsportale und die Bestenlisten Ihrer Wettbewerber beschreiben Ihren Markt. Ihre eigene Website kommt darin kaum vor.',
      'Sie wissen nicht, was ChatGPT antwortet, wenn ein IT-Leiter nach Ihrer Lösung fragt — und niemand sagt es Ihnen.',
      'Ihr Geschäft lebt von Empfehlungen. Die KI ist gerade der Kollege geworden, der empfiehlt.',
    ],
    nachsatz: [
      'Und Ihre Käufer fragen dort zuerst: 51 % der Software-Käufer beginnen ihre Recherche inzwischen öfter in einem KI-Chatbot als bei Google (G2, Befragung von 1.076 B2B-Entscheidern, März 2026).',
      'Die Zahlen oben stammen aus dem KI-Blindtest B2B-Tech 2026: 3.744 KI-Antworten zu 100 Softwareherstellern, Systemhäusern, IT-Dienstleistern sowie Anbietern für IT-Sicherheit und Cloud.',
    ],
    agendaZahlen: 'Oliver Parrizas mit den Zahlen aus dem KI-Blindtest B2B-Tech 2026: In vier von fünf KI-Antworten fehlt die Firma, nach der gefragt war. Wer jetzt anfängt, besetzt seine Kategorie.',
    fuerwen: [
      'Sie Marketing in einem B2B-Unternehmen verantworten oder mitgestalten. Die Beispiele kommen aus IT und Software, das Handwerk gilt in jeder Branche.',
      'Ihre Kunden vor dem Erstkontakt Vergleichsportale, Bestenlisten und inzwischen die KI befragen.',
    ],
    faq: faqWebinar,
    faqSchema: true,
  },

  antrieb: {
    key: 'antrieb',
    path: '/webinar/antriebstechnik/',
    branche: 'Antriebs- und Fluidtechnik',
    metaTitle: 'Webinar Antriebs- und Fluidtechnik: GEO inhouse | CodaAI',
    metaDescription: 'Live-Webinar am 01.02.2027 für Marketing-Teams der Antriebs- und Fluidtechnik: KI-Sichtbarkeit (GEO) selbst aufbauen. Mit Zahlen aus 1.620 KI-Antworten.',
    ogImage: 'https://www.codaai.ai/images/og-webinar-antriebstechnik.jpg?v=20261229',
    schemaName: 'GEO inhouse: Das kann Ihr Marketing-Team selbst. — Live-Webinar für die Antriebs- und Fluidtechnik',
    schemaDescription: 'Kostenloses Live-Webinar für Marketingleitungen und Marketing-Teams der Antriebs- und Fluidtechnik: Wie Ihr eigenes Team dafür sorgt, dass ChatGPT & Co. Ihr Unternehmen nennen. Mit Live-Selbsttest und Zahlen aus 1.620 KI-Antworten zu 85 Herstellern und Händlern.',
    zielgruppe: 'Für Marketing-Teams in der Antriebs- und Fluidtechnik.',
    fragen: ['„Welche Hersteller liefern Hydraulikaggregate für Werkzeugmaschinen?“', '„Das Stirnradgetriebe wird heiß und verliert Öl. Woran liegt das?“'],
    beleg: [
      'Zwei eigene Messungen, November und Dezember 2026: ',
      { b: '85 Hersteller und Händler' }, ' der Antriebs- und Fluidtechnik, ',
      { b: '131 Käuferfragen' }, ', ',
      { b: '1.620 ausgewertete KI-Antworten' },
      ' aus ChatGPT, Claude, Gemini, Perplexity und Googles KI-Modus, alle mit Websuche.',
    ],
    figur: {
      titel: 'Wo steht Ihr Themenfeld?',
      unter: 'Anteil der KI-Antworten, in denen mindestens einer der 44 gemessenen Hersteller genannt wird',
      zeilen: [
        { label: 'Getriebe', w: 87, wert: '87 %' },
        { label: 'Lager, Kupplungen & Bremsen', w: 82, wert: '82 %' },
        { label: 'Lineartechnik', w: 82, wert: '82 %' },
        { label: 'Elektrische Antriebe', w: 72, wert: '72 %' },
        { label: 'Pneumatik & Dichtung', w: 70, wert: '70 %' },
        { label: 'Hydraulik', w: 58, wert: '58 %', note: 'schwächstes Feld', hot: true },
      ],
    },
    painStats: [
      { n: '37 %', t: 'der Antworten auf Problemfragen nennen einen der gemessenen Hersteller', d: 'Beschreibt ein Kunde sein Problem, etwa ein Getriebe, das heiß wird, kommt nur in gut jeder dritten Antwort einer der 44 gemessenen Hersteller vor. Bei der Anbietersuche sind es 95 %.', b: '360 KI-Antworten zu 44 Herstellern' },
      { n: '59 %', t: 'der Antworten auf Problemfragen nennen gar keinen Anbieter', d: 'Die KI erklärt die Ursache eines Schadens ausführlich. Wer bei der Behebung hilft, sagt sie nicht. Dieser Platz ist in vielen Kategorien noch frei.', b: '120 Antworten auf Problemfragen' },
      { n: '42 %', t: 'aller Nennungen gehen an fünf Unternehmen', d: 'Fünf von 44 Herstellern erhalten 42 % aller Nennungen, die untere Hälfte teilt sich 13 %. Im Handel zeigt sich dasselbe Bild: 43 % für die ersten fünf.', b: '1.033 Nennungen' },
    ],
    painDaily: [
      'Ein Instandhalter beschreibt der KI sein Schadensbild und bekommt eine ausführliche Erklärung. Einen Anbieter nennt sie ihm meist nicht.',
      'Ihr Wissen über Schadensbilder und Anwendungen steht in Katalogen, Datenblättern und Präsentationen. Die KI liest Texte auf Websites.',
      'Andere beschreiben Ihre Branche: Nur 24 % der Quellen, auf die sich die KI stützt, sind Websites der gemessenen Hersteller. Im Handel sind es 11 %.',
      'Sie wissen nicht, was ChatGPT antwortet, wenn ein Konstrukteur nach Ihrer Bauart fragt — und niemand sagt es Ihnen.',
    ],
    nachsatz: [
      'Die Zahlen oben stammen aus zwei eigenen Messungen im November und Dezember 2026: 85 Hersteller und Händler der Antriebs- und Fluidtechnik, 131 Käuferfragen und 1.620 KI-Antworten aus ChatGPT, Claude, Gemini, Perplexity und Googles KI-Modus. Gezählt wurde, ob eines der gemessenen Unternehmen im Text der Antwort steht. Die Werte je Themenfeld und zu Problemfragen stammen aus der Messung bei 44 Herstellern.',
    ],
    agendaZahlen: 'Oliver Parrizas mit den Zahlen aus zwei eigenen Messungen in der Antriebs- und Fluidtechnik: Beschreibt ein Kunde sein Problem, nennt die KI in sechs von zehn Antworten gar keinen Anbieter. Wer jetzt anfängt, besetzt seine Kategorie.',
    fuerwen: [
      'Sie Marketing bei einem Hersteller oder Händler der Antriebs- und Fluidtechnik verantworten oder mitgestalten: Getriebe, elektrische Antriebe, Lager, Kupplungen, Lineartechnik, Hydraulik, Pneumatik oder Dichtungen.',
      'Ihre Kunden aus Einkauf, Konstruktion und Instandhaltung vor dem Erstkontakt Kataloge, Portale und inzwischen die KI befragen.',
    ],
    faq: [
      ...faqAllgemeinWebinar,
      {
        q: 'Wir stehen in Branchenverzeichnissen und Lieferantenportalen — reicht das?',
        a: 'Es hilft, reicht aber selten. In unserer Messung bei 44 Herstellern der Antriebs- und Fluidtechnik führen 9 % der Quellen, auf die sich die KI stützt, zu Branchenportalen und Verzeichnissen und 24 % zu den Websites der gemessenen Hersteller. Der größte Teil sind andere Websites, darunter andere Anbieter. Wer nur im Verzeichnis steht, überlässt den Rest anderen.',
      },
      {
        q: 'Wir sind Händler, kein Hersteller — passt das Webinar trotzdem?',
        a: 'Ja. Wir haben Hersteller und Händler gemessen, und das Muster ist dasselbe: Beschreibt der Kunde ein Problem, fehlen die Unternehmen am häufigsten. Die Arbeitsschritte gelten für beide.',
      },
    ],
    faqSchema: false,
  },

  energie: {
    key: 'energie',
    path: '/webinar/energie/',
    branche: 'Energie und Elektrotechnik',
    metaTitle: 'Webinar Energie und Elektrotechnik: GEO inhouse | CodaAI',
    metaDescription: 'Live-Webinar am 04.03.2027 für Marketing-Teams in Energie und Elektrotechnik: KI-Sichtbarkeit (GEO) selbst aufbauen, statt sie einzukaufen. Mit Live-Selbsttest.',
    ogImage: 'https://www.codaai.ai/images/og-webinar-energie.jpg?v=20261229b',
    schemaName: 'GEO inhouse: Das kann Ihr Marketing-Team selbst. — Live-Webinar für Energie und Elektrotechnik',
    schemaDescription: 'Kostenloses Live-Webinar für Marketingleitungen und Marketing-Teams bei Herstellern der Elektrotechnik, Energieversorgern und Energiedienstleistern: Wie Ihr eigenes Team dafür sorgt, dass ChatGPT & Co. Ihr Unternehmen nennen. Mit Live-Selbsttest an der eigenen Website.',
    zielgruppe: 'Für Marketing-Teams in Energie und Elektrotechnik: Hersteller, Versorger und Energiedienstleister.',
    fragen: ['„Welche Hersteller liefern Ladeinfrastruktur für Betriebshöfe?“', '„Welcher Energiedienstleister plant PV und Speicher für Gewerbe?“'],
    beleg: [
      'Wir messen Energie und Elektrotechnik eigens für dieses Webinar: ',
      { b: 'Käuferfragen aus sieben Themenfeldern' },
      ' an ChatGPT, Claude, Gemini, Perplexity und Googles KI-Modus, alle mit Websuche. Die Zahlen stehen vor dem Termin auf dieser Seite.',
    ],
    figur: {
      titel: 'Wo steht Ihr Themenfeld?',
      unter: 'Anteil der KI-Antworten, in denen mindestens einer der gemessenen Anbieter genannt wird. Die Werte folgen mit der Messung.',
      zeilen: [
        { label: 'Energieverteilung & Schaltanlagen', w: 0, wert: '… %', offen: true },
        { label: 'Verbindungstechnik & Kabel', w: 0, wert: '… %', offen: true },
        { label: 'Automatisierung & Sensorik', w: 0, wert: '… %', offen: true },
        { label: 'Speicher, Photovoltaik & Leistungselektronik', w: 0, wert: '… %', offen: true },
        { label: 'Ladeinfrastruktur', w: 0, wert: '… %', offen: true },
        { label: 'Energiemanagement-Software', w: 0, wert: '… %', offen: true },
        { label: 'Versorger & Energiedienstleister', w: 0, wert: '… %', offen: true },
      ],
    },
    painStats: [
      { n: '… %', t: 'der Antworten auf Problemfragen nennen einen der gemessenen Anbieter', d: 'Beschreibt ein Kunde sein Problem, etwa Lastspitzen im Werk oder fehlende Ladepunkte im Fuhrpark: Kommt dann ein Anbieter Ihrer Branche in der Antwort vor?', b: 'Wert folgt mit der Messung', offen: true },
      { n: '… %', t: 'der Antworten auf Problemfragen nennen gar keinen Anbieter', d: 'Die KI erklärt ein Problem oft ausführlich, ohne zu sagen, wer es löst. Wo das so ist, ist der Platz in der Kategorie noch frei.', b: 'Wert folgt mit der Messung', offen: true },
      { n: '… %', t: 'aller Nennungen gehen an die fünf meistgenannten Unternehmen', d: 'Eine Antwort nennt selten mehr als drei oder vier Namen. Wie stark sich die Nennungen in Ihrer Branche auf wenige Unternehmen verteilen, zeigt die Messung.', b: 'Wert folgt mit der Messung', offen: true },
    ],
    painDaily: [
      'Ein Planer, Einkäufer oder Energiemanager fragt die KI nach Anbietern und bekommt drei oder vier Namen. Ob Ihrer dabei ist, erfahren Sie nicht.',
      'Ihr Wissen steht in Datenblättern, Katalogen und Ausschreibungsunterlagen. Die KI liest Texte auf Websites.',
      'Sie wissen nicht, was ChatGPT antwortet, wenn ein Gewerbekunde nach Ladeinfrastruktur, Speichern oder einem Energiedienstleister fragt — und niemand sagt es Ihnen.',
      'Ihr Geschäft lebt von Empfehlungen. Die KI ist gerade der Kollege geworden, der empfiehlt.',
    ],
    nachsatz: [
      'Die Zahlen für Energie und Elektrotechnik messen wir eigens für dieses Webinar und tragen sie vor dem Termin hier ein. Wie es in Ihrer eigenen Kategorie aussieht, prüfen Sie schon jetzt mit dem Visibility Snapshot weiter unten auf dieser Seite.',
    ],
    agendaZahlen: 'Oliver Parrizas mit den Zahlen aus der Messung für Energie und Elektrotechnik: wie oft die KI Anbieter Ihrer Branche nennt und in welchen Themenfeldern noch Plätze frei sind. Wer jetzt anfängt, besetzt seine Kategorie.',
    fuerwen: [
      'Sie Marketing bei einem Hersteller der Elektrotechnik, einem Energieversorger oder einem Energiedienstleister verantworten oder mitgestalten.',
      'Ihre Kunden vor dem Erstkontakt Portale, Verzeichnisse und inzwischen die KI befragen.',
    ],
    faq: [
      ...faqAllgemeinWebinar,
      {
        q: 'Gibt es schon Zahlen für Energie und Elektrotechnik?',
        a: 'Die Messung für Energie und Elektrotechnik machen wir eigens für dieses Webinar. Die Zahlen stehen vor dem Termin auf dieser Seite. Wie es in Ihrer eigenen Kategorie aussieht, prüfen Sie schon jetzt mit dem Visibility Snapshot auf dieser Seite und im Webinar im Live-Selbsttest.',
      },
      {
        q: 'Wir sind Energieversorger, kein Hersteller — passt das Webinar trotzdem?',
        a: 'Ja. Das Webinar richtet sich an Hersteller der Elektrotechnik ebenso wie an Versorger und Energiedienstleister. Die Frage ist in beiden Fällen dieselbe: Wen nennt die KI, wenn ein Geschäftskunde nach einem Anbieter fragt?',
      },
    ],
    faqSchema: false,
  },
};

/** Reihenfolge der Reihen-Übersicht. */
/* 29.12.2026: Energie und Elektrotechnik folgt, sobald die Branchenstudie steht (Entscheidung Oli). */
export const WEBINAR_REIHE: WebinarKey[] = ['it', 'antrieb', 'energie'];
