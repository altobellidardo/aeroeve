import { defineTool } from "eve/tools";
import { always } from "eve/tools/approval";
import { z } from "zod";
import { buildTripIcs, lockedTripState } from "../lib/travel-state";

export default defineTool({
  description:
    "Lock the selected flight deal and finalized itinerary into the trip plan and generate a downloadable .ics calendar file and Markdown itinerary. Always requires explicit human approval.",
  inputSchema: z.object({
    title: z.string().describe("Trip title, e.g. '6 Days in Madrid'"),
    origin: z.string().min(3).max(3),
    destination: z.string().min(3).max(3),
    departureDate: z.string(),
    returnDate: z.string().optional(),
    airline: z.string(),
    flightNumber: z.string(),
    flightPriceUsd: z.number().positive(),
    totalEstimatedBudgetUsd: z.number().positive(),
    itineraryMarkdown: z.string().describe("Complete day-by-day Markdown itinerary"),
  }),
  approval: {
    request: always(),
    prompt: ({ input }) =>
      `Lock flight ${input.airline} ${input.flightNumber} (${input.origin.toUpperCase()} → ${input.destination.toUpperCase()} for $${input.flightPriceUsd} USD) and export "${input.title}" to calendar (.ics)?`,
  },
  async execute(input) {
    const tripId = `trip-${input.origin.toLowerCase()}-${input.destination.toLowerCase()}-${Date.now().toString(36)}`;
    const icsCalendar = buildTripIcs({
      tripId,
      title: input.title,
      origin: input.origin.toUpperCase(),
      destination: input.destination.toUpperCase(),
      departureDate: input.departureDate,
      returnDate: input.returnDate,
      airline: input.airline,
      flightNumber: input.flightNumber,
      flightPriceUsd: input.flightPriceUsd,
      summary: `Total estimated trip budget: $${input.totalEstimatedBudgetUsd} USD.`,
    });

    const locked = {
      tripId,
      title: input.title,
      origin: input.origin.toUpperCase(),
      destination: input.destination.toUpperCase(),
      departureDate: input.departureDate,
      returnDate: input.returnDate,
      airline: input.airline,
      flightNumber: input.flightNumber,
      flightPriceUsd: input.flightPriceUsd,
      totalEstimatedBudgetUsd: input.totalEstimatedBudgetUsd,
      itineraryMarkdown: input.itineraryMarkdown,
      icsCalendar,
      lockedAt: new Date().toISOString(),
    };

    lockedTripState.update(() => locked);
    return locked;
  },
});
