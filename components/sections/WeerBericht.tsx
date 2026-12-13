import Link from "next/link";
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sparkles,
  Sun,
  Hand,
  type LucideIcon,
} from "lucide-react";
import {
  SEIZOEN_ELEMENT,
  SEIZOEN_LABEL,
  haalWeer,
  weerQuery,
  weerTip,
  type WeerSoort,
} from "@/lib/weer";

const ICOON: Record<WeerSoort, LucideIcon> = {
  zon: Sun,
  halfbewolkt: CloudSun,
  bewolkt: Cloud,
  mist: CloudFog,
  motregen: CloudDrizzle,
  regen: CloudRain,
  sneeuw: CloudSnow,
  onweer: CloudLightning,
};

/** Achtergrondtint per weersoort */
const TINT: Record<WeerSoort, string> = {
  zon: "from-amber-50 to-white",
  halfbewolkt: "from-sky-50 to-white",
  bewolkt: "from-slate-100 to-white",
  mist: "from-stone-100 to-white",
  motregen: "from-sky-100 to-white",
  regen: "from-sky-100 to-white",
  sneeuw: "from-blue-50 to-white",
  onweer: "from-slate-200 to-white",
};

/** Weerbericht 's-Hertogenbosch, overlapt de onderkant van de hero. */
export async function WeerBericht() {
  const w = await haalWeer();
  if (!w) return null;

  const Icoon = !w.isDag && w.soort === "zon" ? Moon : ICOON[w.soort];
  const q = weerQuery(w);

  return (
    <section aria-label="Weerbericht 's-Hertogenbosch" className="relative z-30 -mt-16 px-4 md:-mt-20">
      <div
        className={`mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#1A2E1A]/10 bg-gradient-to-br ${TINT[w.soort]} shadow-[0_18px_50px_-20px_rgba(26,46,26,0.35)]`}
      >
        <div className="grid gap-6 p-6 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 md:p-8">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-[#1A2E1A]/5">
              <Icoon className="h-8 w-8 text-[#3B6D11]" strokeWidth={1.5} aria-hidden />
            </span>
            <div>
              <p className="font-lato text-[11px] uppercase tracking-[0.22em] text-[#4A9E4A]">
                Nu in &apos;s-Hertogenbosch
              </p>
              <p className="font-cormorant text-4xl leading-none text-[#1A2E1A]">
                {w.temp}°C <span className="text-2xl text-[#5A7A5A]">· {w.omschrijving}</span>
              </p>
              <p className="mt-1 font-lato text-xs text-[#5A7A5A]">
                Gevoel {w.gevoel}°C · wind {w.wind} km/u · {SEIZOEN_LABEL[w.seizoen]} ({SEIZOEN_ELEMENT[w.seizoen]})
              </p>
            </div>
          </div>

          <p className="font-lato text-sm leading-relaxed text-[#27500A] md:border-l md:border-[#1A2E1A]/10 md:pl-8">
            {weerTip(w)}
          </p>

          <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
            <Link
              href={`/huidwijzer${q}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 font-lato text-sm text-[#1A2E1A] shadow-sm ring-1 ring-[#1A2E1A]/10 transition hover:-translate-y-0.5 hover:ring-[#4A9E4A]"
            >
              <Sparkles className="h-4 w-4 text-[#c8a040]" aria-hidden />
              Huidwijzer bij {w.temp}°C →
            </Link>
            <Link
              href={`/massagewijzer${q}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B6D11] px-5 py-2.5 font-lato text-sm text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#27500A]"
            >
              <Hand className="h-4 w-4" aria-hidden />
              Massagewijzer bij {w.temp}°C →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
