import { BookOpen, Play } from 'lucide-react';
import { GATE_ORDER, GATES, type GateId } from '../quantum/gates';
import type { Translations } from '../i18n/translations';

interface LearningCardsProps {
  inspectedGate: GateId;
  onInspect: (gateId: GateId) => void;
  onApply: (gateId: GateId) => void;
  t: Translations;
}

export function LearningCards({
  inspectedGate,
  onInspect,
  onApply,
  t,
}: LearningCardsProps) {
  return (
    <section className="glass-panel rounded-2xl p-5">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/20 text-purple-300 ring-1 ring-purple-400/30">
          <BookOpen className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-white">{t.learningTitle}</h2>
          <p className="text-xs text-slate-400">{t.learningSubtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {GATE_ORDER.map((gateId) => {
          const gate = GATES[gateId];
          const text = t.gates[gateId];
          const isSelected = inspectedGate === gateId;

          return (
            <div
              key={gateId}
              onClick={() => onInspect(gateId)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onInspect(gateId);
                }
              }}
              className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'border-fuchsia-400/70 bg-gradient-to-br from-purple-900/45 to-fuchsia-950/35 shadow-lg shadow-fuchsia-600/15'
                  : 'border-purple-500/20 bg-[#0e091b]/90 hover:border-purple-400/50 hover:bg-[#150e28]'
              }`}
            >
              <div>
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border bg-gradient-to-br font-mono text-lg font-bold text-white ${gate.badgeClass}`}
                    >
                      {gate.symbol}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white leading-tight">
                        {text.name}
                      </h3>
                      <span className="text-[11px] font-medium text-fuchsia-300/90">
                        {text.shortRole}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  {text.description}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-purple-500/15 pt-2.5">
                <span className="font-mono text-[10px] text-purple-300/80">
                  {text.axisLabel}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onApply(gateId);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-purple-400/35 bg-purple-500/15 px-2.5 py-1 text-[11px] font-semibold text-purple-100 transition hover:border-fuchsia-400 hover:bg-fuchsia-500/25"
                >
                  <Play className="h-3 w-3" />
                  {t.applyFromCard}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
