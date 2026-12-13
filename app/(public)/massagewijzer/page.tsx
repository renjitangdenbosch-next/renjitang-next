import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageLayout } from "@/components/layout/InfoPageLayout";
import { NieuwePrijsHint, PrijsAankondiging } from "@/components/PrijsAankondiging";
import { WijzerWeerKaart } from "@/components/wijzer/WijzerWeerKaart";
import { SERVICES, SITE } from "@/lib/site";
import { haalWeer, massageAdvies, weerQuery, weerUitQuery } from "@/lib/weer";

export const metadata: Metadata = {
  title: "Massagewijzer — welke massage past bij het weer?",
  description:
    "Koud, nat of warm in 's-Hertogenbosch? De massagewijzer van Ren Ji Tang adviseert welke behandeling vandaag het beste bij het weer past.",
  alternates: { canonical: "/massagewijzer" },
};

export default async function MassagewijzerPage({
  searchParams,
}: {
  searchParams: { temp?: string; weer?: string };
}) {
  const live = await haalWeer();
  const w = weerUitQuery(searchParams) ?? (live ? { temp: live.temp, soort: live.soort } : { temp: 10, soort: "bewolkt" as const });
  const advies = massageAdvies(w);
  const q = live ? weerQuery(live) : `?temp=${w.temp}&weer=${w.soort}`;
  const behandelingen = advies.aanbevolen
    .map((id) => SERVICES.find((s) => s.id === id))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s));

  return (
    <InfoPageLayout
      heroSrc="/images/hero_2_massage.jpg"
      heroAlt="Tuina massage bij Ren Ji Tang"
      eyebrow="Massagewijzer"
      title="Welke massage past bij het weer?"
      intro="In de Chinese geneeskunde beïnvloeden kou, vocht en warmte hoe je lichaam zich voelt. Zo kiest u vandaag de juiste behandeling."
    >
      <WijzerWeerKaart
        temp={w.temp}
        soort={w.soort}
        status={advies.status}
        andere={{ href: `/huidwijzer${q}`, label: "Naar de huidwijzer" }}
      />

      <p className="mt-8 font-lato text-base leading-relaxed text-[#3D5C3D]">{advies.uitleg}</p>

      <ol className="mt-8 space-y-4">
        {behandelingen.map((s, i) => (
          <li
            key={s.id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-[#1A2E1A]/5"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#3B6D11] font-lato text-sm text-white">
                {i + 1}
              </span>
              <div>
                <p className="font-cormorant text-2xl leading-tight text-[#1A2E1A]">{s.naam}</p>
                <p className="font-lato text-sm text-[#5A7A5A]">
                  {s.duur} min · {s.beschrijving}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-right font-lato text-base font-bold text-[#C0392B]">
                €{s.prijs}
                <NieuwePrijsHint basisPrijs={s.basisPrijs} className="text-right" />
              </span>
              <Link href={SITE.bookingUrl} className="btn-primary">
                Boek
              </Link>
            </div>
          </li>
        ))}
      </ol>

      <PrijsAankondiging className="mt-8" />

      <p className="mt-8 font-lato text-xs text-[#5A7A5A]">
        Dit advies is algemeen van aard. Twijfelt u welke behandeling bij u past? Bel ons op{" "}
        <a href={`tel:${SITE.phoneTel}`} className="underline-offset-2 hover:underline">
          {SITE.phone}
        </a> of stel uw vraag tijdens het intakegesprek.
      </p>
    </InfoPageLayout>
  );
}
