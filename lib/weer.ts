/**
 * Weerbericht voor 's-Hertogenbosch via Open-Meteo (gratis, geen API-key,
 * geen cookies). Wordt server-side opgehaald en 30 minuten gecachet.
 */

export type WeerSoort =
  | "zon"
  | "halfbewolkt"
  | "bewolkt"
  | "mist"
  | "motregen"
  | "regen"
  | "sneeuw"
  | "onweer";

export type Seizoen = "lente" | "zomer" | "herfst" | "winter";

export type Weer = {
  temp: number;
  gevoel: number;
  wind: number;
  soort: WeerSoort;
  omschrijving: string;
  isDag: boolean;
  seizoen: Seizoen;
};

const DEN_BOSCH = { lat: 51.6978, lon: 5.3037 };

/** WMO-weercode → soort + Nederlandse omschrijving */
export function weerVanCode(code: number): { soort: WeerSoort; omschrijving: string } {
  if (code === 0) return { soort: "zon", omschrijving: "Zonnig" };
  if (code === 1) return { soort: "zon", omschrijving: "Overwegend zonnig" };
  if (code === 2) return { soort: "halfbewolkt", omschrijving: "Half bewolkt" };
  if (code === 3) return { soort: "bewolkt", omschrijving: "Bewolkt" };
  if (code === 45 || code === 48) return { soort: "mist", omschrijving: "Mist" };
  if (code >= 51 && code <= 57) return { soort: "motregen", omschrijving: "Motregen" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82))
    return { soort: "regen", omschrijving: code >= 80 ? "Regenbuien" : "Regen" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { soort: "sneeuw", omschrijving: "Sneeuw" };
  if (code >= 95) return { soort: "onweer", omschrijving: "Onweer" };
  return { soort: "bewolkt", omschrijving: "Bewolkt" };
}

/** Astronomisch seizoen (benadering, Nederlandse datum). */
export function seizoenOp(d: Date = new Date()): Seizoen {
  const [m, dag] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Amsterdam",
    month: "numeric",
    day: "numeric",
  })
    .format(d)
    .split("-")
    .map(Number);
  const md = m * 100 + dag;
  if (md >= 320 && md < 621) return "lente";
  if (md >= 621 && md < 922) return "zomer";
  if (md >= 922 && md < 1221) return "herfst";
  return "winter";
}

export const SEIZOEN_LABEL: Record<Seizoen, string> = {
  lente: "Lente",
  zomer: "Zomer",
  herfst: "Herfst",
  winter: "Winter",
};

/** Element uit de vijf-elementenleer bij het seizoen. */
export const SEIZOEN_ELEMENT: Record<Seizoen, string> = {
  lente: "Hout · 木",
  zomer: "Vuur · 火",
  herfst: "Metaal · 金",
  winter: "Water · 水",
};

