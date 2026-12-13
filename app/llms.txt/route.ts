import { LLMS_TEKST } from "@/lib/llms-tekst";
import { vulDienstPrijzenIn } from "@/lib/site";

export const revalidate = 60;

export function GET() {
  return new Response(vulDienstPrijzenIn(LLMS_TEKST), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
