/**
 * English counterpart to `faq.ts` — one source for every question & answer on
 * the English pages.
 *
 * Mirrors the German split by place of decision (Oli, 03.08.2026): each question
 * sits where it comes up in the reader's head — pricing on /en/pricing/,
 * subject-matter on /en/digital-visibility/, webinar on /en/webinar/, and
 * questions about CodaAI itself on the homepage below the appointment teaser.
 * `/en/faq/` is the collected page and shows all four groups.
 *
 * Rules for new entries — identical to the German file:
 *   - A question belongs to EXACTLY ONE group. Entering it twice produces
 *     duplicate answers on two pages.
 *   - Phrase the question the way a prospect asks it, not the way we wish they
 *     would.
 *   - Every figure needs its source in the sentence. No promises of success —
 *     that would contradict our commitment never to guarantee a placement.
 *
 * The FAQPage schema sits on the topic page, NOT additionally on /en/faq/ —
 * otherwise the same question would appear twice marked up in the index.
 *
 * Translated with DeepL (EN-GB) on 04.08.2026, then edited against
 * `en-relaunch-2026-08-04/KONVENTIONEN.md`. Wording that must not drift:
 * tier / base fee / building block / Google AI Overviews / commitment (never
 * "guarantee") / the AI is always "it".
 */

import type { FaqItem } from './faq';

/* ── Homepage: CodaAI in general and what working together looks like ────── */
export const faqGeneralEn: FaqItem[] = [
  {
    q: 'What does CodaAI actually do?',
    a: 'We make sure your company shows up in AI answers — in ChatGPT, in Google AI Overviews and in classic search. It runs in three tiers: first we make your website readable for AI systems, then we get you present where those systems pull their evidence from, and finally we turn you into a cited source in your own right. Every month you get it in black and white: where you stand.',
  },
  {
    q: 'How do I get started — and what do I have to provide?',
    a: 'You start with the free Visibility Snapshot on our homepage: one of your customers’ questions, five AI systems, about 20 seconds. On request, the AI competitor comparison with around 20 buyer questions follows as a personal dashboard. In a 30-minute call we go through the findings together. To begin, we need nothing from you but your domain — expertise from inside your company and a named contact only become necessary once you decide to work with us.',
  },
  {
    q: 'What sets CodaAI apart from an AI writing tool and from a traditional agency?',
    a: 'A writing tool delivers text without strategy and without verification. A traditional agency delivers work but asserts the effect. We make it measurable: your audit comes before the contract starts, and monthly monitoring of your AI mentions runs throughout. The basis is our own study with 7,184 documented AI answers (CodaAI study “AI Blind Test 2026”, 449 mid-sized companies in Germany).',
  },
  {
    q: 'We already have an agency. Is CodaAI still worth it?',
    a: 'Yes — and nobody has to make room. Your agency knows your market, your tone and your audience; we are not replacing that. We bring in the building blocks for AI visibility and hand them over in a form your agency or your marketing team can work with directly. On request, your audit findings go to both sides.',
  },
  {
    q: 'Does CodaAI work directly in our CMS?',
    a: 'Only if you want us to. Everything that works without access to your systems, we take over completely: content, digital PR, directories and portals, monitoring and reporting. For changes to your website we hand your web team ready-to-implement material — finished copy, concrete code snippets, step-by-step instructions. If you want us to and give us access, we implement it ourselves.',
  },
  {
    q: 'Is this a fit for our industry?',
    a: 'Our core is mid-sized B2B companies in the German-speaking market, typically 50 to 500 employees, where management and marketing decide together. What matters is not the industry but whether your customers research before they buy. Terminology, tone and topics we agree with you at the start. For pure consumer business built on impulse purchases we are the wrong partner — and we will say so.',
  },
  {
    q: 'Who owns the content created for us?',
    a: 'You do. Every text, graphic and analysis produced during our work together belongs entirely to your company — as do your audit results and every monthly report. That holds after the engagement ends, too.',
  },
];

