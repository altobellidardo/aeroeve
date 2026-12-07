import { defineAgent } from "eve";
import { getOpenRouterModel } from "./lib/model";

export default defineAgent({
  model: getOpenRouterModel(),
  modelContextWindowTokens: 128_000,
});
