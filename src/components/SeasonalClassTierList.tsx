import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Info,
  Layers,
  Trophy,
  Users,
} from 'lucide-react';
import {
  SEASONAL_META_2026,
  SEASONAL_META_NOTES,
  TIER_ORDER,
  type ClassTierRank,
} from '../data/seasonalMeta2026';
import { ClassSprite } from './RotmgSprites';

export interface SeasonalClassTierListProps {
  onSelectClass?: (classId: string) => void;
}

const TIER_STYLES: Record<
  ClassTierRank,
  {
    block: string;
    rowBorder: string;
    badge: string;
    bar: string;
    label: string;
  }
> = {
  S: {
    block:
      'bg-gradient-to-b from-amber-400 via-amber-500 to-orange-600 text-[#0c0904] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]',
    rowBorder: 'border-amber-400/35 bg-amber-500/[0.04]',
    badge: 'border-amber-400/55 bg-amber-500/20 text-amber-200',
    bar: 'from-amber-400 to-orange-500',
    label: 'Meta Kings',
  },
  A: {
    block:
      'bg-gradient-to-b from-rose-400 via-rose-500 to-red-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]',
    rowBorder: 'border-rose-400/30 bg-rose-500/[0.035]',
    badge: 'border-rose-400/50 bg-rose-500/18 text-rose-200',
    bar: 'from-rose-400 to-orange-400',
    label: 'Top Contenders',
  },
  B: {
    block:
      'bg-gradient-to-b from-emerald-400 via-emerald-500 to-teal-600 text-[#04140e] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]',
    rowBorder: 'border-emerald-400/28 bg-emerald-500/[0.03]',
    badge: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
    bar: 'from-emerald-400 to-teal-400',
    label: 'Strong & Viable',
  },
  C: {
    block:
      'bg-gradient-to-b from-sky-400 via-sky-500 to-blue-600 text-[#04101b] shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]',
    rowBorder: 'border-sky-400/28 bg-sky-500/[0.03]',
    badge: 'border-sky-400/45 bg-sky-500/18 text-sky-200',
    bar: 'from-sky-400 to-blue-500',
    label: 'Situational',
  },
  D: {
    block:
      'bg-gradient-to-b from-indigo-400 via-indigo-500 to-violet-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]',
    rowBorder: 'border-indigo-400/28 bg-indigo-500/[0.03]',
    badge: 'border-indigo-400/45 bg-indigo-500/18 text-indigo-200',
    bar: 'from-indigo-400 to-violet-500',
    label: 'Niche / Risky',
  },
  E: {
    block:
      'bg-gradient-to-b from-slate-500 via-slate-600 to-slate-700 text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]',
    rowBorder: 'border-slate-500/30 bg-slate-500/[0.03]',
    badge: 'border-slate-400/40 bg-slate-500/18 text-slate-300',
    bar: 'from-slate-400 to-slate-500',
    label: 'Outpaced',
  },
};

