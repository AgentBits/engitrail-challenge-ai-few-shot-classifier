import { afterEach, beforeEach, expect, it } from "vitest";
import { classifyTicket, evaluate } from "../../../src/classifier";
import { loadTickets } from "../../../src/labels";
import { selectExamples } from "../../../src/prompt";
import {
  startFakeModelServer,
  type FakeModelServer,
} from "../../../test/support/fake-model-server";

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

const pool = loadTickets(new URL("../../../data/examples.json", import.meta.url));

it("picks at most perLabel examples for each label", () => {
  const examples = selectExamples(pool, 2);
  expect(examples).toHaveLength(8);
  for (const label of ["billing", "bug", "account", "feature_request"])
    expect(examples.filter((e) => e.label === label)).toHaveLength(2);
});

it("returns the label the model answers", async () => {
  server.reply({ text: "billing" });
  const label = await classifyTicket("I was charged twice", {
    baseUrl: server.url,
    apiKey: server.apiKey,
    examples: selectExamples(pool, 1),
  });
  expect(label).toBe("billing");
});

it("reports accuracy on labelled tickets", async () => {
  const report = await evaluate(
    [
      { text: "a", label: "bug" },
      { text: "b", label: "billing" },
    ],
    async () => "bug",
  );
  expect(report.total).toBe(2);
  expect(report.correct).toBe(1);
  expect(report.accuracy).toBe(0.5);
});
