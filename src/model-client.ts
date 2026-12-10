// A small client for a model endpoint that speaks the Messages API format. It's already built:
// you built one like it in "Hello, model". Use it; you don't need to change it.
//
//   POST {baseUrl}/v1/messages
//   headers: x-api-key, anthropic-version: 2023-06-01, content-type: application/json
//   body:    { model, max_tokens, system?, messages: [{ role, content }, ...] }

export const API_VERSION = "2023-06-01";
export const DEFAULT_MODEL = "claude-haiku-5-5";
export const DEFAULT_MAX_TOKENS = 512;
export const DEFAULT_TIMEOUT_MS = 30_000;

export interface ModelOptions {
  /** Where the endpoint lives, for example the fake model's `server.url`. */
  baseUrl: string;
  apiKey: string;
  model?: string;
  maxTokens?: number;
  timeoutMs?: number;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface ModelRequest {
  system?: string;
  messages: Message[];
}

export interface Usage {
  inputTokens: number;
  outputTokens: number;
}

export interface ModelReply {
  text: string;
  stopReason: string;
  usage: Usage;
}

export type ModelErrorKind =
  "invalid_input" | "auth" | "bad_request" | "rate_limit" | "server" | "timeout";

export class ModelError extends Error {
  readonly kind: ModelErrorKind;
  readonly status?: number;
  constructor(kind: ModelErrorKind, message: string, status?: number) {
    super(message);
    this.name = "ModelError";
    this.kind = kind;
    this.status = status;
  }
}

const isTimeout = (err: unknown) =>
  err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");

function kindFor(status: number): ModelErrorKind {
  if (status === 401 || status === 403) return "auth";
  if (status === 429) return "rate_limit";
  if (status >= 500) return "server";
  return "bad_request";
}

/** Sends one request and returns the reply's text, stop reason and token usage. */
export async function sendMessages(
  request: ModelRequest,
  options: ModelOptions,
): Promise<ModelReply> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const body: Record<string, unknown> = {
    model: options.model ?? DEFAULT_MODEL,
    max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
    messages: request.messages,
  };
  if (request.system !== undefined) body.system = request.system;

  let response: Response;
  let json: unknown;
  try {
    response = await fetch(`${options.baseUrl.replace(/\/+$/, "")}/v1/messages`, {
      method: "POST",
      headers: {
        "x-api-key": options.apiKey,
        "anthropic-version": API_VERSION,
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    json = await response.json().catch(() => undefined);
  } catch (err) {
    if (isTimeout(err)) throw new ModelError("timeout", `No reply within ${timeoutMs} ms.`);
    throw new ModelError("server", "Couldn't reach the model endpoint.");
  }

  if (!response.ok) {
    const detail = (json as { error?: { message?: unknown } } | undefined)?.error?.message;
    const message =
      typeof detail === "string" ? detail : `The endpoint answered ${response.status}.`;
    throw new ModelError(kindFor(response.status), message, response.status);
  }

  const reply = json as {
    content?: Array<{ type?: string; text?: unknown }>;
    stop_reason?: string;
    usage?: { input_tokens?: number; output_tokens?: number };
  };
  if (!Array.isArray(reply?.content))
    throw new ModelError("server", "The reply had no content.", response.status);
  return {
    text: reply.content
      .filter((b) => b?.type === "text" && typeof b.text === "string")
      .map((b) => b.text as string)
      .join(""),
    stopReason: reply.stop_reason ?? "end_turn",
    usage: {
      inputTokens: reply.usage?.input_tokens ?? 0,
      outputTokens: reply.usage?.output_tokens ?? 0,
    },
  };
}
