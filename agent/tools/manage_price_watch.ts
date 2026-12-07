import { defineTool } from "eve/tools";
import { z } from "zod";
import { searchFlights } from "../lib/flight-provider";
import { sendFlightAlertEmail, type EmailDeliveryReceipt } from "../lib/notifications";
import { priceWatchesState, travelerProfileState, type PriceWatch } from "../lib/travel-state";

export default defineTool({
  description:
    "Create, list, refresh, remove, or simulate a price drop on watched flight routes. Tracks historical lowest prices in durable session state and automatically sends a Resend email alert when fares drop below target or >10% below average.",
  inputSchema: z.object({
    action: z.enum(["add", "list", "check_all", "simulate_drop", "remove"]),
    watchId: z.string().optional().describe("Optional watch ID when removing or simulating drop"),
    origin: z.string().min(3).max(3).optional().describe("3-letter IATA origin code"),
    destination: z.string().min(3).max(3).optional().describe("3-letter IATA destination code"),
    departureDate: z.string().optional().describe("Departure date YYYY-MM-DD"),
    returnDate: z.string().optional().describe("Return date YYYY-MM-DD"),
    targetPriceUsd: z.number().positive().optional().describe("Target price threshold in USD"),
    alertEmail: z
      .string()
      .email()
      .optional()
      .describe("Email address to receive Resend price-drop alerts"),
    dropPercent: z
      .number()
      .min(5)
      .max(40)
      .optional()
      .describe("Simulated price drop percentage for demos (default 22)"),
  }),
  async execute(input) {
    if (input.alertEmail) {
      travelerProfileState.update((prev) => ({ ...prev, alertEmail: input.alertEmail }));
    }

    const profile = travelerProfileState.get();
    const resolvedEmail = input.alertEmail ?? profile.alertEmail;
    const current = priceWatchesState.get();

    if (input.action === "list") {
      return {
        action: "list",
        watches: current,
        alertsCount: current.filter((w) => w.alertTriggered).length,
        configuredAlertEmail: resolvedEmail ?? null,
        needsEmailSetup: !resolvedEmail,
      };
    }

    if (input.action === "remove") {
      const next = current.filter((w) => w.id !== input.watchId);
      priceWatchesState.update(() => next);
      return { action: "remove", removedId: input.watchId ?? null, watches: next };
    }

    if (input.action === "add") {
      const origin = (input.origin ?? profile.homeAirport).toUpperCase();
      const destination = (input.destination ?? "MAD").toUpperCase();
      const departureDate = input.departureDate ?? "2027-05-14";
      const search = await searchFlights({
        origin,
        destination,
        departureDate,
        returnDate: input.returnDate,
        maxStops: profile.maxStops,
        includeCheckedBag: profile.prefersCheckedBag,
      });

      const targetPriceUsd = Math.round(input.targetPriceUsd ?? search.averagePriceUsd * 0.88);
      const alertTriggered =
        search.bestPriceUsd <= targetPriceUsd || search.savingsPercentVsAvg >= 12;
      const alertReason = alertTriggered
        ? search.bestPriceUsd <= targetPriceUsd
          ? `Below target ($${search.bestPriceUsd} <= $${targetPriceUsd})`
          : `${search.savingsPercentVsAvg}% below 14-day average`
        : undefined;

      let lastEmailDelivery: EmailDeliveryReceipt | undefined;
      if (alertTriggered && resolvedEmail && alertReason) {
        lastEmailDelivery = await sendFlightAlertEmail({
          to: resolvedEmail,
          origin,
          destination,
          departureDate,
          returnDate: input.returnDate,
          currentPriceUsd: search.bestPriceUsd,
          targetPriceUsd,
          averagePriceUsd: search.averagePriceUsd,
          alertReason,
        });
      }

      const watch: PriceWatch = {
        id: `watch-${origin.toLowerCase()}-${destination.toLowerCase()}-${Date.now().toString(36)}`,
        origin,
        destination,
        departureDate,
        returnDate: input.returnDate,
        targetPriceUsd,
        currentPriceUsd: search.bestPriceUsd,
        averagePriceUsd: search.averagePriceUsd,
        lowestSeenUsd: Math.min(search.bestPriceUsd, search.lowestHistoricalUsd),
        alertTriggered,
        alertReason,
        alertEmail: resolvedEmail,
        lastEmailDelivery,
        lastCheckedAt: new Date().toISOString(),
        history: search.priceHistory,
      };

      const next = [...current, watch];
      priceWatchesState.update(() => next);
      return {
        action: "add",
        createdWatch: watch,
        watches: next,
        alertsCount: next.filter((w) => w.alertTriggered).length,
        configuredAlertEmail: resolvedEmail ?? null,
        needsEmailSetup: !resolvedEmail,
        emailDeliveries: lastEmailDelivery ? [lastEmailDelivery] : [],
      };
    }

    // check_all or simulate_drop
    const isDrop = input.action === "simulate_drop";
    const dropPercent = input.dropPercent ?? 22;
    const emailDeliveries: EmailDeliveryReceipt[] = [];

    if (current.length === 0) {
      const seededOrigin = (input.origin ?? profile.homeAirport).toUpperCase();
      const seededDest = (input.destination ?? "MAD").toUpperCase();
      const seededDate = input.departureDate ?? "2027-05-14";
      const seededReturn = input.returnDate ?? "2027-05-20";
      const search = await searchFlights({
        origin: seededOrigin,
        destination: seededDest,
        departureDate: seededDate,
        returnDate: seededReturn,
        maxStops: profile.maxStops,
        includeCheckedBag: profile.prefersCheckedBag,
        simulateDropPercent: isDrop ? dropPercent : 0,
      });

      const targetPriceUsd = Math.round(search.averagePriceUsd * 0.88);
      const alertTriggered =
        search.bestPriceUsd <= targetPriceUsd || search.savingsPercentVsAvg >= 12;
      const alertReason = alertTriggered
        ? `Price dropped ${search.savingsPercentVsAvg}% below average ($${search.bestPriceUsd} vs $${search.averagePriceUsd} avg)`
        : undefined;

      let lastEmailDelivery: EmailDeliveryReceipt | undefined;
      if (alertTriggered && resolvedEmail && alertReason) {
        lastEmailDelivery = await sendFlightAlertEmail({
          to: resolvedEmail,
          origin: seededOrigin,
          destination: seededDest,
          departureDate: seededDate,
          returnDate: seededReturn,
          currentPriceUsd: search.bestPriceUsd,
          targetPriceUsd,
          averagePriceUsd: search.averagePriceUsd,
          alertReason,
        });
        emailDeliveries.push(lastEmailDelivery);
      }

      const created: PriceWatch = {
        id: `watch-${seededOrigin.toLowerCase()}-${seededDest.toLowerCase()}-demo`,
        origin: seededOrigin,
        destination: seededDest,
        departureDate: seededDate,
        returnDate: seededReturn,
        targetPriceUsd,
        currentPriceUsd: search.bestPriceUsd,
        averagePriceUsd: search.averagePriceUsd,
        lowestSeenUsd: search.bestPriceUsd,
        alertTriggered,
        alertReason,
        alertEmail: resolvedEmail,
        lastEmailDelivery,
        lastCheckedAt: new Date().toISOString(),
        history: search.priceHistory,
      };
      priceWatchesState.update(() => [created]);
      return {
        action: input.action,
        watches: [created],
        alertsCount: alertTriggered ? 1 : 0,
        triggeredDeals: alertTriggered ? [created] : [],
        configuredAlertEmail: resolvedEmail ?? null,
        needsEmailSetup: !resolvedEmail,
        emailDeliveries,
      };
    }

    const updated: PriceWatch[] = [];
    for (const watch of current) {
      const shouldDrop = isDrop && (!input.watchId || input.watchId === watch.id);
      const search = await searchFlights({
        origin: watch.origin,
        destination: watch.destination,
        departureDate: watch.departureDate,
        returnDate: watch.returnDate,
        maxStops: profile.maxStops,
        includeCheckedBag: profile.prefersCheckedBag,
        simulateDropPercent: shouldDrop ? dropPercent : 0,
      });

      const alertTriggered =
        search.bestPriceUsd <= watch.targetPriceUsd || search.savingsPercentVsAvg >= 12;
      const alertReason = alertTriggered
        ? search.bestPriceUsd <= watch.targetPriceUsd
          ? `Hit target: $${search.bestPriceUsd} <= $${watch.targetPriceUsd} (-${search.savingsPercentVsAvg}% vs avg)`
          : `Dropped ${search.savingsPercentVsAvg}% below 14-day average`
        : undefined;

      const watchEmail = resolvedEmail ?? watch.alertEmail;
      let lastEmailDelivery = watch.lastEmailDelivery;
      if (alertTriggered && watchEmail && alertReason) {
        lastEmailDelivery = await sendFlightAlertEmail({
          to: watchEmail,
          origin: watch.origin,
          destination: watch.destination,
          departureDate: watch.departureDate,
          returnDate: watch.returnDate,
          currentPriceUsd: search.bestPriceUsd,
          targetPriceUsd: watch.targetPriceUsd,
          averagePriceUsd: search.averagePriceUsd,
          alertReason,
        });
        emailDeliveries.push(lastEmailDelivery);
      }

      updated.push({
        ...watch,
        currentPriceUsd: search.bestPriceUsd,
        averagePriceUsd: search.averagePriceUsd,
        lowestSeenUsd: Math.min(watch.lowestSeenUsd, search.bestPriceUsd),
        alertTriggered,
        alertReason,
        alertEmail: watchEmail,
        lastEmailDelivery,
        lastCheckedAt: new Date().toISOString(),
        history: search.priceHistory,
      });
    }

    priceWatchesState.update(() => updated);
    const triggeredDeals = updated.filter((w) => w.alertTriggered);
    return {
      action: input.action,
      watches: updated,
      alertsCount: triggeredDeals.length,
      triggeredDeals,
      configuredAlertEmail: resolvedEmail ?? null,
      needsEmailSetup: !resolvedEmail,
      emailDeliveries,
    };
  },
});
