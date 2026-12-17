import test from "node:test";
import assert from "node:assert/strict";
import {
  buildEnvelopeArray,
  resolveStreamForMode,
  synthesizeCylindricalCavitySamples,
} from "../dist-test/jwst-sonification-audio.js";
import { JWST_PLANET_TARGETS } from "../dist-test/jwst-study-data.js";

function computeRmsAmplitude(samples) {
  let sumSq = 0;
  for (let i = 0; i < samples.length; i++) {
    sumSq += samples[i] * samples[i];
  }
  return Math.sqrt(sumSq / samples.length);
}

test("synthesizeCylindricalCavitySamples produces finite bounded PCM across all targets", () => {
  const sampleRate = 44_100;
  const durationSec = 1.2;

  for (const target of JWST_PLANET_TARGETS) {
    const pcm = synthesizeCylindricalCavitySamples({
      stream: target.decodedStream,
      basePitchHz: target.basePitchHz,
      mode: "exoplanet",
      durationSec,
      sampleRate,
    });
    assert.equal(pcm.length, Math.floor(sampleRate * durationSec));
    for (let i = 0; i < pcm.length; i += 64) {
      assert.ok(Number.isFinite(pcm[i]), `Non-finite sample in ${target.id}`);
      assert.ok(Math.abs(pcm[i]) <= 1.0, `Sample clipping in ${target.id}`);
    }
    if (target.regime !== "control") {
      assert.ok(computeRmsAmplitude(pcm) > 0.01, `Unexpected silence in ${target.id}`);
    }
  }
});

test("saturated absorption envelope produces > 10x RMS energy vs silent continuum", () => {
  const active = synthesizeCylindricalCavitySamples({
    stream: "3".repeat(55),
    basePitchHz: 196,
    mode: "exoplanet",
    durationSec: 1.0,
    sampleRate: 22_050,
  });
  const continuum = synthesizeCylindricalCavitySamples({
    stream: "·".repeat(55),
    basePitchHz: 196,
    mode: "exoplanet",
    durationSec: 1.0,
    sampleRate: 22_050,
  });

  const activeRms = computeRmsAmplitude(active);
  const quietRms = Math.max(1e-9, computeRmsAmplitude(continuum));
  assert.ok(activeRms / quietRms > 10, `Expected > 10x ratio, got ${activeRms / quietRms}`);
});

test("vibrato modulation regime alters synthesized waveform between exoplanet and animal modes", () => {
  const earthTarget = JWST_PLANET_TARGETS[0];
  const common = {
    stream: resolveStreamForMode({ target: earthTarget, mode: "exoplanet" }),
    basePitchHz: earthTarget.basePitchHz,
    durationSec: 1.0,
    sampleRate: 22_050,
  };
  const exo = synthesizeCylindricalCavitySamples({ ...common, mode: "exoplanet" });
  const bio = synthesizeCylindricalCavitySamples({ ...common, mode: "animal" });

  let deltaSq = 0;
  for (let i = 0; i < exo.length; i++) {
    const diff = exo[i] - bio[i];
    deltaSq += diff * diff;
  }
  assert.ok(Math.sqrt(deltaSq / exo.length) > 0.005);
});

test("target catalog preserves 7 canonical targets, 55-band streams, and LHS 475 b control", () => {
  assert.equal(JWST_PLANET_TARGETS.length, 7);
  for (const target of JWST_PLANET_TARGETS) {
    assert.equal(buildEnvelopeArray(target.decodedStream).length, 55, target.id);
    assert.ok(target.basePitchHz > 100 && target.basePitchHz < 400);
  }
  const control = JWST_PLANET_TARGETS.find((t) => t.id === "lhs-475b");
  assert.equal(control?.regime, "control");
});
