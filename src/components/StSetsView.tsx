import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Crown,
  Flame,
  Layers,
  MapPin,
  Package,
  RotateCcw,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import {
  ALL_ST_SETS,
  type StSetEntry,
  type StSetPiece,
  type StSetVerdict,
} from '../data/stSets';
import { ALL_CLASSES } from '../data/classes';
import { findDungeonByName } from '../data/dungeons';
import { LootBagIcon, WeaponIcon } from './RotmgIcons';
import { ClassSprite, ItemSprite } from './RotmgSprites';

export interface StSetsViewProps {
  onSelectClass: (classId: string) => void;
  onOpenLootFinder: (dungeonQuery: string) => void;
  initialQuery?: string;
}

type VerdictFilter = 'All' | StSetVerdict;
type GenerationFilter = 'All' | 'Reworked / Modern' | 'Legacy';

const VERDICT_FILTERS: VerdictFilter[] = [
  'All',
  'Early/Mid Power Spike',
  'Endgame Viable',
  'Niche / Swapout',
  'Collectible / Skip',
];

const GENERATION_OPTIONS: { value: GenerationFilter; label: string }[] = [
  { value: 'All', label: 'All Eras' },
  { value: 'Reworked / Modern', label: 'Modern' },
  { value: 'Legacy', label: 'Legacy' },
];

const BONUS_TIER_STEPS: ReadonlyArray<2 | 3 | 4> = [2, 3, 4];

const TOTAL_SETS = ALL_ST_SETS.length;
const TOTAL_CLASSES = ALL_CLASSES.length;
const TOTAL_PIECES = ALL_ST_SETS.reduce((sum, set) => sum + set.pieces.length, 0);

const CLASS_TOTAL_COUNTS: Record<string, number> = ALL_ST_SETS.reduce<
  Record<string, number>
>((acc, set) => {
  acc[set.classId] = (acc[set.classId] ?? 0) + 1;
  return acc;
}, {});

const SEARCH_INDEX_BY_ID: Record<string, string> = Object.fromEntries(
  ALL_ST_SETS.map((set) => {
    const tokens = [
      set.name,
      set.className,
      set.classId,
      set.weaponType,
      set.verdict,
      set.verdictNote,
      set.generation ?? '',
      set.generation === 'Reworked / Modern' ? 'modern reworked' : 'legacy classic',
      ...set.primaryDungeons,
      ...set.pieces.flatMap((piece) => [piece.name, piece.slot, ...piece.sources]),
      ...set.bonuses.flatMap((tier) => [
        `${tier.pieces}pc`,
        ...tier.stats.flatMap((st) => [st.text, st.stat]),
      ]),
      ...set.totalBonus.flatMap((st) => [st.text, st.stat]),
    ];
    return [set.id, tokens.join(' ').toLowerCase()];
  }),
);

interface VerdictStyleConfig {
  topStripe: string;
  badge: string;
  pillActive: string;
  pillInactive: string;
  noteBox: string;
  noteLabel: string;
  countPill: string;
}

