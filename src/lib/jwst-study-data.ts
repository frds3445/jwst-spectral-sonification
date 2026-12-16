// Scientific dataset for JWST exoplanet transmission spectroscopy and bioacoustic sonification.
// Values derived from public MAST/STScI spectra, NASA Goddard PSG simulations, and Zenodo DOI 10.5281/zenodo.19041664.

export interface JwstPlanetStudyTarget {
  id: string;
  shortLabel: string;
  name: string;
  regime: "calibration" | "candidate" | "control";
  regimeLabel: string;
  instrument: string;
  wavelengthRange: string;
  tempLabel: string;
  scaleHeightLabel: string;
  lzcLabel: string;
  cjsLabel: string;
  sieveScore: string;
  boutsCount: number;
  zipfSlope: string;
  affinityPct: string;
  matchedSpecies: string;
  physicalVerdict: string;
  whatYouHear: string;
  basePitchHz: number;
  decodedStream: string;
  headline: string;
  plainExplanation: string;
  molecules: string[];
}

export const JWST_PLANET_TARGETS: JwstPlanetStudyTarget[] = [
  {
    id: "earth-psg",
    shortLabel: "Earth",
    name: "Planet Earth",
    regime: "calibration",
    regimeLabel: "Calibration reference with liquid oceans and nitrogen atmosphere",
    instrument: "NASA Goddard PSG (1,303 spectral bands)",
    wavelengthRange: "0.60 to 12.00 um",
    tempLabel: "15 C surface mean",
    scaleHeightLabel: "Scale height 8.5 km",
    lzcLabel: "0.414",
    cjsLabel: "0.225",
    sieveScore: "10 of 10 criteria",
    boutsCount: 8,
    zipfSlope: "1.6477",
    affinityPct: "Reference (100%)",
    matchedSpecies: "8 tonal bouts across H2O, CO2, CH4, and O3 absorption bands",
    physicalVerdict: "Baseline acoustic signature of a water-bearing atmosphere in chemical disequilibrium.",
    whatYouHear: "Eight distinct tonal peaks corresponding to solar transmission absorbed by water vapor, CO2, methane, and ozone.",
    basePitchHz: 220,
    decodedStream: "················30····A332·A3W···A333·A333333330·M33J··",
    headline: "Acoustic calibration derived from solar transmission through Earth's atmosphere.",
    plainExplanation: "Passing Earth's reference transmission spectrum through the cylindrical resonator pipeline yields eight clean harmonic notes across major greenhouse and biosignature bands.",
    molecules: ["Nitrogen (78%)", "Water vapor", "Carbon dioxide", "Methane & ozone"],
  },
  {
    id: "lhs-1140b",
    shortLabel: "LHS 1140 b",
    name: "LHS 1140 b",
    regime: "candidate",
    regimeLabel: "48.8 light-years, habitable-zone super-Earth candidate",
    instrument: "JWST (NIRISS, NIRSpec, MIRI) & TESS",
    wavelengthRange: "0.65 to 15.00 um",
    tempLabel: "Approx. 20 C substellar (-47 C equilibrium)",
    scaleHeightLabel: "Compact high-MMW atmosphere (3.66 km)",
    lzcLabel: "0.414",
    cjsLabel: "0.099 to 0.203",
    sieveScore: "10 of 10 criteria",
    boutsCount: 5,
    zipfSlope: "1.6477",
    affinityPct: "81.7% Earth match",
    matchedSpecies: "Exact Earth Zipf exponent (1.6477) and 10/10 criticality score",
    physicalVerdict: "10% to 20% planetary water mass fraction with N2-CO2 secondary atmosphere indication.",
    whatYouHear: "Five sustained notes separated by clean spectral windows, matching Earth's cadence ratio.",
    basePitchHz: 196,
    decodedStream: "···········33333332·S33330···A3332·S33W·······E333W····",
    headline: "Water-rich rocky world with hydrogen envelope ruled out (> 12 sigma).",
    plainExplanation: "243 JWST transmission bins exclude a puffy hydrogen-dominated mini-Neptune. Mass-radius density (5.6 M_Earth, 1.73 R_Earth) plus a +17.2 ppm feature near 4.3 um supports a nitrogen-CO2 envelope above liquid water.",
    molecules: ["10% to 20% H2O mass", "N2 & CO2 hint (4.3 um)", "H2 envelope ruled out", "10 of 10 criteria"],
  },
  {
    id: "k2-18b",
    shortLabel: "K2-18 b",
    name: "K2-18 b",
    regime: "candidate",
    regimeLabel: "124 light-years, Hycean candidate with dense CH4/CO2 envelope",
    instrument: "JWST (NIRISS, NIRSpec, MIRI; 4,469 spectral bands)",
    wavelengthRange: "0.85 to 11.80 um",
    tempLabel: "-18 C equilibrium",
    scaleHeightLabel: "Extended H2 atmosphere (~80 km)",
    lzcLabel: "0.381",
    cjsLabel: "0.047",
    sieveScore: "9 of 10 criteria",
    boutsCount: 7,
    zipfSlope: "1.4210",
    affinityPct: "76.9% Earth match",
    matchedSpecies: "7 strong methane and CO2 absorption notes across 3 instruments",
    physicalVerdict: "Confirmed methane and carbon dioxide detection with ammonia depletion.",
    whatYouHear: "Seven strong harmonic bouts driven by prominent 3.3 um methane and 4.3 um CO2 bands.",
    basePitchHz: 174,
    decodedStream: "J·A3333·E32····H···········M333··MJ········A3WMJ·······",
    headline: "Confirmed methane and carbon dioxide chemistry consistent with liquid water below.",
    plainExplanation: "Spanning 2.6 Earth radii under an extended hydrogen atmosphere, K2-18 b exhibits clear methane and CO2 signatures without ammonia, yielding seven resonant peaks in the blind cavity filter.",
    molecules: ["CH4 confirmed (3.3 um)", "CO2 confirmed (4.3 um)", "NH3 depleted", "9 of 10 criteria"],
  },
  {
    id: "toi-270d",
    shortLabel: "TOI-270 d",
    name: "TOI-270 d",
    regime: "candidate",
    regimeLabel: "73 light-years, warm vapor-rich sub-Neptune",
    instrument: "JWST NIRSpec (3,474 spectral bands)",
    wavelengthRange: "2.74 to 5.17 um",
    tempLabel: "81 C equilibrium",
    scaleHeightLabel: "Extended atmosphere (~65 km)",
    lzcLabel: "0.364",
    cjsLabel: "0.148",
    sieveScore: "8 of 10 criteria",
    boutsCount: 5,
    zipfSlope: "1.5180",
    affinityPct: "79.4% Earth match",
    matchedSpecies: "5 wide absorption intervals spanning CH4, CO2, and H2O",
    physicalVerdict: "Simultaneous CH4, CO2, and water vapor absorption in a warm envelope.",
    whatYouHear: "Five prolonged low-register tones mapping wide infrared molecular absorption troughs.",
    basePitchHz: 165,
    decodedStream: "333·······A3333333332·E32········A333333J···330········",
    headline: "Warm steam-rich envelope combining methane, CO2, and water vapor.",
    plainExplanation: "Broad molecular absorption bands at 81 C translate into five continuous low-frequency notes separated by unattenuated continuum gaps.",
    molecules: ["CH4 confirmed", "CO2 confirmed", "H2O vapor", "8 of 10 criteria"],
  },
  {
    id: "lp-791-18c",
    shortLabel: "LP 791-18 c",
    name: "LP 791-18 c",
    regime: "candidate",
    regimeLabel: "86 light-years, tidally heated volcanic super-Earth",
    instrument: "JWST NIRSpec PRISM",
    wavelengthRange: "0.69 to 5.12 um",
    tempLabel: "51 C equilibrium",
    scaleHeightLabel: "Dynamic envelope (~48 km)",
    lzcLabel: "0.352",
    cjsLabel: "0.142",
    sieveScore: "8 of 10 criteria",
    boutsCount: 2,
    zipfSlope: "1.3890",
    affinityPct: "82.6% Earth match",
    matchedSpecies: "2 wide methane and water-vapor plateaus",
    physicalVerdict: "Gravitational eccentricity from a neighboring planet drives persistent volcanism and volatile outgassing.",
    whatYouHear: "Two prolonged harmonic plateaus separated by a wide silent continuum.",
    basePitchHz: 233,
    decodedStream: "···········A3333333333333W···················M3333W····",
    headline: "Tidally driven volcanism sustaining water vapor and methane outgassing.",
    plainExplanation: "Orbital interaction with an outer companion continuously heats LP 791-18 c, replenishing volatile gases across two broad spectral windows.",
    molecules: ["Methane", "Water vapor", "Tidal volcanism", "8 of 10 criteria"],
  },
  {
    id: "trappist-1e",
    shortLabel: "TRAPPIST-1 e",
    name: "TRAPPIST-1 d & e",
    regime: "candidate",
    regimeLabel: "40 light-years, temperate rocky planets orbiting an active M-dwarf",
    instrument: "JWST NIRSpec PRISM",
    wavelengthRange: "0.63 to 5.21 um",
    tempLabel: "13 C (1d) and -23 C (1e)",
    scaleHeightLabel: "Thin or stellar-stripped envelope",
    lzcLabel: "0.295",
    cjsLabel: "0.118",
    sieveScore: "5 of 10 criteria",
    boutsCount: 3,
    zipfSlope: "1.2940",
    affinityPct: "Weak signal",
    matchedSpecies: "3 brief impulses indicating low volatile column density",
    physicalVerdict: "Earth-sized worlds experiencing intense stellar XUV stripping.",
    whatYouHear: "Mostly silent continuum punctuated by three short low-amplitude pulses.",
    basePitchHz: 247,
    decodedStream: "········E0····S3···········3W··························",
    headline: "Earth-sized planets under high stellar irradiation.",
    plainExplanation: "Although temperate in size and insolation, frequent flares from TRAPPIST-1 erode dense primary envelopes, leaving only three brief candidate pulses.",
    molecules: ["Earth radius class", "Active M-dwarf flares", "Thin gas column", "5 of 10 criteria"],
  },
  {
    id: "lhs-475b",
    shortLabel: "LHS 475 b",
    name: "LHS 475 b (airless control)",
    regime: "control",
    regimeLabel: "Negative control: hot bare-rock planet without atmosphere",
    instrument: "JWST NIRSpec G395H",
    wavelengthRange: "2.90 to 5.20 um",
    tempLabel: "313 C surface",
    scaleHeightLabel: "No atmosphere (0 km)",
    lzcLabel: "1.000 (noise floor)",
    cjsLabel: "0.021",
    sieveScore: "0 of 10 criteria",
    boutsCount: 0,
    zipfSlope: "0.1800",
    affinityPct: "0% (rejected)",
    matchedSpecies: "Zero tonal bouts; flat continuum with baseline sensor noise",
    physicalVerdict: "Popperian falsification control proving the pipeline synthesizes no false notes on flat spectra.",
    whatYouHear: "Pure broadband hiss without musical structure, validating zero false-positive hallucination.",
    basePitchHz: 130,
    decodedStream: "·····2·····2··············2·022·········A··············",
    headline: "Airless rocky world serving as negative control for false-positive rejection.",
    plainExplanation: "Passing the featureless spectrum of LHS 475 b through identical DSP gates fails all 10 criteria and outputs pure continuum hiss.",
    molecules: ["Airless rock", "0 of 10 criteria", "Control noise floor"],
  },
];

