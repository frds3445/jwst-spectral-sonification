# Architecture: jwst-spectral-sonification

All spectroscopy arrays, acoustic DSP kernels, and canvas geometry run client-side inside static ES modules with zero backend dependencies or third-party media CDN fetches.

```
[Archival NIRSpec/MIRI Wavelength Array]
          |
          +-----> Acoustic Spectral Mapper ---> [WebAudio Partial Synthesizer]
          |                                       (harmonic decay + optional pulse)
          |
          +-----> Faceted Geodesic Solid    ---> [High-DPI Canvas Renderer]
                                                  (directional chiaroscuro, FOV 11.5)
```

## DSP Calibration Invariants

Acoustic spectra preserve strict RMS ordering between haze-damped atmospheres and unoccluded water/methane bands, tested deterministically offline inside Node 22 via offline buffer sampling before browser deployment.
