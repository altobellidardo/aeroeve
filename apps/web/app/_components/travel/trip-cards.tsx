"use client";

import { CalendarArrowDownIcon, CheckCircle2Icon, FileDownIcon, WalletIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { downloadTextFile, type BudgetAuditOutput, type LockedTripOutput } from "./types";

export function BudgetAuditCard({ data }: { readonly data: BudgetAuditOutput }) {
  const total = Math.max(1, data.estimatedTotalUsd);
  const segments = [
    { label: "Flight", value: data.breakdown.flightUsd, color: "bg-[#009BFF]" },
    { label: "Lodging", value: data.breakdown.lodgingUsd, color: "bg-[#6366F1]" },
    { label: "Food & Transit", value: data.breakdown.dailyFoodAndTransitUsd, color: "bg-[#10B981]" },
    { label: "Activities", value: data.breakdown.activitiesUsd, color: "bg-[#F59E0B]" },
    { label: "Buffer", value: data.breakdown.bufferUsd, color: "bg-[#64748B]" },
  ].filter((s) => s.value > 0);

  return (
    <div className="my-3 space-y-3 border border-[#232C3B] bg-[#111620] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#232C3B] pb-2.5">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] text-white uppercase">
          <WalletIcon className="size-4 text-[#34D399]" />
          Budget Audit · {data.destination} ({data.nights}N)
        </div>
        <span
          className={cn(
            "border px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums",
            data.withinBudget
              ? "border-[#10B981]/50 bg-[#10B981]/12 text-[#34D399]"
              : "border-[#F59E0B]/50 bg-[#F59E0B]/12 text-[#FBBF24]",
          )}
        >
          ${data.estimatedTotalUsd} / ${data.totalBudgetUsd} ({data.utilizationPercent}%)
        </span>
      </div>

      <div className="flex h-2.5 w-full overflow-hidden bg-[#0B0E14]">
        {segments.map((seg) => (
          <div
            className={seg.color}
            key={seg.label}
            style={{ width: `${Math.max(3, (seg.value / total) * 100)}%` }}
            title={`${seg.label}: $${seg.value}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
        {segments.map((seg) => (
          <div
            className="flex items-center justify-between border border-[#232C3B] bg-[#0B0E14] px-2.5 py-1.5"
            key={seg.label}
          >
            <span className="flex items-center gap-1.5 text-[#94A3B8]">
              <span className={cn("size-2", seg.color)} />
              {seg.label}
            </span>
            <span className="font-mono font-semibold text-white tabular-nums">${seg.value}</span>
          </div>
        ))}
      </div>

      <p className="font-mono text-xs text-[#94A3B8]">{data.verdict}</p>
    </div>
  );
}

export function LockedTripCard({ data }: { readonly data: LockedTripOutput }) {
  const safeSlug = data.tripId.replace(/[^a-z0-9-_]/gi, "-");

  return (
    <div className="my-3 space-y-3 border border-[#10B981]/60 bg-[#10B981]/[0.07] p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <CheckCircle2Icon className="size-5 text-[#34D399]" />
          <div>
            <p className="font-display text-2xl font-bold tracking-tight text-white uppercase">
              {data.title} — Locked
            </p>
            <p className="font-mono text-xs text-[#94A3B8]">
              {data.airline} {data.flightNumber} · {data.origin} → {data.destination} ·{" "}
              {data.departureDate}
              {data.returnDate ? ` to ${data.returnDate}` : ""}
            </p>
          </div>
        </div>
        <span className="font-mono text-sm font-bold text-[#34D399] tabular-nums">
          ${data.flightPriceUsd}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          className="bg-[#009BFF] font-mono text-xs font-semibold uppercase text-white hover:bg-[#007FD4]"
          onClick={() =>
            downloadTextFile(`${safeSlug}.ics`, data.icsCalendar, "text/calendar;charset=utf-8")
          }
          size="sm"
          type="button"
        >
          <CalendarArrowDownIcon className="size-4" />
          Download .ics Calendar
        </Button>
        <Button
          className="border-[#2E3A4D] bg-[#0B0E14] font-mono text-xs font-semibold uppercase text-white hover:border-white hover:bg-[#0B0E14]"
          onClick={() =>
            downloadTextFile(
              `${safeSlug}.md`,
              data.itineraryMarkdown,
              "text/markdown;charset=utf-8",
            )
          }
          size="sm"
          type="button"
          variant="outline"
        >
          <FileDownIcon className="size-4" />
          Download .md Itinerary
        </Button>
      </div>
    </div>
  );
}
