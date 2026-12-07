import { defineTool } from "eve/tools";
import { z } from "zod";
import { searchFlights } from "../lib/flight-provider";
import { travelerProfileState } from "../lib/travel-state";

export default defineTool({
  description:
    "Search flights for a route (IATA codes like EZE, MAD, NRT, GIG, JFK), compute real total price including checked baggage, and analyze 14-day price history to detect if the fare is a steal, good deal, typical, or high.",
  inputSchema: z.object({
    origin: z.string().min(3).max(3).describe("3-letter IATA origin airport code, e.g. EZE"),
    destination: z.string().min(3).max(3).describe("3-letter IATA destination airport code, e.g. MAD"),
    departureDate: z.string().describe("Departure date in YYYY-MM-DD format"),
    returnDate: z.string().optional().describe("Optional return date in YYYY-MM-DD format"),
    maxStops: z.number().int().min(0).max(2).optional().describe("Maximum allowed stops (0 for direct only)"),
    includeCheckedBag: z.boolean().optional().describe("Include checked bag fee in real total price"),
  }),
  async execute(input) {
    const profile = travelerProfileState.get();
    const includeCheckedBag = input.includeCheckedBag ?? profile.prefersCheckedBag;
    const maxStops = input.maxStops ?? profile.maxStops;

    return await searchFlights({
      origin: input.origin,
      destination: input.destination,
      departureDate: input.departureDate,
      returnDate: input.returnDate,
      maxStops,
      includeCheckedBag,
    });
  },
});
