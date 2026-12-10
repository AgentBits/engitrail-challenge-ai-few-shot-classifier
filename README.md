# EngiTrail AI challenge: Few-shot classifier

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

Fieldnote's support inbox gets 3,000 tickets a week, and someone sorts each one by hand into
billing, bug, account or feature request. The team wants the model to do the first pass. Nobody has
time to train a model, so you'll use **few-shot prompting**: show the model a handful of labelled
examples, then the new ticket, and ask for one label.

Build three pieces:

- `src/prompt.ts`: pick balanced examples from `data/examples.json` (the pool has noise in it), and
  build the prompt.
- `src/classifier.ts`: read the model's answer strictly (when the model isn't clear, the answer is
  `other`, never a guess), and score the classifier on `data/eval.json` against a simple baseline.

`src/model-client.ts` is already built. The tests run a **fake model endpoint** on your machine
(`test/support/fake-model-server.ts`), so you don't need a paid account.

## Constraints

- No new dependencies. Call the model with `sendMessages` from `src/model-client.ts`.
- Examples are balanced: at most `perLabel` per label, chosen in pool order, interleaved by label.
  Skip unknown labels, blank text and repeats (ignoring case and surrounding spaces).
- Each example is a user message (the wrapped ticket) followed by an assistant message (its label).
  Ticket text is wrapped by `wrapTicket`, which escapes `<` and `>`.
- Ask for at most `LABEL_MAX_TOKENS` tokens: a label is short.
- Keep the exported names and types unchanged.

## Done means

- `selectExamples` returns balanced, interleaved, clean examples, and throws a `RangeError` when
  `perLabel` is below 1.
- `buildPrompt` sends the system prompt, the example pairs, then the ticket as the last user message.
- `parseLabel` accepts only an exact label (ignoring case, spaces and one trailing full stop).
  Anything else is `other`, and so is a reply that was cut off.
- A blank ticket throws a `ModelError` of kind `invalid_input` before any request.
- `evaluate` reports accuracy, per-label scores, the majority-label baseline and the number of
  errors. A failed call counts as a wrong answer and the run carries on.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the classifier
npm run typecheck
```

To look at the fake endpoint by hand, run `npm run fake-model`. It prints the two `export` lines
that point your code at it.

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
