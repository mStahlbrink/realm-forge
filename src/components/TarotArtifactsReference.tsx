import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Compass,
  Dices,
  Flame,
  Lightbulb,
  Lock,
  MapPin,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ARTIFACTS_CATALOG,
  MAJOR_ARCANA_TAROTS,
  resolveEnchantTarot,
  type ArtifactEntry,
  type ArtifactKind,
  type DustColor,
  type EnchantCategory,
  type EnchantTarotInfo,
  type TarotBoostMatch,
} from '../data/tarotEnchants';

export type TarotArtifactsReferenceProps = {
  initialLookupQuery?: string;
};

type DirectoryFilter = 'ALL' | ArtifactKind;

const QUICK_PICK_ENCHANTS = [
  'Flurry of Blows',
  'Overwhelming Strikes',
  '% Mana Regen IV',
  'Stat Mod Multiplier IV',
  'MP Cost Reduction IV',
  'Relative DEF (%)',
  'Katalonian Matrix Enhancement',
  'Lucky Streak',
  'Hellfire Edge',
  "Jester's Trick",
] as const;

const DEFAULT_LOOKUP_ENCHANT = 'Katalonian Matrix Enhancement';

function findMatchingArtifact(query: string): ArtifactEntry | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const exact = ARTIFACTS_CATALOG.find(
    (art) =>
      art.name.toLowerCase() === q ||
      art.shortName.toLowerCase() === q ||
      art.id.toLowerCase() === q,
  );
  if (exact) return exact;
  if (q.length < 5) return null;
  return (
    ARTIFACTS_CATALOG.find(
      (art) =>
        art.name.toLowerCase().includes(q) ||
        q.includes(art.name.toLowerCase()) ||
        art.shortName.toLowerCase().includes(q),
    ) ?? null
  );
}

function formatDustLabel(cost: number, color: DustColor): string {
  if (cost === 0) return '0 Dust';
  const colorName =
    color === 'green' ? 'Green' : color === 'red' ? 'Red' : 'Purple';
  return `${cost} ${colorName} Dust`;
}

function getDustBadgeClass(cost: number, color: DustColor): string {
  if (cost === 0) {
    return 'border-yellow-400/45 bg-yellow-500/12 text-yellow-200';
  }
  switch (color) {
    case 'green':
      return 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200';
    case 'red':
      return 'border-rose-400/40 bg-rose-500/12 text-rose-200';
    case 'purple':
      return 'border-purple-400/40 bg-purple-500/15 text-purple-200';
  }
}

function getKindTheme(kind: ArtifactKind): {
  badge: string;
  frame: string;
  cardHover: string;
  tabActive: string;
} {
  switch (kind) {
    case 'Tarot Card':
      return {
        badge: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
        frame: 'border-amber-400/35 bg-[#070910]',
        cardHover: 'hover:border-amber-400/45',
        tabActive: 'border-amber-400/60 bg-amber-500/15 text-amber-100',
      };
    case 'Dungeon Artifact':
      return {
        badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
        frame: 'border-purple-400/35 bg-[#070910]',
        cardHover: 'hover:border-cyan-400/45',
        tabActive: 'border-cyan-400/60 bg-cyan-500/15 text-cyan-100',
      };
    case 'Premium Card':
      return {
        badge: 'border-yellow-400/50 bg-yellow-500/18 text-yellow-200',
        frame: 'border-yellow-400/40 bg-[#070910]',
        cardHover: 'hover:border-yellow-400/50',
        tabActive: 'border-yellow-400/60 bg-yellow-500/15 text-yellow-100',
      };
  }
}

function getCategoryBadgeClass(category: EnchantCategory): string {
  switch (category) {
    case 'Awakened':
      return 'border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200';
    case 'Unique':
      return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
    case 'Relative %':
      return 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200';
    case 'Recovery':
    case 'Casting':
    case 'Durability':
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200';
    case 'Weapon':
      return 'border-rose-400/45 bg-rose-500/15 text-rose-200';
    case 'Reward':
      return 'border-yellow-400/45 bg-yellow-500/15 text-yellow-200';
    case 'Base Stat':
    case 'Tradeoff':
    case 'Multi-Stat':
      return 'border-sky-400/45 bg-sky-500/15 text-sky-200';
  }
}

