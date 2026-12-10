import { expect, it } from "vitest";
import { isLabel, loadTickets } from "../src/labels";

it("ships an example pool and a labelled evaluation set", () => {
  const pool = loadTickets(new URL("../data/examples.json", import.meta.url));
  const evalSet = loadTickets(new URL("../data/eval.json", import.meta.url));
  expect(pool.length).toBeGreaterThanOrEqual(20);
  expect(evalSet.length).toBeGreaterThanOrEqual(10);
  for (const t of evalSet) expect(isLabel(t.label) || t.label === "other").toBe(true);
});
