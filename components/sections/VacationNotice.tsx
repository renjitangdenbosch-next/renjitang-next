import Link from "next/link";
import { AnimatedLine } from "@/components/AnimatedLine";
import { isVacationAugust2026AnnouncementActive } from "@/lib/schedule-closures";
import { SITE } from "@/lib/site";

/**
 * Homepage-vakantiemelding voor 8–12 augustus 2026.
 * Verdwijnt automatisch na 12 augustus (Amsterdam-tijd).
 */
export function VacationNotice() {
  if (!isVacationAugust2026AnnouncementActive()) return null;

  return (
    <section
      className="relative overflow-hidden border-b border-[#c8a040]/25 bg-[#F4FAF0]"
      aria-labelledby="vacation-notice-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #3B6D11 0%, transparent 45%), radial-gradient(circle at 85% 70%, #c8a040 0%, transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-6 py-14 text-center md:py-16">
        <span className="mb-3 block font-lato text-[11px] uppercase tracking-[0.28em] text-[#4A9E4A]">
          Praktijkmededeling
        </span>
        <AnimatedLine width={100} color="#c8a040" className="mx-auto mb-5" noMargin />
        <h2
          id="vacation-notice-heading"
          className="font-cormorant text-3xl font-normal text-[#1A2E1A] md:text-4xl"
        >
          Vakantie 8 t/m 12 augustus
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-lato text-base leading-relaxed text-[#5A7A5A]">
          Wij zijn van <strong className="font-semibold text-[#1A2E1A]">8 tot en met 12 augustus 2026</strong>{" "}
          gesloten wegens vakantie. In deze periode is online reserveren niet mogelijk.
          Vanaf <strong className="font-semibold text-[#1A2E1A]">13 augustus</strong> bent u weer
          van harte welkom.
        </p>
        <p className="mt-6">
          <Link
            href={SITE.bookingUrl}
            className="inline-flex items-center gap-2 rounded-sm border border-[#3B6D11]/30 bg-white px-5 py-2.5 font-lato text-sm font-medium text-[#3B6D11] transition-colors hover:border-[#3B6D11] hover:bg-[#3B6D11] hover:text-white"
          >
            Boek een afspraak buiten deze periode →
          </Link>
        </p>
      </div>
    </section>
  );
}
