"use client";

import { FlightSearchCard, PriceWatchCard } from "./travel/flight-cards";
import { BudgetAuditCard, LockedTripCard } from "./travel/trip-cards";
import {
  isRecord,
  type BudgetAuditOutput,
  type FlightSearchOutput,
  type LockedTripOutput,
  type PriceWatchOutput,
} from "./travel/types";

export { downloadTextFile, extractTripSnapshot, formatDuration } from "./travel/types";
export type { TripSnapshot } from "./travel/types";

export function TravelToolCard({
  name,
  output,
}: {
  readonly name: string;
  readonly output: unknown;
}) {
  if (!isRecord(output)) return null;

  if (name === "search_flights" && Array.isArray(output.offers)) {
    return <FlightSearchCard data={output as unknown as FlightSearchOutput} />;
  }

  if (name === "manage_price_watch" && Array.isArray(output.watches)) {
    return <PriceWatchCard data={output as unknown as PriceWatchOutput} />;
  }

  if (name === "audit_trip_budget" && isRecord(output.breakdown)) {
    return <BudgetAuditCard data={output as unknown as BudgetAuditOutput} />;
  }

  if (name === "lock_flight_and_export" && typeof output.icsCalendar === "string") {
    return <LockedTripCard data={output as unknown as LockedTripOutput} />;
  }

  return null;
}
