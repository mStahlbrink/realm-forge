import { useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import type { ProgressionStage, StageId } from '../types/rotmg';

export interface StageNavigatorProps {
  stages: ProgressionStage[];
  activeStageId: StageId;
  onSelectStage: (stageId: StageId) => void;
}

export function StageNavigator({
  stages,
  activeStageId,
  onSelectStage,
}: StageNavigatorProps) {
  const orderedStages = useMemo(
    () => [...stages].sort((a, b) => a.stageNumber - b.stageNumber),
    [stages],
  );

  return (
    <nav aria-label="Gear progression stages" className="w-full">
      <div className="flex gap-2.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0">
        {orderedStages.map((stage, index) => {
          const isActive = stage.id === activeStageId;
          const nonAvoidItems = stage.items.filter((i) => i.priority !== 'AVOID');
          const itemCount = nonAvoidItems.length;
          const mustHaveCount = nonAvoidItems.filter(
            (i) => i.priority === 'MUST HAVE',
          ).length;

          return (
            <div key={stage.id} className="relative flex min-w-[162px] flex-1 lg:min-w-0">
              <button
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-current={isActive ? 'step' : undefined}
                className={`group relative flex w-full flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition-all ${
                  isActive
                    ? 'border-amber-400/70 bg-[#151c31] shadow-[0_0_24px_rgba(245,158,11,0.16)]'
                    : 'border-[#1f2740] bg-[#101421] hover:border-[#324068] hover:bg-[#131a2c]'
                }`}
              >
                {/* Top Active Accent Bar */}
                {isActive && (
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500" />
                )}

                <div className="flex items-center justify-between gap-2">
                  {/* Stage Number Badge */}
                  <span
                    className={`font-mono-stat inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[11px] font-bold transition-colors ${
                      isActive
                        ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                        : 'border-[#283354] bg-[#090b12] text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    {stage.stageNumber}
                  </span>

                  {/* Item Count Pill */}
                  <span
                    className={`font-mono-stat inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold transition-colors ${
                      isActive
                        ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                        : 'border-[#253050] bg-[#0b0f1b] text-slate-400 group-hover:border-[#324068] group-hover:text-slate-300'
                    }`}
                    title={
                      mustHaveCount === 1
                        ? '1 Must-Have pick'
                        : `${mustHaveCount} Must-Have picks`
                    }
                  >
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Stage Title */}
                <div className="mt-2.5">
                  <div className="text-[10px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                    Stage {stage.stageNumber}
                  </div>
                  <div
                    className={`font-display mt-0.5 truncate text-sm font-bold tracking-wide ${
                      isActive ? 'text-white' : 'text-slate-200 group-hover:text-white'
                    }`}
                  >
                    {stage.shortTitle}
                  </div>
                </div>

                {/* Stage Accent Bar */}
                <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#090b12]">
                  <div
                    className={`h-full w-full rounded-full transition-colors duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-300 shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                        : 'bg-[#222c49] group-hover:bg-[#324068]'
                    }`}
                  />
                </div>
              </button>

              {/* Desktop Step Connector Chevron */}
              {index < orderedStages.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -right-2.5 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full border border-[#242e4d] bg-[#090b12] p-0.5 text-slate-500 lg:flex"
                >
                  <ChevronRight className="h-2.5 w-2.5" />
                </span>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
