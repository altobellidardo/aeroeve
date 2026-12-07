import { defineTool } from "eve/tools";
import { z } from "zod";

export default defineTool({
  description:
    "Deterministically calculate and audit a trip's full budget (flight + baggage + lodging + daily food/transport/activities + 10% safety buffer) against the traveler's total budget.",
  inputSchema: z.object({
    destination: z.string(),
    nights: z.number().int().min(1).max(60),
    totalBudgetUsd: z.number().positive(),
    flightTotalUsd: z.number().nonnegative(),
    nightlyLodgingUsd: z.number().nonnegative(),
    dailyFoodAndTransitUsd: z.number().nonnegative(),
    activitiesTotalUsd: z.number().nonnegative().default(0),
    bufferPercent: z.number().min(0).max(30).default(10),
  }),
  async execute(input) {
    const lodgingTotalUsd = Math.round(input.nights * input.nightlyLodgingUsd);
    const days = input.nights + 1;
    const dailyTotalUsd = Math.round(days * input.dailyFoodAndTransitUsd);
    const activitiesTotalUsd = Math.round(input.activitiesTotalUsd);
    const subtotalUsd =
      Math.round(input.flightTotalUsd) + lodgingTotalUsd + dailyTotalUsd + activitiesTotalUsd;
    const bufferUsd = Math.round(subtotalUsd * (input.bufferPercent / 100));
    const estimatedTotalUsd = subtotalUsd + bufferUsd;
    const deltaUsd = Math.round(input.totalBudgetUsd - estimatedTotalUsd);
    const withinBudget = deltaUsd >= 0;

    return {
      destination: input.destination,
      nights: input.nights,
      totalBudgetUsd: Math.round(input.totalBudgetUsd),
      breakdown: {
        flightUsd: Math.round(input.flightTotalUsd),
        lodgingUsd: lodgingTotalUsd,
        dailyFoodAndTransitUsd: dailyTotalUsd,
        activitiesUsd: activitiesTotalUsd,
        bufferUsd,
      },
      estimatedTotalUsd,
      deltaUsd,
      withinBudget,
      utilizationPercent: Math.round((estimatedTotalUsd / input.totalBudgetUsd) * 100),
      verdict: withinBudget
        ? `Under budget by $${deltaUsd} USD`
        : `Over budget by $${Math.abs(deltaUsd)} USD — consider adjusting lodging or waiting for a cheaper flight`,
    };
  },
});
