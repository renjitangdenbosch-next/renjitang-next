import { LLMS_TEKST } from "@/lib/llms-tekst";
import { vulPrijzenIn } from "@/lib/prijzen";

export const revalidate = 60;

export function GET() {
  return new Response(vulPrijzenIn(LLMS_TEKST), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
