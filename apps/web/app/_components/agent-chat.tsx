"use client";

import { SessionNotActiveError, type MessagePart } from "eve/client";
import {
  activeTurn,
  activity,
  failure,
  interaction,
  interactions,
  turns,
  type Activity,
} from "eve/events";
import { useEveAgent } from "eve/react";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  BellRingIcon,
  BrainIcon,
  CompassIcon,
  PlaneIcon,
  PlusIcon,
  SquareIcon,
  TrendingDownIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
  ConversationTopFade,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputButton,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  usePromptInputAttachments,
} from "@/components/ai-elements/prompt-input";
import { Button } from "@/components/ui/button";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";
import { cn } from "@/lib/utils";
import { AgentMessage } from "./agent-message";
import { FlightWorkbench } from "./flight-workbench";
import { LocaleToggle, useLocale } from "./i18n";
import { CartoonAirplane, CartoonCloud } from "./sky-scene";
import { extractTripSnapshot } from "./travel-cards";
import { WEB_CHAT_AGENT } from "@/app/eve-agent";

const DEFAULT_AGENT_NAME = "AeroEve";
const AGENT_NAME = WEB_CHAT_AGENT ?? DEFAULT_AGENT_NAME;
const STARTER_ICONS = [PlaneIcon, BellRingIcon, TrendingDownIcon, CompassIcon] as const;

