// Build a few-shot prompt: a few labelled examples, then the ticket to classify.
import { LABELS, type LabelledTicket } from "./labels.ts";
import type { ModelRequest } from "./model-client.ts";

export const SYSTEM_PROMPT = `You route customer support tickets. Answer with exactly one label and nothing else: ${LABELS.join(", ")}.`;

/**
 * Picks balanced examples from `pool`: for each label in LABELS order, the first `perLabel` usable
 * examples in pool order. Not usable: an unknown label, blank text, or text that repeats an example
 * already picked (ignoring case and surrounding spaces). The result is interleaved: the first
 * example of each label (in LABELS order), then the second of each, and so on.
 * Throws a RangeError when perLabel is less than 1.
 */
export function selectExamples(pool: LabelledTicket[], perLabel: number): LabelledTicket[] {
  // TODO
  void pool;
  void perLabel;
  throw new Error("selectExamples isn't built yet");
}

/**
 * The request for one ticket: SYSTEM_PROMPT, then for each example a user message (the example's
 * text wrapped by wrapTicket) and an assistant message (its label), then the ticket itself as the
 * last user message.
 */
export function buildPrompt(ticket: string, examples: LabelledTicket[]): ModelRequest {
  // TODO
  void ticket;
  void examples;
  throw new Error("buildPrompt isn't built yet");
}

/**
 * "<ticket>\n" + the trimmed text + "\n</ticket>", with every "<" in the text written as "&lt;" and
 * every ">" as "&gt;", so a ticket can't close the tag early.
 */
export function wrapTicket(text: string): string {
  // TODO
  void text;
  throw new Error("wrapTicket isn't built yet");
}
