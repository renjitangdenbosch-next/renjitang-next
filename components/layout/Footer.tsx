import Image from "next/image";
import { PRAKTIJK_NAV_ITEMS } from "@/lib/praktijk-nav";

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* === ACHTERGROND === */}
      <div className="absolute inset-0">
        <Image
          src="/images/footer-kruidenkast.jpg"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover object-[50%_60%] blur-[2px]"
        />
        {/* Donkergroene laag: houdt alle tekst leesbaar */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,30,16,0.82) 0%, rgba(16,30,16,0.70) 45%, rgba(12,22,12,0.90) 100%)",
          }}
        />
      </div>

      {/* === GOUDEN LIJN BOVENAAN === */}
      <div className="relative z-10 border-t border-[#c8a040]/40" />

      {/* === HOOFD FOOTER INHOUD === */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* KOLOM 1 — Merk + contact */}
          <div>
            <Image
              src="/images/logo-transparent.png"
              alt="Ren Ji Tang"
              width={240}
              height={80}
              className="mb-4 block h-[80px] w-auto bg-transparent object-contain outline-none ring-0 [filter:brightness(0)_invert(1)]"
            />
            <p className="mb-4 font-lato text-sm font-medium text-[#F4FAF0]/90">
              Traditionele Chinese Geneeskunde
            </p>
            <div className="space-y-1 font-lato text-sm font-medium text-[#F4FAF0]">
              <p>Hazenburgstede 7</p>
              <p>5235 HR &apos;s-Hertogenbosch</p>
              <a href="tel:0732110224" className="block transition-colors hover:text-[#E0C068]">
                073 211 02 24
              </a>
              <a href="mailto:info@renjitang.nl" className="block transition-colors hover:text-[#E0C068]">
                info@renjitang.nl
              </a>
            </div>
          </div>

          {/* KOLOM 2 — Behandelingen links */}
          <div>
            <h3 className="mb-5 font-lato text-xs uppercase tracking-[0.2em] text-[#E0C068]">
              Behandelingen
            </h3>
            <ul className="space-y-2 font-lato text-sm font-medium text-[#F4FAF0]">
              <li>
                <a href="/behandelingen/acupunctuur" className="transition-colors hover:text-[#E0C068]">
                  Acupunctuur
                </a>
              </li>
              <li>
                <a href="/behandelingen/massage" className="transition-colors hover:text-[#E0C068]">
                  Tuina Massage
                </a>
              </li>
              <li>
                <a href="/behandelingen/cupping" className="transition-colors hover:text-[#E0C068]">
                  Cupping
                </a>
              </li>
              <li>
                <a href="/behandelingen/guasha" className="transition-colors hover:text-[#E0C068]">
                  Guasha
                </a>
              </li>
              <li>
                <a href="/behandelingen/moxibustie" className="transition-colors hover:text-[#E0C068]">
                  Moxibustie
                </a>
              </li>
              <li>
                <a href="/behandelingen/kruiden" className="transition-colors hover:text-[#E0C068]">
                  Kruidengeneeskunde
                </a>
              </li>
              <li>
                <a href="/blog" className="transition-colors hover:text-[#E0C068]">
                  Blog
                </a>
              </li>
              <li>
                <a href="/tarieven" className="transition-colors hover:text-[#E0C068]">
                  Tarieven
                </a>
              </li>
              <li>
                <a href="/zorgverzekering" className="transition-colors hover:text-[#E0C068]">
                  Zorgverzekering
                </a>
              </li>
            </ul>
          </div>

          {/* KOLOM 3 — Praktijk */}
          <div>
            <h3 className="mb-5 font-lato text-xs uppercase tracking-[0.2em] text-[#E0C068]">
              Praktijk
            </h3>
            <ul className="space-y-2 font-lato text-sm font-medium text-[#F4FAF0]">
              {PRAKTIJK_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-[#E0C068]">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* KOLOM 4 — Openingstijden */}
          <div>
            <h3 className="mb-5 font-lato text-xs uppercase tracking-[0.2em] text-[#E0C068]">
              Openingstijden
            </h3>
            <div className="space-y-2 font-lato text-sm font-semibold text-[#F4FAF0]">
              <div className="flex justify-between gap-8">
                <span>Dinsdag t/m vrijdag</span>
                <span className="text-[#F4FAF0]">09:00 – 20:00</span>
              </div>
              <div className="flex justify-between gap-8">
                <span>Zaterdag &amp; zondag</span>
                <span className="text-[#F4FAF0]">09:00 – 17:00</span>
              </div>
              <div className="flex justify-between gap-8">
                <span>Maandag</span>
                <span className="text-[#F4FAF0]">Gesloten</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === ONDERSTE BALK === */}
      <div className="relative z-10 border-t border-white/15 py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 sm:flex-row">
          <p className="font-lato text-xs font-medium text-[#F4FAF0]/70">
            © {new Date().getFullYear()} Ren Ji Tang · KvK: 94217262
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-lato text-xs font-medium text-[#F4FAF0]/70 sm:justify-end">
            <a href="/privacy" className="transition-colors hover:text-[#E0C068]">
              Privacybeleid
            </a>
            <span aria-hidden>·</span>
            <a href="/algemene-voorwaarden" className="transition-colors hover:text-[#E0C068]">
              Algemene voorwaarden
            </a>
            <span aria-hidden>·</span>
            <a href="/disclaimer" className="transition-colors hover:text-[#E0C068]">
              Disclaimer
            </a>
            <span aria-hidden>·</span>
            <a href="/cookiebeleid" className="transition-colors hover:text-[#E0C068]">
              Cookiebeleid
            </a>
            <span aria-hidden>·</span>
            <a
              href="https://allesis.nl"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E0C068]"
            >
              Website door allesis.nl
            </a>
            <span aria-hidden>·</span>
            <a
              href="https://unsplash.com/@ladetorres"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E0C068]"
            >
              Foto: Leandro De Torres / Unsplash
            </a>
          </div>
        </div>
        <p className="mx-auto max-w-3xl px-6 pt-4 text-center font-lato text-xs font-medium leading-relaxed text-[#F4FAF0]/70">
          Ren Ji Tang is aangesloten bij Zhong en valt onder de SCAG klachtenregeling. Acupunctuur en TCG zijn
          complementaire behandelingen en vervangen geen reguliere medische zorg.
        </p>
      </div>
    </footer>
  );
}