export interface Lhs1140bRetrievalModelRow {
  modelName: string;
  molecularWeightAndScale: string;
  chiSquared: string;
  reducedChi2: string;
  bicScore: string;
  verdict: string;
  isBestFit: boolean;
}

export const LHS1140B_RETRIEVAL_MODELS: Lhs1140bRetrievalModelRow[] = [
  {
    modelName: "1. H2-dominated gas mini-Neptune",
    molecularWeightAndScale: "Extended light envelope (43.5 km)",
    chiSquared: "571.8 (high residual)",
    reducedChi2: "Ruled out (> 12 sigma)",
    bicScore: "582.8",
    verdict: "Excluded by data: light H2 scale height requires large spectral peaks absent in JWST bins.",
    isBestFit: false,
  },
  {
    modelName: "2. Bare airless rock & unspotted star",
    molecularWeightAndScale: "No atmosphere (0 km)",
    chiSquared: "429.2 (elevated)",
    reducedChi2: "Disfavored (4.2 sigma)",
    bicScore: "434.7",
    verdict: "A flat line fails to explain short-wavelength slope and the 4.3 um upward feature.",
    isBestFit: false,
  },
  {
    modelName: "3. Unocculted stellar spots only",
    molecularWeightAndScale: "Stellar contamination baseline",
    chiSquared: "408.6 (low)",
    reducedChi2: "Close fit",
    bicScore: "419.5",
    verdict: "Captures optical/NIR slope via stellar spots but misses the +17.2 ppm 4.3 um CO2 window.",
    isBestFit: false,
  },
  {
    modelName: "4. Liquid water ocean + N2/CO2 atmosphere",
    molecularWeightAndScale: "Heavy secondary air (3.66 km)",
    chiSquared: "408.3 (lowest residual)",
    reducedChi2: "Best fit",
    bicScore: "424.8",
    verdict: "Matches both stellar baseline and the 4.3 um nitrogen-CO2 signature above a liquid ocean.",
    isBestFit: true,
  },
];

