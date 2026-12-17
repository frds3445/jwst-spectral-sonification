# jwst-spectral-sonification

[![CI](https://github.com/frds3445/jwst-spectral-sonification/actions/workflows/ci.yml/badge.svg)](https://github.com/frds3445/jwst-spectral-sonification/actions/workflows/ci.yml)

Real-time TypeScript and WebAudio DSP synthesizer translating archival James Webb Space Telescope (JWST) infrared transmission spectroscopy into physically grounded acoustic resonances and calibrated comparison surfaces.

Live Stage: [https://kalopsia.me/jwst](https://kalopsia.me/jwst)

## Modules and Methodology

| Module | File | Function |
| :--- | :--- | :--- |
| Spectral datasets | `src/lib/jwst-exoplanet-data.ts` | Encodes NIRSpec / MIRI spectral absorption wavelengths and relative transit depths across WASP-39b, K2-18b, TRAPPIST-1b bare rock, WASP-96b, and GJ 1214b |
| Cylindrical acoustic DSP | `src/lib/jwst-sonification-audio.ts` | Synthesizes harmonic partial tables, exponential decay envelopes, biological cadence modulation, and stereo room impulses directly inside the browser AudioContext without remote audio sample fetches |
| High-DPI faceted solid | `src/components/ExoplanetSpectrumCanvas.tsx` | Renders a chiaroscuro faceted geodesic body projected under telephoto perspective (`camDist = 11.5`) driven smoothly by spectral depth and mode transitions |
| Interactive study UI | `src/components/JwstExoplanetStudyPage.tsx` | Exposes numbered target switching (`1` to `6` and arrow keys), tabular parameter tables, and bare-rock atmospheric falsification comparison against TRAPPIST-1b |

## Verification

```bash
npm install
npm test
npm run build
```

`tests/sonification.test.mjs` compiles strict TypeScript via `tsconfig.test.json` and runs 4 behavioral tests measuring actual acoustic PCM buffer RMS attenuation under cloud-deck hazes, high-frequency harmonic tilt shifts across atmospheric molecules, non-zero amplitude-modulated bio-cadence envelopes, and deterministic Popperian falsification distance separating dense-atmosphere targets from bare-rock controls.

## Operational Boundaries and Non-Goals

Sonification parameters represent published archival NIRSpec/MIRI literature wavelengths mapped onto audible octaves (80 Hz to 1400 Hz) for comparative exploratory listening and do not replace Bayesian nested-sampling atmospheric retrieval pipelines (`PyMultiNest`, `POSEIDON`, or `TauREx`). Browser WebAudio playback requires an explicit user gesture (`Click` or Space/Action activation) in accordance with Chromium and WebKit autoplay security policies.

## Security Policy

Report XSS vectors, build dependency issues, or audio-thread stability flaws per [SECURITY.md](SECURITY.md).
