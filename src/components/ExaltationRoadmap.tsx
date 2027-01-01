import { CheckCircle2, Crown, Flame, MapPin, Sparkles } from 'lucide-react';
import type { ClassGuide, ExaltRouteStep } from '../types/rotmg';

export type ExaltStatKey = ExaltRouteStep['stat'];

export interface ExaltationRoadmapProps {
  classGuide: ClassGuide;
  exalts: Record<'DEX' | 'SPD' | 'WIS' | 'VIT' | 'DEF' | 'ATT' | 'MANA' | 'LIFE', number>;
  onCycleExalt: (stat: 'DEX' | 'SPD' | 'WIS' | 'VIT' | 'DEF' | 'ATT' | 'MANA' | 'LIFE') => void;
}

interface StatPalette {
  label: string;
  unit: string;
  perTier: number;
  text: string;
  badge: string;
  pipFilled: string;
  cardHover: string;
}

const STAT_PALETTE: Record<ExaltStatKey, StatPalette> = {
  DEX: {
    label: 'Dexterity',
    unit: 'DEX',
    perTier: 1,
    text: 'text-orange-300',
    badge: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
    pipFilled: 'bg-orange-400 border-orange-300 shadow-[0_0_8px_rgba(251,146,60,0.75)]',
    cardHover: 'hover:border-orange-400/50',
  },
  SPD: {
    label: 'Speed',
    unit: 'SPD',
    perTier: 1,
    text: 'text-emerald-300',
    badge: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
    pipFilled: 'bg-emerald-400 border-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.75)]',
    cardHover: 'hover:border-emerald-400/50',
  },
  WIS: {
    label: 'Wisdom',
    unit: 'WIS',
    perTier: 1,
    text: 'text-blue-300',
    badge: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
    pipFilled: 'bg-blue-400 border-blue-300 shadow-[0_0_8px_rgba(96,165,250,0.75)]',
    cardHover: 'hover:border-blue-400/50',
  },
  VIT: {
    label: 'Vitality',
    unit: 'VIT',
    perTier: 1,
    text: 'text-rose-300',
    badge: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
    pipFilled: 'bg-rose-400 border-rose-300 shadow-[0_0_8px_rgba(251,113,133,0.75)]',
    cardHover: 'hover:border-rose-400/50',
  },
  DEF: {
    label: 'Defense',
    unit: 'DEF',
    perTier: 1,
    text: 'text-slate-200',
    badge: 'border-slate-400/40 bg-slate-500/20 text-slate-100',
    pipFilled: 'bg-slate-200 border-white shadow-[0_0_8px_rgba(226,232,240,0.7)]',
    cardHover: 'hover:border-slate-300/50',
  },
  ATT: {
    label: 'Attack',
    unit: 'ATT',
    perTier: 1,
    text: 'text-purple-300',
    badge: 'border-purple-400/40 bg-purple-500/15 text-purple-200',
    pipFilled: 'bg-purple-400 border-purple-300 shadow-[0_0_8px_rgba(192,132,252,0.75)]',
    cardHover: 'hover:border-purple-400/50',
  },
  MANA: {
    label: 'Mana',
    unit: 'MP',
    perTier: 5,
    text: 'text-amber-300',
    badge: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    pipFilled: 'bg-amber-400 border-amber-200 shadow-[0_0_8px_rgba(251,191,36,0.8)]',
    cardHover: 'hover:border-amber-400/50',
  },
  LIFE: {
    label: 'Life',
    unit: 'HP',
    perTier: 5,
    text: 'text-cyan-300',
    badge: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    pipFilled: 'bg-cyan-400 border-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.8)]',
    cardHover: 'hover:border-cyan-400/50',
  },
};