export function AgentChat({
  sessionId,
  sessionless = false,
  initialPrompt,
}: {
  readonly sessionId?: string;
  readonly sessionless?: boolean;
  readonly initialPrompt?: string;
}) {
  const { t } = useLocale();
  const [cancellationError, setCancellationError] = useState<string>();
  const [hasInputText, setHasInputText] = useState(false);
  const [mobilePane, setMobilePane] = useState<"chat" | "workbench">("chat");
  const hasSubmittedMessage = useRef(false);
  const hasSentInitialPrompt = useRef(false);
  const replaceSessionRoute = (nextSessionId: string) => {
    if (sessionId !== undefined) return;
    const pathname = `/s/${encodeURIComponent(nextSessionId)}`;
    if (window.location.pathname === pathname) return;
    History.prototype.replaceState.call(window.history, window.history.state, "", pathname);
  };
  const agent = useEveAgent({
    agent: WEB_CHAT_AGENT,
    prewarm: hasInputText,
    initialSession:
      sessionId === undefined
        ? undefined
        : {
            sessionId,
            streamIndex: 0,
          },
    resume: sessionId !== undefined,
    onSessionChange(session) {
      if (hasSubmittedMessage.current && session !== undefined) {
        replaceSessionRoute(session.sessionId);
      }
    },
  });

  const isBusy = agent.status === "busy";
  const turnOpen = activeTurn(agent.view) !== undefined;
  const isResuming = agent.status === "resuming";
  const isEmpty = agent.messages.length === 0;
  const lastMessage = agent.messages.at(-1);
  const isPendingAssistantShell =
    lastMessage?.role === "assistant" && lastMessage.parts.length === 0;
  const now = activity(agent.view);
  const showPendingThinking =
    isBusy &&
    now.kind !== "waiting-on-interaction" &&
    (lastMessage?.role !== "assistant" || isPendingAssistantShell);
  const failed =
    isBusy || isResuming ? undefined : failure(agent.view, turns(agent.view).at(-1)?.turnId);
  const turnFailure =
    failed?.code === "MODEL_CALL_FAILED"
      ? failed.hint !== undefined
        ? `${failed.message} ${failed.hint}`
        : "The model is temporarily unavailable. Please try again."
      : failed?.message;
  const errorMessage = cancellationError ?? agent.error?.message ?? turnFailure;
  const hasConversationContent = !isEmpty || errorMessage !== undefined || Boolean(initialPrompt);
  const showConversationLayout = isResuming || hasConversationContent;
  const activeSessionId = sessionId ?? agent.session?.sessionId;
  const sessionEnded =
    SessionNotActiveError.is(agent.error) && agent.error.code === "session_not_active";
  const canRespond = (interactionId: string) =>
    !isResuming && !sessionEnded && interaction(agent.view, interactionId)?.status === "open";
  const questionsFor = (callId: string) =>
    interactions(agent.view).filter(
      (input) => input.request.kind === "question" && input.call?.callId === callId,
    );
  const tripSnapshot = useMemo(() => extractTripSnapshot(agent.messages), [agent.messages]);

  const requestCancellation = () => {
    setCancellationError(undefined);
    void agent.cancel().catch((error: unknown) => {
      setCancellationError(toErrorMessage(error));
    });
  };

  const handleSubmit = async (message: PromptInputMessage) => {
    const text = message.text.trim();
    if ((text.length === 0 && message.files.length === 0) || isResuming) return;

    setHasInputText(false);
    setCancellationError(undefined);
    hasSubmittedMessage.current = true;
    if (agent.session !== undefined) replaceSessionRoute(agent.session.sessionId);
    const options = turnOpen ? { turnPolicy: "steer" as const } : undefined;

    if (message.files.length === 0) {
      await agent.send(text, options);
      return;
    }

    const parts: MessagePart[] = [];
    if (text.length > 0) {
      parts.push({ text, type: "text" });
    }
    for (const file of message.files) {
      parts.push({
        data: file.url,
        filename: file.filename,
        mediaType: file.mediaType,
        type: "file",
      });
    }

    await agent.send(parts, options);
  };

  useEffect(() => {
    const trimmed = initialPrompt?.trim();
    if (!trimmed || hasSentInitialPrompt.current || isResuming) return;
    hasSentInitialPrompt.current = true;
    hasSubmittedMessage.current = true;
    void agent.send(trimmed);
  }, [agent, initialPrompt, isResuming]);

  const composer = (
    <PromptInput
      className="border border-[#232C3B] bg-[#111620] focus-within:border-[#009BFF]"
      onSubmit={handleSubmit}
    >
      <PromptInputTextarea
        className="min-h-13 bg-transparent text-sm text-white placeholder:text-[#64748B]"
        disabled={isResuming}
        onChange={(event) => setHasInputText(event.currentTarget.value.trim().length > 0)}
        placeholder={t.chat.placeholder}
      />
      <ComposerAction
        canCancel={turnOpen}
        hasInputText={hasInputText}
        isResuming={isResuming}
        onCancel={requestCancellation}
      />
    </PromptInput>
  );

  return (
    <main className="flex h-dvh flex-col overflow-hidden bg-[#0B0E14] text-[#F8FAFC]">
      <ChatHeader
        canStartNewChat={activeSessionId !== undefined || showConversationLayout}
        disabled={isResuming || isBusy}
        onSimulateDrop={() => {
          void handleSubmit({
            files: [],
            text: t.chat.simulateDropPrompt,
          });
        }}
        showQuickDrop={showConversationLayout}
      />

      {showConversationLayout ? (
        <div className="flex min-h-0 flex-1 flex-col pt-14">
          {/* Mobile Pane Switcher */}
          <div className="grid grid-cols-2 border-b border-[#1E2633] bg-[#0B0E14] lg:hidden">
            <button
              className={cn(
                "h-10 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase",
                mobilePane === "chat"
                  ? "border-b-2 border-[#009BFF] bg-[#111620] text-white"
                  : "text-[#64748B]",
              )}
              onClick={() => setMobilePane("chat")}
              type="button"
            >
              {t.chat.coPilotTab}
            </button>
            <button
              className={cn(
                "h-10 border-l border-[#1E2633] font-mono text-[11px] font-semibold tracking-[0.06em] uppercase",
                mobilePane === "workbench"
                  ? "border-b-2 border-[#009BFF] bg-[#111620] text-white"
                  : "text-[#64748B]",
              )}
              onClick={() => setMobilePane("workbench")}
              type="button"
            >
              {t.chat.workbenchTab}
            </button>
          </div>

          <div className="grid min-h-0 flex-1 lg:grid-cols-12">
            {/* Left: Interactive Flight Control Workbench (5 cols on desktop) */}
            <FlightWorkbench
              className={cn(
                "lg:col-span-5 lg:flex",
                mobilePane === "workbench" ? "flex" : "hidden",
              )}
              disabled={isResuming || isBusy}
              onCommand={(prompt) => {
                setMobilePane("chat");
                void handleSubmit({ files: [], text: prompt });
              }}
              snapshot={tripSnapshot}
            />

            {/* Right: Co-Pilot Conversation Column (7 cols on desktop) */}
            <div
              className={cn(
                "relative min-h-0 min-w-0 flex-col lg:col-span-7 lg:flex",
                mobilePane === "chat" ? "flex" : "hidden",
              )}
            >
              <Conversation
                className="min-h-0 flex-1"
                initial={sessionId === undefined ? undefined : false}
                resize={activeSessionId === undefined ? "smooth" : "instant"}
                scrollRestorationKey={
                  isEmpty || activeSessionId === undefined
                    ? undefined
                    : `eve:web-chat-scroll:${activeSessionId}`
                }
              >
                <ConversationTopFade className="top-0" />
                <ConversationContent className="mx-auto w-full max-w-2xl gap-6 px-4 pt-6 pb-36 sm:px-6">
                  {agent.messages.map((message) =>
                    showPendingThinking &&
                    isPendingAssistantShell &&
                    message.id === lastMessage.id ? null : (
                      <AgentMessage
                        canRespond={canRespond}
                        key={message.id}
                        message={message}
                        questionsFor={questionsFor}
                        view={agent.view}
                        onAnswers={async (answers) => {
                          setCancellationError(undefined);
                          await agent.respond(answers).catch((cause: unknown) => {
                            setCancellationError(
                              cause instanceof Error
                                ? cause.message
                                : "Unable to submit the answer.",
                            );
                          });
                        }}
                      />
                    ),
                  )}
                  {showPendingThinking ? <PendingActivity activity={now} /> : null}
                  {errorMessage ? <ErrorMessage message={errorMessage} /> : null}
                </ConversationContent>
                <ConversationScrollButton />
              </Conversation>

              <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 bg-gradient-to-t from-[#0B0E14] via-[#0B0E14]/95 to-transparent pt-6 pb-5">
                <div className="pointer-events-auto mx-auto w-full max-w-2xl px-4 sm:px-6">
                  {composer}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Architectural Empty State */
        <div className="flex flex-1 flex-col overflow-y-auto pt-14">
          <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
            {/* Compact Sky Banner */}
            <div
              className="relative mb-6 overflow-hidden border border-[#232C3B] p-6 sm:p-8"
              style={{
                background:
                  "linear-gradient(135deg, #008AF0 0%, #24B0FF 55%, #84D7FF 100%)",
              }}
            >
              <div className="animate-cloud-slow pointer-events-none absolute -right-6 -bottom-5 w-40 opacity-90">
                <CartoonCloud className="w-full" />
              </div>
              <div className="animate-plane-cruise pointer-events-none absolute top-3 right-6 hidden w-36 sm:block">
                <CartoonAirplane className="w-full" />
              </div>
              <div className="relative z-10 max-w-md">
                <p className="inline-block border-2 border-[#0B0E14] bg-[#FFFDF7] px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0B0E14] uppercase">
                  {t.chat.badge}
                </p>
                <h1 className="mt-3 font-display text-4xl leading-none font-bold tracking-tight text-[#0B0E14] uppercase sm:text-5xl">
                  {t.chat.emptyTitle}
                </h1>
                <p className="mt-2 text-sm font-medium text-[#0B0E14]/85">
                  {t.chat.emptySubtitle}
                </p>
              </div>
            </div>

            {/* Composer */}
            <div className="w-full">{composer}</div>

            {/* 2x2 Architectural Starter Grid */}
            <div className="mt-6 grid w-full grid-cols-1 border-t border-l border-[#232C3B] sm:grid-cols-2">
              {t.chat.starters.map((item, idx) => {
                const Icon = STARTER_ICONS[idx] ?? PlaneIcon;
                return (
                  <button
                    className="group flex cursor-pointer flex-col justify-between border-r border-b border-[#232C3B] bg-[#111620] p-4 text-left transition-colors hover:bg-[#161E2C] disabled:opacity-50"
                    disabled={isResuming}
                    key={item.index}
                    onClick={() => void handleSubmit({ files: [], text: item.prompt })}
                    type="button"
                  >
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-[#38BDF8] uppercase">
                        {item.index}
                      </span>
                      <Icon className="size-4 text-[#94A3B8] transition-colors group-hover:text-white" />
                    </div>
                    <div className="mt-3">
                      <span className="flex items-center justify-between font-medium text-sm text-white">
                        <span>{item.title}</span>
                        <ArrowRightIcon className="size-3.5 text-[#64748B] transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
                      </span>
                      <span className="mt-1 block text-xs text-[#94A3B8]">{item.subtitle}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function ComposerAction({
  hasInputText,
  canCancel,
  isResuming,
  onCancel,
}: {
  readonly hasInputText: boolean;
  readonly canCancel: boolean;
  readonly isResuming: boolean;
  readonly onCancel: () => void;
}) {
  const attachments = usePromptInputAttachments();
  const canSubmit = hasInputText || attachments.files.length > 0;

  if (!canCancel || canSubmit) {
    return <PromptInputSubmit disabled={isResuming} />;
  }

  return (
    <PromptInputButton
      aria-label="Stop"
      className="absolute right-2.5 bottom-2.5"
      onClick={onCancel}
      variant="outline"
    >
      <SquareIcon className="size-3 fill-current" />
    </PromptInputButton>
  );
}

function ErrorMessage({ message }: { readonly message: string }) {
  return (
    <Message className="max-w-full" from="assistant">
      <MessageContent>
        <div
          className="flex w-full items-start gap-3 border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm"
          role="alert"
        >
          <AlertCircleIcon className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div>
            <p className="font-medium text-white">Request failed</p>
            <p className="mt-0.5 text-muted-foreground">{message}</p>
          </div>
        </div>
      </MessageContent>
    </Message>
  );
}

function ChatHeader({
  canStartNewChat,
  showQuickDrop,
  disabled,
  onSimulateDrop,
}: {
  readonly canStartNewChat: boolean;
  readonly showQuickDrop: boolean;
  readonly disabled: boolean;
  readonly onSimulateDrop: () => void;
}) {
  const { t } = useLocale();
  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-20 h-14 border-b border-[#1E2633] bg-[#0B0E14] text-white">
      <div className="relative mx-auto flex h-full w-full items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-auto flex items-center gap-3">
          <a
            className="font-display text-2xl font-bold tracking-[-0.02em] text-white uppercase transition-opacity hover:opacity-80"
            href="/"
          >
            {AGENT_NAME}
          </a>
          <span className="hidden border-l border-[#1E2633] pl-3 font-mono text-[11px] tracking-[0.06em] text-[#64748B] uppercase sm:inline">
            {t.nav.planner}
          </span>
        </div>
        <div className="pointer-events-auto flex items-center gap-2">
          <LocaleToggle />
          {showQuickDrop ? (
            <Button
              className="border-[#232C3B] bg-transparent text-xs text-[#CBD5E1] hover:border-white hover:bg-transparent hover:text-white lg:hidden"
              disabled={disabled}
              onClick={onSimulateDrop}
              size="sm"
              type="button"
              variant="outline"
            >
              <TrendingDownIcon className="size-3.5 text-emerald-400" />
              <span className="hidden sm:inline">{t.nav.simulateDrop}</span>
            </Button>
          ) : null}
          {canStartNewChat ? (
            <Button
              aria-label={t.nav.newTrip}
              className="border border-white bg-white text-xs font-semibold text-[#0B0E14] hover:bg-transparent hover:text-white"
              onClick={() => window.location.assign("/s")}
              size="sm"
              type="button"
            >
              <PlusIcon className="size-3.5" />
              <span className="hidden sm:inline">{t.nav.newTrip}</span>
            </Button>
          ) : null}
        </div>
      </div>
    </header>
  );
}

function PendingActivity({ activity }: { readonly activity: Activity }) {
  return (
    <Message aria-live="polite" from="assistant">
      <MessageContent>
        <Trace>
          <TraceLine status="running">
            <TraceIcon>
              <BrainIcon />
            </TraceIcon>
            <TraceTitle>{activityLabel(activity)}</TraceTitle>
          </TraceLine>
        </Trace>
      </MessageContent>
    </Message>
  );
}

function activityLabel(activity: Activity): string {
  switch (activity.kind) {
    case "calling":
      return activity.names.join(", ");
    case "waiting-on-tasks":
      return `Waiting on ${activity.tasks.map((task) => task.name).join(", ")}`;
    case "compacting":
      return "Compacting the conversation";
    default:
      return "Thinking";
  }
}

function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Unable to cancel the response.";
}
