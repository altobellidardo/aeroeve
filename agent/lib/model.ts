import { createOpenAICompatible } from "@ai-sdk/openai-compatible";

const openrouter = createOpenAICompatible({
  name: "openrouter",
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  headers: {
    "HTTP-Referer": "https://eve.dev/challenge",
    "X-Title": "AeroEve",
  },
  includeUsage: true,
});

export function getOpenRouterModel() {
  const modelId = process.env.OPENROUTER_MODEL?.trim() || "openrouter/free";
  return openrouter(modelId);
}
