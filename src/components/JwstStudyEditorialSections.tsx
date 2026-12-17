import {
  CONSCIOUSNESS_SIEVE_ROWS,
  LHS1140B_RETRIEVAL_MODELS,
  MONTE_CARLO_AUDIT_ROWS,
  type JwstPlanetStudyTarget,
} from "../lib/jwst-study-data";

const PIPELINE_STAGES = [
  {
    stage: "Transit Ingest",
    mechanism: "243 to 4,469 MAST/STScI bins (NIRISS, NIRSpec, MIRI)",
    behavior: "Discrete infrared bands absorb starlight while bare rock keeps a flat continuum.",
  },
  {
    stage: "55-Band Quantization",
    mechanism: "Spectral bins mapped to symbolic envelope E(t) in [0.04, 1.0]",
    behavior: "Absorption gradients excite six odd/even harmonics above the base pitch f0.",
  },
  {
    stage: "Negative Control",
    mechanism: "NASA PSG Earth baseline vs. bare-rock LHS 475 b",
    behavior: "Featureless rocky noise scores 0/10 criteria and outputs pure continuum hiss.",
  },
];

export function StudyMethodologySection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-12 border-t border-[#CBD5E1]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="font-grotesque text-2xl sm:text-3xl font-extrabold tracking-tight text-[#08142C]">
            Converting JWST infrared spectroscopy into WebAudio synthesis
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Optical depth across NASA/STScI transmission bins drives instantaneous frequency modulation inside a six-harmonic cylindrical cavity oscillator without server round-trips.
          </p>
          <pre className="p-3 bg-white border border-[#CBD5E1] text-xs font-mono-tech text-[#08142C] overflow-x-auto">
            f(t) = f0 * (1 + 0.58 * E(t) + 0.14 * dE/dt)
          </pre>
        </div>

        <div className="lg:col-span-7 overflow-x-auto bg-white border border-[#CBD5E1]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#08142C] text-white font-mono-tech text-[11px]">
                <th className="py-3 px-4">Stage</th>
                <th className="py-3 px-4">Input / Mechanism</th>
                <th className="py-3 px-4">Physical Output</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CBD5E1]">
              {PIPELINE_STAGES.map((row) => (
                <tr key={row.stage}>
                  <td className="py-3 px-4 font-grotesque font-extrabold text-[#08142C] whitespace-nowrap">{row.stage}</td>
                  <td className="py-3 px-4 font-mono-tech text-[#163264]">{row.mechanism}</td>
                  <td className="py-3 px-4 text-[#1E293B]">{row.behavior}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function Lhs1140bPhysicalProofSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 py-12 border-t border-[#CBD5E1]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-3">
          <h2 className="font-grotesque text-2xl font-extrabold tracking-tight text-[#08142C]">
            LHS 1140 b radiative retrieval across JWST and 116 TESS transits
          </h2>
          <p className="text-sm text-[#1E293B] leading-relaxed">
            Mass-radius measurements (5.6 Earth masses, 1.73 Earth radii) combined with 243 JWST transmission bins exclude a puffy H2 envelope above 12 sigma. The +17.2 ppm absorption excess around 4.3 micrometers aligns with nitrogen and CO2 above a 10% to 20% water mass layer.
          </p>
        </div>

        <div className="lg:col-span-8 overflow-x-auto bg-white border border-[#CBD5E1]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#08142C] text-white font-mono-tech text-[11px]">
                <th className="py-3 px-4">Atmospheric scenario</th>
                <th className="py-3 px-3">Scale height</th>
                <th className="py-3 px-3">Chi-squared</th>
                <th className="py-3 px-3">Fit</th>
                <th className="py-3 px-4">Physical interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#CBD5E1]">
              {LHS1140B_RETRIEVAL_MODELS.map((row) => (
                <tr key={row.modelName} className={row.isBestFit ? "bg-[#007F66]/10" : "hover:bg-[#F6F8FA]"}>
                  <td className="py-3 px-4 font-grotesque font-extrabold text-[#08142C]">{row.modelName}</td>
                  <td className="py-3 px-3 font-mono-tech tabular-nums text-[#1E293B]">{row.molecularWeightAndScale}</td>
                  <td className="py-3 px-3 font-mono-tech tabular-nums font-bold text-[#9E1B32]">{row.chiSquared}</td>
                  <td className="py-3 px-3 font-mono-tech tabular-nums text-[#475569]">{row.reducedChi2}</td>
                  <td className="py-3 px-4 text-[#1E293B]">{row.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
    <section className="w-full max-w-6xl mx-auto px-6 py-12 border-t border-[#CBD5E1] space-y-5">
      <h2 className="font-grotesque text-2xl font-extrabold tracking-tight text-[#08142C]">
        Comparison across Earth, JWST targets, and bare-rock control
      </h2>

      <div className="overflow-x-auto bg-white border border-[#CBD5E1]">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-[#08142C] text-white font-mono-tech text-[11px]">
              <th className="py-3.5 px-4">Planet and instrument</th>
              <th className="py-3.5 px-3">Temperature and scale</th>
              <th className="py-3.5 px-3">Complexity index</th>
              <th className="py-3.5 px-3">Zipf slope</th>
              <th className="py-3.5 px-3">Earth affinity and verdict</th>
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
                <td className="py-3.5 px-3 font-mono-tech tabular-nums text-[#1E293B]">
                  <div>{item.tempLabel}</div>
                  <div className="text-[11px] text-[#475569]">{item.scaleHeightLabel}</div>
                </td>
                <td className="py-3.5 px-3 font-mono-tech tabular-nums text-[#1E293B]">
                  <div className="font-bold">LZC: {item.lzcLabel}</div>
                  <div className="text-[11px] text-[#163264] font-semibold">{item.sieveScore}</div>
                </td>
                <td className="py-3.5 px-3 font-mono-tech tabular-nums text-[#08142C]">{item.zipfSlope}</td>
                <td className="py-3.5 px-3">
                  <div className="font-mono-tech tabular-nums font-bold text-[#08142C]">{item.affinityPct}</div>
                  <div className="text-[11px] text-[#475569] mt-0.5">{item.physicalVerdict}</div>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => props.onPlayTarget(item)}
                    className="bg-[#08142C] hover:bg-[#163264] text-white px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-100 cursor-pointer"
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

function BiosignalTableCard() {
  return (
    <div className="bg-white border border-[#CBD5E1] p-6 sm:p-8 space-y-4">
      <h2 className="font-grotesque text-xl sm:text-2xl font-extrabold text-[#08142C]">
        Order-to-entropy balance across biological signals and atmospheres
      </h2>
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
          <tbody className="divide-y divide-[#E2E8F0] font-mono-tech tabular-nums">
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
  );
}

function MonteCarloTableCard() {
  return (
    <div className="bg-white border border-[#CBD5E1] p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-grotesque text-xl sm:text-2xl font-extrabold text-[#08142C]">
          Monte Carlo null-hypothesis testing across 40,000 synthetic runs
        </h2>
        <a
          href="https://doi.org/10.5281/zenodo.19041664"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#08142C] hover:bg-[#163264] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-100"
        >
          Full Paper on CERN Zenodo
        </a>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#CBD5E1] font-mono-tech text-[11px] text-[#475569]">
              <th className="py-2.5 pr-4">Noise family (10,000 each)</th>
              <th className="py-2.5 px-3">Gate 1</th>
              <th className="py-2.5 px-3">Gate 2</th>
              <th className="py-2.5 px-3">Gate 3</th>
              <th className="py-2.5 pl-3">Gate 4: H2O/CH4 + CO2</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0] font-mono-tech tabular-nums">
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
  );
}

export function MonteCarloFalsificationSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-6 pb-16 space-y-6">
      <BiosignalTableCard />
      <MonteCarloTableCard />
    </section>
  );
}
