import Link from "next/link";
import { Thermometer } from "lucide-react";
import { SEIZOEN_ELEMENT, SEIZOEN_LABEL, seizoenOp, type WeerSoort } from "@/lib/weer";

const LABEL: Record<WeerSoort, string> = {
  zon: "Zonnig",
  halfbewolkt: "Half bewolkt",
  bewolkt: "Bewolkt",
  mist: "Mist",
  motregen: "Motregen",
  regen: "Regen",
  sneeuw: "Sneeuw",
  onweer: "Onweer",
};

/** Kop van huid-/massagewijzer: het weer waarop het advies is gebaseerd. */
export function WijzerWeerKaart({
  temp,
  soort,
  status,
  andere,
}: {
  temp: number;
  soort: WeerSoort;
  status: string;
  andere: { href: string; label: string };
}) {
  const seizoen = seizoenOp();
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-[#1A2E1A]/10 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4FAF0] ring-1 ring-[#4A9E4A]/20">
          <Thermometer className="h-6 w-6 text-[#3B6D11]" strokeWidth={1.5} aria-hidden />
        </span>
        <div>
          <p className="font-lato text-[11px] uppercase tracking-[0.22em] text-[#4A9E4A]">
            &apos;s-Hertogenbosch · {SEIZOEN_LABEL[seizoen]} ({SEIZOEN_ELEMENT[seizoen]})
          </p>
          <p className="font-cormorant text-3xl leading-tight text-[#1A2E1A]">
            {temp}°C · {LABEL[soort]}
          </p>
          <p className="font-lato text-sm text-[#5A7A5A]">{status}</p>
        </div>
      </div>
      <Link
        href={andere.href}
        className="inline-flex items-center justify-center rounded-full border border-[#3B6D11]/40 px-5 py-2.5 font-lato text-sm text-[#27500A] transition hover:border-[#3B6D11] hover:bg-[#F4FAF0]"
      >
        {andere.label} →
      </Link>
    </div>
  );
}
