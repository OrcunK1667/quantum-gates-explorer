import { Sigma, Sparkles } from 'lucide-react';
import { formatAmplitude } from '../quantum/complex';
import { GATES, type GateId } from '../quantum/gates';
import type { QubitState } from '../quantum/simulator';
import type { Translations } from '../i18n/translations';

interface MathPanelProps {
  inspectedGate: GateId;
  state: QubitState;
  probabilities: { p0: number; p1: number };
  t: Translations;
}

export function MathPanel({
  inspectedGate,
  state,
  probabilities,
  t,
}: MathPanelProps) {
  const gate = GATES[inspectedGate];
  const gateText = t.gates[inspectedGate];

  const alphaStr = formatAmplitude(state.alpha);
  const betaStr = formatAmplitude(state.beta);

  return (
    <section className="glass-panel flex flex-col gap-5 rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300 ring-1 ring-purple-400/30">
            <Sigma className="h-4 w-4" />
          </div>
          <h2 className="text-base font-semibold text-white">{t.mathTitle}</h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-purple-500/30 bg-purple-500/15 px-2.5 py-0.5 text-xs font-mono font-semibold text-fuchsia-200">
          {t.inspectingLabel}: {gate.symbol}
        </span>
      </div>

      {/* Live state vector */}
      <div className="rounded-xl border border-purple-500/25 bg-[#0e091b] p-4">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-purple-300/80">
          <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
          {t.stateVectorLabel}
        </div>
        <div className="font-mono text-base sm:text-lg text-white break-words">
          <span className="text-fuchsia-300">|ψ⟩</span>{' '}
          <span className="text-slate-400">=</span>{' '}
          <span className="text-purple-200 font-semibold">{alphaStr}</span>
          <span className="text-purple-400 font-semibold">|0⟩</span>{' '}
          <span className="text-slate-400">+</span>{' '}
          <span className="text-fuchsia-200 font-semibold">{betaStr}</span>
          <span className="text-fuchsia-400 font-semibold">|1⟩</span>
        </div>
      </div>

      {/* Measurement probabilities */}
      <div className="rounded-xl border border-purple-500/25 bg-[#0e091b] p-4">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-purple-300/80">
          {t.probabilitiesLabel}
        </div>

        <div className="flex flex-col gap-3.5">
          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm font-mono">
              <span className="text-purple-200 font-semibold">P(|0⟩) = |α|²</span>
              <span className="text-white font-bold tabular-nums" data-testid="prob-0">
                {probabilities.p0.toFixed(1)}%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-purple-950/80 ring-1 ring-purple-500/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-purple-400 transition-all duration-500 ease-out shadow-[0_0_12px_rgba(168,85,247,0.65)]"
                style={{ width: `${Math.max(0, Math.min(100, probabilities.p0))}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm font-mono">
              <span className="text-fuchsia-200 font-semibold">P(|1⟩) = |β|²</span>
              <span className="text-white font-bold tabular-nums" data-testid="prob-1">
                {probabilities.p1.toFixed(1)}%
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-purple-950/80 ring-1 ring-fuchsia-500/20">
              <div
                className="h-full rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400 transition-all duration-500 ease-out shadow-[0_0_12px_rgba(217,70,239,0.65)]"
                style={{ width: `${Math.max(0, Math.min(100, probabilities.p1))}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2x2 Unitary Matrix */}
      <div className="rounded-xl border border-purple-500/25 bg-[#0e091b] p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300/80">
            {t.unitaryMatrixLabel}
          </span>
          <span className="text-xs font-medium text-fuchsia-300">{gateText.axisLabel}</span>
        </div>

        <div className="flex flex-col items-center justify-center py-2">
          <div className="flex items-center gap-3 font-mono text-base sm:text-lg text-white">
            <span className="text-fuchsia-300 font-bold">{gate.symbol}</span>
            <span className="text-slate-400">=</span>
            {gate.matrixPrefix && (
              <span className="text-purple-200 font-semibold">{gate.matrixPrefix}</span>
            )}
            <div className="relative px-4 py-2.5">
              {/* Left bracket */}
              <div className="absolute left-0 top-0 bottom-0 w-2.5 rounded-l border-l-2 border-t-2 border-b-2 border-purple-400/80" />
              {/* Matrix entries */}
              <div className="grid grid-cols-2 gap-x-7 gap-y-2.5 text-center font-semibold">
                <span className="text-white">{gate.displayMatrix[0][0]}</span>
                <span className="text-purple-200">{gate.displayMatrix[0][1]}</span>
                <span className="text-purple-200">{gate.displayMatrix[1][0]}</span>
                <span className="text-fuchsia-200">{gate.displayMatrix[1][1]}</span>
              </div>
              {/* Right bracket */}
              <div className="absolute right-0 top-0 bottom-0 w-2.5 rounded-r border-r-2 border-t-2 border-b-2 border-purple-400/80" />
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-slate-400">
            <span className="font-semibold text-purple-200">{gateText.name}:</span>{' '}
            {gateText.tooltip}
          </p>
        </div>
      </div>
    </section>
  );
}
