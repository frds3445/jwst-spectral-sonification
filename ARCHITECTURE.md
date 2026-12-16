# Architecture Overview (`jwst-spectral-sonification`)

## C4 Level 2: Client-Side DSP & Rendering Architecture

```mermaid
flowchart TD
  Catalog["7 Targets + Retrieval Models (jwst-study-data.ts)"] --> UI["React 19 Workbench (JwstExoplanetStudyPage.tsx)"]
  UI --> Canvas["3D Volumetric Canvas (ExoplanetSpectrumCanvas.tsx)"]
  UI --> Player["JwstSonificationPlayer"]
  Player -->|"Pure Numeric Kernel"| DSP["synthesizeCylindricalCavitySamples()"]
  DSP -->|"Float32Array PCM"| Out["WebAudio AudioBufferSourceNode"]
```

## Engineering Invariants

1. **Zero Server-Side Compute Required:**
   All PCM buffer synthesis, LZC/Zipf visualizations, and 3D point-cloud projections execute strictly inside browser `AudioContext` and HTML5 2D Canvas without backend polling or API keys.
2. **Decoupled Pure Synthesis Kernel:**
   `synthesizeCylindricalCavitySamples()` computes sample buffers independently of `window.AudioContext`, enabling deterministic verification without a headless browser DOM.
3. **Popperian Negative Control Isolation:**
   Targets marked `regime: "control"` route deterministically through `synthesizeControlHissBuffer()`, proving visually and acoustically that featureless rocky spectra cannot emit harmonic structure.
