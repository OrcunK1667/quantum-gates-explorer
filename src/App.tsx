import { useEffect, useMemo, useRef, useState } from 'react';
import { Orbit } from 'lucide-react';
import { BlochSphere, type RotationAnimation } from './components/BlochSphere';
import { CircuitBuilder } from './components/CircuitBuilder';
import { GatePalette } from './components/GatePalette';
import { Header } from './components/Header';
import { LearningCards } from './components/LearningCards';
import { MathPanel } from './components/MathPanel';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { GATES, type GateId } from './quantum/gates';
import {
  getProbabilities,
  simulateCircuit,
  stateToBloch,
} from './quantum/simulator';

const LANG_STORAGE_KEY = 'quantum-gates-explorer-lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'tr';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [circuit, setCircuit] = useState<GateId[]>([]);
  const [selectedGate, setSelectedGate] = useState<GateId>('H');
  const [hoveredGate, setHoveredGate] = useState<GateId | null>(null);
  const [animation, setAnimation] = useState<RotationAnimation | null>(null);
  const animCounterRef = useRef(0);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  const state = useMemo(() => simulateCircuit(circuit), [circuit]);
  const probabilities = useMemo(() => getProbabilities(state), [state]);
  const bloch = useMemo(() => stateToBloch(state), [state]);

  const lastGate = circuit.length > 0 ? circuit[circuit.length - 1] : null;
  const inspectedGate: GateId = hoveredGate ?? selectedGate;

  const handleApplyGate = (gateId: GateId) => {
    const prevBloch = bloch;
    const nextCircuit = [...circuit, gateId];
    const nextState = simulateCircuit(nextCircuit);
    const nextBloch = stateToBloch(nextState);
    const gate = GATES[gateId];

    animCounterRef.current += 1;
    setAnimation({
      id: animCounterRef.current,
      from: [prevBloch.x, prevBloch.y, prevBloch.z],
      to: [nextBloch.x, nextBloch.y, nextBloch.z],
      axis: gate.rotationAxis,
      angle: gate.rotationAngle,
      color: gate.accentHex,
    });

    setCircuit(nextCircuit);
    setSelectedGate(gateId);
  };

  const handleUndo = () => {
    if (circuit.length === 0) return;
    const nextCircuit = circuit.slice(0, -1);
    setCircuit(nextCircuit);
    setAnimation(null);
    if (nextCircuit.length > 0) {
      setSelectedGate(nextCircuit[nextCircuit.length - 1]);
    }
  };

  const handleReset = () => {
    setCircuit([]);
    setAnimation(null);
  };

  const handleRemoveAt = (index: number) => {
    const nextCircuit = circuit.filter((_, i) => i !== index);
    setCircuit(nextCircuit);
    setAnimation(null);
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-100">
      <Header language={language} onLanguageChange={setLanguage} t={t} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Row: Simulator & Bloch Sphere + Math & Probabilities */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="glass-panel flex flex-col gap-5 rounded-2xl p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/30">
                  <Orbit className="h-4 w-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">{t.simulatorTitle}</h2>
                  <p className="text-xs text-slate-400">{t.simulatorSubtitle}</p>
                </div>
              </div>

              <span className="rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-2.5 py-1 text-xs font-mono font-semibold text-fuchsia-200">
                {t.lastGateLabel}: {lastGate ?? t.noGateSelected}
              </span>
            </div>

            <BlochSphere coords={bloch} animation={animation} t={t} />

            <div className="border-t border-purple-500/15 pt-4">
              <GatePalette
                selectedGate={lastGate}
                canUndo={circuit.length > 0}
                onApplyGate={handleApplyGate}
                onHoverGate={setHoveredGate}
                onUndo={handleUndo}
                onReset={handleReset}
                t={t}
              />
            </div>
          </section>

          <div className="lg:col-span-5">
            <MathPanel
              inspectedGate={inspectedGate}
              state={state}
              probabilities={probabilities}
              t={t}
            />
          </div>
        </div>

        {/* Circuit Builder & Code Generator */}
        <CircuitBuilder
          circuit={circuit}
          onRemoveAt={handleRemoveAt}
          onClear={handleReset}
          t={t}
        />

        {/* Quick Learning Cards */}
        <LearningCards
          inspectedGate={inspectedGate}
          onInspect={(g) => setSelectedGate(g)}
          onApply={handleApplyGate}
          t={t}
        />
      </main>

      <footer className="mt-4 border-t border-purple-500/15 py-5 text-center text-xs text-slate-500 px-4">
        <p>{t.footerNote}</p>
      </footer>
    </div>
  );
}
