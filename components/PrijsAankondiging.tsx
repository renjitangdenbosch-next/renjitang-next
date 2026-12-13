import { CalendarClock } from "lucide-react";
import { cn } from "@/lib/cn";
import { PRIJSVERHOGING_BEDRAG, isPrijsverhogingActief } from "@/lib/prijzen";

/**
 * Aankondiging van de tariefwijziging per 1 januari 2027.
 * Verdwijnt vanzelf zodra de nieuwe prijzen gelden (31-12-2026 23:00).
 */
export function PrijsAankondiging({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  if (isPrijsverhogingActief()) return null;

  return (
    <aside
      role="note"
      aria-label="Tariefwijziging per 1 januari 2027"
      className={cn(
        "flex gap-3 rounded-xl border border-[#c8a040]/35 bg-[#FBF7EC] text-[#3D5C3D]",
        compact ? "p-3 text-xs" : "p-5 text-sm",
        className
      )}
    >
      <CalendarClock
        className={cn("shrink-0 text-[#B8860B]", compact ? "mt-0.5 h-4 w-4" : "mt-0.5 h-5 w-5")}
        strokeWidth={1.6}
        aria-hidden
      />
      <div className="font-lato leading-relaxed">
        <p className={cn("font-semibold text-[#1A2E1A]", compact ? "" : "text-base")}>
          Tariefwijziging per 1 januari 2027
        </p>
        <p className="mt-1">
          Per 1 januari 2027 passen wij onze tarieven aan: elke behandeling wordt{" "}
          <strong>€&nbsp;{PRIJSVERHOGING_BEDRAG}</strong> duurder. Zo kunnen we u ook in het nieuwe
          jaar de zorg en aandacht blijven bieden die u van ons gewend bent.
          {!compact && " Dank u wel voor uw vertrouwen in Ren Ji Tang."}
        </p>
      </div>
    </aside>
  );
}

/** "Vanaf 1 jan: €X" onder een prijs, alleen zolang de oude prijs geldt. */
export function NieuwePrijsHint({ basisPrijs, className }: { basisPrijs: number; className?: string }) {
  if (isPrijsverhogingActief()) return null;
  return (
    <span className={cn("block font-lato text-[11px] font-normal text-[#8A6D1E]", className)}>
      vanaf 1 jan: €{basisPrijs + PRIJSVERHOGING_BEDRAG}
    </span>
  );
}
