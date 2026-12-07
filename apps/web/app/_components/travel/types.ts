import type { EveMessage } from "eve/react";

export interface FlightOffer {
  id: string;
  airline: string;
  flightNumber: string;
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  departureTime: string;
  arrivalTime: string;
  durationMinutes: number;
  stops: number;
  layoverAirport?: string;
  basePriceUsd: number;
  checkedBagFeeUsd: number;
  totalWithBagUsd: number;
  provider: string;
  seatsLeft: number;
  bookingUrl?: string;
}

export interface PricePoint {
  date: string;
  priceUsd: number;
}

export interface FlightSearchOutput {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  provider: string;
  offers: FlightOffer[];
  bestPriceUsd: number;
  averagePriceUsd: number;
  lowestHistoricalUsd: number;
  savingsPercentVsAvg: number;
  dealVerdict: "steal" | "good" | "typical" | "high";
  recommendation: "buy_now" | "watch_closely" | "wait";
  priceHistory: PricePoint[];
}

export interface EmailDeliveryReceipt {
  sent: boolean;
  mode: "resend" | "preview";
  to: string;
  id?: string;
  error?: string;
  sentAt: string;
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
  history: PricePoint[];
}

export interface PriceWatchOutput {
  action: string;
  watches?: PriceWatch[];
  alertsCount?: number;
}

export interface BudgetAuditOutput {
  destination: string;
  nights: number;
  totalBudgetUsd: number;
  breakdown: {
    flightUsd: number;
    lodgingUsd: number;
    dailyFoodAndTransitUsd: number;
    activitiesUsd: number;
    bufferUsd: number;
  };
  estimatedTotalUsd: number;
  deltaUsd: number;
  withinBudget: boolean;
  utilizationPercent: number;
  verdict: string;
}

export interface LockedTripOutput {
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

export interface TripSnapshot {
  latestSearch?: FlightSearchOutput;
  watches: PriceWatch[];
  latestBudget?: BudgetAuditOutput;
  lockedTrip?: LockedTripOutput;
  latestItinerary?: string;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function extractTripSnapshot(messages: readonly EveMessage[]): TripSnapshot {
  const snapshot: TripSnapshot = { watches: [] };
  for (const message of messages) {
    for (const part of message.parts) {
      if (part.type !== "tool") continue;
      if (part.name === "itinerary_architect" && typeof part.output === "string" && part.output.trim()) {
        snapshot.latestItinerary = part.output;
        continue;
      }
      if (!isRecord(part.output)) continue;
      if (part.name === "search_flights" && Array.isArray(part.output.offers)) {
        snapshot.latestSearch = part.output as unknown as FlightSearchOutput;
      } else if (part.name === "manage_price_watch" && Array.isArray(part.output.watches)) {
        snapshot.watches = part.output.watches as PriceWatch[];
      } else if (part.name === "audit_trip_budget" && isRecord(part.output.breakdown)) {
        snapshot.latestBudget = part.output as unknown as BudgetAuditOutput;
      } else if (part.name === "lock_flight_and_export" && typeof part.output.icsCalendar === "string") {
        snapshot.lockedTrip = part.output as unknown as LockedTripOutput;
        if (typeof part.output.itineraryMarkdown === "string" && part.output.itineraryMarkdown.trim()) {
          snapshot.latestItinerary = part.output.itineraryMarkdown;
        }
      }
    }
  }
  return snapshot;
}
