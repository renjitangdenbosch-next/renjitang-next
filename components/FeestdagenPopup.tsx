"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { DONEER_URL, isFeestdagenWensActief, isNieuwjaarFase } from "@/components/sections/FeestdagenWens";
import { SITE } from "@/lib/site";

/**
 * Eén keer per bezoeker per fase tonen (alleen een vlag, geen tracking):
 * de kerstwens tot 1 januari, daarna nog één keer de nieuwjaarswens.
 */
const opslagSleutel = (nieuwjaar: boolean) =>
  nieuwjaar ? "rjt-nieuwjaar-popup-2027" : "rjt-feestdagen-popup-2026";

const SNEEUW = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 0.7) % 6,
  duur: 6 + ((i * 1.3) % 5),
  grootte: 3 + (i % 4),
}));

/**
 * Kerst- en nieuwjaarspop-up. Verschijnt kort na het laden, één keer per
 * bezoeker per fase, en verdwijnt automatisch na 15 januari 2027.
 */
export function FeestdagenPopup() {
  const [open, setOpen] = useState(false);
  const [nieuwjaar, setNieuwjaar] = useState(false);
  const knopRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isFeestdagenWensActief()) return;
    const nj = isNieuwjaarFase();
    setNieuwjaar(nj);
    try {
      if (window.localStorage.getItem(opslagSleutel(nj)) === "1") return;
    } catch {
      /* geen opslag: gewoon tonen */
    }
    const t = window.setTimeout(() => setOpen(true), 1800);
    return () => window.clearTimeout(t);
  }, []);

  const sluit = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(opslagSleutel(nieuwjaar), "1");
    } catch {
      /* negeren */
    }
  }, [nieuwjaar]);

  useEffect(() => {
    if (!open) return;
    knopRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && sluit();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, sluit]);

  if (!open) return null;

  return (
    <div
      className="feest-fade fixed inset-0 z-[95] flex items-center justify-center bg-[#1A1208]/55 p-4 backdrop-blur-[2px]"
      onClick={sluit}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="feest-popup-titel"
        className="feest-pop relative max-h-[calc(100svh-2rem)] w-full max-w-md overflow-y-auto overflow-x-hidden rounded-3xl bg-gradient-to-b from-[#8E241B] via-[#A8322A] to-[#C0392B] text-center text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sneeuw */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden>
          {SNEEUW.map((s, i) => (
            <span
              key={i}
              className="feest-sneeuw absolute -top-3 rounded-full bg-white/80"
              style={{
                left: `${s.left}%`,
                width: s.grootte,
                height: s.grootte,
                animationDelay: `${s.delay}s`,
                animationDuration: `${s.duur}s`,
              }}
            />
          ))}
        </div>

        {/* Lampionnen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-16" aria-hidden>
          {[0, 1].map((k) => (
            <span key={k} className="feest-lampion flex flex-col items-center" style={{ animationDelay: `${k * 0.8}s` }}>
              <span className="h-6 w-px bg-[#F3D98B]/70" />
              <span className="flex h-11 w-9 items-center justify-center rounded-[45%] bg-[#E0C068] font-cormorant text-lg text-[#8E241B] shadow-[0_0_18px_rgba(243,217,139,0.7)]">
                福
              </span>
              <span className="h-3 w-1 rounded-b bg-[#F3D98B]/80" />
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={sluit}
          aria-label="Sluit de wens"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-xl leading-none text-white transition hover:bg-white/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          ×
        </button>

        <div className="relative px-7 pb-8 pt-20">
          <p className="font-lato text-[11px] uppercase tracking-[0.3em] text-[#F3D98B]">
            圣诞快乐 · 新年快乐
          </p>
          <h2 id="feest-popup-titel" className="mt-3 font-cormorant text-4xl leading-tight">
            {nieuwjaar ? "Gelukkig nieuwjaar!" : "Fijne feestdagen!"}
          </h2>
          <div className="mx-auto mt-3 h-px w-20 bg-[#F3D98B]/60" aria-hidden />
          <p className="mt-4 font-lato text-[0.95rem] leading-relaxed text-white/90">
            Lieve klanten, dank u wel voor uw vertrouwen in Ren Ji Tang{nieuwjaar ? " in het afgelopen jaar" : " dit jaar"}. Het was een
            voorrecht u te mogen behandelen en een stukje van uw weg naar balans mee te lopen.
          </p>
          <p className="mt-3 font-lato text-[0.95rem] leading-relaxed text-white/90">
            {nieuwjaar
              ? "Wij wensen u en uw dierbaren een gezond, energiek en evenwichtig 2027. Graag tot snel!"
              : "Wij wensen u en uw dierbaren warme kerstdagen en een gezond, energiek en evenwichtig 2027."}
          </p>
          <p className="mt-4 font-cormorant text-xl italic text-[#F3D98B]">
            Hartelijke groet, het team van Ren Ji Tang
          </p>

          <a
            href={DONEER_URL}
            target="_blank"
            rel="noopener"
            onClick={sluit}
            className="mt-5 block rounded-2xl bg-[#F3D98B] px-5 py-3 font-lato text-sm font-bold text-[#7A1F17] shadow-md transition hover:-translate-y-0.5"
          >
            Doneer nu aan de straathonden en katten in Thailand
          </a>
          <p className="mt-2 font-lato text-xs text-white/75">Via Saved Souls Foundation, opent in een nieuw venster</p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link
              href={SITE.bookingUrl}
              onClick={sluit}
              className="rounded-full bg-white px-6 py-3 font-lato text-sm font-bold uppercase tracking-[0.06em] text-[#A8322A] shadow-md transition hover:-translate-y-0.5"
            >
              Plan uw afspraak
            </Link>
            <button
              ref={knopRef}
              type="button"
              onClick={sluit}
              className="rounded-full border border-white/50 px-6 py-3 font-lato text-sm uppercase tracking-[0.06em] text-white transition hover:border-white hover:bg-white/10"
            >
              Dank u, sluiten
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