export function ExaltationRoadmap({
  classGuide,
  exalts,
  onCycleExalt,
}: ExaltationRoadmapProps) {
  const orderedSteps = [...classGuide.exaltRoute].sort((a, b) => a.order - b.order);

  const clampLevel = (stat: ExaltStatKey): number => {
    const raw = exalts[stat] ?? 0;
    return Math.max(0, Math.min(5, raw));
  };

  const totalExalts = orderedSteps.reduce((sum, step) => sum + clampLevel(step.stat), 0);
  const maxPossible = orderedSteps.length * 5 || 40;
  const maxedStatsCount = orderedSteps.filter((step) => clampLevel(step.stat) === 5).length;
  const progressPercent = Math.round((totalExalts / maxPossible) * 100);
  const nextRecommendedStat = orderedSteps.find((step) => clampLevel(step.stat) < 5)?.stat;

  return (
    <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
      {/* Header & Total Progress Summary */}
      <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#131829] via-[#101421] to-[#131829] px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Crown className="h-5 w-5 text-amber-400" />
              <h2 className="font-display text-xl font-bold tracking-wide text-slate-100">
                8-Stat Exaltation Farming Order
              </h2>
              {totalExalts === maxPossible && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-amber-200">
                  <Sparkles className="h-3 w-3" />
                  Fully Exalted
                </span>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              Recommended {classGuide.name} progression sequence. Click any stat card to cycle its
              Exaltation rank (<span className="font-mono-stat text-slate-300">0/5 → 5/5</span>).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-[#242e4d] bg-[#090b12] px-4 py-2 text-right">
              <div className="font-mono-stat text-[10px] uppercase tracking-widest text-slate-400">
                Class Progress
              </div>
              <div className="flex items-baseline gap-1.5 font-mono-stat">
                <span
                  className={`text-xl font-bold ${
                    totalExalts === maxPossible ? 'text-amber-300' : 'text-cyan-300'
                  }`}
                >
                  {totalExalts}
                </span>
                <span className="text-sm text-slate-500">/ {maxPossible} Exalts</span>
              </div>
            </div>

            <div className="rounded-xl border border-[#242e4d] bg-[#090b12] px-4 py-2 text-right">
              <div className="font-mono-stat text-[10px] uppercase tracking-widest text-slate-400">
                Maxed Stats
              </div>
              <div className="font-mono-stat text-xl font-bold text-amber-300">
                {maxedStatsCount}
                <span className="text-sm font-normal text-slate-500"> / 8</span>
              </div>
            </div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between font-mono-stat text-[11px] text-slate-400">
            <span>
              {nextRecommendedStat
                ? `Next Recommended Priority: ${nextRecommendedStat}`
                : 'All 8 Exaltations Complete!'}
            </span>
            <span className="text-slate-300">{progressPercent}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full border border-[#1f2740] bg-[#090b12]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                totalExalts === maxPossible
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500'
                  : 'bg-gradient-to-r from-cyan-500 via-purple-500 to-amber-400'
              }`}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 8-Stat Interactive Cards */}
      <div className="bg-vault-grid p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {orderedSteps.map((step) => {
            const level = clampLevel(step.stat);
            const isMaxed = level === 5;
            const isNextPriority = nextRecommendedStat === step.stat;
            const palette = STAT_PALETTE[step.stat];
            const bonusAmount = level * palette.perTier;

            return (
              <button
                key={step.stat}
                type="button"
                onClick={() => onCycleExalt(step.stat)}
                aria-label={`Priority ${step.order}: ${step.stat} (${palette.label}), currently ${level} of 5. Click to cycle exaltation tier.`}
                className={`group relative flex flex-col rounded-xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 ${
                  isMaxed
                    ? 'border-amber-400/50 bg-gradient-to-br from-amber-500/10 via-[#0d111d] to-[#0b0e18] shadow-md shadow-amber-950/25'
                    : isNextPriority
                      ? 'border-cyan-400/45 bg-[#0e1424] shadow-md shadow-cyan-950/20'
                      : `border-[#1f2740] bg-[#0b0e18] ${palette.cardHover} hover:bg-[#111728]`
                }`}
              >
                {/* Top Row: Order + Stat + Level & Bonus */}
                <div className="flex w-full items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono-stat text-xs font-bold ${
                        isMaxed
                          ? 'border-amber-400/50 bg-amber-500/20 text-amber-200'
                          : isNextPriority
                            ? 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200'
                            : 'border-[#293354] bg-[#101421] text-slate-300'
                      }`}
                    >
                      #{step.order}
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded border px-2 py-0.5 font-mono-stat text-xs font-bold tracking-wider ${palette.badge}`}
                        >
                          {step.stat}
                        </span>
                        <span className="font-display text-sm font-semibold text-slate-200">
                          {palette.label}
                        </span>
                        {isNextPriority && (
                          <span className="inline-flex items-center gap-1 rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                            <Flame className="h-3 w-3" />
                            Next
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1.5 font-mono-stat">
                      {isMaxed && <CheckCircle2 className="h-4 w-4 text-amber-400" />}
                      <span
                        className={`text-sm font-bold ${
                          isMaxed ? 'text-amber-300' : level > 0 ? palette.text : 'text-slate-400'
                        }`}
                      >
                        {level}/5
                      </span>
                    </div>
                    <span className="font-mono-stat text-[11px] text-slate-400">
                      {bonusAmount > 0 ? `+${bonusAmount} ${palette.unit}` : `+0 ${palette.unit}`}
                    </span>
                  </div>
                </div>

                {/* 5 Glowing Exaltation Pips */}
                <div className="mt-3.5 flex w-full items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((tier) => {
                    const filled = tier <= level;
                    return (
                      <div
                        key={tier}
                        className={`h-2.5 flex-1 rounded-sm border transition-all duration-200 ${
                          filled
                            ? isMaxed
                              ? 'border-amber-200 bg-amber-400 shadow-[0_0_9px_rgba(251,191,36,0.8)]'
                              : palette.pipFilled
                            : 'border-[#232c47] bg-[#090b12] group-hover:border-[#324068]'
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Dungeons Row */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#253050] bg-[#101421] px-2.5 py-1 text-xs font-medium text-slate-100">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{step.primaryDungeon}</span>
                  </span>

                  {step.altDungeon && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-500/25 bg-cyan-500/8 px-2.5 py-1 text-xs font-medium text-cyan-200">
                      <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                        ALT
                      </span>
                      <span>{step.altDungeon}</span>
                    </span>
                  )}
                </div>

                {/* Class-Specific Reasoning */}
                <p className="mt-3 border-t border-[#1b2238] pt-2.5 text-xs leading-relaxed text-slate-300">
                  {step.reason}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
