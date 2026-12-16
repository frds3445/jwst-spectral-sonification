import {
  CONSCIOUSNESS_SIEVE_ROWS,
  LHS1140B_RETRIEVAL_MODELS,
  MONTE_CARLO_AUDIT_ROWS,
  type JwstPlanetStudyTarget,
} from "../lib/jwst-study-data";

const METHODOLOGY_STEPS = [
  {
    step: "1. Transmission measurement",
    title: "Starlight filters through the planetary limb",
    body: "During primary transit, stellar photons pass through the planet's upper atmosphere toward JWST instruments. Bare rock returns a flat continuum; atmospheres with H2O, CH4, or CO2 absorb discrete infrared bands.",
  },
  {
    step: "2. Cylindrical DSP mapping",
    title: "Spectral bins drive harmonic resonance",
    body: "Each spectrum is quantized into 55 symbolic bands. Transparent continuum slots remain quiet, while strong molecular absorption lines trigger six weighted odd/even harmonics above the baseline frequency.",
  },
  {
    step: "3. Popperian negative control",
    title: "Earth reference vs. bare-rock falsification",
    body: "Every candidate is compared directly against NASA PSG Earth transmission data and the airless rocky world LHS 475 b, ensuring non-atmospheric spectra fail all ten structural gates.",
  },
];

const LHS1140B_HEADLINE_FACTS = [
  {
    tag: "H2 envelope excluded",
    title: "Not a hydrogen mini-Neptune",
    body: "243 JWST transmission bands rule out a light hydrogen-rich envelope at > 12 sigma because steep Rayleigh and methane features do not appear.",
  },
  {
    tag: "Bulk density constraint",
    title: "10% to 20% planetary water mass",
    body: "At 5.6 Earth masses and 1.73 Earth radii without a puffy H2 envelope, mass-radius models require 10% to 20% water content by mass.",
  },
  {
    tag: "4.3 micrometer band",
    title: "Nitrogen and CO2 indication",
    body: "A +17.2 ppm absorption excess around 4.3 micrometers aligns with a heavy N2-dominated atmosphere containing CO2 over a substellar ocean.",
  },
];

