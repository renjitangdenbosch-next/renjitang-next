import { actuelePrijs } from "@/lib/prijzen";
/** Bedrijfsgegevens voor copy, JSON-LD en llms.txt */
export const SITE = {
  name: "Ren Ji Tang",
  shortDescription:
    "Acupunctuur en Traditionele Chinese Geneeskunde (TCG) in 's-Hertogenbosch (Den Bosch).",
  city: "'s-Hertogenbosch",
  region: "Noord-Brabant",
  country: "NL",
  streetAddress: "Hazenburgstede 7",
  postalCode: "5235 HR",
  email: "info@renjitang.nl",
  phone: "073 211 02 24",
  phoneTel: "+31732110224",
  /** Schema.org openingstijden — maandag gesloten */
  openingHoursSpecification: [
    {
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"] as const,
      opens: "09:00",
      closes: "20:00",
    },
    {
      dayOfWeek: ["Saturday", "Sunday"] as const,
      opens: "09:00",
      closes: "17:00",
    },
  ],
  /** Eenvoudige aanvraagpagina */
  bookingUrl: "/bookings#stap-behandeling",
  /** Uitgebreide online agenda */
  bookingWizardUrl: "/bookings#stap-behandeling",
  /** Contactformulier (anker voor navigatie) */
  contactFormUrl: "/contact#contactformulier",
} as const;

export type SiteService = {
  id: string;
  naam: string;
  naamCN: string;
  duur: number;
  /** Prijs die NU geldt (incl. eventuele verhoging, zie lib/prijzen.ts). */
  readonly prijs: number;
  /** Oorspronkelijk tarief, vóór de verhoging van 31-12-2026 23:00. */
  basisPrijs: number;
  beschrijving: string;
};

type SiteServiceInput = Omit<SiteService, "prijs" | "basisPrijs"> & { prijs: number };

/** Maakt `prijs` een live getter: rekent op elk moment de geldende prijs uit. */
function metActuelePrijs(input: SiteServiceInput): SiteService {
  const { prijs: basisPrijs, ...rest } = input;
  const s = { ...rest, basisPrijs } as SiteService;
  Object.defineProperty(s, "prijs", {
    enumerable: true,
    get: () => actuelePrijs(basisPrijs),
  });
  return s;
}

/** Oude site-/exportnamen (lowercase) → huidige service-id */
export const LEGACY_SERVICE_ID_MAP: Record<string, string> = {
  acupunctuur: "acupunctuur-vervolg",
  cupping: "cupping",
  tuina: "tuina-60",
  "tuina-massage": "tuina-60",
  massage: "ontspanningsmassage",
  ontspanningsmassage: "ontspanningsmassage",
};

const SERVICES_BASIS: SiteServiceInput[] = [
  {
    id: "intake-acupunctuur",
    naam: "Intake Acupunctuur",
    naamCN: "针灸初诊",
    duur: 15,
    prijs: 50,
    beschrijving: "Kennismakingsgesprek voor acupunctuur.",
  },
  {
    id: "acupunctuur-vervolg",
    naam: "Acupunctuur Vervolgbehandeling",
    naamCN: "针灸复诊",
    duur: 60,
    prijs: 60,
    beschrijving: "Vervolgbehandeling acupunctuur.",
  },
  {
    id: "intake-plus-behandeling",
    naam: "Intake + Acupunctuur Behandeling",
    naamCN: "初诊+针灸治疗",
    duur: 70,
    prijs: 80,
    beschrijving: "30 min intake + 40 min behandeling.",
  },
  {
    id: "tuina-30",
    naam: "Tuina Massage 30 min",
    naamCN: "推拿按摩 30分钟",
    duur: 30,
    prijs: 40,
    beschrijving: "Traditionele Chinese massage.",
  },
  {
    id: "tuina-60",
    naam: "Tuina Massage 60 min",
    naamCN: "推拿按摩 60分钟",
    duur: 60,
    prijs: 60,
    beschrijving: "Uitgebreide Tuina massage.",
  },
  {
    id: "guasha",
    naam: "Guasha Massage",
    naamCN: "刮痧",
    duur: 30,
    prijs: 40,
    beschrijving: "Traditionele Chinese therapie.",
  },
  {
    id: "cupping",
    naam: "Cupping Behandeling",
    naamCN: "拔罐",
    duur: 30,
    prijs: 40,
    beschrijving: "Cups op de huid voor betere doorbloeding.",
  },
  {
    id: "ontspanningsmassage",
    naam: "Ontspanningsmassage",
    naamCN: "放松按摩",
    duur: 60,
    prijs: 60,
    beschrijving: "Ontspannende massage voor lichaam en geest.",
  },
];

export const SERVICES: SiteService[] = SERVICES_BASIS.map(metActuelePrijs);

/** Huidige prijs van een behandeling (incl. eventuele verhoging). */
export function dienstPrijs(id: string): number {
  const s = SERVICES.find((x) => x.id === id);
  if (!s) throw new Error(`Onbekende behandeling: ${id}`);
  return s.prijs;
}

/**
 * Vult vaste teksten met de echte prijslijst:
 * - `{{dienst:<id>}}` → huidige prijs van die behandeling
 * - `{{prijslijst}}`  → regel per behandeling: "- Naam (duur min): €prijs"
 */
export function vulDienstPrijzenIn(tekst: string): string {
  return tekst
    .replace(/\{\{prijslijst\}\}/g, () =>
      SERVICES.map((s) =>
        /\d+ min/.test(s.naam) ? `- ${s.naam}: €${s.prijs}` : `- ${s.naam} (${s.duur} min): €${s.prijs}`
      ).join("\n")
    )
    .replace(/\{\{dienst:([a-z0-9-]+)\}\}/g, (_, id: string) => String(dienstPrijs(id)));
}
