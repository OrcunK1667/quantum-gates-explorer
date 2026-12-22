import { useState } from 'react';
import { Check, Code2, Copy, Trash2, Workflow, X } from 'lucide-react';
import { GATES, type GateId } from '../quantum/gates';
import { generateCirqCode, generateQiskitCode } from '../quantum/simulator';
import type { Translations } from '../i18n/translations';

interface CircuitBuilderProps {
  circuit: GateId[];
  onRemoveAt: (index: number) => void;
  onClear: () => void;
  t: Translations;
}

type CodeTarget = 'qiskit' | 'cirq';

export function CircuitBuilder({
  circuit,
  onRemoveAt,
  onClear,
  t,
}: CircuitBuilderProps) {
  const [target, setTarget] = useState<CodeTarget>('qiskit');
  const [copied, setCopied] = useState(false);

  const code =
    target === 'qiskit'
      ? generateQiskitCode(circuit, t.emptyCodeComment)
      : generateCirqCode(circuit, t.emptyCodeComment);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback for older or restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/30">
            <Workflow className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white">{t.circuitTitle}</h2>
            <p className="text-xs text-slate-400">{t.circuitSubtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-mono text-purple-200">
            {t.stepCount(circuit.length)}
          </span>
          <button
            type="button"
            onClick={onClear}
            disabled={circuit.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-medium text-purple-200 transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {t.clearCircuit}
          </button>
        </div>
      </div>

      {/* Single-qubit quantum wire */}
      <div className="mb-5 rounded-xl border border-purple-500/25 bg-[#0e091b] px-4 py-5 overflow-x-auto">
        {circuit.length === 0 ? (
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span className="font-mono font-semibold text-purple-300 shrink-0">q0 |0⟩</span>
            <div className="h-[2px] flex-1 min-w-[60px] bg-gradient-to-r from-purple-500/50 to-fuchsia-500/20" />
            <span className="text-xs italic">{t.circuitEmpty}</span>
          </div>
        ) : (
          <div className="relative flex min-w-max items-center">
            <span className="mr-3 rounded-md border border-purple-500/35 bg-purple-500/15 px-2 py-1 font-mono text-xs font-semibold text-purple-200">
              q0 |0⟩
            </span>

            {/* Horizontal wire behind gates */}
            <div className="relative flex items-center gap-3 pr-4">
              <div className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-purple-400/70 via-fuchsia-400/70 to-purple-500/40" />

              {circuit.map((gateId, idx) => {
                const gate = GATES[gateId];
                return (
                  <button
                    key={`${gateId}-${idx}`}
                    type="button"
                    onClick={() => onRemoveAt(idx)}
                    title={`${gate.symbol} — ${t.circuitRemoveHint}`}
                    className={`group relative z-10 flex h-11 w-11 items-center justify-center rounded-lg border bg-[#1a1130] font-mono text-lg font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:border-rose-400 hover:bg-rose-950/70 ${gate.badgeClass}`}
                  >
                    <span className="group-hover:opacity-0 transition-opacity">{gate.symbol}</span>
                    <X className="absolute h-4 w-4 text-rose-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                );
              })}

              {/* End meter badge */}
              <div className="relative z-10 flex h-11 items-center justify-center rounded-lg border border-purple-500/30 bg-[#150f26] px-2.5 font-mono text-xs font-semibold text-purple-300">
                M
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Python Code Generator */}
      <div className="overflow-hidden rounded-xl border border-purple-500/25 bg-[#0b0716]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-500/20 bg-[#140e24] px-3 py-2">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-purple-300" />
            <span className="text-xs font-semibold text-purple-100">{t.codeTitle}</span>

            <div className="ml-2 flex items-center rounded-lg border border-purple-500/25 bg-[#0b0716] p-0.5">
              <button
                type="button"
                onClick={() => setTarget('qiskit')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  target === 'qiskit'
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white'
                    : 'text-slate-400 hover:text-purple-200'
                }`}
              >
                Qiskit
              </button>
              <button
                type="button"
                onClick={() => setTarget('cirq')}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  target === 'cirq'
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white'
                    : 'text-slate-400 hover:text-purple-200'
                }`}
              >
                Cirq
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold text-purple-100 transition hover:border-fuchsia-400 hover:bg-fuchsia-500/20"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                <span className="text-emerald-200">{t.copiedCode}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{t.copyCode}</span>
              </>
            )}
          </button>
        </div>

        <pre className="max-h-72 overflow-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-purple-100">
          <code>{code}</code>
        </pre>
      </div>
    </section>
  );
}