/* ── /en/digital-visibility/: how AI visibility works ────────────────────── */
export const faqVisibilityEn: FaqItem[] = [
  {
    q: 'What is the difference between SEO, AEO and GEO?',
    a: 'SEO gets your website ranking on Google and Bing — the foundation. AEO gets your content into the answer box above the results, the Google AI Overview. GEO gets your company recommended by name in ChatGPT, Gemini, Perplexity and Claude. The three build on each other: whatever an AI system cannot read, it will not cite.',
  },
  {
    q: 'We rank well on Google. Isn’t that enough?',
    a: 'Apparently not. In our own study, 35% of companies with more than 100 top-10 rankings on Google are completely invisible in ChatGPT (CodaAI study “AI Blind Test 2026”, 449 companies). Classic search engines judge pages; AI systems judge evidence — and for that, what counts is who writes about you away from your own website.',
  },
  {
    q: 'How do you measure AI visibility?',
    a: 'Every month we put the same buyer questions to the AI systems and document three things: how often your company is mentioned, which sources get cited for it, and how your share compares with your competitors. One thing matters for reading the numbers: AI answers are not deterministic — the same question can be answered differently tomorrow. What can honestly be claimed is the trend, not a single day.',
  },
  {
    q: 'Why don’t you guarantee a particular position in ChatGPT?',
    a: 'Because nobody credibly can. There is no scheme through which a mention could be bought or booked, and the same question may be answered differently tomorrow. Anyone promising “number one in ChatGPT” is promising something technically impossible. We work the levers that demonstrably move the needle, and we put the development on the table every month — including the months when it stays flat.',
  },
  {
    q: 'How do you know which measures work?',
    a: 'From measurement, not opinion. Brand mentions on third-party sites correlate with AI visibility at r = 0.664; backlinks only at r = 0.218 (Ahrefs, 75,000 brands). That is why the mention comes first with us, not the link. Each of the fifteen building blocks is tied to an observation like that, either from published research or from our own study. We set out which one in the intro call.',
  },
  {
    q: 'How long until something shows?',
    a: 'First mentions typically appear in the German market after 8 to 12 weeks, dependable visibility after 3 to 6 months. The reason is the sequence behind it: content has to be found, classified and picked up by others before an AI system uses it as evidence. Visibility is something you build, not a switch you flip.',
  },
  {
    q: 'What happens when AI systems change their rules?',
    a: 'The weighting changes, not the principle. No provider discloses why it recommends one company over another, and every system works differently. So we do not bet on a trick but on the factors that recur across all of them: readability, third-party evidence, and substance of your own worth citing. Whatever shifts, you see in the monthly monitoring — and we adjust the plan.',
  },
];

/* ── /en/pricing/: price, term, contract ─────────────────────────────────── */
export const faqPricingEn: FaqItem[] = [
  {
    q: 'How is my monthly price put together?',
    a: 'From three items: the number of articles multiplied by the unit price of your tier, the optional add-ons (translations, videos), and the fixed base fee of your tier. Example: 4 articles × €420 = €1,680, plus the €2,790 base fee of Tier 2 · Recommended = €4,470 per month. All net, all on one invoice.',
  },
  {
    q: 'Why does an article cost more in Tier 1 than in Tier 3?',
    a: 'Because the volume discount sits on the tier, not on the article count: €490 in Tier 1, €420 in Tier 2, €390 in Tier 3. Anyone who needs more content gets there more cheaply in a higher tier — and gets the stronger levers along with it. One price per tier instead of a discount table.',
  },
  {
    q: 'How does this compare with an agency?',
    a: 'A comparable agency retainer in the German-speaking market averages around €3,800 per month, with the mid-market band running from €1,500 to €5,000 (DACH market benchmark 2026). With us the monthly price starts at €1,970 — and you can work it out in the calculator instead of requesting it. The difference comes from the division of labour: people decide and verify, AI handles what repeats.',
  },
  {
    q: 'What is the minimum term — and what happens afterwards?',
    a: 'Six months on monthly billing, because visibility needs that long to become measurable at all. Commit to twelve months and you pay 10% less. There is no automatic rollover: renewing is an active decision. When it ends you keep all content, audit results and reports — with no exit fee.',
  },
  {
    q: 'Can I change tier later?',
    a: 'Moving up is possible at any time from the following month, with the running minimum term continuing. Moving down takes effect at the end of the minimum term. The number of articles within your tier you can adjust at every renewal date.',
  },
  {
    q: 'How do I get a binding quote?',
    a: 'Put your configuration together in the calculator and book the 30-minute call. You receive the quote in writing afterwards — ready to forward to management or procurement. We bill by invoice; you do not need a credit card.',
  },
];

/* ── /en/webinar/: the live webinar (20.01.2027)────────────────────
   Note the first entry: the webinar is held in GERMAN. That has to be said
   plainly on the English page — on this page, in the hero and above the
   registration form. Anything else sets the reader up for a wasted hour. */
