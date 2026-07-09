import Image from "next/image";
import Link from "next/link";
import { AnimatedLine } from "@/components/AnimatedLine";
import { BEHANDELAAR_MET_FOTO, BEHANDELAAR_NAAM } from "@/lib/behandelaars";

export function BehandelaarsHighlight() {
  return (
    <section
      className="bg-cream py-20 md:py-24"
      aria-labelledby="behandelaars-heading"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative mb-12 text-center">
          <span className="mb-3 block font-lato text-[11px] uppercase tracking-[0.25em] text-[#4A9E4A]">
            Persoonlijke zorg
          </span>
          <AnimatedLine width={120} color="#c8a040" className="mx-auto mb-4" noMargin />
          <h2
            id="behandelaars-heading"
            className="font-cormorant text-4xl font-normal text-[#1A2E1A] md:text-[2.75rem]"
          >
            Onze behandelaars
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-lato text-base leading-relaxed text-[#6B8C6B]">
            Met aandacht, ervaring en respect voor uw lichaam begeleiden Fengqin en Xige u
            bij acupunctuur, massage en andere TCM-behandelingen.
          </p>
        </div>

        <div className="mx-auto max-w-md">
          <article className="overflow-hidden rounded-sm border border-stone-200/80 bg-white shadow-sm">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#F4FAF0]">
              <Image
                src={BEHANDELAAR_MET_FOTO.image}
                alt={BEHANDELAAR_MET_FOTO.alt}
                fill
                sizes="(max-width:768px) 100vw, 28rem"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A2E1A]/25 via-transparent to-transparent" />
            </div>
            <div className="border-t border-stone-100 px-5 py-5 text-center">
              <p className="font-cormorant text-2xl text-[#1A2E1A]">{BEHANDELAAR_MET_FOTO.naam}</p>
              <p className="mt-1 font-lato text-sm tracking-wide text-[#6B8C6B]">
                {BEHANDELAAR_MET_FOTO.rol}
              </p>
              <p className="mt-4 font-lato text-sm text-[#6B8C6B]">
                {BEHANDELAAR_NAAM.naam} — {BEHANDELAAR_NAAM.rol}
              </p>
            </div>
          </article>
        </div>

        <p className="mt-10 text-center">
          <Link
            href="/over-ons"
            className="font-lato text-sm font-medium text-[#4A9E4A] underline-offset-4 transition-colors hover:text-[#2D6A2D] hover:underline"
          >
            Meer over ons team →
          </Link>
        </p>
      </div>
    </section>
  );
}
