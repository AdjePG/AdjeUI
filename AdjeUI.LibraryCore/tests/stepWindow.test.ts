import { test } from "node:test";
import assert from "node:assert/strict";
import { stepWindow } from "../src/data/stepWindow.ts";

const at = (current: number, width: number, count = 7) => stepWindow({ count, current, width, min: 76, gap: 8 });

test("all the pieces show while they fit, and before the width is known", () => {
  assert.deepEqual(at(0, 0), { first: 0, shown: 7 });
  assert.deepEqual(at(5, 1000), { first: 0, shown: 7 });
  assert.deepEqual(at(3, 328, 4), { first: 0, shown: 4 });
});

test("never under three, however narrow, with the current one in the middle", () => {
  assert.deepEqual(at(3, 100), { first: 2, shown: 3 });
  assert.deepEqual(at(3, 440), { first: 1, shown: 5 });
});

test("at either end the window stops, and nothing is left empty", () => {
  assert.deepEqual(at(0, 300), { first: 0, shown: 3 });
  assert.deepEqual(at(6, 300), { first: 4, shown: 3 });
  assert.deepEqual(at(1, 100, 2), { first: 0, shown: 2 });
});
