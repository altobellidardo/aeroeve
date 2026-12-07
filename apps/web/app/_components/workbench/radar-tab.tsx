"use client";

import {
  BellRingIcon,
  ExternalLinkIcon,
  LuggageIcon,
  MailCheckIcon,
  MailIcon,
  PlaneIcon,
  TrendingDownIcon,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "../i18n";
import { formatDuration, type TripSnapshot } from "../travel-cards";

export function RadarTab({
  snapshot,
  disabled,
  onCommand,
}: {
  readonly snapshot: TripSnapshot;
  readonly disabled: boolean;
  readonly onCommand: (prompt: string) => void;
}) {
  const { locale, t } = useLocale();
  const [alertEmail, setAlertEmail] = useState("");
  const { latestSearch, watches } = snapshot;

  const handleSaveEmail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = alertEmail.trim();
    if (!email) return;
    onCommand(
      locale === "es"
        ? `Guarda ${email} como mi email para recibir alertas de bajada de vuelos por Resend y confirma mis rutas vigiladas.`
        : `Save ${email} as my alert email for Resend price-drop notifications and confirm my active flight watches.`,
    );
    setAlertEmail("");
  };

  return (
    <div className="space-y-4">
      {latestSearch ? (
        <div className="space-y-3 border border-[#232C3B] bg-[#111620] p-4">
          <div className="flex items-center justify-between border-b border-[#1E2633] pb-2.5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#38BDF8] uppercase">
              <PlaneIcon className="size-3.5" />
              {t.workbench.bestFares} · {latestSearch.origin} → {latestSearch.destination}
            </div>
            <span className="font-mono text-[11px] text-[#34D399] uppercase">
              {latestSearch.dealVerdict} ({latestSearch.savingsPercentVsAvg >= 0 ? "-" : "+"}
              {Math.abs(latestSearch.savingsPercentVsAvg)}% vs avg)
            </span>
          </div>

          <div className="space-y-2">
            {latestSearch.offers.slice(0, 4).map((offer, idx) => (
              <div
                className={cn(
                  "flex items-center justify-between border p-3",
                  idx === 0
                    ? "border-[#10B981]/50 bg-[#10B981]/[0.06]"
                    : "border-[#232C3B] bg-[#0B0E14]",
                )}
                key={offer.id}
              >
                <div className="min-w-0">
                  <p className="truncate font-medium text-sm text-white">
                    {offer.airline}{" "}
                    <span className="font-mono text-xs text-[#64748B]">{offer.flightNumber}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#94A3B8]">
                    {offer.departureTime}–{offer.arrivalTime} ·{" "}
                    {formatDuration(offer.durationMinutes)} ·{" "}
                    {offer.stops === 0 ? t.workbench.nonstop : `${offer.stops} ${t.workbench.stop}`}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <div className="text-right">
                    <p className="font-mono text-base font-bold text-white tabular-nums">
                      ${offer.totalWithBagUsd}
                    </p>
                    <p className="flex items-center justify-end gap-1 font-mono text-[10px] text-[#64748B]">
                      <LuggageIcon className="size-2.5" />${offer.basePriceUsd}
                    </p>
                  </div>
                  {offer.bookingUrl ? (
                    <a
                      className="inline-flex h-8 items-center gap-1 border border-[#2E3A4D] bg-[#111620] px-2.5 font-mono text-[10px] font-semibold text-[#38BDF8] uppercase hover:border-[#38BDF8] hover:text-white"
                      href={offer.bookingUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {t.workbench.book}
                      <ExternalLinkIcon className="size-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="border border-[#1E2633] bg-[#111620] p-4 text-xs text-[#94A3B8]">
          {t.workbench.noSearchYet}
        </div>
      )}

      <div className="space-y-3 border border-[#232C3B] bg-[#111620] p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-white uppercase">
            <BellRingIcon className="size-3.5 text-[#38BDF8]" />
            {t.workbench.radarTitle}
          </span>
          <button
            className="inline-flex cursor-pointer items-center gap-1 border border-[#2E3A4D] bg-[#0B0E14] px-2 py-1 font-mono text-[10px] font-semibold text-[#34D399] uppercase hover:border-[#34D399] disabled:opacity-40"
            disabled={disabled}
            onClick={() =>
              onCommand(
                locale === "es"
                  ? "Simula una bajada de precio del 22% en mis vuelos vigilados y envía el email de alerta por Resend si corresponde."
                  : "Simulate a 22% price drop on my watched flights and send the Resend alert email if triggered.",
              )
            }
            type="button"
          >
            <TrendingDownIcon className="size-3" />
            {t.nav.simulateDrop}
          </button>
        </div>

        {watches.length > 0 ? (
          <div className="space-y-2">
            {watches.map((w) => (
              <div
                className={cn(
                  "border p-3",
                  w.alertTriggered
                    ? "border-[#10B981]/50 bg-[#10B981]/[0.06]"
                    : "border-[#232C3B] bg-[#0B0E14]",
                )}
                key={w.id}
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-white">
                    {w.origin} → {w.destination}
                  </span>
                  <span className="tabular-nums">
                    <span className="text-[#94A3B8]">target ${w.targetPriceUsd} · </span>
                    <strong className={w.alertTriggered ? "text-[#34D399]" : "text-white"}>
                      ${w.currentPriceUsd}
                    </strong>
                  </span>
                </div>
                {w.lastEmailDelivery?.sent ? (
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-[#34D399]">
                    <MailCheckIcon className="size-3" />
                    {t.workbench.sentViaResend} {w.lastEmailDelivery.to}
                  </p>
                ) : w.alertEmail ? (
                  <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] text-[#94A3B8]">
                    <MailIcon className="size-3 text-[#38BDF8]" />
                    {t.workbench.alertsTo} {w.alertEmail}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#94A3B8]">{t.workbench.noWatchesYet}</p>
        )}

        <form className="flex border border-[#232C3B] bg-[#0B0E14]" onSubmit={handleSaveEmail}>
          <input
            aria-label={t.workbench.emailPlaceholder}
            autoCapitalize="none"
            autoCorrect="off"
            className="h-9 flex-1 bg-transparent px-3 font-mono text-xs text-white placeholder:text-[#64748B] focus:outline-none"
            enterKeyHint="done"
            onChange={(e) => setAlertEmail(e.target.value)}
            placeholder={t.workbench.emailPlaceholder}
            type="email"
            value={alertEmail}
          />
          <button
            className="cursor-pointer border-l border-[#232C3B] bg-[#162030] px-3 font-mono text-[10px] font-semibold text-[#7DD3FC] uppercase hover:bg-[#009BFF] hover:text-white disabled:opacity-40"
            disabled={disabled}
            type="submit"
          >
            {t.workbench.saveEmail}
          </button>
        </form>
      </div>
    </div>
  );
}