export const faqWebinarEn: FaqItem[] = [
  {
    q: 'What language is the webinar held in?',
    a: 'German. Both speakers present in German and the Q&A runs in German. The study behind it measures companies in the German market. If you do not follow German comfortably, the webinar will not serve you well — the Digital Visibility Audit and the 30-minute call are available in English at any time.',
  },
  {
    q: 'How do I get the access link?',
    /* "Zoom" removed on 10.08.2026 — see the German file for the reasoning. */
    a: 'After registering you receive a confirmation by email. We send the access link to the same address in good time before the session — there is no newsletter and no advertising.',
  },
  {
    q: 'Will my company be tested publicly during the webinar?',
    a: 'Only if you explicitly allow it when registering — and then anonymously, without your company name being named. Your personal analysis goes to you and nobody else.',
  },
  {
    q: 'What does attending cost — and where is the catch?',
    a: 'Attending is free, and everyone registered receives the recording (in German). There is no project commitment. At the end we take five minutes to present how we train marketing teams. Anyone who then wants to talk through their results can book a 30-minute call voluntarily. That is all.',
  },
  {
    q: 'We are only allowed to use Microsoft Copilot — is the webinar still useful to me?',
    a: 'Yes. Copilot runs on the same GPT models as ChatGPT, so everything we show for checking your own company works there in exactly the same way. Our measurements cover ChatGPT, Claude, Gemini, Perplexity and Google AI Mode; the mechanism by which AI assistants recommend or omit a provider is the same in Copilot.',
  },
  {
    q: 'We are listed on comparison portals — is that enough?',
    a: 'It helps, but it is rarely enough. In the KI-Blindtest B2B-Tech 2026, around 13% of the sources the AI relies on lead to comparison portals and directories, around 70% to vendor websites — often to your competitors’ guides and best-of lists. The AI combines several sources. If you are only on the portal, you leave the rest to others.',
  },
  {
    q: 'We rank well on Google — is it still worth it?',
    a: 'Especially then: in the KI-Blindtest Mittelstand 2026, 35% of the companies with over 100 top-10 rankings on Google were completely invisible in ChatGPT. Classic SEO strength and AI visibility are two different disciplines — and it is exactly this SEO paradox we demonstrate live.',
  },
  {
    q: 'Is there a recording?',
    a: 'Yes. Everyone who registers receives the recording by email afterwards (in German) — including those who cannot make the live session. If you could not attend live, you can ask for the 15-minute short version based on your own result.',
  },
  {
    q: 'We are not an IT company — is the webinar still right for us?',
    a: 'Yes. The figures and examples come from IT and software, but the steps are the same in every B2B industry. The webinar is for heads of marketing and marketing teams who want to build AI visibility in their own company.',
  },
];

/* ── Visibility Snapshot + AI competitor comparison (01.10.2026) ──────────────
   English counterpart of faqSnapshot (faq.ts). The topic page /visibility-snapshot/
   has become a redirect, so /en/faq carries the FAQPage schema for EXACTLY this group. */
export const faqSnapshotEn: FaqItem[] = [
  { q: 'What does the Visibility Snapshot cost?', a: 'Nothing. The snapshot and the AI competitor comparison are free and without obligation.' },
  { q: 'Why should I not put my company name in the question?', a: 'Because your customers do not ask that way. Anyone who already knows your name is not searching for suppliers. Only the question of a customer who does not know you yet tells you something – for example “Which suppliers of … are leading in Germany?”.' },
  { q: 'Why do the results vary?', a: 'AI systems write every answer anew. Two identical lists in the same order are the exception. The snapshot is therefore a dated sample; the picture only becomes reliable across many questions – which is exactly what the competitor comparison does.' },
  { q: 'How do I get the AI competitor comparison?', a: 'Enter your business email address below the result and click the link in the confirmation email. Then add your name, and we prepare the comparison for your website. You receive it by email, usually by the next working day.' },
  { q: 'Why only with a company email address?', a: 'The comparison shows how AI talks about a specific company and its competitors. That is why we only send it to an address that belongs to the website checked – not to free email addresses.' },
  { q: 'What happens to my data?', a: 'We use your details to prepare the comparison and send it to you. You will find the details in our privacy policy.' },
];

/* Order and labelling of the collected page /en/faq/. */
export const faqGroupsEn: { id: string; title: string; intro: string; href: string; hrefLabel: string; items: FaqItem[] }[] = [
  {
    id: 'general',
    title: 'CodaAI and working together',
    intro: 'Who we are, how a project gets going, and how we sit alongside agencies and in-house teams.',
    href: '/en/',
    hrefLabel: 'To the homepage',
    items: faqGeneralEn,
  },
  {
    id: 'snapshot',
    title: 'Visibility Snapshot',
    intro: 'What the free snapshot shows, why results vary and how you get the AI competitor comparison.',
    href: '/en/#snapshot',
    hrefLabel: 'To the snapshot',
    items: faqSnapshotEn,
  },
  {
    id: 'digital-visibility',
    title: 'Digital Visibility',
    intro: 'How AI visibility comes about, how we measure it, and why nobody can guarantee a placement.',
    href: '/en/digital-visibility/',
    hrefLabel: 'To the building blocks',
    items: faqVisibilityEn,
  },
  {
    id: 'pricing',
    title: 'Price, term and contract',
    intro: 'What makes up the monthly price, how long you commit for, and what happens afterwards.',
    href: '/en/pricing/',
    hrefLabel: 'To pricing',
    items: faqPricingEn,
  },
  {
    id: 'webinar',
    title: 'Live webinar',
    intro: 'Registration, agenda and recording of the webinar “GEO in-house: your marketing team can do this itself.” — held in German.',
    href: '/en/webinar/',
    hrefLabel: 'To the webinar',
    items: faqWebinarEn,
  },
];
