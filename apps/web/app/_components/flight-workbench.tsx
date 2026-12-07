"use client";

import { SearchIcon } from "lucide-react";
import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "./i18n";
import { CartoonAirplane, CartoonCloud } from "./sky-scene";
import type { TripSnapshot } from "./travel-cards";
import { BudgetTab, ItineraryTab, PassTab } from "./workbench/dossier-tabs";
import { RadarTab } from "./workbench/radar-tab";

type WorkbenchTab = "radar" | "itinerary" | "budget" | "pass";

export function FlightWorkbench({
  snapshot,
  disabled,
  onCommand,
  className,
}: {
  readonly snapshot: TripSnapshot;
  readonly disabled: boolean;
  readonly onCommand: (prompt: string) => void;
  readonly className?: string;
}) {
  const { locale, t } = useLocale();
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("radar");
  const [origin, setOrigin] = useState("EZE");
  const [destination, setDestination] = useState("MAD");
  const [departureDate, setDepartureDate] = useState("2027-05-14");
  const [budget, setBudget] = useState("1600");

  const { latestSearch, watches, latestBudget, lockedTrip, latestItinerary } = snapshot;

  const handleScan = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const o = origin.trim().toUpperCase() || "EZE";
    const d = destination.trim().toUpperCase() || "MAD";
    const dt = departureDate.trim() || "2027-05-14";
    const b = budget.trim();
    const prompt =
      locale === "es"
        ? `Busca vuelos de ${o} a ${d} saliendo el ${dt}${b ? ` con un presupuesto total de $${b} USD` : ""}. Revisa si es buen precio y resume las mejores opciones.`
        : `Search flights from ${o} to ${d} departing ${dt}${b ? ` with a total trip budget of $${b} USD` : ""}. Check if it's a good deal and summarize the best options.`;
    onCommand(prompt);
    setActiveTab("radar");
  };

  const tabs: { id: WorkbenchTab; label: string; badge?: string }[] = [
    {
      id: "radar",
      label: t.workbench.tabs.radar,
      badge: watches.length > 0 ? String(watches.length) : latestSearch ? "LIVE" : undefined,
    },
    { id: "itinerary", label: t.workbench.tabs.itinerary, badge: latestItinerary ? "OK" : undefined },
    {
      id: "budget",
      label: t.workbench.tabs.budget,
      badge: latestBudget ? `${latestBudget.utilizationPercent}%` : undefined,
    },
    { id: "pass", label: t.workbench.tabs.pass, badge: lockedTrip ? ".ICS" : undefined },
  ];

  return (
    <section
      className={cn(
        "flex h-full min-h-0 flex-col border-r border-[#1E2633] bg-[#0D1119]",
        className,
      )}
    >
      {/* Compact Sky-Blue Flight Strip */}
      <div
        className="relative overflow-hidden border-b border-[#1E2633] px-4 py-3"
        style={{
          background: "linear-gradient(135deg, #008AF0 0%, #24B0FF 60%, #7CD4FF 100%)",
        }}
      >
        <div className="animate-cloud-slow pointer-events-none absolute -right-4 -bottom-5 w-28 opacity-90">
          <CartoonCloud className="w-full" />
        </div>
        <div className="animate-plane-cruise pointer-events-none absolute top-1.5 right-6 w-20 opacity-95">
          <CartoonAirplane className="w-full" />
        </div>
        <div className="relative z-10 flex items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.08em] text-[#0B0E14]/80 uppercase">
              {t.workbench.eyebrow}
            </p>
            <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-[#0B0E14] uppercase">
              {latestSearch
                ? `${latestSearch.origin} → ${latestSearch.destination} · $${latestSearch.bestPriceUsd}`
                : t.workbench.defaultTitle}
            </h2>
          </div>
          {latestSearch ? (
            <span className="border-2 border-[#0B0E14] bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#7DD3FC] uppercase">
              {latestSearch.provider === "aviasales-live" ? "AVIASALES LIVE" : "RADAR"}
            </span>
          ) : null}
        </div>
      </div>

      {/* Quick Structured Route Scanner */}
      <form
        className="grid grid-cols-12 border-b border-[#1E2633] bg-[#111620]"
        onSubmit={handleScan}
      >
        <input
          aria-label="Origin IATA"
          autoCapitalize="characters"
          autoCorrect="off"
          className="col-span-2 h-10 border-r border-[#1E2633] bg-transparent px-2.5 font-mono text-xs font-semibold text-white uppercase placeholder:text-[#64748B] focus:bg-[#161E2C] focus:outline-none"
          maxLength={3}
          onChange={(e) => setOrigin(e.target.value)}
          placeholder="EZE"
          value={origin}
        />
        <input
          aria-label="Destination IATA"
          autoCapitalize="characters"
          autoCorrect="off"
          className="col-span-2 h-10 border-r border-[#1E2633] bg-transparent px-2.5 font-mono text-xs font-semibold text-white uppercase placeholder:text-[#64748B] focus:bg-[#161E2C] focus:outline-none"
          maxLength={3}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="MAD"
          value={destination}
        />
        <input
          aria-label="Departure date"
          className="col-span-3 h-10 border-r border-[#1E2633] bg-transparent px-2 font-mono text-[11px] text-[#CBD5E1] focus:bg-[#161E2C] focus:outline-none"
          onChange={(e) => setDepartureDate(e.target.value)}
          type="date"
          value={departureDate}
        />
        <input
          aria-label="Budget USD"
          className="col-span-2 h-10 border-r border-[#1E2633] bg-transparent px-2 font-mono text-xs text-white placeholder:text-[#64748B] focus:bg-[#161E2C] focus:outline-none"
          inputMode="numeric"
          onChange={(e) => setBudget(e.target.value)}
          placeholder="$1600"
          type="number"
          value={budget}
        />
        <button
          className="col-span-3 inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 bg-[#009BFF] px-2 font-mono text-[11px] font-semibold text-white uppercase transition-colors hover:bg-[#007FD4] disabled:opacity-50"
          disabled={disabled}
          type="submit"
        >
          <SearchIcon className="size-3.5" />
          <span>{t.workbench.scan}</span>
        </button>
      </form>

      {/* Architectural 4-Tab Bar */}
      <div className="grid grid-cols-4 border-b border-[#1E2633] bg-[#0B0E14]">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              className={cn(
                "flex h-10 cursor-pointer items-center justify-center gap-1.5 border-r border-[#1E2633] font-mono text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors last:border-r-0",
                isActive
                  ? "border-b-2 border-b-[#009BFF] bg-[#111620] text-white"
                  : "text-[#64748B] hover:text-[#CBD5E1]",
              )}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              type="button"
            >
              <span>{tab.label}</span>
              {tab.badge ? (
                <span className="bg-[#182334] px-1.5 py-0.5 text-[9px] text-[#7DD3FC]">
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4">
        {activeTab === "radar" ? (
          <RadarTab disabled={disabled} onCommand={onCommand} snapshot={snapshot} />
        ) : null}
        {activeTab === "itinerary" ? (
          <ItineraryTab
            destination={destination}
            disabled={disabled}
            itinerary={latestItinerary}
            onCommand={onCommand}
          />
        ) : null}
        {activeTab === "budget" ? (
          <BudgetTab
            budget={budget}
            disabled={disabled}
            latestBudget={latestBudget}
            onCommand={onCommand}
          />
        ) : null}
        {activeTab === "pass" ? <PassTab lockedTrip={lockedTrip} /> : null}
      </div>
    </section>
  );
}