export function SeasonalClassTierList({
  onSelectClass,
}: SeasonalClassTierListProps) {
  const [viewMode, setViewMode] = useState<'tiers' | 'popularity'>('tiers');

  const maxPercent = useMemo(
    () => Math.max(...SEASONAL_META_2026.map((c) => c.seasonalPercent)),
    [],
  );

  const byTier = useMemo(() => {
    return TIER_ORDER.map((tier) => {
      const classes = SEASONAL_META_2026.filter((c) => c.tier === tier).sort(
        (a, b) => b.seasonalPercent - a.seasonalPercent,
      );
      const totalShare = Number(
        classes.reduce((sum, c) => sum + c.seasonalPercent, 0).toFixed(1),
      );
      return { tier, classes, totalShare };
    });
  }, []);

  const byPopularity = useMemo(
    () =>
      [...SEASONAL_META_2026].sort(
        (a, b) => b.seasonalPercent - a.seasonalPercent || a.name.localeCompare(b.name),
      ),
    [],
  );

  const topPlayed = byPopularity[0];
  const sTierShare = byTier[0]?.totalShare ?? 0;

  return (
    <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
      {/* Header */}
      <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#141a2d] via-[#101421] to-[#131829] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/45 bg-amber-500/15 text-amber-300">
                <Trophy className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                2026 Seasonal Class Tier List (S–E) &amp; Player Share
              </h2>
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                All 19 Classes
              </span>
            </div>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
              Every class ranked from <strong className="text-amber-300">S</strong> to{' '}
              <strong className="text-slate-300">E</strong> tier for 2026 seasonal PPE &amp;
              endgame play alongside estimated % of seasonal players. Click any class to jump
              straight to its gear guide.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex shrink-0 items-center rounded-xl border border-[#253050] bg-[#090b12] p-1">
            <button
              type="button"
              onClick={() => setViewMode('tiers')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                viewMode === 'tiers'
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>S–E Tier Board</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('popularity')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                viewMode === 'popularity'
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/45'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Popularity % Rank</span>
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-[#0f1320]">
              <ClassSprite classId={topPlayed.classId} alt={topPlayed.name} className="h-7 w-7" />
            </div>
            <div className="min-w-0">
              <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Most Played Seasonal
              </div>
              <div className="font-display text-sm font-bold text-slate-100">
                {topPlayed.name}{' '}
                <span className="font-mono-stat text-amber-300">
                  {topPlayed.seasonalPercent.toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/12 font-display text-lg font-extrabold text-amber-300">
              S
            </div>
            <div className="min-w-0">
              <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                S-Tier Combined Share
              </div>
              <div className="font-display text-sm font-bold text-slate-100">
                <span className="font-mono-stat text-amber-300">{sTierShare}%</span>{' '}
                <span className="text-xs font-normal text-slate-400">across 4 classes</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/12 text-cyan-300">
              <Users className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                External Reference
              </div>
              <a
                href={SEASONAL_META_NOTES.gleffVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-display text-xs font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
              >
                <span>{SEASONAL_META_NOTES.gleffVideoLabel}</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-vault-grid p-5 sm:p-6">
        {viewMode === 'tiers' ? (
          <div className="space-y-3.5">
            {byTier.map(({ tier, classes, totalShare }) => {
              const style = TIER_STYLES[tier];
              return (
                <div
                  key={tier}
                  className={`flex flex-col overflow-hidden rounded-xl border sm:flex-row ${style.rowBorder}`}
                >
                  {/* Tier Letter Block */}
                  <div
                    className={`flex shrink-0 flex-row items-center justify-between gap-2 px-4 py-2.5 sm:w-28 sm:flex-col sm:justify-center sm:px-3 sm:py-4 ${style.block}`}
                  >
                    <div className="flex items-center gap-2 sm:flex-col sm:gap-0.5">
                      <span className="font-display text-3xl leading-none font-extrabold tracking-tight sm:text-4xl">
                        {tier}
                      </span>
                      <span className="text-[10px] font-extrabold tracking-wider uppercase opacity-85">
                        {style.label}
                      </span>
                    </div>
                    <div className="font-mono-stat text-[11px] font-bold opacity-90 sm:mt-1">
                      {totalShare.toFixed(1)}% share
                    </div>
                  </div>

                  {/* Class Cards in Tier */}
                  <div className="grid flex-1 grid-cols-1 gap-2.5 p-3 md:grid-cols-2 xl:grid-cols-3">
                    {classes.map((cls) => {
                      const barWidth = Math.max(
                        12,
                        Math.round((cls.seasonalPercent / maxPercent) * 100),
                      );
                      return (
                        <button
                          key={cls.classId}
                          type="button"
                          onClick={() => onSelectClass?.(cls.classId)}
                          className="group flex flex-col justify-between gap-2 rounded-xl border border-[#222c4a] bg-[#0b0e18]/95 p-3 text-left transition-all hover:border-amber-400/55 hover:bg-[#121728]"
                        >
                          <div className="flex items-start justify-between gap-2.5">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#273253] bg-[#080a11] p-1">
                                <ClassSprite
                                  classId={cls.classId}
                                  alt={cls.name}
                                  className="h-7 w-7"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-display text-sm font-bold text-slate-50 group-hover:text-amber-200">
                                    {cls.name}
                                  </span>
                                  {cls.reworkTag && (
                                    <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase text-emerald-300">
                                      {cls.reworkTag}
                                    </span>
                                  )}
                                </div>
                                <div className="truncate text-[11px] font-medium text-cyan-300/90">
                                  {cls.role}
                                </div>
                              </div>
                            </div>

                            <div className="flex shrink-0 flex-col items-end">
                              <span className="font-mono-stat text-sm font-bold text-amber-300">
                                {cls.seasonalPercent.toFixed(1)}%
                              </span>
                              <span className="font-mono-stat text-[9px] text-slate-500">
                                seasonal
                              </span>
                            </div>
                          </div>

                          {/* Share Bar */}
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#141a2c]">
                            <div
                              className={`h-full rounded-full bg-gradient-to-r ${style.bar}`}
                              style={{ width: `${barWidth}%` }}
                            />
                          </div>

                          <p className="text-[11px] leading-relaxed text-slate-300">
                            {cls.justification}
                          </p>

                          <div className="flex items-center justify-between border-t border-[#181f34] pt-2 font-mono-stat text-[10px] text-slate-400">
                            <span>0-DEF DPS: {cls.weaponDps0Def.toLocaleString()}</span>
                            <span className="inline-flex items-center gap-0.5 text-amber-300/90 opacity-80 group-hover:opacity-100">
                              Gear Guide
                              <ArrowUpRight className="h-3 w-3" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Popularity % Ranked Horizontal Bar Chart */
          <div className="overflow-hidden rounded-xl border border-[#1f2740] bg-[#0b0e18]">
            <div className="divide-y divide-[#171e32]">
              {byPopularity.map((cls, idx) => {
                const style = TIER_STYLES[cls.tier];
                const barWidth = Math.max(
                  6,
                  Math.round((cls.seasonalPercent / maxPercent) * 100),
                );
                return (
                  <button
                    key={cls.classId}
                    type="button"
                    onClick={() => onSelectClass?.(cls.classId)}
                    className="group flex w-full flex-col gap-2 px-4 py-3 text-left transition-colors hover:bg-[#12182a] sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="flex items-center gap-3 sm:w-52 sm:shrink-0">
                      <span className="font-mono-stat w-6 text-right text-xs font-bold text-slate-500">
                        #{idx + 1}
                      </span>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#263152] bg-[#080a11] p-1">
                        <ClassSprite
                          classId={cls.classId}
                          alt={cls.name}
                          className="h-7 w-7"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-display text-sm font-bold text-slate-100 group-hover:text-amber-200">
                            {cls.name}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-extrabold ${style.badge}`}
                          >
                            {cls.tier}
                          </span>
                        </div>
                        <div className="truncate text-[11px] text-slate-400">{cls.role}</div>
                      </div>
                    </div>

                    {/* Visual Share Bar */}
                    <div className="flex flex-1 items-center gap-3">
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-[#13192b] ring-1 ring-[#202944]">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${style.bar} transition-all duration-300`}
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                      <span className="font-mono-stat w-14 shrink-0 text-right text-sm font-bold text-amber-300">
                        {cls.seasonalPercent.toFixed(1)}%
                      </span>
                    </div>

                    <div className="hidden items-center gap-3 font-mono-stat text-[11px] text-slate-400 lg:flex">
                      <span className="w-28 text-right">
                        {cls.weaponDps0Def.toLocaleString()} DPS
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-amber-300" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Transparent Data-Basis Note */}
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#222c4a] bg-[#0b0e18]/90 px-3.5 py-2.5 text-xs leading-relaxed text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <span>{SEASONAL_META_NOTES.sourceNote}</span>
        </div>
      </div>
    </section>
  );
}
