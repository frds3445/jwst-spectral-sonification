# jwst-spectral-sonification

Real-time WebAudio DSP synthesizer and statistical comparison workbench converting public James Webb Space Telescope (JWST) transmission spectra into deterministic acoustic resonances.

**Live Interactive Synthesizer (100% client-side WebAudio, zero login):** [https://kalopsia.me/jwst](https://kalopsia.me/jwst)  
**Published Research Preprint (Zenodo / ICAD):** [https://doi.org/10.5281/zenodo.19041664](https://doi.org/10.5281/zenodo.19041664)

## Physical Model

Infrared molecular absorption bands measured across MAST/STScI JWST spectra (`LHS 1140 b`, `K2-18 b`, `TOI-270 d`, `LP 791-18 c`, `TRAPPIST-1 d/e`) and NASA Goddard Planetary Spectrum Generator (`Earth`) are quantized into 55 envelope points $E(t)$ driving a six-harmonic cylindrical fluid-cavity oscillator:

$$f_{\text{blind}}(t) = f_0 \left(1 + 0.58\,E(t) + 0.14\,\frac{dE}{dt}\right), \quad s(t) = \sum_{k=1}^{6} \frac{(-1)^{k+1}}{k^{1.35}} \sin(k\,\phi(t))$$

To falsify false positives, the airless bare-rock planet `LHS 475 b` serves as a negative control, scoring `0 of 10` criticality criteria and producing pure broadband continuum hiss.

## System Context (C4 Level 1)

```mermaid
flowchart LR
  Spectra["MAST / STScI & NASA PSG Spectra"] -->|"55-Band Quantization"| Data["src/lib/jwst-study-data.ts"]
  Data -->|"Envelope E(t) & dE/dt"| DSP["WebAudio Cavity DSP (jwst-sonification-audio.ts)"]
  DSP -->|"6-Harmonic Buffer"| Browser["Client AudioContext + 3D Canvas"]
```

## Quickstart

Run typecheck and contract tests:

```bash
npm run test
```

## Documentation Map (Diataxis)

- **Architecture, DSP Pipeline & Validation Metrics:** [ARCHITECTURE.md](./ARCHITECTURE.md)
- **Live Interactive Demo:** [https://kalopsia.me/jwst](https://kalopsia.me/jwst)
- **Reference DSP Implementation:** [src/lib/jwst-sonification-audio.ts](./src/lib/jwst-sonification-audio.ts)
