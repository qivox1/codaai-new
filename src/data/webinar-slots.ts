/**
 * Webinar-Termine — EINE Quelle für die Webinar-Seiten, WebinarSignup und Event-Schema.
 * 01.10.2026: zwei Termine zur Wahl (Oli). 06.10.2026: Der Termin 13.10. faellt aus — es gibt nur
 * noch den 10.11.2026, 11:00 Uhr. 30.10.2026: Termin auf Di, 24.11.2026, 11:00 Uhr verlegt (Oli/Norbert).
 * Die Seite blendet einen Termin clientseitig aus, sobald dessen Ende (`end`) vorbei ist — ohne
 * neuen Build. `id` ist der Slot, den das Apps Script erwartet (WEBINAR_SLOTS in Code.gs).
 * Achtung Zeitzone: Oktober = MESZ (+02:00), November bis Ende März = MEZ (+01:00).
 *
 * 29.12.2026: Webinar-Reihe „GEO inhouse“ 2027 — drei Termine, je einer pro Branche und Landingpage
 * (`key`, Inhalte in src/data/webinar-varianten.ts). Der 24.11.2026 ist ausgefallen.
 * Jede Seite zeigt nur die Termine ihres `key`; hat ein `key` zwei Termine, erscheint dort wieder
 * die Terminwahl. Die Uhrzeit kommt aus `start` (Zeichen 11–16), nicht mehr fest „11:00“.
 */
export type WebinarKey = 'it' | 'antrieb' | 'energie';

export interface WebinarSlot {
  id: string;
  key: WebinarKey;
  start: string;
  end: string;
  de: { day: string; dayLong: string; date: string; dateShort: string; dateLong: string; time: string };
  en: { day: string; dayLong: string; date: string; dateShort: string; time: string };
}

export const WEBINAR_SLOTS: WebinarSlot[] = [
  {
    id: '2027-01-20',
    key: 'it',
    start: '2027-01-20T11:00:00+01:00',
    end: '2027-01-20T12:00:00+01:00',
    de: { day: 'Mi', dayLong: 'Mittwoch', date: '20.01.2027', dateShort: '20.01.', dateLong: '20. Januar 2027', time: '11:00–12:00 Uhr' },
    en: { day: 'Wed', dayLong: 'Wednesday', date: '20 January 2027', dateShort: '20 Jan', time: '11:00–12:00 CET' },
  },
  {
    id: '2027-02-01',
    key: 'antrieb',
    start: '2027-02-01T15:00:00+01:00',
    end: '2027-02-01T16:00:00+01:00',
    de: { day: 'Mo', dayLong: 'Montag', date: '01.02.2027', dateShort: '01.02.', dateLong: '1. Februar 2027', time: '15:00–16:00 Uhr' },
    en: { day: 'Mon', dayLong: 'Monday', date: '1 February 2027', dateShort: '1 Feb', time: '15:00–16:00 CET' },
  },
  {
    // 29.12.2026: von Mo 22.02., 15 Uhr auf Do 04.03.2027, 11 Uhr verlegt (Oli/Norbert) — Backend-Slot 2027-03-04.
    id: '2027-03-04',
    key: 'energie',
    start: '2027-03-04T11:00:00+01:00',
    end: '2027-03-04T12:00:00+01:00',
    de: { day: 'Do', dayLong: 'Donnerstag', date: '04.03.2027', dateShort: '04.03.', dateLong: '4. März 2027', time: '11:00–12:00 Uhr' },
    en: { day: 'Thu', dayLong: 'Thursday', date: '4 March 2027', dateShort: '4 Mar', time: '11:00–12:00 CET' },
  },
];

/** Termine einer Branchen-Seite. */
export const webinarSlotsFor = (key: WebinarKey): WebinarSlot[] => WEBINAR_SLOTS.filter((s) => s.key === key);

/** Beginn als „11:00“ bzw. „15:00“ (Ortszeit Berlin, steht so im ISO-String). */
export const slotUhr = (s: WebinarSlot): string => s.start.slice(11, 16);