export async function haalWeer(): Promise<Weer | null> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${DEN_BOSCH.lat}&longitude=${DEN_BOSCH.lon}` +
    "&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,is_day" +
    "&timezone=Europe%2FAmsterdam";
  try {
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      current?: {
        temperature_2m: number;
        apparent_temperature: number;
        weather_code: number;
        wind_speed_10m: number;
        is_day: number;
      };
    };
    const c = data.current;
    if (!c) return null;
    const { soort, omschrijving } = weerVanCode(c.weather_code);
    return {
      temp: Math.round(c.temperature_2m),
      gevoel: Math.round(c.apparent_temperature),
      wind: Math.round(c.wind_speed_10m),
      soort,
      omschrijving,
      isDag: c.is_day === 1,
      seizoen: seizoenOp(),
    };
  } catch {
    return null;
  }
}

/** Parameters voor de wijzer-links, zodat de temperatuur meegaat. */
export function weerQuery(w: Weer): string {
  return `?temp=${w.temp}&weer=${w.soort}`;
}

/** Leest temp/weer uit de URL (van de homepage-link). */
export function weerUitQuery(
  q: { temp?: string | string[]; weer?: string | string[] }
): Pick<Weer, "temp" | "soort"> | null {
  const t = Number(Array.isArray(q.temp) ? q.temp[0] : q.temp);
  const s = (Array.isArray(q.weer) ? q.weer[0] : q.weer) as WeerSoort | undefined;
  const geldig: WeerSoort[] = ["zon", "halfbewolkt", "bewolkt", "mist", "motregen", "regen", "sneeuw", "onweer"];
  if (!Number.isFinite(t) || !s || !geldig.includes(s)) return null;
  return { temp: Math.round(t), soort: s };
}

type Tip = { titel: string; tekst: string };

/** Korte homepage-tip in TCM-geest bij het huidige weer. */
export function weerTip(w: Pick<Weer, "temp" | "soort">): string {
  if (w.soort === "sneeuw" || w.temp <= 0)
    return "Koud en guur: houd nek en onderrug warm. Een warmende Tuina-massage helpt verstijving tegen.";
  if (w.soort === "regen" || w.soort === "motregen")
    return "Vochtig weer maakt het lichaam zwaar. Cupping en Tuina helpen vocht en stijfheid los te maken.";
  if (w.soort === "mist" || w.soort === "bewolkt")
    return "Grijze dagen vragen om rust. Gun jezelf een ontspanningsmassage en drink warme thee.";
  if (w.temp >= 25)
    return "Warm weer: drink voldoende, eet licht en zoek verkoeling. Ontspanningsmassage geeft rust.";
  return "Mooi weer om te bewegen. Een wandeling langs de Dommel en daarna een behandeling: perfect.";
}

/** Huidadvies bij weer + temperatuur. */
export function huidAdvies(w: Pick<Weer, "temp" | "soort">): { status: string; tips: Tip[] } {
  const tips: Tip[] = [];
  let status: string;
  if (w.temp <= 5) {
    status = "Koude, droge lucht: je huid droogt sneller uit";
    tips.push(
      { titel: "Vet boven vocht", tekst: "Kies een rijkere crème en smeer lippen en handen extra in voordat je naar buiten gaat." },
      { titel: "Niet te heet douchen", tekst: "Lauw water spaart de natuurlijke vetlaag van je huid." },
      { titel: "Warm van binnenuit", tekst: "In de TCM ondersteunen warme soepen en gember de doorbloeding, ook van de huid." }
    );
  } else if (w.temp >= 22 || w.soort === "zon") {
    status = w.temp >= 22 ? "Warm en zonnig: bescherm je huid" : "Zon: ook nu telt UV mee";
    tips.push(
      { titel: "Zonbescherming", tekst: "Smeer SPF 30+ op gezicht en handen, ook als het niet heel warm voelt." },
      { titel: "Drink genoeg", tekst: "Water en lauwe thee houden je huid soepel van binnenuit." },
      { titel: "Verkoelend eten", tekst: "Komkommer, watermeloen en groene thee gelden in de TCM als verkoelend." }
    );
  } else {
    status = "Gematigd weer: een goed moment voor huidverzorging";
    tips.push(
      { titel: "Lichte hydratatie", tekst: "Een lichte crème is genoeg; let op droge plekken als de verwarming aan staat." },
      { titel: "Doorbloeding", tekst: "Guasha op gezicht en nek stimuleert de microcirculatie en geeft een frisse uitstraling." },
      { titel: "Slaap en rust", tekst: "Je huid herstelt vooral 's nachts. Vaste bedtijden helpen meer dan je denkt." }
    );
  }
  if (w.soort === "regen" || w.soort === "motregen" || w.soort === "mist") {
    tips.push({ titel: "Vochtige lucht", tekst: "Buiten is de lucht vochtig, binnen vaak droog. Een bakje water op de verwarming helpt." });
  }
  if (w.soort === "sneeuw") {
    tips.push({ titel: "Sneeuw weerkaatst UV", tekst: "Bij sneeuw is de zon feller op je huid dan je verwacht." });
  }
  return { status, tips };
}

/** Welke behandeling past bij dit weer (service-id's uit lib/site.ts). */
export function massageAdvies(w: Pick<Weer, "temp" | "soort">): {
  status: string;
  uitleg: string;
  aanbevolen: string[];
} {
  if (w.soort === "sneeuw" || w.temp <= 3)
    return {
      status: "Koud: kies voor warmte en beweging",
      uitleg:
        "Kou trekt spieren samen en maakt gewrichten stijf. Een stevige Tuina-massage brengt warmte en beweging terug; cupping helpt bij vastzittende schouders en rug.",
      aanbevolen: ["tuina-60", "cupping", "ontspanningsmassage"],
    };
  if (w.soort === "regen" || w.soort === "motregen" || w.soort === "mist" || w.soort === "onweer")
    return {
      status: "Vochtig en grijs: los stijfheid op",
      uitleg:
        "In de TCM maakt vocht het lichaam zwaar en traag. Cupping en Guasha stimuleren de doorbloeding; Tuina maakt stijve spieren weer soepel.",
      aanbevolen: ["cupping", "guasha", "tuina-60"],
    };
  if (w.temp >= 22)
    return {
      status: "Warm: kies voor ontspanning",
      uitleg:
        "Bij warm weer is een rustige, ontspannende massage het fijnst. Een korte Tuina is ideaal als je weinig tijd hebt.",
      aanbevolen: ["ontspanningsmassage", "tuina-30", "guasha"],
    };
  return {
    status: "Fris weer: houd je energie in balans",
    uitleg:
      "Wisselend weer vraagt veel van je lichaam. Een Tuina-massage of ontspanningsmassage helpt je energie in balans te houden.",
    aanbevolen: ["tuina-60", "ontspanningsmassage", "cupping"],
  };
}
