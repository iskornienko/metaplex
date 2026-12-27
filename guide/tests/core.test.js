import assert from "node:assert/strict";
import { analyze } from "../src/core.js";
import sample from "../examples/input.json" with { type: "json" };
assert.throws(() => analyze(null));
assert.deepEqual(analyze(sample), analyze(structuredClone(sample)));
assert.equal(analyze(sample).feePercent, 5);
sample.properties.creators[0].share = 50;
assert.throws(() => analyze(sample), /85%/);
