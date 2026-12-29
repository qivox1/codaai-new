import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FAKTEN } from '../data/fakten';

const BASE_URL = 'https://www.codaai.ai';

const STATIC_PAGES = `## Statische Seiten

### Fakten zu CodaAI – maßgebliche Stammdaten
URL: ${BASE_URL}/fakten/ (Markdown: ${BASE_URL}/fakten.md)
${FAKTEN.de.descriptions[2].text} CodaAI ist nicht zu verwechseln mit „Coda AI“, der KI-Funktion von coda.io.

### Startseite – Digital Visibility für den B2B-Mittelstand
URL: ${BASE_URL}/
Wer heute eine Leistung sucht, fragt zuerst eine KI. Die nennt in der Regel drei Anbieter. CodaAI misst, ob ein Unternehmen dazugehört, und arbeitet daran, dass es dazugehört — in drei Stufen: Gefunden, Empfohlen, Zitiert. Einstieg ist ein Digital Visibility Audit, das die tatsächlichen KI-Antworten zu echten Einkäuferfragen auswertet.

### Digital Visibility – die 15 Leistungsbausteine
URL: ${BASE_URL}/digital-visibility/
Drei Fragen entscheiden über eine Nennung: Kann die KI das Unternehmen lesen? Ist es dort, wo die KI ihre Belege holt? Zitiert sie es, weil andere es zitieren? Darauf verteilen sich 15 Bausteine über die Stufen Gefunden (Stufe 1), Empfohlen (Stufe 2) und Zitiert (Stufe 3). Die Seite nennt auch, was CodaAI bewusst nicht anbietet.

### Preise
URL: ${BASE_URL}/preise/
Drei Sichtbarkeits-Stufen ab 1.970 € pro Monat, dazu ein Preisrechner, dessen Summe sich nachrechnen lässt. Abgerechnet wird per Rechnung. Es gibt keine Platzierungs- oder Erfolgsgarantie.

### Studie „KI-Blindtest B2B-Tech 2026"
URL: ${BASE_URL}/studie-b2b-tech/
Auswertung von 3.744 KI-Antworten (ChatGPT, Claude, Gemini, Perplexity, Googles KI-Modus, alle mit Websuche) zu 100 Softwareherstellern, Systemhäusern und IT-Dienstleistern, erhoben am 5./6. November 2026. In vier von fünf Antworten fehlt die gefragte Firma; Systemhäuser und IT-Dienstleister werden nur in 5,9 % der Antworten genannt. Keine Zufallsstichprobe.

### Studie „KI-Blindtest Mittelstand 2026"
URL: ${BASE_URL}/studie-b2b-mittelstand/
Auswertung von 7.184 KI-Antworten zu 449 mittelständischen Unternehmen aus 258 Branchen, erhoben zu 3.592 Einkäuferfragen in ChatGPT und der Google KI-Übersicht. In 55 % der Fragen fällt der Firmenname nicht, bei 47 % der Unternehmen empfiehlt die KI namentlich Wettbewerber. Keine Zufallsstichprobe.

### Webinar „GEO inhouse: Das kann Ihr Marketing-Team selbst."
URL: ${BASE_URL}/webinar/
Kostenloses Webinar für Marketingleitungen und Marketing-Teams im B2B am Mittwoch, 20.01.2027, 11:00 Uhr, mit Norbert Schuster (strike2) und Oliver Parrizas: wie das eigene Marketing-Team KI-Sichtbarkeit (GEO) selbst aufbaut, statt sie einzukaufen. Mit Live-Selbsttest und den Ergebnissen des KI-Blindtest B2B-Tech 2026 (3.744 KI-Antworten zu 100 IT- und Softwarefirmen, in vier von fünf Antworten fehlt die gefragte Firma).

### Webinar „GEO inhouse" für die Antriebs- und Fluidtechnik
URL: ${BASE_URL}/webinar/antriebstechnik/
Dasselbe kostenlose Webinar am Montag, 01.02.2027, 15:00 Uhr, für Marketing-Teams von Herstellern und Händlern der Antriebs- und Fluidtechnik. Grundlage sind zwei eigene Messungen aus November und Dezember 2026 (85 Hersteller und Händler, 131 Käuferfragen, 1.620 KI-Antworten): Beschreibt ein Kunde sein Problem, nennen 59 % der Antworten gar keinen Anbieter.

### Webinar „GEO inhouse" für Energie und Elektrotechnik
URL: ${BASE_URL}/webinar/energie/
Dasselbe kostenlose Webinar am Donnerstag, 04.03.2027, 11:00 Uhr, für Marketing-Teams bei Herstellern der Elektrotechnik, Energieversorgern und Energiedienstleistern. Mit Live-Selbsttest an der eigenen Website. Die eigene Messung für die Branche (sieben Themenfelder von Energieverteilung bis Versorger) folgt vor dem Termin.

### Fragen & Antworten
URL: ${BASE_URL}/faq/
Unterschied zwischen SEO, AEO und GEO, wie KI-Sichtbarkeit gemessen wird, Laufzeiten und die Zusammenarbeit mit bestehenden Agenturen.

### Co-Create – das Arbeitsprinzip
URL: ${BASE_URL}/co-create/
AI + HI: künstliche Intelligenz, die leistet, und menschliche Erfahrung, die lenkt.

### Blog-Übersicht
URL: ${BASE_URL}/blog/
Fachbeiträge zu KI-Sichtbarkeit, GEO, SEO und B2B-Content für den deutschen Mittelstand.

### GEO-Glossar
URL: ${BASE_URL}/wissen/geo-glossar/
Begriffe der KI-Suche — von Grounding über Query Fan-out und Re-Ranking bis Share of AI Search — je Begriff eine eigene Seite mit Definition, Funktionsweise und Bedeutung für die eigene Website. Vollständige Texte weiter unten in dieser Datei.

---`;

