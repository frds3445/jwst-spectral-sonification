import { useEffect, useRef, useState } from "react";
import {
  JwstSonificationPlayer,
  type SonificationMode,
} from "../lib/jwst-sonification-audio";
import {
  JWST_PLANET_TARGETS,
  type JwstPlanetStudyTarget,
} from "../lib/jwst-study-data";
import { ExoplanetSpectrumCanvas } from "./ExoplanetSpectrumCanvas";
import {
  Lhs1140bPhysicalProofSection,
  MonteCarloFalsificationSection,
  PlanetaryComparisonTableSection,
  StudyMethodologySection,
} from "./JwstStudyEditorialSections";

function PlanetSelectorBar(props: {
  targets: JwstPlanetStudyTarget[];
  activeId: string;
  onSelect: (target: JwstPlanetStudyTarget) => void;
}) {
  return (
    <nav
      aria-label="Study exoplanets"
      className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-white border border-[#CBD5E1]"
    >
      {props.targets.map((item) => {
        const isActive = item.id === props.activeId;
        const pillClass = isActive ? "bg-[#08142C] text-white" : "text-[#475569] hover:text-[#08142C]";
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => props.onSelect(item)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-100 cursor-pointer ${pillClass}`}
          >
            {item.shortLabel}
          </button>
        );
      })}
    </nav>
  );
}

function resolveCellStyle(ch: string, isCurrent: boolean): string {
  if (isCurrent) return "bg-[#9E1B32] text-white font-bold rounded px-1";
  if (ch === "3") return "text-[#9E1B32] font-bold";
  if (ch === "·") return "text-[#475569]/55";
  return "text-[#08142C] font-semibold";
}

function SymbolicStreamTicker(props: { stream: string; activeSymbolIndex: number | null }) {
  const chars = Array.from(props.stream);
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-2.5 bg-white border border-[#CBD5E1] space-y-1">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#475569]">
        <span>Quantized JWST transmission bands (55 points)</span>
        <span className="font-mono-tech tabular-nums text-[#08142C]">
          {props.activeSymbolIndex !== null
            ? `Band ${props.activeSymbolIndex + 1} of ${chars.length}`
            : "Select a mode below to synthesize audio (keys 1-7 switch planets)"}
        </span>
      </div>
      <div className="font-mono-tech text-xs sm:text-sm tracking-wider flex flex-wrap justify-center gap-0.5 leading-relaxed">
        {chars.map((ch, idx) => (
          <span key={idx} className={resolveCellStyle(ch, props.activeSymbolIndex === idx)}>
            {ch}
          </span>
        ))}
      </div>
    </div>
  );
}

function resolveAudioExplanation(target: JwstPlanetStudyTarget, playingMode: SonificationMode | null): string {
  if (playingMode === "exoplanet") return `Synthesizing ${target.shortLabel}: ${target.whatYouHear}`;
  if (playingMode === "earth") return "Synthesizing Earth NASA PSG baseline (H2O, O3, CH4, CO2).";
  if (playingMode === "animal") return "Synthesizing Earth bioacoustic cadence reference.";
  return target.whatYouHear;
}

function SonificationTriadButtons(props: {
  target: JwstPlanetStudyTarget;
  playingMode: SonificationMode | null;
  onToggleMode: (mode: SonificationMode) => void;
}) {
  const { target, playingMode, onToggleMode } = props;
  return (
    <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
      <button
        type="button"
        onClick={() => onToggleMode("exoplanet")}
        className="bg-[#08142C] hover:bg-[#163264] text-white px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-100 cursor-pointer"
      >
        {playingMode === "exoplanet" ? "Stop audio" : `Listen to ${target.shortLabel}`}
      </button>
      <button
        type="button"
        onClick={() => onToggleMode("earth")}
        className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold border border-[#CBD5E1] bg-white hover:bg-[#F6F8FA] text-[#08142C] transition-colors duration-100 cursor-pointer"
      >
        {playingMode === "earth" ? "Stop audio" : "Compare with Earth"}
      </button>
      <button
        type="button"
        onClick={() => onToggleMode("animal")}
        className="px-5 py-3 rounded-full text-xs sm:text-sm font-semibold border border-[#CBD5E1] bg-white hover:bg-[#F6F8FA] text-[#08142C] transition-colors duration-100 cursor-pointer"
      >
        {playingMode === "animal" ? "Stop audio" : "Compare bio-cadence"}
      </button>
    </div>
  );
}

function hasNavModifier(ev: KeyboardEvent): boolean {
  if (ev.metaKey) return true;
  if (ev.ctrlKey) return true;
  return ev.altKey;
}

function resolveTargetIndexFromKey(ev: KeyboardEvent, activeId: string): number | null {
  if (hasNavModifier(ev)) return null;
  const total = JWST_PLANET_TARGETS.length;
  const numericIdx = Number.parseInt(ev.key, 10) - 1;
  if (numericIdx >= 0) {
    return numericIdx < total ? numericIdx : null;
  }
  const curIdx = JWST_PLANET_TARGETS.findIndex((t) => t.id === activeId);
  if (ev.key === "ArrowRight") return (curIdx + 1) % total;
  if (ev.key === "ArrowLeft") return (curIdx - 1 + total) % total;
  return null;
}

export function JwstExoplanetStudyPage() {
  const [activeTarget, setActiveTarget] = useState<JwstPlanetStudyTarget>(JWST_PLANET_TARGETS[1]);
  const [playingMode, setPlayingMode] = useState<SonificationMode | null>(null);
  const [activeSymbolIdx, setActiveSymbolIdx] = useState<number | null>(null);
  const playerRef = useRef<JwstSonificationPlayer | null>(null);

  useEffect(() => {
    playerRef.current = new JwstSonificationPlayer();
    return () => playerRef.current?.stop();
  }, []);

  const stopPlayback = () => {
    playerRef.current?.stop();
    setPlayingMode(null);
    setActiveSymbolIdx(null);
  };

  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const nextIdx = resolveTargetIndexFromKey(ev, activeTarget.id);
      if (nextIdx === null) return;
      stopPlayback();
      setActiveTarget(JWST_PLANET_TARGETS[nextIdx]);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTarget.id]);

  const togglePlayback = (target: JwstPlanetStudyTarget, mode: SonificationMode) => {
    if (playingMode === mode) {
      stopPlayback();
      return;
    }
    setPlayingMode(mode);
    playerRef.current?.play({
      target,
      mode,
      onTick: setActiveSymbolIdx,
      onEnded: () => {
        setPlayingMode(null);
        setActiveSymbolIdx(null);
      },
    });
  };

  return (
    <div className="w-full min-h-dvh bg-[#F6F8FA] text-[#08142C]">
      <section className="w-full min-h-dvh flex flex-col justify-between">
        <header className="w-full px-6 sm:px-10 pt-4 pb-2 flex flex-col items-center gap-2.5">
          <div className="w-full flex flex-wrap items-center justify-between gap-3">
            <span className="font-grotesque text-base font-extrabold text-[#08142C]">
              JWST Spectral Sonification
            </span>
            <PlanetSelectorBar
              targets={JWST_PLANET_TARGETS}
              activeId={activeTarget.id}
              onSelect={(target) => {
                stopPlayback();
                setActiveTarget(target);
              }}
            />
            <a
              href="https://kalopsia.me"
              className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-[#08142C] border border-[#CBD5E1] transition-colors duration-100"
            >
              Live Portfolio
            </a>
          </div>
        </header>

        <div className="relative flex-1 min-h-[200px] h-[250px] w-full max-w-5xl mx-auto">
          <ExoplanetSpectrumCanvas boost={playingMode !== null} />
        </div>

        <footer className="w-full px-6 pb-8 flex flex-col items-center text-center gap-2.5">
          <p className="font-mono-tech text-xs font-semibold text-[#9E1B32]">
            {activeTarget.regimeLabel} | {activeTarget.instrument}
          </p>
          <h1 className="font-grotesque text-3xl sm:text-4xl font-extrabold tracking-tight text-[#08142C]">
            {activeTarget.name}
          </h1>
          <p className="text-xs sm:text-[15px] text-[#1E293B] max-w-2xl">{activeTarget.plainExplanation}</p>
          <SymbolicStreamTicker stream={activeTarget.decodedStream} activeSymbolIndex={activeSymbolIdx} />
          <SonificationTriadButtons
            target={activeTarget}
            playingMode={playingMode}
            onToggleMode={(mode) => togglePlayback(activeTarget, mode)}
          />
          <p className="text-xs font-medium text-[#475569] max-w-2xl pt-1">
            {resolveAudioExplanation(activeTarget, playingMode)}
          </p>
        </footer>
      </section>

      <StudyMethodologySection />
      <Lhs1140bPhysicalProofSection />
      <PlanetaryComparisonTableSection
        targets={JWST_PLANET_TARGETS}
        activeId={activeTarget.id}
        onPlayTarget={(target) => {
          setActiveTarget(target);
          window.scrollTo({ top: 0, behavior: "smooth" });
          togglePlayback(target, "exoplanet");
        }}
      />
      <MonteCarloFalsificationSection />
    </div>
  );
}