const VERDICT_STYLES: Record<StSetVerdict, VerdictStyleConfig> = {
  'Early/Mid Power Spike': {
    topStripe: 'from-orange-400 via-amber-400 to-emerald-400',
    badge:
      'border-emerald-400/45 bg-gradient-to-r from-emerald-500/18 to-amber-500/14 text-emerald-100 shadow-sm shadow-emerald-950/50',
    pillActive:
      'border-emerald-400/75 bg-gradient-to-r from-emerald-500/22 to-amber-500/18 text-emerald-50 ring-1 ring-emerald-400/35 shadow-sm shadow-emerald-950/60',
    pillInactive:
      'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-200/85 hover:border-emerald-400/55 hover:bg-emerald-500/14 hover:text-emerald-100',
    noteBox: 'border-emerald-400/25 border-l-emerald-400 bg-emerald-500/[0.06]',
    noteLabel: 'text-emerald-300',
    countPill: 'bg-emerald-950/70 text-emerald-200 border-emerald-400/30',
  },
  'Endgame Viable': {
    topStripe: 'from-orange-400 via-amber-300 to-purple-400',
    badge:
      'border-purple-400/50 bg-gradient-to-r from-purple-500/20 to-amber-500/15 text-purple-100 shadow-sm shadow-purple-950/50',
    pillActive:
      'border-purple-400/75 bg-gradient-to-r from-purple-500/24 to-amber-500/18 text-purple-50 ring-1 ring-purple-400/35 shadow-sm shadow-purple-950/60',
    pillInactive:
      'border-purple-500/25 bg-purple-500/[0.07] text-purple-200/85 hover:border-purple-400/55 hover:bg-purple-500/16 hover:text-purple-100',
    noteBox: 'border-purple-400/25 border-l-purple-400 bg-purple-500/[0.07]',
    noteLabel: 'text-purple-300',
    countPill: 'bg-purple-950/70 text-purple-200 border-purple-400/30',
  },
  'Niche / Swapout': {
    topStripe: 'from-orange-400 via-amber-400/75 to-cyan-400',
    badge: 'border-cyan-400/45 bg-cyan-500/14 text-cyan-100',
    pillActive:
      'border-cyan-400/75 bg-cyan-500/22 text-cyan-50 ring-1 ring-cyan-400/35 shadow-sm shadow-cyan-950/60',
    pillInactive:
      'border-cyan-500/25 bg-cyan-500/[0.06] text-cyan-200/85 hover:border-cyan-400/55 hover:bg-cyan-500/14 hover:text-cyan-100',
    noteBox: 'border-cyan-400/25 border-l-cyan-400 bg-cyan-500/[0.06]',
    noteLabel: 'text-cyan-300',
    countPill: 'bg-cyan-950/70 text-cyan-200 border-cyan-400/30',
  },
  'Collectible / Skip': {
    topStripe: 'from-orange-500/65 via-slate-500/55 to-slate-600/30',
    badge: 'border-slate-500/45 bg-slate-500/14 text-slate-300',
    pillActive:
      'border-slate-400/70 bg-slate-500/25 text-slate-100 ring-1 ring-slate-400/30 shadow-sm shadow-black/50',
    pillInactive:
      'border-[#293352] bg-[#0b0e18] text-slate-400 hover:border-slate-400/45 hover:bg-[#141b2e] hover:text-slate-200',
    noteBox: 'border-[#252f4d] border-l-slate-500 bg-[#0b0f1b]',
    noteLabel: 'text-slate-400',
    countPill: 'bg-[#090b12] text-slate-300 border-slate-600/40',
  },
};

const SLOT_LABEL_STYLES: Record<StSetPiece['slot'], string> = {
  Weapon: 'text-amber-300',
  Ability: 'text-cyan-300',
  Armor: 'text-purple-300',
  Ring: 'text-orange-300',
};

const TIER_HEADER_STYLES: Record<
  2 | 3 | 4,
  { card: string; pill: string; label: string }
> = {
  2: {
    card: 'border-[#222b47] bg-[#0b0f1b]',
    pill: 'border-orange-400/25 bg-orange-500/10 text-orange-200/90',
    label: '2 Pieces',
  },
  3: {
    card: 'border-orange-400/20 bg-[#0c101d]',
    pill: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
    label: '3 Pieces',
  },
  4: {
    card: 'border-orange-400/35 bg-gradient-to-b from-orange-500/[0.08] to-[#0b0f1b]',
    pill: 'border-orange-400/55 bg-orange-500/22 text-orange-100',
    label: '4 Pieces',
  },
};

