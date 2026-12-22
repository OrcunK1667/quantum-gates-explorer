import { RotateCcw, Undo2 } from 'lucide-react';
import { GATE_ORDER, GATES, type GateId } from '../quantum/gates';
import type { Translations } from '../i18n/translations';

interface GatePaletteProps {
  selectedGate: GateId | null;
  canUndo: boolean;
  onApplyGate: (gateId: GateId) => void;
  onHoverGate: (gateId: GateId | null) => void;
  onUndo: () => void;
  onReset: () => void;
  t: Translations;
}

export function GatePalette({
  selectedGate,
  canUndo,
  onApplyGate,
  onHoverGate,
  onUndo,
  onReset,
  t,
}: GatePaletteProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-semibold uppercase tracking-wider text-purple-300/90">
          {t.controlsTitle}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title={t.undoTooltip}
            className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 transition hover:border-purple-400/60 hover:bg-purple-500/20 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Undo2 className="h-3.5 w-3.5" />
            {t.undoBtn}
          </button>
          <button
            type="button"
            onClick={onReset}
            title={t.resetTooltip}
            className="inline-flex items-center gap-1.5 rounded-lg border border-fuchsia-500/40 bg-fuchsia-500/15 px-3 py-1.5 text-xs font-semibold text-fuchsia-100 transition hover:border-fuchsia-400 hover:bg-fuchsia-500/25 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.resetBtn}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
        {GATE_ORDER.map((gateId) => {
          const gate = GATES[gateId];
          const gateText = t.gates[gateId];
          const isActive = selectedGate === gateId;

          return (
            <button
              key={gateId}
              type="button"
              onClick={() => onApplyGate(gateId)}
              onMouseEnter={() => onHoverGate(gateId)}
              onMouseLeave={() => onHoverGate(null)}
              title={gateText.tooltip}
              aria-label={`${gateText.name} — ${gateText.tooltip}`}
              className={`group relative flex flex-col items-center justify-center rounded-xl border bg-gradient-to-br px-2 py-3 transition-all duration-200 active:scale-95 ${
                gate.badgeClass
              } ${
                isActive
                  ? 'ring-2 ring-fuchsia-400/75 shadow-lg shadow-fuchsia-600/25 -translate-y-0.5'
                  : 'hover:-translate-y-0.5 hover:shadow-lg hover:shadow-purple-600/25'
              }`}
            >
              <span className="font-mono text-2xl font-bold tracking-tight text-white drop-shadow">
                {gate.symbol}
              </span>
              <span className="mt-1 text-[10px] font-medium text-purple-100/80 text-center leading-tight line-clamp-1">
                {gateText.shortRole}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