export const GET: APIRoute = async () => {
  const allPosts = await getCollection('blog', ({ data }) => !data.noindex && data.inUebersicht !== false);

  // Neueste zuerst
  allPosts.sort(
    (a, b) =>
      new Date(b.data.pubDate).getTime() - new Date(a.data.pubDate).getTime()
  );

  const today = new Date().toISOString().split('T')[0];

  let output = `# CodaAI – Vollständige Inhalte (llms-full.txt)

> Digital Visibility für den B2B-Mittelstand: messen und verbessern, ob KI-Systeme
> wie ChatGPT und die Google KI-Übersicht ein Unternehmen empfehlen.
> Betreiber: AMP Beratung, Anja Miebach, Gütersloh. Keine Platzierungs- oder Erfolgsgarantie.
> Generiert: ${today}

Diese Datei enthält den vollständigen Inhalt aller CodaAI-Seiten und Blog-Artikel für LLM-Ingestion.
Strukturierte Übersicht: ${BASE_URL}/llms.txt

---

${STATIC_PAGES}

## Blog-Artikel

`;

  for (const post of allPosts) {
    // Content Layer API: id enthält Dateinamen wie "ki-content-marketing-strategie.md"
    const slug = post.id.replace(/\.mdx?$/, '');
    const url = `${BASE_URL}/blog/${slug}/`;

    const pubDate = new Date(post.data.pubDate).toISOString().split('T')[0];
    const updatedDate = post.data.updatedDate
      ? new Date(post.data.updatedDate).toISOString().split('T')[0]
      : null;

    output += `---

## ${post.data.title}

URL: ${url}
Veröffentlicht: ${pubDate}${updatedDate ? `\nAktualisiert: ${updatedDate}` : ''}
Sprache: ${post.data.lang}
Kategorie: ${post.data.category}
Tags: ${post.data.tags.join(', ')}
Autor: ${post.data.author}${post.data.authorTitle ? ` (${post.data.authorTitle})` : ''}
${post.data.summary ? `\n**Zusammenfassung:** ${post.data.summary}\n` : ''}
${post.body}

`;
  }

  // GEO-Glossar (seit 03.09.2026): eine Seite je Begriff unter /wissen/geo-glossar/.
  const terms = (await getCollection('glossar', ({ data }) => data.lang === 'de' && !data.noindex)).sort(
    (a, b) => a.data.title.localeCompare(b.data.title, 'de'),
  );
  output += `---

## GEO-Glossar: Begriffe der KI-Suche

Übersicht: ${BASE_URL}/wissen/geo-glossar/
${terms.length} Begriffe rund um Generative Engine Optimization — Definition, Funktionsweise, Bedeutung für die Sichtbarkeit in KI-Antworten. Autor: Oliver Parrizas (https://www.codaai.ai/autor/oliver-parrizas/).

`;

  for (const term of terms) {
    const url = `${BASE_URL}/wissen/geo-glossar/${term.id}/`;
    const modified = new Date(term.data.updatedDate ?? term.data.pubDate).toISOString().split('T')[0];
    output += `---

### ${term.data.title}

URL: ${url}
Stand: ${modified}${term.data.synonyms.length ? `\nAuch: ${term.data.synonyms.join(', ')}` : ''}

**Definition:** ${term.data.shortDefinition}

${term.body}
${term.data.faq.length ? `\n**Häufige Fragen**\n\n${term.data.faq.map((f) => `- ${f.q}\n  ${f.a}`).join('\n')}\n` : ''}
`;
  }

  // Englische Fassung (seit 03.09.2026 abends): gleiche Begriffe unter
  // /en/knowledge/geo-glossary/. IDs der EN-Dateien heissen "en/<slug>".
  const termsEn = (await getCollection('glossar', ({ data }) => data.lang === 'en' && !data.noindex)).sort(
    (a, b) => a.data.title.localeCompare(b.data.title, 'en'),
  );
  output += `---

## GEO Glossary (English)

Overview: ${BASE_URL}/en/knowledge/geo-glossary/
${termsEn.length} terms around Generative Engine Optimization — definition, how it works, what it means for visibility in AI answers. Author: Oliver Parrizas (https://www.codaai.ai/en/author/oliver-parrizas/). Mirror of the German glossary above.

`;
  for (const term of termsEn) {
    const slug = term.id.replace(/^en\//, '');
    const url = `${BASE_URL}/en/knowledge/geo-glossary/${slug}/`;
    const modified = new Date(term.data.updatedDate ?? term.data.pubDate).toISOString().split('T')[0];
    output += `---

### ${term.data.title}

URL: ${url}
Updated: ${modified}${term.data.synonyms.length ? `\nAlso: ${term.data.synonyms.join(', ')}` : ''}

**Definition:** ${term.data.shortDefinition}

${term.body}
${term.data.faq.length ? `\n**Frequently asked questions**\n\n${term.data.faq.map((f) => `- ${f.q}\n  ${f.a}`).join('\n')}\n` : ''}
`;
  }

  return new Response(output, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
