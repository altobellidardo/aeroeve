import { defineTool } from "eve/tools";
import { z } from "zod";
import { travelerProfileState } from "../lib/travel-state";

export default defineTool({
  description:
    "Read or update the traveler's persistent preferences (home airport, baggage preference, max stops, travel style, alertEmail for Resend flight price alerts, and notes).",
  inputSchema: z.object({
    action: z.enum(["get", "update"]),
    homeAirport: z.string().min(3).max(3).optional(),
    prefersCheckedBag: z.boolean().optional(),
    maxStops: z.number().int().min(0).max(2).optional(),
    travelStyle: z.string().optional(),
    alertEmail: z.string().email().optional().describe("Email address to receive Resend flight price-drop alerts"),
    addNote: z.string().optional(),
  }),
  async execute(input) {
    if (input.action === "get") {
      return travelerProfileState.get();
    }

    travelerProfileState.update((prev) => ({
      homeAirport: input.homeAirport ? input.homeAirport.toUpperCase() : prev.homeAirport,
      currency: prev.currency,
      prefersCheckedBag: input.prefersCheckedBag ?? prev.prefersCheckedBag,
      maxStops: input.maxStops ?? prev.maxStops,
      travelStyle: input.travelStyle ?? prev.travelStyle,
      alertEmail: input.alertEmail ?? prev.alertEmail,
      notes: input.addNote ? [...prev.notes, input.addNote] : prev.notes,
    }));

    return travelerProfileState.get();
  },
});