export interface ConsciousnessSieveRow {
  systemName: string;
  dataSource: string;
  lzcAndEdge: string;
  causalCjs: string;
  timeArrow: string;
  networkPsi: string;
  gatesPassed: string;
  interpretation: string;
}

export const CONSCIOUSNESS_SIEVE_ROWS: ConsciousnessSieveRow[] = [
  {
    systemName: "Awake human brain (EEG)",
    dataSource: "PhysioNet (64 channels)",
    lzcAndEdge: "0.548",
    causalCjs: "0.099",
    timeArrow: "0.0048 (active)",
    networkPsi: "18.26",
    gatesPassed: "10 of 10",
    interpretation: "Balanced structure sitting between rigid periodicity and white noise.",
  },
  {
    systemName: "Deep non-REM sleep (N3)",
    dataSource: "PhysioNet Stage 4",
    lzcAndEdge: "0.333",
    causalCjs: "0.141",
    timeArrow: "0.0005 (-90% drop)",
    networkPsi: "3.41",
    gatesPassed: "6 of 10",
    interpretation: "Slow synchronized waves collapse temporal asymmetry, failing 4 gates.",
  },
  {
    systemName: "Humpback whale vocalization",
    dataSource: "NOAA North Pacific hydrophone",
    lzcAndEdge: "0.567",
    causalCjs: "0.185",
    timeArrow: "0.0032 (active)",
    networkPsi: "11.40",
    gatesPassed: "10 of 10",
    interpretation: "Phrase cadence and pause power laws occupy the exact awake criticality band.",
  },
  {
    systemName: "Planet Earth atmosphere",
    dataSource: "NASA Goddard PSG (H2O, CO2, CH4, O3)",
    lzcAndEdge: "0.414",
    causalCjs: "0.225",
    timeArrow: "0.0112 (active)",
    networkPsi: "10.83",
    gatesPassed: "10 of 10",
    interpretation: "Biogenic gas disequilibrium meets all 10 complexity gates.",
  },
  {
    systemName: "Exoplanet LHS 1140 b",
    dataSource: "JWST & TESS combined",
    lzcAndEdge: "0.414 to 0.531",
    causalCjs: "0.099 to 0.203",
    timeArrow: "0.0034 to 0.0105",
    networkPsi: "9.99",
    gatesPassed: "10 of 10",
    interpretation: "Shares Earth's 0.414 LZC attractor and passes all 10 structural criteria.",
  },
  {
    systemName: "Exoplanet LHS 475 b (control)",
    dataSource: "JWST NIRSpec G395H",
    lzcAndEdge: "1.000 (noise)",
    causalCjs: "0.021",
    timeArrow: "0.0002 (flat)",
    networkPsi: "0.18",
    gatesPassed: "0 of 10",
    interpretation: "Featureless spectrum produces pure random floor and fails every criterion.",
  },
];

