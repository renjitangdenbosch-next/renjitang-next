import { nu } from "@/lib/prijzen";

/** Tot dit moment (Nederlandse tijd) staat de wens op de homepage. */
export const FEESTDAGEN_WENS_TOT = new Date("2027-01-16T00:00:00+01:00");

/** Doneerpagina van Saved Souls Foundation (straathonden en katten in Thailand). */
export const DONEER_URL = "https://www.savedsouls-foundation.org/nl/donate";

/** Vanaf dit moment wordt de kerstwens een nieuwjaarswens. */
export const NIEUWJAAR_VANAF = new Date("2027-01-01T00:00:00+01:00");

export function isNieuwjaarFase(op: Date = nu()): boolean {
  return op.getTime() >= NIEUWJAAR_VANAF.getTime();
}

export function isFeestdagenWensActief(op: Date = nu()): boolean {
  return op.getTime() < FEESTDAGEN_WENS_TOT.getTime();
}

/**
 * Kerst- en nieuwjaarswens voor de klanten.
 * Tot 1 januari een kerstwens, daarna een nieuwjaarswens.
 * Verdwijnt automatisch na 15 januari 2027 (16 januari 00:00).
 */
export function FeestdagenWens() {
  if (!isFeestdagenWensActief()) return null;
  const nieuwjaar = isNieuwjaarFase();

  return (
    <section aria-labelledby="feestdagen-heading" className="bg-[#F4FAF0] px-4 pt-14 md:pt-16">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-br from-[#7A1F17] via-[#A8322A] to-[#C0392B] px-6 py-10 text-center text-white shadow-[0_18px_50px_-22px_rgba(122,31,23,0.7)] md:px-12 md:py-12">
        {/* Decoratie: 福 (geluk) en zachte gouden gloed */}
        <span
          className="pointer-events-none absolute -right-4 -top-8 select-none font-cormorant text-[180px] leading-none text-white/[0.07] md:text-[220px]"
          aria-hidden
        >
          福
        </span>
        <span
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 15% 20%, rgba(224,192,104,0.35) 0%, transparent 40%), radial-gradient(circle at 85% 90%, rgba(224,192,104,0.25) 0%, transparent 35%)",
          }}
          aria-hidden
        />

        <div className="relative">
          <p className="font-lato text-[11px] uppercase tracking-[0.3em] text-[#F3D98B]">
            圣诞快乐 · 新年快乐
          </p>
          <h2 id="feestdagen-heading" className="mt-3 font-cormorant text-4xl leading-tight md:text-5xl">
            {nieuwjaar ? "Gelukkig nieuwjaar en een gezond 2027" : "Fijne feestdagen en een gezond 2027"}
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-[#F3D98B]/60" aria-hidden />
          <p className="mx-auto mt-5 max-w-2xl font-lato text-base leading-relaxed text-white/90">
            {nieuwjaar
              ? "Het hele team van Ren Ji Tang wenst u een gezond, energiek en evenwichtig 2027. Dank u wel voor uw vertrouwen in het afgelopen jaar. We kijken ernaar uit u dit jaar weer te mogen verwelkomen."
              : "Het hele team van Ren Ji Tang wenst u warme kerstdagen en een gezond, energiek en evenwichtig nieuwjaar. Dank u wel voor uw vertrouwen het afgelopen jaar. We kijken ernaar uit u ook in 2027 weer te mogen verwelkomen."}
          </p>
          <p className="mt-5 font-cormorant text-xl italic text-[#F3D98B]">
            Met hartelijke groet, het team van Ren Ji Tang
          </p>
          <a
            href={DONEER_URL}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-block rounded-full bg-[#F3D98B] px-6 py-3 font-lato text-sm font-bold text-[#7A1F17] shadow-md transition hover:-translate-y-0.5"
          >
            Doneer nu aan de straathonden en katten in Thailand
          </a>
          <p className="mt-2 font-lato text-xs text-white/75">Via Saved Souls Foundation, opent in een nieuw venster</p>
        </div>
      </div>
    </section>
  );
}
