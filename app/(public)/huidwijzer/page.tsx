import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { WijzerWeerKaart } from "@/components/wijzer/WijzerWeerKaart";
import { haalWeer, huidAdvies, weerQuery, weerUitQuery } from "@/lib/weer";

export const metadata: Metadata = {
  title: "Huidwijzer — huidtips bij het weer van vandaag",
  description:
    "Wat doet het weer in 's-Hertogenbosch met je huid? Dagelijkse huidtips op basis van temperatuur en weer, vanuit de Traditionele Chinese Geneeskunde.",
  alternates: { canonical: "/huidwijzer" },
};

export default async function HuidwijzerPage({
  searchParams,
}: {
  searchParams: { temp?: string; weer?: string };
}) {
  const live = await haalWeer();
  const w = weerUitQuery(searchParams) ?? (live ? { temp: live.temp, soort: live.soort } : { temp: 10, soort: "bewolkt" as const });
  const advies = huidAdvies(w);
  const q = live ? weerQuery(live) : `?temp=${w.temp}&weer=${w.soort}`;

  return (
    <InfoPageLayout
      heroSrc="/images/guasha.jpg"
      heroAlt="Guasha gezichtsbehandeling bij Ren Ji Tang"
      eyebrow="Huidwijzer"
      title="Je huid en het weer van vandaag"
      intro="Temperatuur, wind en vocht hebben direct invloed op je huid. Dit zijn onze tips voor vandaag."
    >
      <WijzerWeerKaart
        temp={w.temp}
        soort={w.soort}
        status={advies.status}
        andere={{ href: `/massagewijzer${q}`, label: "Naar de massagewijzer" }}
      />

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {advies.tips.map((t) => (
          <li key={t.titel} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#1A2E1A]/5">
            <h2 className="font-cormorant text-2xl text-[#1A2E1A]">{t.titel}</h2>
            <p className="mt-2 font-lato text-sm leading-relaxed text-[#3D5C3D]">{t.tekst}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 rounded-2xl bg-[#EDE8DC] p-6 font-lato text-sm leading-relaxed text-[#3D5C3D]">
        <p>
          <strong>Guasha</strong> stimuleert de microcirculatie van huid en onderliggend weefsel. Veel
          klanten merken een frissere, rustigere huid.{" "}
          <Link href="/behandelingen/guasha" className="font-semibold text-[#2D6A2D] underline-offset-2 hover:underline">
            Meer over Guasha →
          </Link>
        </p>
        <p className="mt-3 text-xs text-[#5A7A5A]">
          Deze tips zijn algemeen van aard en geen medisch advies. Heeft u huidklachten? Overleg met uw
          huisarts of dermatoloog.
        </p>
      </div>
    </InfoPageLayout>
  );
}
