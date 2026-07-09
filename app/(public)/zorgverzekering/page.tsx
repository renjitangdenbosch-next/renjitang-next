import type { Metadata } from "next";
import Link from "next/link";
import { ParallaxHeroBackground } from "@/components/ParallaxHeroBackground";
import { PartnerLogos } from "@/components/sections/PartnerLogos";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vergoeding via aanvullende zorgverzekering — Ren Ji Tang",
  description:
    "Welke behandelingen bij Ren Ji Tang worden vergoed via de aanvullende zorgverzekering: acupunctuur en TuiNa massage. Overzicht van niet-vergoede behandelingen.",
  alternates: { canonical: "/zorgverzekering" },
};

export default function ZorgverzekeringPage() {
  return (
    <div className="min-h-screen bg-[#F4FAF0]">
      <ParallaxHeroBackground
        className="relative h-[42vh] min-h-[300px] w-full overflow-hidden"
        src="/images/hero_acupunctuur_handen.jpg"
        alt="Acupunctuurbehandeling bij Ren Ji Tang"
        priority
        sizes="100vw"
        imageClassName="object-cover object-[50%_45%]"
      >
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.5) 42%, rgba(0,0,0,0.22) 100%)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 z-20 flex items-end pb-12">
          <div className="mx-auto w-full max-w-3xl px-6">
            <span className="mb-4 block font-lato text-xs uppercase tracking-[0.2em] text-white/85">
              Zorgverzekering
            </span>
            <h1 className="mb-4 font-cormorant text-4xl text-white drop-shadow-sm sm:text-5xl">
              Vergoeding via aanvullende zorgverzekering
            </h1>
          </div>
        </div>
      </ParallaxHeroBackground>

      <div className="mx-auto max-w-3xl px-6 py-12 text-ink">
        <section className="space-y-4" aria-labelledby="vergoed-heading">
          <h2 id="vergoed-heading" className="font-cormorant text-3xl text-[#1A2E1A]">
            Welke behandelingen worden vergoed?
          </h2>
          <p className="font-lato leading-relaxed text-[#1A2E1A]/90">
            Alleen de volgende behandelingen komen in aanmerking voor vergoeding via uw aanvullende
            zorgverzekering:
          </p>
          <ul className="space-y-2 font-lato text-[#1A2E1A]/90">
            <li>✓ Acupunctuur</li>
            <li>✓ TuiNa massage</li>
          </ul>
          <p className="font-lato leading-relaxed text-[#1A2E1A]/90">
            Ren Ji Tang beschikt voor deze twee behandelingen over een erkende licentie en is aangesloten
            bij Zhong, KAB Koepel en SCAG.
          </p>
        </section>

        <section className="mt-12 space-y-4" aria-labelledby="niet-vergoed-heading">
          <h2 id="niet-vergoed-heading" className="font-cormorant text-3xl text-[#1A2E1A]">
            Welke behandelingen worden NIET vergoed?
          </h2>
          <p className="font-lato leading-relaxed text-[#1A2E1A]/90">
            De volgende behandelingen vallen buiten de vergoeding — ook niet via aanvullende verzekering:
          </p>
          <ul className="space-y-2 font-lato text-[#1A2E1A]/90">
            <li>✗ Cupping</li>
            <li>✗ Guasha</li>
            <li>✗ Moxibustie</li>
            <li>✗ Kruidengeneeskunde</li>
            <li>✗ Ontspanningsmassage</li>
          </ul>
        </section>

        <section
          className="mt-12 rounded-sm border border-[#c8a040]/30 bg-white p-6 shadow-sm"
          aria-labelledby="let-op-heading"
        >
          <h2 id="let-op-heading" className="font-cormorant text-2xl text-[#1A2E1A]">
            Let op
          </h2>
          <p className="mt-3 font-lato text-sm leading-relaxed text-[#3D5C3D]">
            Vergoeding is altijd afhankelijk van uw specifieke polisvoorwaarden. Raadpleeg uw verzekeraar
            voor de exacte hoogte van uw vergoeding.
          </p>
        </section>

        <PartnerLogos />

        <div className="mt-12 rounded-sm bg-[#EDE8DC] p-8 text-center">
          <h2 className="font-cormorant text-2xl text-[#1A2E1A]">Meer informatie?</h2>
          <p className="mx-auto mt-3 max-w-lg font-lato text-sm leading-relaxed text-[#3D5C3D]">
            Heeft u vragen over behandelingen of facturatie? Neem gerust contact met ons op.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link href={SITE.contactFormUrl} className="btn-primary inline-block">
              Naar contact &amp; info →
            </Link>
            <a
              href={`mailto:${SITE.email}?subject=Vraag%20over%20zorgverzekering%20%2F%20vergoeding`}
              className="font-lato text-sm font-semibold text-[#2D6A2D] underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>
          </div>
          <p className="mt-6 font-lato text-xs text-[#6B8C6B]">
            Zie ook onze{" "}
            <Link href="/tarieven" className="font-semibold text-[#2D6A2D] underline-offset-2 hover:underline">
              tarievenpagina
            </Link>{" "}
            voor actuele prijzen.
          </p>
        </div>
      </div>
    </div>
  );
}