export function StudyMethodologySection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-12 space-y-6">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#9E1B32]">
          Pipeline Overview
        </span>
        <h2 className="font-grotesque text-2xl sm:text-3xl font-extrabold text-[#08142C]">
          Converting JWST infrared spectroscopy into real-time WebAudio
        </h2>
        <p className="text-sm text-[#475569]">
          Sound serves as an auditory representation of optical depth across NASA/STScI transmission
          bins, mapping molecular absorption gradients directly into frequency modulation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {METHODOLOGY_STEPS.map((item) => (
          <div key={item.step} className="bg-white rounded-xl border border-[#CBD5E1] p-6 space-y-2">
            <div className="font-mono-tech text-xs font-bold text-[#163264]">{item.step}</div>
            <h3 className="font-grotesque text-base font-extrabold text-[#08142C]">{item.title}</h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Lhs1140bPhysicalProofSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pb-12 space-y-6">
      <div className="space-y-1.5">
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#9E1B32]">
          LHS 1140 b Radiative Retrieval
        </span>
        <h2 className="font-grotesque text-2xl font-extrabold text-[#08142C]">
          Multi-instrument evidence across JWST and 116 TESS transits
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {LHS1140B_HEADLINE_FACTS.map((fact) => (
          <div key={fact.tag} className="bg-white rounded-xl border border-[#CBD5E1] p-5 space-y-2">
            <div className="font-mono-tech text-[11px] font-bold text-[#9E1B32]">{fact.tag}</div>
            <h3 className="font-grotesque text-base font-extrabold text-[#08142C]">{fact.title}</h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{fact.body}</p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto bg-white rounded-xl border border-[#CBD5E1]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-[#08142C] text-white font-mono-tech text-[11px]">
              <th className="py-3 px-4">Atmospheric scenario</th>
              <th className="py-3 px-3">Scale height</th>
              <th className="py-3 px-3">Chi-squared</th>
              <th className="py-3 px-3">Statistical fit</th>
              <th className="py-3 px-4">Physical interpretation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#CBD5E1]">
            {LHS1140B_RETRIEVAL_MODELS.map((row) => (
              <tr key={row.modelName} className={row.isBestFit ? "bg-[#007F66]/10" : "hover:bg-[#F6F8FA]"}>
                <td className="py-3 px-4 font-grotesque font-extrabold text-[#08142C]">{row.modelName}</td>
                <td className="py-3 px-3 font-mono-tech text-[#1E293B]">{row.molecularWeightAndScale}</td>
                <td className="py-3 px-3 font-mono-tech font-bold text-[#9E1B32]">{row.chiSquared}</td>
                <td className="py-3 px-3 font-mono-tech text-[#475569]">{row.reducedChi2}</td>
                <td className="py-3 px-4 text-[#475569]">{row.verdict}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function PlanetaryComparisonTableSection(props: {
  targets: JwstPlanetStudyTarget[];
  activeId: string;
  onPlayTarget: (target: JwstPlanetStudyTarget) => void;
}) {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pb-12 space-y-5">
      <div>
        <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#9E1B32]">
          Target Catalog
        </span>
        <h2 className="font-grotesque text-2xl font-extrabold text-[#08142C] mt-1">
          Comparison across Earth, JWST targets, and negative control
        </h2>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl border border-[#CBD5E1]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-[#08142C] text-white font-mono-tech text-[11px]">
              <th className="py-3.5 px-4">Planet &amp; instrument</th>
              <th className="py-3.5 px-3">Temperature &amp; scale</th>
              <th className="py-3.5 px-3">Complexity index</th>
              <th className="py-3.5 px-3">Zipf slope</th>
              <th className="py-3.5 px-3">Physical summary</th>
              <th className="py-3.5 px-4 text-right">Audio</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#CBD5E1]">
            {props.targets.map((item) => (
              <tr key={item.id} className={item.id === props.activeId ? "bg-[#007F66]/10" : "hover:bg-[#F6F8FA]"}>
                <td className="py-3.5 px-4">
                  <div className="font-grotesque font-extrabold text-[#08142C]">{item.name}</div>
                  <div className="text-[11px] text-[#475569]">{item.instrument} ({item.wavelengthRange})</div>
                </td>
                <td className="py-3.5 px-3 font-mono-tech text-[#1E293B]">
                  <div>{item.tempLabel}</div>
                  <div className="text-[11px] text-[#475569]">{item.scaleHeightLabel}</div>
                </td>
                <td className="py-3.5 px-3 font-mono-tech text-[#1E293B]">
                  <div className="font-bold">LZC: {item.lzcLabel}</div>
                  <div className="text-[11px] text-[#163264] font-semibold">{item.sieveScore}</div>
                </td>
                <td className="py-3.5 px-3 font-mono-tech text-[#08142C]">{item.zipfSlope}</td>
                <td className="py-3.5 px-3">
                  <span className="font-mono-tech font-bold px-2.5 py-1 rounded-full bg-[#08142C] text-white">
                    {item.affinityPct}
                  </span>
                  <div className="text-[11px] text-[#475569] mt-1">{item.physicalVerdict}</div>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => props.onPlayTarget(item)}
                    className="bg-[#08142C] hover:bg-[#163264] text-white px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                  >
                    Listen
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function MonteCarloFalsificationSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pb-16 space-y-6">
      <div className="bg-white rounded-xl border border-[#CBD5E1] p-6 sm:p-8 space-y-4">
        <div className="space-y-1 max-w-3xl">
          <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#9E1B32]">
            Earth Biosignal Benchmark
          </span>
          <h2 className="font-grotesque text-xl sm:text-2xl font-extrabold text-[#08142C]">
            Order-to-entropy balance across biological signals and atmospheres
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] font-mono-tech text-[11px] text-[#475569]">
                <th className="py-2.5 pr-4">Measured system</th>
                <th className="py-2.5 px-3">LZC (0..1)</th>
                <th className="py-2.5 px-3">Causal CJS</th>
                <th className="py-2.5 px-3">Time arrow</th>
                <th className="py-2.5 px-3">Network Psi</th>
                <th className="py-2.5 pl-3">Gates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] font-mono-tech">
              {CONSCIOUSNESS_SIEVE_ROWS.map((row) => (
                <tr key={row.systemName}>
                  <td className="py-3 pr-4 font-sans">
                    <div className="font-bold text-[#08142C]">{row.systemName}</div>
                    <div className="text-[11px] text-[#475569]">{row.interpretation}</div>
                  </td>
                  <td className="py-3 px-3 text-[#1E293B]">{row.lzcAndEdge}</td>
                  <td className="py-3 px-3 text-[#1E293B]">{row.causalCjs}</td>
                  <td className="py-3 px-3 text-[#475569]">{row.timeArrow}</td>
                  <td className="py-3 px-3 font-bold text-[#08142C]">{row.networkPsi}</td>
                  <td className="py-3 pl-3 font-bold text-[#007F66]">{row.gatesPassed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#CBD5E1] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#9E1B32]">
              Monte Carlo Validation (40,000 Runs)
            </span>
            <h2 className="font-grotesque text-xl sm:text-2xl font-extrabold text-[#08142C]">
              Null-hypothesis testing against sensor noise and abiotic pulses
            </h2>
          </div>

          <a
            href="https://doi.org/10.5281/zenodo.19041664"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#08142C] hover:bg-[#163264] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-semibold"
          >
            Read Full Paper on Zenodo
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] font-mono-tech text-[11px] text-[#475569]">
                <th className="py-2.5 pr-4">Synthetic noise family (10,000 each)</th>
                <th className="py-2.5 px-3">Gate 1: Peak</th>
                <th className="py-2.5 px-3">Gate 2: Cadence</th>
                <th className="py-2.5 px-3">Gate 3: Sequence</th>
                <th className="py-2.5 pl-3">Gate 4: H2O/CH4 + CO2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] font-mono-tech">
              {MONTE_CARLO_AUDIT_ROWS.map((row) => (
                <tr key={row.family}>
                  <td className="py-3 pr-4 font-sans font-bold text-[#08142C]">{row.family}</td>
                  <td className="py-3 px-3 text-[#475569]">{row.gate1}</td>
                  <td className="py-3 px-3 text-[#475569]">{row.gate2}</td>
                  <td className="py-3 px-3 font-bold text-[#08142C]">{row.gate3}</td>
                  <td className="py-3 pl-3 font-bold text-[#007F66]">{row.gate4}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
