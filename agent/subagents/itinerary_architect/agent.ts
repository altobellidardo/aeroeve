import { defineAgent } from "eve";
import { getOpenRouterModel } from "../../lib/model";

export default defineAgent({
  description:
    "Specialist travel itinerary architect. Call this subagent to design realistic, geographically clustered day-by-day itineraries with local dining, transit tips, rainy-day backups, and realistic daily cost estimates.",
  model: getOpenRouterModel(),
  modelContextWindowTokens: 128_000,
});