function getMultiplierBadgeClass(multiplier: number): string {
  if (multiplier >= 30) {
    return 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100 shadow-[0_0_12px_rgba(232,121,249,0.22)]';
  }
  if (multiplier >= 9) {
    return 'border-purple-400/55 bg-purple-500/20 text-purple-100';
  }
  if (multiplier >= 4) {
    return 'border-amber-400/55 bg-amber-500/18 text-amber-100';
  }
  if (multiplier > 1) {
    return 'border-yellow-400/50 bg-yellow-500/15 text-yellow-100';
  }
  return 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200';
}

function getBoostChipClass(label: string): string {
  if (label.startsWith('0×') || label.startsWith('0.2×')) {
    return 'border-rose-400/35 bg-rose-500/10 text-rose-200';
  }
  if (
    label.includes('T3+ Only') ||
    label.includes('No T1') ||
    label === '0 Dust Cost'
  ) {
    return 'border-yellow-400/35 bg-yellow-500/10 text-yellow-200';
  }
  if (/\b(?:30|40\.5|45|60|105|180|315)×/.test(label)) {
    return 'border-fuchsia-400/40 bg-fuchsia-500/12 text-fuchsia-200';
  }
  if (/\b(?:9|15|21)×/.test(label)) {
    return 'border-purple-400/40 bg-purple-500/12 text-purple-200';
  }
  return 'border-[#273252] bg-[#121829] text-slate-200';
}