function getStatChipClass(stat: string, value: number): string {
  if (value < 0) {
    return 'border-red-500/40 bg-red-950/45 text-red-300';
  }
  switch (stat.toUpperCase()) {
    case 'HP':
      return 'border-rose-400/35 bg-rose-500/12 text-rose-200';
    case 'MP':
      return 'border-sky-400/35 bg-sky-500/12 text-sky-200';
    case 'ATT':
      return 'border-amber-400/35 bg-amber-500/12 text-amber-200';
    case 'DEX':
      return 'border-orange-400/35 bg-orange-500/12 text-orange-200';
    case 'SPD':
      return 'border-yellow-400/35 bg-yellow-500/12 text-yellow-200';
    case 'DEF':
      return 'border-emerald-400/35 bg-emerald-500/12 text-emerald-200';
    case 'VIT':
      return 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200';
    case 'WIS':
      return 'border-indigo-400/35 bg-indigo-500/12 text-indigo-200';
    default:
      return 'border-slate-500/35 bg-slate-500/12 text-slate-200';
  }
}

function VerdictIcon({
  verdict,
  className = 'h-3.5 w-3.5',
}: {
  verdict: StSetVerdict;
  className?: string;
}) {
  switch (verdict) {
    case 'Early/Mid Power Spike':
      return <Zap className={className} />;
    case 'Endgame Viable':
      return <Crown className={className} />;
    case 'Niche / Swapout':
      return <Sparkles className={className} />;
    case 'Collectible / Skip':
      return <Package className={className} />;
  }
}

function matchesSearchTokens(setId: string, tokens: string[]): boolean {
  if (tokens.length === 0) return true;
  const hay = SEARCH_INDEX_BY_ID[setId] ?? '';
  return tokens.every((token) => hay.includes(token));
}

