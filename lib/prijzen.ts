/**
 * Centrale prijsverhoging.
 *
 * Vanaf 31 december 2026 om 23:00 (Nederlandse tijd, CET = UTC+1) gaat
 * elke prijs op de site automatisch € 5 omhoog: tarieven, boekingsmodule,
 * bevestigingsmails (via de opgeslagen boekingsprijs), structured data,
 * blog en llms.txt. Er hoeft niets opnieuw gedeployd te worden.
 */
export const PRIJSVERHOGING_PER = new Date("2026-12-31T23:00:00+01:00");
export const PRIJSVERHOGING_BEDRAG = 5;

/**
 * Huidige tijd. Alleen buiten productie kan een testmoment worden gezet met
 * NEXT_PUBLIC_PRIJS_TEST_NU (bijv. "2026-12-31T23:00:00+01:00"), zodat je
 * lokaal kunt zien hoe de site er op 31-12 uitziet.
 */
export function nu(): Date {
  const test = process.env.NEXT_PUBLIC_PRIJS_TEST_NU;
  if (process.env.NODE_ENV !== "production" && test) {
    const d = new Date(test);
    if (!Number.isNaN(d.getTime())) return d;
  }
  return new Date();
}

export function isPrijsverhogingActief(op: Date = nu()): boolean {
  return op.getTime() >= PRIJSVERHOGING_PER.getTime();
}

/** Basisprijs (oude tarief) → prijs die op dit moment geldt. */
export function actuelePrijs(basis: number, op: Date = nu()): number {
  return isPrijsverhogingActief(op) ? basis + PRIJSVERHOGING_BEDRAG : basis;
}

/**
 * Vervangt prijs-placeholders in vaste teksten: `{{prijs:85}}` → `85` of `90`.
 * Gebruik in teksten als `€{{prijs:85}}`.
 */
export function vulPrijzenIn(tekst: string, op: Date = nu()): string {
  return tekst.replace(/\{\{prijs:(\d+(?:\.\d+)?)\}\}/g, (_, b: string) =>
    String(actuelePrijs(Number(b), op))
  );
}