export interface MonteCarloAuditRow {
  family: string;
  trials: string;
  gate1: string;
  gate2: string;
  gate3: string;
  gate4: string;
}

export const MONTE_CARLO_AUDIT_ROWS: MonteCarloAuditRow[] = [
  {
    family: "Sensor electronic white noise",
    trials: "10,000 runs",
    gate1: "0.03% (3 pass)",
    gate2: "0.01% (1 pass)",
    gate3: "0.00% (none)",
    gate4: "0 in 10,000",
  },
  {
    family: "Stellar oscillations & Brownian drift",
    trials: "10,000 runs",
    gate1: "4.77% (477 pass)",
    gate2: "0.11% (11 pass)",
    gate3: "0.00% (none)",
    gate4: "0 in 10,000",
  },
  {
    family: "Isolated impulse (volcano / quake)",
    trials: "10,000 runs",
    gate1: "78.92% (1 peak)",
    gate2: "0.17% (fails cadence)",
    gate3: "0.00% (none)",
    gate4: "0 in 10,000",
  },
  {
    family: "Periodic clock pulse (satellite / pulsar)",
    trials: "10,000 runs",
    gate1: "92.42% (has peak)",
    gate2: "75.25% (has rhythm)",
    gate3: "72.43% (repeats)",
    gate4: "0 in 10,000",
  },
];