function StSetCard({
  set,
  onSelectClass,
  onOpenLootFinder,
}: {
  set: StSetEntry;
  onSelectClass: (classId: string) => void;
  onOpenLootFinder: (dungeonQuery: string) => void;
}) {
  const verdictStyle = VERDICT_STYLES[set.verdict];
  const shownDungeons = set.primaryDungeons.slice(0, 3);
  const extraDungeons = set.primaryDungeons.slice(3);
  const isModern = set.generation === 'Reworked / Modern';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-lg shadow-black/40 transition-all hover:border-orange-400/45 hover:shadow-[0_12px_32px_rgba(249,115,22,0.09)]">
      {/* Orange ST + Verdict Accent Stripe */}
      <div className={`h-1 w-full bg-gradient-to-r ${verdictStyle.topStripe}`} />

      {/* Card Header */}
      <div className="flex flex-col gap-3 px-4 pt-4 pb-3 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-400/35 bg-[#090b12] p-1 shadow-[inset_0_0_12px_rgba(249,115,22,0.14)]">
            <ClassSprite
              classId={set.classId}
              alt={set.className}
              className="h-8 w-8"
            />
          </div>

          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold leading-tight tracking-wide text-slate-50">
              {set.name}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-orange-200">
                {set.className}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#283252] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                <WeaponIcon
                  weaponType={set.weaponType}
                  className="h-3 w-3 text-amber-300"
                />
                {set.weaponType}
              </span>
              {set.generation && (
                <span
                  className={`inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider ${
                    isModern
                      ? 'border-orange-400/35 bg-orange-500/12 text-orange-200'
                      : 'border-[#2c3554] bg-[#090b12] text-slate-400'
                  }`}
                >
                  {isModern ? 'Modern' : 'Legacy'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* 2026 Verdict Badge */}
        <span
          className={`inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 font-display text-[11px] font-bold tracking-wide ${verdictStyle.badge}`}
        >
          <VerdictIcon verdict={set.verdict} className="h-3.5 w-3.5 shrink-0" />
          <span>{set.verdict}</span>
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-3 px-4 pb-4 sm:px-5">
        {/* 4-Piece Equipment Bar (Weapon → Ability → Armor → Ring) */}
        <div className="rounded-xl border border-[#1d253d] bg-[#090b12] bg-vault-grid p-2.5">
          <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
            <span className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest text-orange-300/90">
              <LootBagIcon tierKind="ST" className="h-3.5 w-3.5" />
              4-Piece Equipment Bar
            </span>
            <span className="font-mono-stat text-[10px] text-slate-500">
              Hover sprite for stats
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {set.pieces.map((piece) => {
              const primarySource = piece.sources[0] ?? 'Various Sources';
              const allSourcesTitle = piece.sources.join(' • ');
              return (
                <div
                  key={`${set.id}-${piece.slot}-${piece.name}`}
                  className="flex flex-col items-center rounded-lg border border-[#1d253d] bg-[#0e1220]/95 px-2 py-2.5 text-center transition-colors hover:border-orange-400/35 hover:bg-[#13192b]"
                >
                  <span
                    className={`font-mono-stat text-[10px] font-bold uppercase tracking-wider ${SLOT_LABEL_STYLES[piece.slot]}`}
                  >
                    {piece.slot}
                  </span>

                  <div className="mt-1.5">
                    <ItemSprite
                      itemName={piece.name}
                      slot={piece.slot}
                      tierKind="ST"
                      size="md"
                    />
                  </div>

                  <div
                    title={piece.name}
                    className="mt-2 line-clamp-2 min-h-[2rem] text-xs font-bold leading-snug text-slate-100"
                  >
                    {piece.name}
                  </div>

                  <div
                    title={allSourcesTitle}
                    className="mt-1 w-full truncate font-mono-stat text-[10px] text-slate-400"
                  >
                    {primarySource}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Set Bonus Breakdown (2pc / 3pc / 4pc + Combined Total) */}
        <div className="space-y-2">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {BONUS_TIER_STEPS.map((tierCount) => {
              const tier = set.bonuses.find((b) => b.pieces === tierCount);
              const tierStyle = TIER_HEADER_STYLES[tierCount];

              return (
                <div
                  key={`${set.id}-tier-${tierCount}`}
                  className={`flex flex-col gap-1.5 rounded-xl border p-2.5 ${tierStyle.card}`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${tierStyle.pill}`}
                    >
                      {tierStyle.label}
                    </span>
                    {tier && tier.stats.length > 0 && (
                      <span className="font-mono-stat text-[10px] text-slate-500">
                        +{tier.stats.length}
                      </span>
                    )}
                  </div>

                  {tier && tier.stats.length > 0 ? (
                    <div className="flex flex-wrap gap-1">
                      {tier.stats.map((st, idx) => (
                        <span
                          key={`${set.id}-${tierCount}-${st.stat}-${idx}`}
                          className={`inline-flex items-center rounded-md border px-1.5 py-0.5 font-mono-stat text-[11px] font-semibold leading-none ${getStatChipClass(
                            st.stat,
                            st.value,
                          )}`}
                        >
                          {st.text}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono-stat text-[10px] italic text-slate-500">
                      Unlocks at 4pc
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Highlighted Total 4-Piece Bonus Summary Bar */}
          <div className="flex flex-col gap-2 rounded-xl border border-orange-400/35 bg-gradient-to-r from-orange-500/[0.12] via-amber-500/[0.07] to-[#0b0f1b] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-orange-200">
              <Flame className="h-3.5 w-3.5 text-orange-400" />
              Total 4-Piece Bonus
            </span>

            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {set.totalBonus.map((st, idx) => (
                <span
                  key={`${set.id}-total-${st.stat}-${idx}`}
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-bold leading-tight shadow-sm shadow-black/30 ${getStatChipClass(
                    st.stat,
                    st.value,
                  )}`}
                >
                  {st.text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 2026 Meta Verdict Note */}
        <div
          className={`rounded-xl border border-l-2 px-3.5 py-2.5 ${verdictStyle.noteBox}`}
        >
          <div
            className={`mb-1 font-mono-stat text-[10px] font-bold uppercase tracking-widest ${verdictStyle.noteLabel}`}
          >
            2026 Meta Verdict
          </div>
          <p className="text-xs leading-relaxed text-slate-200/95">
            {set.verdictNote}
          </p>
        </div>
      </div>

      {/* Card Footer: Drop Dungeons + Class Guide CTA */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-[#1c233a] bg-[#0c101c]/95 px-4 py-3 sm:px-5">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {shownDungeons.map((dungeon) => {
            const meta = findDungeonByName(dungeon);
            return (
              <button
                key={`${set.id}-dungeon-${dungeon}`}
                type="button"
                onClick={() => onOpenLootFinder(dungeon)}
                title={`Inspect ${dungeon} drops in Loot Finder`}
                className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#263152] bg-[#101526] px-2 py-1 text-[11px] font-medium text-slate-200 transition-all hover:border-cyan-400/55 hover:bg-cyan-500/12 hover:text-cyan-100"
              >
                {meta ? (
                  <img
                    src={meta.sprite}
                    alt={meta.name}
                    loading="lazy"
                    decoding="async"
                    className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                  />
                ) : (
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400/85" />
                )}
                <span className="truncate">{dungeon}</span>
              </button>
            );
          })}

          {extraDungeons.length > 0 && (
            <span
              title={extraDungeons.join(', ')}
              className="inline-flex items-center rounded-lg border border-[#263152] bg-[#090b12] px-2 py-1 font-mono-stat text-[10px] font-semibold text-slate-400"
            >
              +{extraDungeons.length} more
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectClass(set.classId)}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-orange-400/45 bg-orange-500/12 px-3 py-1.5 font-display text-xs font-bold tracking-wide text-orange-200 transition-all hover:border-orange-300/75 hover:bg-orange-500/22 hover:text-orange-50"
        >
          <span>{set.className} Guide</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}

export function StSetsView({
  onSelectClass,
  onOpenLootFinder,
  initialQuery,
}: StSetsViewProps) {
  const [query, setQuery] = useState<string>(initialQuery ?? '');
  const [verdictFilter, setVerdictFilter] = useState<VerdictFilter>('All');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [generationFilter, setGenerationFilter] =
    useState<GenerationFilter>('All');

  useEffect(() => {
    if (initialQuery && initialQuery.trim() !== '') {
      setQuery(initialQuery);
      setVerdictFilter('All');
      setClassFilter('all');
      setGenerationFilter('All');
    }
  }, [initialQuery]);

  const searchTokens = useMemo(
    () =>
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [query],
  );

  // Live verdict pill counts (scoped to active search, class, and generation filters)
  const verdictCounts = useMemo(() => {
    const counts: Record<VerdictFilter, number> = {
      All: 0,
      'Early/Mid Power Spike': 0,
      'Endgame Viable': 0,
      'Niche / Swapout': 0,
      'Collectible / Skip': 0,
    };

    for (const set of ALL_ST_SETS) {
      if (classFilter !== 'all' && set.classId !== classFilter) continue;
      if (generationFilter !== 'All' && set.generation !== generationFilter)
        continue;
      if (!matchesSearchTokens(set.id, searchTokens)) continue;
      counts.All += 1;
      counts[set.verdict] += 1;
    }

    return counts;
  }, [classFilter, generationFilter, searchTokens]);

  // Live per-class counts (scoped to active search, verdict, and generation filters)
  const classMatchCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const set of ALL_ST_SETS) {
      if (verdictFilter !== 'All' && set.verdict !== verdictFilter) continue;
      if (generationFilter !== 'All' && set.generation !== generationFilter)
        continue;
      if (!matchesSearchTokens(set.id, searchTokens)) continue;
      counts[set.classId] = (counts[set.classId] ?? 0) + 1;
    }
    return counts;
  }, [verdictFilter, generationFilter, searchTokens]);

  const filteredSets = useMemo(() => {
    return ALL_ST_SETS.filter((set) => {
      if (classFilter !== 'all' && set.classId !== classFilter) return false;
      if (verdictFilter !== 'All' && set.verdict !== verdictFilter) return false;
      if (generationFilter !== 'All' && set.generation !== generationFilter)
        return false;
      if (!matchesSearchTokens(set.id, searchTokens)) return false;
      return true;
    });
  }, [classFilter, verdictFilter, generationFilter, searchTokens]);

  const hasActiveFilters =
    query.trim() !== '' ||
    verdictFilter !== 'All' ||
    classFilter !== 'all' ||
    generationFilter !== 'All';

  const hasNonClassFilters =
    query.trim() !== '' ||
    verdictFilter !== 'All' ||
    generationFilter !== 'All';

  const resetFilters = () => {
    setQuery('');
    setVerdictFilter('All');
    setClassFilter('all');
    setGenerationFilter('All');
  };

  return (
    <div className="space-y-6">
      {/* Header & Filter Controls Card */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/45">
        <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500" />

        <div className="bg-gradient-to-r from-[#171525] via-[#101421] to-[#151828] px-5 py-5 sm:px-6">
          {/* Title Row + Live Counters */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-400/45 bg-orange-500/15 shadow-[0_0_20px_rgba(249,115,22,0.18)]">
                  <LootBagIcon tierKind="ST" className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-slate-50 sm:text-2xl">
                    Complete 2026 ST Set Gallery &amp; Bonus Inspector
                  </h2>
                </div>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Browse every 4-piece Set Tier (ST) set across all 19 classes.
                Hover any piece for full in-game stats, inspect exact
                2pc/3pc/4pc set bonuses, and filter by 2026 progression verdict.
              </p>
            </div>

            {/* Live Stat Counters */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-lg border border-orange-400/35 bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-orange-300">{TOTAL_SETS}</span>{' '}
                <span className="text-slate-400">ST Sets</span>
              </div>
              <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-amber-300">
                  {TOTAL_CLASSES}
                </span>{' '}
                <span className="text-slate-400">Classes</span>
              </div>
              <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-cyan-300">{TOTAL_PIECES}</span>{' '}
                <span className="text-slate-400">Pieces</span>
              </div>
              <div className="rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-emerald-200">
                  {filteredSets.length}
                </span>{' '}
                <span className="text-emerald-300/80">Shown</span>
              </div>
            </div>
          </div>

          {/* Search Input + Generation Toggle */}
          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search set, class, weapon, piece name, dungeon, stat bonus (e.g. +100 HP, Cursed Library, Kogbold)..."
                aria-label="Search ST sets, classes, pieces, dungeons, stats, or verdicts"
                className="w-full rounded-xl border border-[#253050] bg-[#090b12] py-2.5 pr-10 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-orange-400/70 focus:outline-none focus:ring-2 focus:ring-orange-400/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-[#1a2238] hover:text-slate-100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter ST sets by era"
              className="inline-flex shrink-0 items-center rounded-xl border border-[#253050] bg-[#090b12] p-1"
            >
              {GENERATION_OPTIONS.map((opt) => {
                const active = generationFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setGenerationFilter(opt.value)}
                    className={`rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                      active
                        ? 'border border-orange-400/45 bg-orange-500/20 text-orange-100 shadow-sm'
                        : 'border border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Verdict Filter Pills */}
          <div className="mt-4">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                2026 Progression Verdict
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-orange-400/40 bg-orange-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-orange-200 transition-colors hover:border-orange-300/65 hover:bg-orange-500/22"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset Filters
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {VERDICT_FILTERS.map((verdict) => {
                const isActive = verdictFilter === verdict;
                const count = verdictCounts[verdict];

                if (verdict === 'All') {
                  return (
                    <button
                      key="verdict-all"
                      type="button"
                      onClick={() => setVerdictFilter('All')}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-display text-xs font-bold tracking-wide transition-all ${
                        isActive
                          ? 'border-orange-400/75 bg-orange-500/22 text-orange-50 ring-1 ring-orange-400/35 shadow-sm shadow-orange-950/60'
                          : 'border-[#273150] bg-[#0b0e18] text-slate-300 hover:border-orange-400/45 hover:bg-[#141a2c] hover:text-slate-100'
                      }`}
                    >
                      <Layers className="h-3.5 w-3.5 text-orange-300" />
                      <span>All</span>
                      <span className="rounded-md border border-orange-400/30 bg-[#090b12]/80 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-orange-200">
                        {count}
                      </span>
                    </button>
                  );
                }

                const style = VERDICT_STYLES[verdict];
                return (
                  <button
                    key={verdict}
                    type="button"
                    onClick={() =>
                      setVerdictFilter((prev) =>
                        prev === verdict ? 'All' : verdict,
                      )
                    }
                    className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-display text-xs font-bold tracking-wide transition-all ${
                      isActive ? style.pillActive : style.pillInactive
                    }`}
                  >
                    <VerdictIcon verdict={verdict} className="h-3.5 w-3.5" />
                    <span>{verdict}</span>
                    <span
                      className={`rounded-md border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${style.countPill}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Class Filter Strip (All 19 Classes) */}
          <div className="mt-4 border-t border-[#1d253d] pt-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Quick Class Filter ({TOTAL_CLASSES} Classes)
              </span>
              {classFilter !== 'all' && (
                <span className="font-mono-stat text-[10px] text-orange-300">
                  Filtering 1 class — click again to show all
                </span>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setClassFilter('all')}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-display text-xs font-bold tracking-wide transition-all ${
                  classFilter === 'all'
                    ? 'border-orange-400/75 bg-orange-500/20 text-orange-50 ring-1 ring-orange-400/30 shadow-sm'
                    : 'border-[#242e4d] bg-[#0b0e18] text-slate-300 hover:border-orange-400/40 hover:bg-[#141b2e] hover:text-slate-100'
                }`}
              >
                <span>All Classes ({TOTAL_CLASSES})</span>
              </button>

              {ALL_CLASSES.map((c) => {
                const isSelected = classFilter === c.id;
                const totalForClass = CLASS_TOTAL_COUNTS[c.id] ?? 0;
                const matchingForClass = classMatchCounts[c.id] ?? 0;
                const displayCount = hasNonClassFilters
                  ? matchingForClass
                  : totalForClass;
                const isZeroMatch = hasNonClassFilters && matchingForClass === 0;

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setClassFilter((prev) => (prev === c.id ? 'all' : c.id))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs font-medium transition-all ${
                      isSelected
                        ? 'border-orange-400/80 bg-orange-500/22 text-orange-50 ring-1 ring-orange-400/35 shadow-sm shadow-orange-950/50'
                        : isZeroMatch
                          ? 'border-[#1d243b] bg-[#090b12]/70 text-slate-500 opacity-60 hover:opacity-100 hover:border-[#2c3759] hover:text-slate-300'
                          : 'border-[#242e4d] bg-[#0b0e18] text-slate-200 hover:border-orange-400/45 hover:bg-[#151c30] hover:text-slate-50'
                    }`}
                  >
                    <ClassSprite
                      classId={c.id}
                      alt={c.name}
                      className="h-5 w-5"
                    />
                    <span>{c.name}</span>
                    <span
                      className={`rounded px-1 py-0.5 font-mono-stat text-[10px] font-bold leading-none ${
                        isSelected
                          ? 'bg-orange-950/75 text-orange-200'
                          : 'bg-[#141b2e] text-slate-400'
                      }`}
                    >
                      {displayCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ST Set Cards Grid or Empty State */}
      {filteredSets.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#1f2740] bg-[#101421] px-6 py-16 text-center shadow-lg shadow-black/35">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-orange-400/30 bg-orange-500/10">
            <LootBagIcon tierKind="ST" className="h-7 w-7 opacity-80" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-slate-100">
            No matching ST sets found
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-400">
            Try clearing your search query or resetting the active class, era,
            and 2026 verdict filters to browse all {TOTAL_SETS} sets.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-orange-400/45 bg-orange-500/15 px-4 py-2 font-display text-xs font-bold tracking-wide text-orange-200 transition-colors hover:border-orange-300/70 hover:bg-orange-500/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredSets.map((set) => (
            <StSetCard
              key={set.id}
              set={set}
              onSelectClass={onSelectClass}
              onOpenLootFinder={onOpenLootFinder}
            />
          ))}
        </div>
      )}
    </div>
  );
}
