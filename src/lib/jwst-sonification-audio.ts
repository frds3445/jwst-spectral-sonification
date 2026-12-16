import type { JwstPlanetStudyTarget } from "./jwst-study-data";

// Real-time WebAudio Cylindrical Fluid-Cavity & Bio-Anchored Sonification Synthesizer:
// Implements f_blind(t) = f0 * (1 + 0.58 * E(t) + 0.14 * dE/dt), with 6 harmonics weighted by (-1)^(k+1) / k^1.35.

export type SonificationMode = "animal" | "earth" | "exoplanet";

export interface CavitySynthesisInput {
  stream: string;
  basePitchHz: number;
  mode: SonificationMode;
  durationSec: number;
  sampleRate: number;
}

const EARTH_REFERENCE_STREAM =
  "················30····A332·A3W···A333·A333333330·M33J··";
const ATTACK_SYMBOLS = new Set<string>(["A", "E", "M", "S"]);
const TAIL_SYMBOLS = new Set<string>(["J", "W", "0", "2"]);

function mapSymbolToEnvelopeValue(ch: string): number {
  if (ch === "3") return 1.0;
  if (ATTACK_SYMBOLS.has(ch)) return 0.74;
  if (TAIL_SYMBOLS.has(ch)) return 0.42;
  if (ch === "·") return 0.04;
  return 0.55;
}

export function buildEnvelopeArray(stream: string): number[] {
  const raw = Array.from(stream).map(mapSymbolToEnvelopeValue);
  return raw.length === 0 ? [0.05] : raw;
}

export function resolveStreamForMode(input: {
  target: JwstPlanetStudyTarget;
  mode: SonificationMode;
}): string {
  return input.mode === "earth" ? EARTH_REFERENCE_STREAM : input.target.decodedStream;
}

function sampleInterpolatedEnvelope(
  env: number[],
  normPos: number,
): { value: number; slope: number } {
  const scaled = Math.max(0, Math.min(env.length - 1.001, normPos * (env.length - 1)));
  const idx = Math.floor(scaled);
  const frac = scaled - idx;
  const v0 = env[idx] ?? 0.04;
  const v1 = env[Math.min(env.length - 1, idx + 1)] ?? v0;
  return { value: v0 + (v1 - v0) * frac, slope: (v1 - v0) * 4.5 };
}

function computeHarmonicResonance(phase: number): number {
  let sum = 0;
  for (let k = 1; k <= 6; k++) {
    const sign = k % 2 === 1 ? 1 : -1;
    sum += (sign / Math.pow(k, 1.35)) * Math.sin(k * phase);
  }
  return sum;
}

// Pure numeric DSP synthesis exported separately from WebAudio AudioContext so physics tests run headlessly.
export function synthesizeCylindricalCavitySamples(input: CavitySynthesisInput): Float32Array {
  const totalSamples = Math.floor(input.sampleRate * input.durationSec);
  const data = new Float32Array(totalSamples);
  const env = buildEnvelopeArray(input.stream);
  const vibratoRate = input.mode === "animal" ? 5.8 : 3.2;
  const vibratoDepth = input.mode === "animal" ? 0.032 : 0.012;

  let phase = 0;
  let smoothedAmp = 0.04;

  for (let i = 0; i < totalSamples; i++) {
    const t = i / input.sampleRate;
    const { value, slope } = sampleInterpolatedEnvelope(env, i / totalSamples);
    smoothedAmp += (value - smoothedAmp) * 0.0035;
    const vibrato = Math.sin(2 * Math.PI * vibratoRate * t) * vibratoDepth;
    const instFreq = input.basePitchHz * (1 + 0.58 * smoothedAmp + 0.14 * slope + vibrato);
    phase += (2 * Math.PI * instFreq) / input.sampleRate;
    const activeGate = Math.max(0, smoothedAmp - 0.035);
    data[i] = computeHarmonicResonance(phase) * activeGate * 0.28;
  }
  return data;
}

function synthesizeControlHissBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const totalSamples = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, totalSamples, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < totalSamples; i++) {
    const t = i / ctx.sampleRate;
    data[i] = (Math.random() * 2 - 1) * 0.14 + Math.sin(2 * Math.PI * 118 * t) * 0.03;
  }
  return buffer;
}

function synthesizeResonatorBuffer(input: {
  ctx: AudioContext;
  stream: string;
  basePitchHz: number;
  mode: SonificationMode;
  durationSec: number;
}): AudioBuffer {
  const samples = synthesizeCylindricalCavitySamples({
    stream: input.stream,
    basePitchHz: input.basePitchHz,
    mode: input.mode,
    durationSec: input.durationSec,
    sampleRate: input.ctx.sampleRate,
  });
  const buffer = input.ctx.createBuffer(1, samples.length, input.ctx.sampleRate);
  buffer.getChannelData(0).set(samples);
  return buffer;
}

function getOrResumeAudioContext(existing: AudioContext | null): AudioContext {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = existing ?? new AudioCtx();
  if (ctx.state === "suspended") {
    void ctx.resume();
  }
  return ctx;
}

function buildAudioBufferForTarget(input: {
  ctx: AudioContext;
  target: JwstPlanetStudyTarget;
  mode: SonificationMode;
  stream: string;
  durationSec: number;
}): AudioBuffer {
  if (input.target.regime === "control" && input.mode === "exoplanet") {
    return synthesizeControlHissBuffer(input.ctx, input.durationSec);
  }
  return synthesizeResonatorBuffer({
    ctx: input.ctx,
    stream: input.stream,
    basePitchHz: input.target.basePitchHz,
    mode: input.mode,
    durationSec: input.durationSec,
  });
}

export class JwstSonificationPlayer {
  private audioCtx: AudioContext | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private rafId = 0;

  public stop(): void {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.sourceNode) {
      try {
        this.sourceNode.stop();
      } catch {
        // Ignore stop errors on already-terminated nodes.
      }
      this.sourceNode.disconnect();
      this.sourceNode = null;
    }
  }

  public play(input: {
    target: JwstPlanetStudyTarget;
    mode: SonificationMode;
    onTick: (symbolIndex: number) => void;
    onEnded: () => void;
  }): void {
    this.stop();
    const ctx = getOrResumeAudioContext(this.audioCtx);
    this.audioCtx = ctx;

    const durationSec = 6.4;
    const stream = resolveStreamForMode({ target: input.target, mode: input.mode });
    const src = ctx.createBufferSource();
    src.buffer = buildAudioBufferForTarget({ ctx, target: input.target, mode: input.mode, stream, durationSec });
    src.connect(ctx.destination);
    this.sourceNode = src;

    this.startProgressLoop({ ctx, src, streamLength: stream.length, durationSec, ...input });
  }

  private startProgressLoop(input: {
    ctx: AudioContext;
    src: AudioBufferSourceNode;
    streamLength: number;
    durationSec: number;
    onTick: (symbolIndex: number) => void;
    onEnded: () => void;
  }): void {
    const startTime = input.ctx.currentTime;
    const totalSymbols = Math.max(1, input.streamLength);

    const tick = () => {
      const elapsed = input.ctx.currentTime - startTime;
      if (elapsed >= input.durationSec) {
        this.stop();
        input.onEnded();
        return;
      }
      input.onTick(Math.min(totalSymbols - 1, Math.floor((elapsed / input.durationSec) * totalSymbols)));
      this.rafId = requestAnimationFrame(tick);
    };

    input.src.onended = () => {
      this.stop();
      input.onEnded();
    };
    input.src.start();
    this.rafId = requestAnimationFrame(tick);
  }
}
