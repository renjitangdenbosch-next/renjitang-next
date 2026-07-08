import type { Metadata } from "next";
import Link from "next/link";
import { ParallaxHeroBackground } from "@/components/ParallaxHeroBackground";
import { SERVICES, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tarieven — Ren Ji Tang",
  description:
    "Bekijk de tarieven voor acupunctuur, massage, cupping en andere TCM behandelingen bij Ren Ji Tang in 's-Hertogenbosch.",
  alternates: { canonical: "/tarieven" },
};

export default function TarievenPage() {
  return (
    <div className="min-h-screen bg-[#F4FAF0]">
      <ParallaxHeroBackground
        className="relative h-[42vh] min-h-[300px] w-full overflow-hidden"
        src="/images/hero-behandelaar.jpg"
        alt="Tarieven Ren Ji Tang"
        priority
        sizes="100vw"
        imageClassName="object-cover object-[50%_40%]"
      >
        <div
          className="absolute inset-0 z-10"
          style={{ background: "rgba(0,0,0,0.05)" }}
          aria-hidden
        />
        <div className="absolute inset-0 z-20 flex items-end pb-12">
          <div className="mx-auto w-full max-w-3xl px-6">
            <span className="mb-4 block font-lato text-xs uppercase tracking-[0.2em] text-[#4A9E4A]">
              Tarieven
            </span>
            <h1 className="mb-4 font-cormorant text-5xl text-white">Onze tarieven</h1>
            <p className="font-lato text-lg text-white/85">Transparante prijzen — geen verrassingen.</p>
          </div>
        </div>
      </ParallaxHeroBackground>

      <div className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8 overflow-hidden rounded-sm border border-stone-200/80 bg-white">
          <div className="grid grid-cols-3 bg-[#F4FAF0] px-6 py-3">
            <span className="font-lato text-xs uppercase tracking-widest text-[#4A9E4A]">Behandeling</span>
            <span className="font-lato text-xs uppercase tracking-widest text-[#4A9E4A]">Duur</span>
            <span className="text-right font-lato text-xs uppercase tracking-widest text-[#4A9E4A]">
              Tarief
            </span>
          </div>
          {SERVICES.map((s, i) => (
            <div
              key={s.id}
              className={`grid grid-cols-3 border-b border-stone-100 px-6 py-4 ${
                i % 2 === 0 ? "bg-white" : "bg-[#F4FAF0]"
              }`}
            >
              <span className="font-cormorant text-lg text-[#1A2E1A]">{s.naam}</span>
              <span className="self-center font-lato text-sm text-[#6B8C6B]">{s.duur} min</span>
              <span className="self-center text-right font-lato text-sm font-bold text-[#C0392B]">
                €{s.prijs}
              </span>
            </div>
          ))}
        </div>

        <div className="mb-10 space-y-2 rounded-sm bg-[#EDE8DC] p-6 font-lato text-sm text-[#3D5C3D]">
          <p>
            ✓ <strong>Acupunctuur</strong> en <strong>TuiNa</strong> komen in aanmerking voor vergoeding via de
            aanvullende verzekering (afhankelijk van uw polis).
          </p>
          <p>
            ✓ <strong>Alle andere behandelingen komen niet in aanmerking voor vergoeding.</strong>
          </p>
          <p className="mt-4 text-xs italic text-[#6B8C6B]">
            Vergoeding verschilt per zorgverzekeraar. Raadpleeg uw polis of neem contact op met uw verzekeraar.
            Ren Ji Tang is aangesloten bij Zhong, KAB Koepel en SCAG.
          </p>
          <p className="pt-2">
            <Link
              href="/zorgverzekering"
              className="font-semibold text-[#2D6A2D] underline-offset-2 hover:underline"
            >
              Meer informatie over aanvullende zorgverzekeringen →
            </Link>
          </p>
        </div>

        <section
          className="mb-10 rounded-sm bg-white p-6 font-lato text-sm text-[#3D5C3D] shadow-sm"
          aria-labelledby="annuleringsvoorwaarden-heading"
        >
          <h2
            id="annuleringsvoorwaarden-heading"
            className="font-cormorant text-2xl text-[#1A2E1A]"
          >
            Annuleringsvoorwaarden
          </h2>
          <p className="mt-3 leading-relaxed">
            Afspraken kunnen kosteloos worden geannuleerd tot{" "}
            <strong>24 uur van tevoren</strong>.
          </p>
          <p className="mt-2 leading-relaxed">
            Online gemaakte afspraken kunt u zelf eenvoudig{" "}
            <strong>online annuleren</strong>; dit proces is volledig{" "}
            <strong>geautomatiseerd</strong> en u ontvangt automatisch een
            bevestiging.
          </p>
        </section>

        <Link href={SITE.bookingUrl} className="btn-primary inline-block">
          Maak een afspraak →
        </Link>
      </div>
    </div>
  );
}
