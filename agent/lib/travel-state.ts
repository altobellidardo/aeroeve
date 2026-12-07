import { defineState } from "eve/context";
import type { PricePoint } from "./flight-provider";
import type { EmailDeliveryReceipt } from "./notifications";

export interface TravelerProfile {
  homeAirport: string;
  currency: string;
  prefersCheckedBag: boolean;
  maxStops: number;
  travelStyle: string;
  alertEmail?: string;
  notes: string[];
}

export interface PriceWatch {
  id: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  targetPriceUsd: number;
  currentPriceUsd: number;
  averagePriceUsd: number;
  lowestSeenUsd: number;
  alertTriggered: boolean;
  alertReason?: string;
  alertEmail?: string;
  lastEmailDelivery?: EmailDeliveryReceipt;
  lastCheckedAt: string;
  history: PricePoint[];
}

export interface LockedTrip {
  tripId: string;
  title: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  airline: string;
  flightNumber: string;
  flightPriceUsd: number;
  totalEstimatedBudgetUsd: number;
  itineraryMarkdown: string;
  icsCalendar: string;
  lockedAt: string;
}

export const travelerProfileState = defineState<TravelerProfile>(
  "aeroeve.travelerProfile",
  () => ({
    homeAirport: "EZE",
    currency: "USD",
    prefersCheckedBag: true,
    maxStops: 1,
    travelStyle: "balanced (local food, walkable neighborhoods, smart budget)",
    notes: [],
  }),
);

export const priceWatchesState = defineState<PriceWatch[]>("aeroeve.priceWatches", () => []);

export const lockedTripState = defineState<LockedTrip | null>("aeroeve.lockedTrip", () => null);

function formatIcsDate(isoDate: string): string {
  return isoDate.replaceAll("-", "");
}

function addOneDay(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function buildTripIcs(params: {
  tripId: string;
  title: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  airline: string;
  flightNumber: string;
  flightPriceUsd: number;
  summary: string;
}): string {
  const dtStamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const depStart = formatIcsDate(params.departureDate);
  const depEnd = formatIcsDate(addOneDay(params.departureDate));
  const safeSummary = params.summary.replace(/\r?\n/g, "\\n").slice(0, 450);

  const events = [
    [
      "BEGIN:VEVENT",
      `UID:${params.tripId}-outbound@aeroeve.app`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${depStart}`,
      `DTEND;VALUE=DATE:${depEnd}`,
      `SUMMARY:Flight ${params.origin} -> ${params.destination} (${params.airline} ${params.flightNumber})`,
      `DESCRIPTION:Locked with AeroEve ($${params.flightPriceUsd} USD). ${safeSummary}`,
      "END:VEVENT",
    ].join("\r\n"),
  ];

  if (params.returnDate) {
    const retStart = formatIcsDate(params.returnDate);
    const retEnd = formatIcsDate(addOneDay(params.returnDate));
    events.push(
      [
        "BEGIN:VEVENT",
        `UID:${params.tripId}-return@aeroeve.app`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART;VALUE=DATE:${retStart}`,
        `DTEND;VALUE=DATE:${retEnd}`,
        `SUMMARY:Return Flight ${params.destination} -> ${params.origin} (${params.airline})`,
        `DESCRIPTION:Return leg for ${params.title}.`,
        "END:VEVENT",
      ].join("\r\n"),
    );
  }

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AeroEve//Travel Planner & Flight Radar//EN",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");
}
