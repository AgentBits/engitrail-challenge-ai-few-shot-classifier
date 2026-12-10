// The labels the support team routes tickets by, and how labelled tickets are stored.
import { readFileSync } from "node:fs";

export const LABELS = ["billing", "bug", "account", "feature_request"] as const;
/** A label the model may give, or "other" when the reply isn't exactly one of them. */
export type Label = (typeof LABELS)[number] | "other";

export interface LabelledTicket {
  text: string;
  /** In the data files this may be any string: check it before trusting it. */
  label: string;
}

export const isLabel = (value: string): value is (typeof LABELS)[number] =>
  (LABELS as readonly string[]).includes(value);

/** Reads a JSON array of { text, label } from a file, such as data/examples.json. */
export function loadTickets(path: string | URL): LabelledTicket[] {
  return JSON.parse(readFileSync(path, "utf8")) as LabelledTicket[];
}
