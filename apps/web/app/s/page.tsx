import { AgentChat } from "@/app/_components/agent-chat";

export default async function NewSessionPage({
  searchParams,
}: {
  readonly searchParams: Promise<{ readonly prompt?: string }>;
}) {
  const { prompt } = await searchParams;
  return <AgentChat initialPrompt={prompt} sessionless />;
}