function LookupMatchCard({
  match,
  isTopPick = false,
}: {
  match: TarotBoostMatch;
  isTopPick?: boolean;
}) {
  const art = match.artifact;
  const theme = getKindTheme(art.kind);

  return (
    <div
      className={`flex flex-col rounded-xl border bg-[#0b0e18] p-3 transition-colors ${
        isTopPick
          ? 'border-fuchsia-400/40 shadow-[0_0_16px_rgba(192,132,252,0.08)]'
          : 'border-[#1f2740]'
      } ${theme.cardHover}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${theme.frame}`}
        >
          <img
            src={art.sprite}
            alt={art.name}
            className="h-9 w-9 object-contain [image-rendering:pixelated]"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h5 className="font-display text-sm font-bold leading-tight text-slate-100">
                  {art.name}
                </h5>
                {isTopPick && (
                  <span className="rounded border border-fuchsia-400/45 bg-fuchsia-500/15 px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider text-fuchsia-200">
                    Top Pick
                  </span>
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <span
                  className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${getDustBadgeClass(art.dustCost, art.dustColor)}`}
                >
                  {formatDustLabel(art.dustCost, art.dustColor)}
                </span>
                <span className="rounded border border-[#242e4b] bg-[#101524] px-1.5 py-0.5 font-mono-stat text-[10px] text-slate-400">
                  {art.consumeChancePct}% consume
                </span>
              </div>
            </div>

            <span
              className={`shrink-0 rounded-lg border px-2 py-0.5 font-mono-stat text-xs font-extrabold tracking-tight ${getMultiplierBadgeClass(match.multiplier)}`}
            >
              {match.multiplierLabel}
            </span>
          </div>

          <p className="mt-2 text-xs leading-snug text-slate-300">
            {match.reason}
          </p>

          {match.tierFilterNote && (
            <span className="mt-1.5 inline-block rounded border border-yellow-400/35 bg-yellow-500/10 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-yellow-200">
              {match.tierFilterNote}
            </span>
          )}
        </div>
      </div>

      <div className="mt-2.5 flex items-start gap-1.5 border-t border-[#171e33] pt-2 text-[11px] leading-snug text-slate-400">
        <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-slate-500" />
        <span>{art.dropSource}</span>
      </div>
    </div>
  );
}

function ArtifactDirectoryCard({
  artifact,
  highlighted = false,
}: {
  artifact: ArtifactEntry;
  highlighted?: boolean;
}) {
  const theme = getKindTheme(artifact.kind);

  return (
    <article
      className={`flex h-full flex-col rounded-xl border bg-[#0b0e18] p-3.5 transition-colors ${
        highlighted
          ? 'border-amber-400/75 ring-2 ring-amber-400/25 shadow-[0_0_24px_rgba(245,158,11,0.16)]'
          : 'border-[#1f2740]'
      } ${theme.cardHover}`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-inner shadow-black/60 ${theme.frame}`}
        >
          <img
            src={artifact.sprite}
            alt={artifact.name}
            className="h-9 w-9 object-contain [image-rendering:pixelated]"
            loading="lazy"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <h4 className="font-display text-sm font-bold leading-snug text-slate-100">
              {artifact.name}
            </h4>
            {highlighted && (
              <span className="rounded border border-amber-400/55 bg-amber-500/20 px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider text-amber-200">
                Matched Card
              </span>
            )}
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${theme.badge}`}
            >
              {artifact.kind}
            </span>
            <span
              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${getDustBadgeClass(artifact.dustCost, artifact.dustColor)}`}
            >
              {formatDustLabel(artifact.dustCost, artifact.dustColor)}
            </span>
            <span className="rounded border border-[#242e4b] bg-[#101524] px-1.5 py-0.5 font-mono-stat text-[10px] text-slate-400">
              {artifact.consumeChancePct}% consume
            </span>
          </div>
        </div>
      </div>

      {/* Boosted Labels */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {artifact.boostedLabels.map((label) => (
          <span
            key={label}
            className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-semibold leading-snug ${getBoostChipClass(label)}`}
          >
            {label}
          </span>
        ))}
      </div>

      {/* Concise Effect Summary */}
      <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
        {artifact.boostSummary}
      </p>

      {/* Drop Source */}
      <div className="mt-auto pt-3">
        <div className="flex items-start gap-1.5 border-t border-[#171d31] pt-2 text-[11px] leading-snug text-slate-400">
          <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-slate-500" />
          <span>{artifact.dropSource}</span>
        </div>
      </div>
    </article>
  );
}

export function TarotArtifactsReference({
  initialLookupQuery,
}: TarotArtifactsReferenceProps = {}) {
  const initialTrimmed = initialLookupQuery?.trim() ?? '';
  const initialMatchedArt = initialTrimmed
    ? findMatchingArtifact(initialTrimmed)
    : null;

  const [lookupQuery, setLookupQuery] = useState<string>(
    initialTrimmed || DEFAULT_LOOKUP_ENCHANT,
  );
  const [activeKind, setActiveKind] = useState<DirectoryFilter>('ALL');
  const [directorySearch, setDirectorySearch] = useState<string>(
    initialMatchedArt ? initialMatchedArt.name : '',
  );
  const [highlightedArtifactId, setHighlightedArtifactId] = useState<
    string | null
  >(initialMatchedArt ? initialMatchedArt.id : null);

  useEffect(() => {
    const trimmed = initialLookupQuery?.trim();
    if (!trimmed) return;
    setLookupQuery(trimmed);
    const matched = findMatchingArtifact(trimmed);
    if (matched) {
      setActiveKind('ALL');
      setDirectorySearch(matched.name);
      setHighlightedArtifactId(matched.id);
    } else {
      setDirectorySearch('');
      setHighlightedArtifactId(null);
    }
  }, [initialLookupQuery]);

  const matchedArtifactFromLookup: ArtifactEntry | null = useMemo(() => {
    return findMatchingArtifact(lookupQuery);
  }, [lookupQuery]);

  const counts = useMemo(() => {
    const tarot = MAJOR_ARCANA_TAROTS.length;
    const dungeon = ARTIFACTS_CATALOG.filter(
      (art) => art.kind === 'Dungeon Artifact',
    ).length;
    const premium = ARTIFACTS_CATALOG.filter(
      (art) => art.kind === 'Premium Card',
    ).length;
    return {
      all: ARTIFACTS_CATALOG.length,
      tarot,
      dungeon,
      premium,
    };
  }, []);

  const lookupResult: EnchantTarotInfo | null = useMemo(() => {
    const trimmed = lookupQuery.trim();
    if (!trimmed) return null;
    return resolveEnchantTarot(trimmed);
  }, [lookupQuery]);

  const filteredCatalog = useMemo(() => {
    const q = directorySearch.trim().toLowerCase();
    return ARTIFACTS_CATALOG.filter((art) => {
      if (activeKind !== 'ALL' && art.kind !== activeKind) return false;
      if (!q) return true;
      const haystack = [
        art.name,
        art.shortName,
        art.kind,
        art.boostSummary,
        art.dropSource,
        ...art.boostedLabels,
        ...(art.namedAwakened ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeKind, directorySearch]);

  const filterTabs: { id: DirectoryFilter; label: string; count: number }[] = [
    { id: 'ALL', label: 'All', count: counts.all },
    { id: 'Tarot Card', label: 'Tarot Cards', count: counts.tarot },
    { id: 'Dungeon Artifact', label: 'Dungeon Artifacts', count: counts.dungeon },
    { id: 'Premium Card', label: 'Premium Cards', count: counts.premium },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
      {/* Top Accent Stripe */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-purple-500/75 to-cyan-400/60" />

      {/* 1. Header & Key Live-Game Rules Strip */}
      <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#141a2d] via-[#101421] to-[#131829] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/45 bg-purple-500/15 text-purple-300">
                <Sparkles className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                2026 Tarot Cards &amp; Enchanting Artifacts
              </h2>
            </div>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
              Verified live RotMG Exalt pool-weight multipliers for all {counts.all} roll
              artifacts — check exact Tarot Card &amp; Dungeon Artifact odds before spending
              dust.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-amber-400/40 bg-amber-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-amber-200">
              {counts.tarot} Major Arcana Tarots
            </span>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-cyan-200">
              {counts.dungeon} Dungeon Artifacts
            </span>
            <span className="rounded-full border border-yellow-400/45 bg-yellow-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-yellow-200">
              {counts.premium} Premium Cards
            </span>
          </div>
        </div>

        {/* Compact 3-Pill Pro-Rules Bar */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 lg:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-500/12 text-cyan-300">
              <Dices className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-slate-100">
                50% Consume Chance{' '}
                <span className="font-mono-stat text-cyan-300">(~2 rolls / card)</span>
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Every Tarot Card &amp; Artifact has a 50% chance to survive each reroll.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-500/12 text-amber-300">
              <Flame className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-slate-100">
                Blacksmith Tarot Swap
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                Trade{' '}
                <span className="font-mono-stat font-semibold text-amber-200">
                  10× any Tarot → 5× chosen Tarot
                </span>{' '}
                to target any Major Arcana stat.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#232d4a] bg-[#0a0d16] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-400/35 bg-purple-500/12 text-purple-300">
              <Lock className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-slate-100">
                Slot-Lock Scaling{' '}
                <span className="font-mono-stat text-purple-300">(Awakened/Unique first!)</span>
              </div>
              <p className="mt-0.5 font-mono-stat text-[11px] leading-snug text-slate-300">
                0 locked = <span className="text-emerald-300">1×</span> · 1 ={' '}
                <span className="text-amber-300">2×</span> · 2 ={' '}
                <span className="text-orange-300">4×</span> · 3 ={' '}
                <span className="text-rose-300">8×</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Interactive "Which Tarot Card / Artifact Should I Use?" Instant Enchant Lookup */}
      <div className="border-b border-[#1f2740] bg-[#0d111d] px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4.5 w-4.5 text-amber-300" />
            <h3 className="font-display text-base font-bold tracking-wide text-slate-100 sm:text-lg">
              Which Tarot Card / Artifact Should I Use?
            </h3>
            <span className="rounded border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
              Instant Enchant Lookup
            </span>
          </div>
        </div>

        {/* Lookup Input */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={lookupQuery}
            onChange={(e) => setLookupQuery(e.target.value)}
            placeholder="Type any enchant (e.g. Flurry of Blows, % Mana Regen IV, Relative DEF, Katalonian Matrix, Lucky Streak)..."
            aria-label="Lookup best Tarot Card or Artifact for an enchantment"
            className="w-full rounded-xl border border-[#283354] bg-[#090b12] py-2.5 pl-10 pr-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
          />
          {lookupQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setLookupQuery('')}
              aria-label="Clear enchantment lookup"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-[#192138] hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* 10 Quick-Pick Popular Chase-Enchant Pills */}
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <span className="mr-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Chase Enchants:
          </span>
          {QUICK_PICK_ENCHANTS.map((enchantName) => {
            const isActive =
              lookupQuery.trim().toLowerCase() === enchantName.toLowerCase();
            return (
              <button
                key={enchantName}
                type="button"
                onClick={() => setLookupQuery(enchantName)}
                className={`rounded-lg border px-2.5 py-1 font-mono-stat text-[11px] font-medium transition-all ${
                  isActive
                    ? 'border-amber-400/60 bg-amber-500/18 text-amber-100'
                    : 'border-[#222c49] bg-[#090b12] text-slate-300 hover:border-[#394874] hover:text-slate-100'
                }`}
              >
                {enchantName}
              </button>
            );
          })}
        </div>

        {/* Matched Tarot Card / Artifact Spotlight (when query matches an Artifact directly, e.g. via Ctrl+K) */}
        {matchedArtifactFromLookup && (
          <div className="mt-4 overflow-hidden rounded-xl border border-amber-400/50 bg-gradient-to-r from-amber-500/[0.08] via-[#101421] to-purple-500/[0.06] p-4 shadow-[0_0_24px_rgba(245,158,11,0.12)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border shadow-inner shadow-black/60 ${getKindTheme(matchedArtifactFromLookup.kind).frame}`}
              >
                <img
                  src={matchedArtifactFromLookup.sprite}
                  alt={matchedArtifactFromLookup.name}
                  className="h-11 w-11 object-contain [image-rendering:pixelated]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-amber-400/55 bg-amber-500/20 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    Matched {matchedArtifactFromLookup.kind}
                  </span>
                  <h4 className="font-display text-base font-bold tracking-wide text-slate-50">
                    {matchedArtifactFromLookup.name}
                  </h4>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${getDustBadgeClass(matchedArtifactFromLookup.dustCost, matchedArtifactFromLookup.dustColor)}`}
                  >
                    {formatDustLabel(
                      matchedArtifactFromLookup.dustCost,
                      matchedArtifactFromLookup.dustColor,
                    )}
                  </span>
                  <span className="rounded border border-[#242e4b] bg-[#101524] px-1.5 py-0.5 font-mono-stat text-[10px] text-slate-400">
                    {matchedArtifactFromLookup.consumeChancePct}% consume
                  </span>
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                  {matchedArtifactFromLookup.boostSummary}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {matchedArtifactFromLookup.boostedLabels.map((label) => (
                    <span
                      key={label}
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-semibold ${getBoostChipClass(label)}`}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#1e2640] pt-2 text-[11px] text-slate-400">
                  <div className="flex items-start gap-1.5">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400/80" />
                    <span>{matchedArtifactFromLookup.dropSource}</span>
                  </div>
                  {matchedArtifactFromLookup.namedAwakened &&
                    matchedArtifactFromLookup.namedAwakened.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-500">
                          Inspect Enchant:
                        </span>
                        {matchedArtifactFromLookup.namedAwakened.map((ench) => (
                          <button
                            key={ench}
                            type="button"
                            onClick={() => {
                              setLookupQuery(ench);
                              setDirectorySearch('');
                              setHighlightedArtifactId(null);
                            }}
                            className="rounded-md border border-purple-400/45 bg-purple-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-purple-200 transition-colors hover:bg-purple-500/25"
                          >
                            {ench}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Live Lookup Breakdown Panel */}
        {lookupResult && !matchedArtifactFromLookup ? (
          <div className="mt-4 overflow-hidden rounded-xl border border-[#242e4c] bg-[#101421]">
            {/* Enchant Header */}
            <div className="border-b border-[#1c243c] bg-[#13192b]/80 px-4 py-3">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="font-display text-base font-bold tracking-wide text-slate-100">
                  {lookupResult.displayName}
                </h4>
                <span
                  className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${getCategoryBadgeClass(lookupResult.category)}`}
                >
                  {lookupResult.category}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {lookupResult.effectDescription}
              </p>
            </div>

            {/* Match Columns */}
            <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-12">
              {/* Left: Major Arcana Tarot Cards */}
              <div className="space-y-2.5 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono-stat text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Major Arcana Tarot Card
                    {lookupResult.tarotCards.length > 1 ? 's' : ''}
                  </span>
                  <span className="font-mono-stat text-[10px] text-slate-500">
                    {lookupResult.tarotCards.length > 0
                      ? `${lookupResult.tarotCards.length} match${lookupResult.tarotCards.length > 1 ? 'es' : ''}`
                      : 'No Tarot boost'}
                  </span>
                </div>

                {lookupResult.tarotCards.length > 0 ? (
                  <div className="space-y-2.5">
                    {lookupResult.tarotCards.map((match) => (
                      <LookupMatchCard
                        key={match.artifact.id}
                        match={match}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-rose-400/35 bg-rose-500/[0.07] p-3.5">
                    <div className="flex items-start gap-2.5">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                      <div>
                        <div className="font-display text-xs font-bold uppercase tracking-wide text-rose-200">
                          No Base Tarot Card Boosts This
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {lookupResult.noBaseTarotNote}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {lookupResult.tarotCards.length > 0 && lookupResult.noBaseTarotNote && (
                  <div className="rounded-lg border border-amber-400/30 bg-amber-500/[0.07] px-3 py-2 text-[11px] leading-relaxed text-amber-100">
                    {lookupResult.noBaseTarotNote}
                  </div>
                )}
              </div>

              {/* Right: Best Dungeon & Premium Artifacts */}
              <div className="space-y-2.5 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono-stat text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    Best Dungeon &amp; Premium Artifacts
                  </span>
                  <span className="font-mono-stat text-[10px] text-slate-500">
                    Ranked by effective multiplier
                  </span>
                </div>

                {lookupResult.bestArtifacts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {lookupResult.bestArtifacts.map((match, idx) => (
                      <LookupMatchCard
                        key={match.artifact.id}
                        match={match}
                        isTopPick={idx === 0}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#1f2740] bg-[#0b0e18] p-3.5 text-xs text-slate-400">
                    No Dungeon Artifact boosts this enchant — use Premium Gold Card (T3+
                    only) or Major Arcana Tarot Cards.
                  </div>
                )}
              </div>
            </div>

            {/* Rolling Tip Footer */}
            <div className="border-t border-[#1c243c] bg-amber-500/[0.05] px-4 py-2.5">
              <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                <span>
                  <strong className="font-display text-amber-200">Rolling Tip:</strong>{' '}
                  {lookupResult.rollingTip}
                </span>
              </div>
            </div>
          </div>
        ) : !matchedArtifactFromLookup ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#263152] bg-[#090b12] px-4 py-5 text-center text-xs text-slate-400">
            Type any enchantment name above or pick one of the popular chase enchants to see
            its exact Tarot Card &amp; Dungeon Artifact multipliers.
          </div>
        ) : null}
      </div>

      {/* 3. Full 27-Card Visual Directory Grid */}
      <div className="bg-vault-grid p-5 sm:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => {
              const isSelected = activeKind === tab.id;
              const activeClass =
                tab.id === 'ALL'
                  ? 'border-amber-400/60 bg-amber-500/15 text-amber-100'
                  : getKindTheme(tab.id).tabActive;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveKind(tab.id)}
                  className={`rounded-lg border px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    isSelected
                      ? activeClass
                      : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          {/* Quick Directory Filter Input */}
          <div className="flex items-center gap-2.5">
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={directorySearch}
                onChange={(e) => {
                  setDirectorySearch(e.target.value);
                  if (!e.target.value.trim()) setHighlightedArtifactId(null);
                }}
                placeholder="Filter cards, stats, dungeons..."
                aria-label="Filter Tarot Cards and Dungeon Artifacts directory"
                className="w-full rounded-lg border border-[#232c47] bg-[#090b12] py-1.5 pl-8 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
              />
              {directorySearch.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setDirectorySearch('');
                    setHighlightedArtifactId(null);
                  }}
                  aria-label="Clear directory filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <span className="shrink-0 font-mono-stat text-[11px] text-slate-400">
              <strong className="text-slate-200">{filteredCatalog.length}</strong> /{' '}
              {counts.all}
            </span>
          </div>
        </div>

        {/* Responsive 27-Card Grid */}
        {filteredCatalog.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredCatalog.map((art) => (
              <ArtifactDirectoryCard
                key={art.id}
                artifact={art}
                highlighted={
                  highlightedArtifactId === art.id ||
                  matchedArtifactFromLookup?.id === art.id
                }
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-xl border border-[#1f2740] bg-[#0b0e18] px-4 py-8 text-center">
            <p className="text-sm text-slate-300">
              No cards or artifacts match{' '}
              <span className="font-mono-stat text-amber-200">"{directorySearch}"</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveKind('ALL');
                setDirectorySearch('');
                setHighlightedArtifactId(null);
              }}
              className="mt-3 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-display text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25"
            >
              Reset Directory Filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
