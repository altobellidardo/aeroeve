"use client";

import {
  ArrowRightIcon,
  BellRingIcon,
  ExternalLinkIcon,
  LuggageIcon,
  MailCheckIcon,
  MailIcon,
  TrendingDownIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  formatDuration,
  type FlightSearchOutput,
  type PricePoint,
  type PriceWatchOutput,
} from "./types";

function PriceSparkline({
  points,
  averageUsd,
}: {
  readonly points: readonly PricePoint[];
  readonly averageUsd: number;
}) {
  if (points.length < 2) return null;

  const width = 320;
  const height = 74;
  const padX = 8;
  const padY = 12;
  const values = points.map((p) => p.priceUsd);
  const minVal = Math.min(...values, averageUsd) * 0.96;
  const maxVal = Math.max(...values, averageUsd) * 1.04;
  const range = Math.max(1, maxVal - minVal);

  const coords = points.map((p, idx) => {
    const x = padX + (idx / (points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (p.priceUsd - minVal) / range) * (height - padY * 2);
    return { x, y, ...p };
  });

  const avgY = padY + (1 - (averageUsd - minVal) / range) * (height - padY * 2);
  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${height - padY} L${coords[0].x.toFixed(1)},${height - padY} Z`;
  const last = coords[coords.length - 1];

  return (
    <div className="border border-[#232C3B] bg-[#0B0E14] p-3">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-[#94A3B8] uppercase">
        <span className="flex items-center gap-1.5 font-semibold text-[#F8FAFC]">
          <TrendingDownIcon className="size-3.5 text-[#34D399]" />
          14-day price radar
        </span>
        <span className="tabular-nums">AVG ${averageUsd}</span>
      </div>
      <svg
        aria-label="14 day flight price trend"
        className="h-20 w-full overflow-visible"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        width={width}
      >
        <line
          stroke="#94A3B8"
          strokeDasharray="4 4"
          strokeOpacity="0.35"
          strokeWidth="1"
          x1={padX}
          x2={width - padX}
          y1={avgY}
          y2={avgY}
        />
        <path d={areaPath} fill="#009BFF" fillOpacity="0.14" />
        <path
          d={linePath}
          fill="none"
          stroke="#38BDF8"
          strokeLinecap="square"
          strokeLinejoin="miter"
          strokeWidth="2"
        />
        <rect
          fill="#10B981"
          height="7"
          stroke="#0B0E14"
          strokeWidth="2"
          width="7"
          x={last.x - 3.5}
          y={last.y - 3.5}
        />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[11px] text-[#64748B] tabular-nums">
        <span>{points[0].date}</span>
        <span className="text-[#34D399]">TODAY ${last.priceUsd}</span>
      </div>
    </div>
  );
}

export function FlightSearchCard({ data }: { readonly data: FlightSearchOutput }) {
  const verdictStyles: Record<FlightSearchOutput["dealVerdict"], string> = {
    steal: "border-[#10B981]/50 bg-[#10B981]/12 text-[#34D399]",
    good: "border-[#38BDF8]/50 bg-[#009BFF]/12 text-[#7DD3FC]",
    typical: "border-[#232C3B] bg-[#151C28] text-[#94A3B8]",
    high: "border-[#F59E0B]/50 bg-[#F59E0B]/12 text-[#FBBF24]",
  };

  const verdictLabel: Record<FlightSearchOutput["dealVerdict"], string> = {
    steal: `STEAL · -${data.savingsPercentVsAvg}% VS AVG`,
    good: `GOOD DEAL · -${data.savingsPercentVsAvg}% VS AVG`,
    typical: "TYPICAL FARE",
    high: `HIGH · +${Math.abs(data.savingsPercentVsAvg)}% VS AVG`,
  };

  return (
    <div className="my-3 space-y-3 border border-[#232C3B] bg-[#111620] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#232C3B] pb-3">
        <div>
          <div className="flex items-center gap-2 font-display text-3xl font-bold tracking-tight text-white">
            <span>{data.origin}</span>
            <ArrowRightIcon className="size-4 text-[#38BDF8]" />
            <span>{data.destination}</span>
          </div>
          <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8] uppercase">
            {data.departureDate}
            {data.returnDate ? ` → ${data.returnDate}` : ""} · BEST{" "}
            <strong className="text-white">${data.bestPriceUsd}</strong> ·{" "}
            {data.provider === "aviasales-live" ? "AVIASALES LIVE" : "AEROEVE RADAR"}
          </p>
        </div>
        <span
          className={cn(
            "border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase",
            verdictStyles[data.dealVerdict],
          )}
        >
          {verdictLabel[data.dealVerdict]}
        </span>
      </div>

      <PriceSparkline averageUsd={data.averagePriceUsd} points={data.priceHistory} />

      <div className="grid gap-2 sm:grid-cols-2">
        {data.offers.slice(0, 4).map((offer, idx) => (
          <div
            className={cn(
              "border p-3",
              idx === 0
                ? "border-[#10B981]/60 bg-[#10B981]/[0.06]"
                : "border-[#232C3B] bg-[#0B0E14]",
            )}
            key={offer.id}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-sm text-white">{offer.airline}</p>
                <p className="font-mono text-[11px] text-[#94A3B8]">
                  {offer.flightNumber} · {offer.departureTime}–{offer.arrivalTime}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-lg font-bold leading-none text-white tabular-nums">
                  ${offer.totalWithBagUsd}
                </p>
                <p className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[#64748B]">
                  <LuggageIcon className="size-3" />
                  base ${offer.basePriceUsd}
                </p>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#1E2633] pt-2 font-mono text-[11px] text-[#94A3B8]">
              <span>
                {offer.stops === 0
                  ? "NONSTOP"
                  : `${offer.stops} STOP${offer.layoverAirport ? ` (${offer.layoverAirport})` : ""}`}
              </span>
              <div className="flex items-center gap-2.5">
                <span>{formatDuration(offer.durationMinutes)}</span>
                {offer.bookingUrl ? (
                  <a
                    className="inline-flex items-center gap-1 font-semibold text-[#38BDF8] hover:text-white"
                    href={offer.bookingUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Book
                    <ExternalLinkIcon className="size-3" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PriceWatchCard({ data }: { readonly data: PriceWatchOutput }) {
  const watches = data.watches ?? [];
  if (watches.length === 0) return null;

  return (
    <div className="my-3 space-y-2.5 border border-[#232C3B] bg-[#111620] p-4">
      <div className="flex items-center justify-between border-b border-[#232C3B] pb-2.5">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.06em] text-white uppercase">
          <BellRingIcon className="size-4 text-[#38BDF8]" />
          Price Radar Watches ({watches.length})
        </div>
        {(data.alertsCount ?? 0) > 0 ? (
          <span className="border border-[#10B981]/50 bg-[#10B981]/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#34D399] uppercase">
            {data.alertsCount} ALERT{data.alertsCount === 1 ? "" : "S"}
          </span>
        ) : null}
      </div>

      <div className="space-y-2">
        {watches.map((watch) => (
          <div
            className={cn(
              "border p-3",
              watch.alertTriggered
                ? "border-[#10B981]/50 bg-[#10B981]/[0.06]"
                : "border-[#232C3B] bg-[#0B0E14]",
            )}
            key={watch.id}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-display text-2xl font-bold text-white">
                <span>{watch.origin}</span>
                <ArrowRightIcon className="size-3.5 text-[#38BDF8]" />
                <span>{watch.destination}</span>
                <span className="ml-1 font-mono text-[11px] font-normal text-[#94A3B8]">
                  {watch.departureDate}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                <span className="text-[#94A3B8]">TARGET ${watch.targetPriceUsd}</span>
                <span className="font-bold text-sm text-white">NOW ${watch.currentPriceUsd}</span>
              </div>
            </div>
            {watch.alertReason ? (
              <p className="mt-1.5 font-mono text-xs font-medium text-[#34D399]">
                {watch.alertReason}
              </p>
            ) : (
              <p className="mt-1 font-mono text-[11px] text-[#94A3B8]">
                14d avg ${watch.averagePriceUsd} · Lowest seen ${watch.lowestSeenUsd}
              </p>
            )}
            {watch.lastEmailDelivery ? (
              <p className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                {watch.lastEmailDelivery.sent ? (
                  <>
                    <MailCheckIcon className="size-3.5 text-[#34D399]" />
                    <span className="text-[#34D399]">
                      Email sent to {watch.lastEmailDelivery.to} via Resend
                    </span>
                  </>
                ) : (
                  <>
                    <MailIcon className="size-3.5 text-[#FBBF24]" />
                    <span>
                      Alert email queued for {watch.lastEmailDelivery.to} (set RESEND_API_KEY)
                    </span>
                  </>
                )}
              </p>
            ) : watch.alertEmail ? (
              <p className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
                <MailIcon className="size-3.5 text-[#38BDF8]" />
                <span>Alerts → {watch.alertEmail}</span>
              </p>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
