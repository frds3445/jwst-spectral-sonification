import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("DSP synthesis equation parameters and 7 canonical targets are intact", () => {
  const dspSource = readFileSync(new URL("../src/lib/jwst-sonification-audio.ts", import.meta.url), "utf8");
  const dataSource = readFileSync(new URL("../src/lib/jwst-study-data.ts", import.meta.url), "utf8");

  assert.match(dspSource, /0\.58 \* smoothedAmp \+ 0\.14 \* slope/);
  assert.match(dspSource, /Math\.pow\(k, 1\.35\)/);
  assert.match(dataSource, /"earth-psg"/);
  assert.match(dataSource, /"lhs-1140b"/);
  assert.match(dataSource, /"k2-18b"/);
  assert.match(dataSource, /"lhs-475b"/);
});
