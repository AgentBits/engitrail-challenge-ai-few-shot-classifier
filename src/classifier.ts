// Classify one ticket with the model, and score a classifier on labelled tickets.
import type { Label, LabelledTicket } from "./labels.ts";
import { ModelError, type ModelOptions } from "./model-client.ts";

/** A label needs only a few tokens: ask for no more than this. */
export const LABEL_MAX_TOKENS = 10;

export interface ClassifierOptions extends ModelOptions {
  /** The few-shot examples to show the model (see selectExamples). */
  examples: LabelledTicket[];
}

/**
 * Reads a label from the model's reply, strictly: trim it, drop one trailing ".", ignore case.
 * It must then be exactly one of LABELS; anything else (two labels, a sentence, "") is "other".
 */
export function parseLabel(reply: string): Label {
  // TODO
  void reply;
  throw new Error("parseLabel isn't built yet");
}

/**
 * Asks the model for the ticket's label. A blank ticket throws ModelError "invalid_input" before
 * any request. A reply that didn't finish (stop reason other than "end_turn") is "other".
 */
export async function classifyTicket(ticket: string, options: ClassifierOptions): Promise<Label> {
  // TODO
  void ticket;
  void options;
  void ModelError;
  throw new Error("classifyTicket isn't built yet");
}

export interface LabelScore {
  total: number;
  correct: number;
  accuracy: number;
}

export interface EvaluationReport extends LabelScore {
  /** Per true label, for the labels that appear in the cases. */
  perLabel: Record<string, LabelScore>;
  /** The accuracy of always answering the most common true label. */
  baselineAccuracy: number;
  /** Cases where classify threw. Each counts as a wrong answer of "other". */
  errors: number;
}

/**
 * Runs `classify` on each case, one at a time and in order, and scores it against the true labels.
 * Throws a RangeError when there are no cases.
 */
export async function evaluate(
  cases: LabelledTicket[],
  classify: (text: string) => Promise<Label>,
): Promise<EvaluationReport> {
  // TODO
  void cases;
  void classify;
  throw new Error("evaluate isn't built yet");
}
