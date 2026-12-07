"use client";

import {
  ArrowRightIcon,
  CalendarArrowDownIcon,
  CheckCircle2Icon,
  CompassIcon,
  FileDownIcon,
  PlaneIcon,
  TicketIcon,
  WalletIcon,
} from "lucide-react";
import { MessageResponse } from "@/components/ai-elements/message";
import { Button } from "@/components/ui/button";
import { useLocale } from "../i18n";
import { downloadTextFile, type TripSnapshot } from "../travel-cards";

export function ItineraryTab({
  itinerary,
  destination,
  disabled,
  onCommand,
}: {
  readonly itinerary?: string;
  readonly destination: string;
  readonly disabled: boolean;
  readonly onCommand: (prompt: string) => void;
}) {
  const { locale, t } = useLocale();

  if (!itinerary) {
    return (
      <div className="space-y-3 border border-[#1E2633] bg-[#111620] p-5">
        <CompassIcon className="size-5 text-[#38BDF8]" />
        <p className="font-display text-2xl font-bold text-white uppercase">
          {t.workbench.noItineraryTitle}
        </p>
        <p className="text-xs leading-relaxed text-[#94A3B8]">{t.workbench.noItineraryDesc}</p>
        <Button
          className="bg-[#009BFF] font-mono text-xs uppercase text-white hover:bg-[#007FD4]"
          disabled={disabled}
          onClick={() =>
            onCommand(
              locale === "es"
                ? `Arma un itinerario caminable día por día para ${destination || "MAD"} con comida local y plan B por lluvia.`
                : `Build a walkable day-by-day itinerary for ${destination || "MAD"} with local food spots and a rainy-day backup.`,
            )
          }
          size="sm"
          type="button"
        >
          {t.workbench.generateItinerary}
          <ArrowRightIcon className="size-3.5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="border border-[#232C3B] bg-[#111620] p-4">
      <div className="mb-3 flex items-center justify-between border-b border-[#1E2633] pb-2.5">
        <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#38BDF8] uppercase">
          <CompassIcon className="size-3.5" />
          {t.workbench.dossierTitle}
        </span>
        <button
          className="cursor-pointer font-mono text-[10px] text-[#94A3B8] uppercase hover:text-white"
          onClick={() =>
            downloadTextFile("aeroeve-itinerary.md", itinerary, "text/markdown;charset=utf-8")
          }
          type="button"
        >
          {t.workbench.downloadMd}
        </button>
      </div>
      <div className="prose prose-invert prose-sm max-w-none text-sm">
        <MessageResponse>{itinerary}</MessageResponse>
      </div>
    </div>
  );
}

export function BudgetTab({
  latestBudget,
  budget,
  disabled,
  onCommand,
}: {
  readonly latestBudget: TripSnapshot["latestBudget"];
  readonly budget: string;
  readonly disabled: boolean;
  readonly onCommand: (prompt: string) => void;
}) {
  const { locale, t } = useLocale();

  if (!latestBudget) {
    return (
      <div className="space-y-3 border border-[#1E2633] bg-[#111620] p-5">
        <WalletIcon className="size-5 text-[#34D399]" />
        <p className="font-display text-2xl font-bold text-white uppercase">
          {t.workbench.noBudgetTitle}
        </p>
        <p className="text-xs leading-relaxed text-[#94A3B8]">{t.workbench.noBudgetDesc}</p>
        <Button
          className="bg-[#009BFF] font-mono text-xs uppercase text-white hover:bg-[#007FD4]"
          disabled={disabled}
          onClick={() =>
            onCommand(
              locale === "es"
                ? `Audita un presupuesto total de $${budget || "1600"} USD para esta ruta incluyendo vuelos, alojamiento, comida y un colchón del 10%.`
                : `Audit a full trip budget of $${budget || "1600"} USD for this route including flights, lodging, food, and a 10% buffer.`,
            )
          }
          size="sm"
          type="button"
        >
          {t.workbench.runBudgetAudit}
          <ArrowRightIcon className="size-3.5" />
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 border border-[#232C3B] bg-[#111620] p-4">
      <div className="flex items-center justify-between border-b border-[#1E2633] pb-3">
        <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#34D399] uppercase">
          <WalletIcon className="size-3.5" />
          {t.workbench.auditedBudget} · {latestBudget.destination}
        </span>
        <span className="font-mono text-xs font-bold text-white tabular-nums">
          ${latestBudget.estimatedTotalUsd} / ${latestBudget.totalBudgetUsd}
        </span>
      </div>

      <div className="h-3 w-full bg-[#0B0E14]">
        <div
          className={latestBudget.withinBudget ? "h-full bg-[#10B981]" : "h-full bg-[#F59E0B]"}
          style={{ width: `${Math.min(100, latestBudget.utilizationPercent)}%` }}
        />
      </div>

      <dl className="divide-y divide-[#1E2633] border border-[#1E2633] bg-[#0B0E14] font-mono text-xs">
        {[
          [t.workbench.budgetRows.flights, latestBudget.breakdown.flightUsd],
          [
            `${t.workbench.budgetRows.lodging} (${latestBudget.nights} ${t.workbench.budgetRows.nights})`,
            latestBudget.breakdown.lodgingUsd,
          ],
          [t.workbench.budgetRows.food, latestBudget.breakdown.dailyFoodAndTransitUsd],
          [t.workbench.budgetRows.activities, latestBudget.breakdown.activitiesUsd],
          [t.workbench.budgetRows.buffer, latestBudget.breakdown.bufferUsd],
        ].map(([label, amount]) => (
          <div className="flex items-center justify-between px-3 py-2.5" key={String(label)}>
            <dt className="text-[#94A3B8]">{label}</dt>
            <dd className="font-semibold text-white tabular-nums">${amount}</dd>
          </div>
        ))}
      </dl>

      <p className="font-mono text-xs text-[#94A3B8]">{latestBudget.verdict}</p>
    </div>
  );
}

export function PassTab({ lockedTrip }: { readonly lockedTrip: TripSnapshot["lockedTrip"] }) {
  const { t } = useLocale();

  if (!lockedTrip) {
    return (
      <div className="space-y-3 border border-[#1E2633] bg-[#111620] p-5">
        <TicketIcon className="size-5 text-[#38BDF8]" />
        <p className="font-display text-2xl font-bold text-white uppercase">
          {t.workbench.noPassTitle}
        </p>
        <p className="text-xs leading-relaxed text-[#94A3B8]">{t.workbench.noPassDesc}</p>
      </div>
    );
  }

  return (
    <div className="border-2 border-[#10B981]/60 bg-[#111620]">
      <div className="flex items-center justify-between border-b border-[#232C3B] bg-[#10B981]/12 px-4 py-3">
        <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#34D399] uppercase">
          <CheckCircle2Icon className="size-4" />
          {t.workbench.confirmedPass}
        </span>
        <span className="font-mono text-xs font-bold text-white">{lockedTrip.flightNumber}</span>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] text-[#64748B] uppercase">{t.workbench.origin}</p>
            <p className="font-display text-5xl font-bold text-white">{lockedTrip.origin}</p>
          </div>
          <PlaneIcon className="size-6 text-[#38BDF8]" />
          <div className="text-right">
            <p className="font-mono text-[10px] text-[#64748B] uppercase">
              {t.workbench.destination}
            </p>
            <p className="font-display text-5xl font-bold text-white">{lockedTrip.destination}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-dashed border-[#2E3A4D] pt-4 font-mono text-xs">
          <div>
            <p className="text-[10px] text-[#64748B] uppercase">{t.workbench.airline}</p>
            <p className="mt-0.5 font-semibold text-white">{lockedTrip.airline}</p>
          </div>
          <div>
            <p className="text-[10px] text-[#64748B] uppercase">{t.workbench.flightFare}</p>
            <p className="mt-0.5 font-semibold text-[#34D399]">${lockedTrip.flightPriceUsd} USD</p>
          </div>
          <div>
            <p className="text-[10px] text-[#64748B] uppercase">{t.workbench.departure}</p>
            <p className="mt-0.5 text-white">{lockedTrip.departureDate}</p>
          </div>
          <div>
            <p className="text-[10px] text-[#64748B] uppercase">{t.workbench.returnLabel}</p>
            <p className="mt-0.5 text-white">{lockedTrip.returnDate ?? t.workbench.oneWay}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          <Button
            className="w-full bg-[#009BFF] font-mono text-xs font-semibold uppercase text-white hover:bg-[#007FD4]"
            onClick={() =>
              downloadTextFile(
                `${lockedTrip.tripId}.ics`,
                lockedTrip.icsCalendar,
                "text/calendar;charset=utf-8",
              )
            }
            type="button"
          >
            <CalendarArrowDownIcon className="size-4" />
            {t.workbench.downloadIcs}
          </Button>
          <Button
            className="w-full border-[#2E3A4D] bg-[#0B0E14] font-mono text-xs font-semibold uppercase text-white hover:border-white hover:bg-[#0B0E14]"
            onClick={() =>
              downloadTextFile(
                `${lockedTrip.tripId}.md`,
                lockedTrip.itineraryMarkdown,
                "text/markdown;charset=utf-8",
              )
            }
            type="button"
            variant="outline"
          >
            <FileDownIcon className="size-4" />
            {t.workbench.downloadItinerary}
          </Button>
        </div>
      </div>
    </div>
  );
}
