import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  Award,
  Ban,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Compass,
  Crown,
  Flame,
  Info,
  Layers,
  ListOrdered,
  MapPin,
  PawPrint,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  Skull,
  Sparkles,
  Star,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACTION_FAME_CATEGORIES,
  CLASS_STAR_THRESHOLDS,
  DUNGEON_FAME_LADDERS,
  DUNGEON_FAME_LADDER_BY_ID,
  ENEMY_KILL_FAME_ROWS,
  FAME_BIOME_ROUTES,
  FAME_COLLECTION_BY_ID,
  FAME_DUNGEON_COLLECTIONS,
  FAME_PRO_TIPS,
  QUICK_FAME_SWEEPS,
  REMOVED_LEGACY_BONUSES,
  STAR_RANK_COLORS,
  STAT_MAXING_BONUSES,
  calculateCollectionPayout,
  calculateDeathFame,
  getClassStarCount,
  type DungeonFameLadder,
  type FameCollectionTier,
  type FameDungeonCollection,
} from '../data/fameQuests';
import {
  ALL_DUNGEONS,
  findDungeonByName,
  type DungeonEntry,
  type SpawnTier,
} from '../data/dungeons';
import {
  BASE_STAT_POT_ORDER,
  STAT_POTIONS_BY_CODE,
  type BaseStatPot,
} from '../data/statPotions';

export interface FameQuestsViewProps {
  initialQuery?: string;
  onOpenDungeon?: (dungeonQuery: string) => void;
  onOpenBiome?: (biomeName: string) => void;
}

type FameViewMode = 'collections' | 'sweeps' | 'ladders';
type CollectionTierFilter = 'all' | FameCollectionTier;
type LadderScopeFilter = 'all' | 'in-collections' | 'standalone';
type LadderSortMode = 'scout-desc' | 'collections-desc' | 'name-asc';
type EnemyKillGroupFilter =
  | 'All'
  | 'Core'
  | 'Enemy Families (9)'
  | 'Realm Rework Biomes (20)';

const DEFAULT_BASE_FAME = 5000;
const DIVINE_FEED_FAME = 1750;
const LEGENDARY_TO_DIVINE_YARD_FAME = 87500;

const SIX_OF_EIGHT_STATS: BaseStatPot[] = [
  'ATT',
  'DEF',
  'SPD',
  'DEX',
  'VIT',
  'WIS',
];

const ALL_EIGHT_STATS: BaseStatPot[] = [...BASE_STAT_POT_ORDER];

const QUICK_SWEEP_4_IDS: string[] = [
  'first-steps',
  'epic-battles',
  'enemy-of-the-court',
  'tunnel-rat',
];

const BASE_FAME_PRESETS: ReadonlyArray<{ value: number; label: string }> = [
  { value: 500, label: '500 (2★)' },
  { value: 1500, label: '1,500 (3★)' },
  { value: 5000, label: '5,000 (4★)' },
  { value: 15000, label: '15,000 (5★)' },
  { value: 50000, label: '50,000' },
];

// O(1) lookup maps built once at module load
const DUNGEON_BY_ID: Record<string, DungeonEntry> = Object.fromEntries(
  ALL_DUNGEONS.map((d) => [d.id, d]),
);

const STAT_BONUS_BY_CODE: Record<
  BaseStatPot,
  { name: string; flatFame: number; percentBaseFame: number }
> = Object.fromEntries(
  STAT_MAXING_BONUSES.map((b) => [
    b.stat,
    { name: b.name, flatFame: b.flatFame, percentBaseFame: b.percentBaseFame },
  ]),
) as Record<
  BaseStatPot,
  { name: string; flatFame: number; percentBaseFame: number }
>;

const TOTAL_COLLECTION_FLAT = FAME_DUNGEON_COLLECTIONS.reduce(
  (sum, c) => sum + c.flatFame,
  0,
);
const TOTAL_COLLECTION_PERCENT = FAME_DUNGEON_COLLECTIONS.reduce(
  (sum, c) => sum + c.percentBaseFame,
  0,
);
const TOTAL_MAXING_FLAT = STAT_MAXING_BONUSES.reduce(
  (sum, b) => sum + b.flatFame,
  0,
);
const TOTAL_MAXING_PERCENT = STAT_MAXING_BONUSES.reduce(
  (sum, b) => sum + b.percentBaseFame,
  0,
);
const MAX_TOTAL_PERCENT = TOTAL_COLLECTION_PERCENT + TOTAL_MAXING_PERCENT;
const MAX_BASE_MULTIPLIER = (1 + MAX_TOTAL_PERCENT / 100).toFixed(2);

const ALL_COLLECTION_IDS: string[] = FAME_DUNGEON_COLLECTIONS.map((c) => c.id);

// Collections completed when finishing Hero of the Nexus (all 9 standard sets)
const HERO_OF_NEXUS_PRESET_IDS: string[] = (() => {
  const hero = FAME_COLLECTION_BY_ID['hero-of-the-nexus'];
  if (!hero) {
    return FAME_DUNGEON_COLLECTIONS.filter((c) => c.tier !== 'meta').map(
      (c) => c.id,
    );
  }
  const heroSet = new Set(hero.dungeonIds);
  const matching = FAME_DUNGEON_COLLECTIONS.filter(
    (c) =>
      c.id === 'hero-of-the-nexus' ||
      (c.dungeonIds.length > 0 &&
        c.dungeonIds.every((dungeonId) => heroSet.has(dungeonId))),
  ).map((c) => c.id);
  return matching.length > 0 ? matching : ['hero-of-the-nexus'];
})();

const TIER_META: Record<
  FameCollectionTier,
  {
    label: string;
    shortLabel: string;
    stripe: string;
    badge: string;
    pillActive: string;
    dot: string;
  }
> = {
  starter: {
    label: 'Starter',
    shortLabel: 'Starter',
    stripe: 'from-emerald-400 via-teal-400/75 to-transparent',
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    pillActive:
      'border-emerald-400/75 bg-emerald-500/22 text-emerald-50 shadow-sm shadow-emerald-950/60',
    dot: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]',
  },
  mid: {
    label: 'Mid & Court',
    shortLabel: 'Mid & Court',
    stripe: 'from-cyan-400 via-sky-400/75 to-transparent',
    badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
    pillActive:
      'border-cyan-400/75 bg-cyan-500/22 text-cyan-50 shadow-sm shadow-cyan-950/60',
    dot: 'bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.7)]',
  },
  endgame: {
    label: 'Endgame & Era',
    shortLabel: 'Endgame & Era',
    stripe: 'from-rose-400 via-amber-400/80 to-transparent',
    badge: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    pillActive:
      'border-rose-400/75 bg-rose-500/22 text-rose-50 shadow-sm shadow-rose-950/60',
    dot: 'bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.75)]',
  },
  meta: {
    label: 'Meta Completionist',
    shortLabel: 'Meta',
    stripe: 'from-amber-400 via-fuchsia-400/80 to-purple-500/70',
    badge: 'border-amber-400/50 bg-amber-500/18 text-amber-200',
    pillActive:
      'border-amber-400/80 bg-amber-500/24 text-amber-50 shadow-sm shadow-amber-950/60',
    dot: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]',
  },
};

const BIOME_TIER_BADGE: Record<'Starter' | 'Adept' | 'Veteran', string> = {
  Starter: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
  Adept: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200',
  Veteran: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
};

const SPAWN_CHIP_STYLES: Record<SpawnTier, string> = {
  Starter: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
  Adept: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
  Veteran: 'border-rose-400/40 bg-rose-500/14 text-rose-300',
  'Chain / Sub-Dungeon': 'border-purple-400/40 bg-purple-500/14 text-purple-300',
  'Realm-Wide': 'border-teal-400/40 bg-teal-500/14 text-teal-300',
  'Event / Key': 'border-slate-500/35 bg-slate-500/14 text-slate-300',
};

const RISK_STYLES: Record<
  'Zero Risk' | 'Low–Mid Risk' | 'Endgame Risk',
  { stripe: string; badge: string }
> = {
  'Zero Risk': {
    stripe: 'from-emerald-400 via-teal-400/70 to-transparent',
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  },
  'Low–Mid Risk': {
    stripe: 'from-cyan-400 via-amber-400/70 to-transparent',
    badge: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
  },
  'Endgame Risk': {
    stripe: 'from-rose-400 via-purple-400/75 to-transparent',
    badge: 'border-rose-400/50 bg-rose-500/18 text-rose-200',
  },
};

const TIP_ACCENT_STYLES: Record<
  'rose' | 'amber' | 'cyan' | 'emerald',
  { card: string; stripe: string; badge: string; icon: string }
> = {
  rose: {
    card: 'border-rose-400/30 bg-gradient-to-br from-rose-500/[0.08] via-[#101421] to-[#0b0e18]',
    stripe: 'from-rose-400 via-rose-500/60 to-transparent',
    badge: 'border-rose-400/50 bg-rose-500/18 text-rose-200',
    icon: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
  },
  amber: {
    card: 'border-amber-400/30 bg-gradient-to-br from-amber-500/[0.08] via-[#101421] to-[#0b0e18]',
    stripe: 'from-amber-400 via-amber-500/60 to-transparent',
    badge: 'border-amber-400/50 bg-amber-500/18 text-amber-200',
    icon: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  },
  cyan: {
    card: 'border-cyan-400/30 bg-gradient-to-br from-cyan-500/[0.08] via-[#101421] to-[#0b0e18]',
    stripe: 'from-cyan-400 via-cyan-500/60 to-transparent',
    badge: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200',
    icon: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300',
  },
  emerald: {
    card: 'border-emerald-400/30 bg-gradient-to-br from-emerald-500/[0.08] via-[#101421] to-[#0b0e18]',
    stripe: 'from-emerald-400 via-emerald-500/60 to-transparent',
    badge: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
    icon: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
  },
};

const ENEMY_KILL_GROUP_TABS: ReadonlyArray<EnemyKillGroupFilter> = [
  'All',
  'Core',
  'Enemy Families (9)',
  'Realm Rework Biomes (20)',
];

function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

function formatPercent(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function formatCompactCount(n: number): string {
  if (n >= 1_000_000) {
    const m = n / 1_000_000;
    return `${Number.isInteger(m) ? m : m.toFixed(1)}M`;
  }
  if (n >= 10_000) {
    const k = n / 1_000;
    return `${Number.isInteger(k) ? k : k.toFixed(1)}k`;
  }
  return formatNumber(n);
}

function formatDungeonFallbackName(dungeonId: string): string {
  return dungeonId
    .split('-')
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

function getPrimarySpawnMeta(dungeon: DungeonEntry | undefined): {
  shortLabel: string;
  fullLabel: string;
  tier: SpawnTier;
} {
  if (!dungeon || dungeon.spawns.length === 0) {
    return {
      shortLabel: 'Event',
      fullLabel: 'Event / Key',
      tier: 'Event / Key',
    };
  }

  const realmSpawn = dungeon.spawns.find(
    (s) =>
      s.biomeTier === 'Starter' ||
      s.biomeTier === 'Adept' ||
      s.biomeTier === 'Veteran',
  );
  const chosen = realmSpawn ?? dungeon.spawns[0];

  if (chosen.biomeTier === 'Chain / Sub-Dungeon') {
    return {
      shortLabel: 'Sub-Dungeon',
      fullLabel: chosen.biome,
      tier: chosen.biomeTier,
    };
  }
  if (chosen.biomeTier === 'Realm-Wide') {
    return {
      shortLabel: 'Realm-Wide',
      fullLabel: chosen.biome,
      tier: chosen.biomeTier,
    };
  }
  if (chosen.biomeTier === 'Event / Key') {
    return {
      shortLabel: 'Event',
      fullLabel: chosen.biome,
      tier: chosen.biomeTier,
    };
  }

  const shortBiome =
    chosen.biome.toLowerCase() === 'any veteran biome'
      ? 'Any Veteran'
      : chosen.biome;

  return {
    shortLabel: shortBiome,
    fullLabel: chosen.biome,
    tier: chosen.biomeTier,
  };
}

function isSameIdSet(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  return b.every((id) => setA.has(id));
}

function dungeonMatchesTokens(
  dungeonId: string,
  tokens: string[],
): boolean {
  if (tokens.length === 0) return false;
  const dungeon = DUNGEON_BY_ID[dungeonId];
  const haystack = [
    dungeonId,
    dungeon?.name ?? formatDungeonFallbackName(dungeonId),
    dungeon?.category ?? '',
    ...(dungeon?.spawns.map((s) => `${s.biome} ${s.biomeTier}`) ?? []),
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((t) => haystack.includes(t));
}

function collectionMatchesTokens(
  collection: FameDungeonCollection,
  tokens: string[],
): boolean {
  if (tokens.length === 0) return true;
  const dungeonText = collection.dungeonIds
    .map((id) => {
      const d = DUNGEON_BY_ID[id];
      if (!d) return formatDungeonFallbackName(id);
      return `${d.name} ${d.category} ${d.spawns.map((s) => s.biome).join(' ')}`;
    })
    .join(' ');

  const haystack = [
    collection.name,
    collection.xmlId,
    collection.description,
    collection.difficultyLabel,
    collection.tier,
    TIER_META[collection.tier].label,
    collection.notes ?? '',
    dungeonText,
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((t) => haystack.includes(t));
}

export function FameQuestsView({
  initialQuery,
  onOpenDungeon,
  onOpenBiome,
}: FameQuestsViewProps) {
  const calculatorRef = useRef<HTMLElement | null>(null);

  // View & Filter State
  const [viewMode, setViewMode] = useState<FameViewMode>('collections');
  const [searchQuery, setSearchQuery] = useState<string>(
    () => initialQuery?.trim() ?? '',
  );
  const [tierFilter, setTierFilter] = useState<CollectionTierFilter>('all');
  const [expandedCollections, setExpandedCollections] = useState<
    Record<string, boolean>
  >({});

  // Calculator State
  const [calcOpen, setCalcOpen] = useState<boolean>(true);
  const [baseFameInput, setBaseFameInput] = useState<string>(
    String(DEFAULT_BASE_FAME),
  );
  const [maxedStats, setMaxedStats] = useState<BaseStatPot[]>(ALL_EIGHT_STATS);
  const [selectedCollectionIds, setSelectedCollectionIds] =
    useState<string[]>(QUICK_SWEEP_4_IDS);
  const [includeUniqueScoutFlats, setIncludeUniqueScoutFlats] =
    useState<boolean>(true);
  const [extraFlatInput, setExtraFlatInput] = useState<string>('0');
  const [loadedBanner, setLoadedBanner] = useState<string | null>(null);

  // Sub-View 3 (77 Ladders & Kill Bonuses) State
  const [ladderSearch, setLadderSearch] = useState<string>('');
  const [ladderScope, setLadderScope] = useState<LadderScopeFilter>('all');
  const [ladderSort, setLadderSort] = useState<LadderSortMode>('scout-desc');
  const [killGroupFilter, setKillGroupFilter] =
    useState<EnemyKillGroupFilter>('All');

  // Sync deep-jump queries (e.g. Ctrl+K jump to "Tunnel Rat")
  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setSearchQuery(initialQuery.trim());
      setViewMode('collections');
      setTierFilter('all');
    }
  }, [initialQuery]);

  // Clear temporary "Loaded into Calculator" banner after 2.6s
  useEffect(() => {
    if (!loadedBanner) return;
    const timer = window.setTimeout(() => setLoadedBanner(null), 2600);
    return () => window.clearTimeout(timer);
  }, [loadedBanner]);

  const baseFame = useMemo(() => {
    const cleaned = baseFameInput.replace(/[^0-9]/g, '');
    if (!cleaned) return 0;
    const parsed = Number.parseInt(cleaned, 10);
    return Number.isFinite(parsed) ? Math.min(9_999_999, Math.max(0, parsed)) : 0;
  }, [baseFameInput]);

  const extraFlatFame = useMemo(() => {
    const cleaned = extraFlatInput.replace(/[^0-9]/g, '');
    if (!cleaned) return 0;
    const parsed = Number.parseInt(cleaned, 10);
    return Number.isFinite(parsed) ? Math.min(9_999_999, Math.max(0, parsed)) : 0;
  }, [extraFlatInput]);

  const selectedCollectionSet = useMemo(
    () => new Set(selectedCollectionIds),
    [selectedCollectionIds],
  );
  const maxedStatSet = useMemo(() => new Set(maxedStats), [maxedStats]);

  // Live Death Fame Calculation
  const breakdown = useMemo(
    () =>
      calculateDeathFame({
        baseFame,
        selectedCollectionIds,
        maxedStats,
        includeUniqueScoutFlats,
        extraFlatFame,
      }),
    [
      baseFame,
      selectedCollectionIds,
      maxedStats,
      includeUniqueScoutFlats,
      extraFlatFame,
    ],
  );

  // Class Star Status (live Base Fame only!)
  const starInfo = useMemo(() => {
    const stars = getClassStarCount(baseFame);
    const nextThreshold = CLASS_STAR_THRESHOLDS.find(
      (t) => t.baseFame > baseFame,
    );
    const remaining = nextThreshold ? nextThreshold.baseFame - baseFame : 0;
    return { stars, nextThreshold, remaining };
  }, [baseFame]);

  // Pet Fame Equivalency
  const divineFeedsCount = Math.floor(
    breakdown.totalDeathFame / DIVINE_FEED_FAME,
  );
  const divineFeedsExact = breakdown.totalDeathFame / DIVINE_FEED_FAME;
  const yardUpgradePercent = Math.round(
    (breakdown.totalDeathFame / LEGENDARY_TO_DIVINE_YARD_FAME) * 100,
  );

  // Collection Tier Counts
  const tierCounts = useMemo(() => {
    const counts: Record<FameCollectionTier, number> = {
      starter: 0,
      mid: 0,
      endgame: 0,
      meta: 0,
    };
    for (const c of FAME_DUNGEON_COLLECTIONS) {
      counts[c.tier] += 1;
    }
    return counts;
  }, []);

  // Filtered Collections for Sub-View 1
  const searchTokens = useMemo(
    () =>
      searchQuery
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [searchQuery],
  );

  const filteredCollections = useMemo(() => {
    return FAME_DUNGEON_COLLECTIONS.filter((collection) => {
      if (tierFilter !== 'all' && collection.tier !== tierFilter) {
        return false;
      }
      return collectionMatchesTokens(collection, searchTokens);
    });
  }, [tierFilter, searchTokens]);

  // 77 Ladders Filtering & Sorting for Sub-View 3
  const ladderCounts = useMemo(() => {
    let inCollections = 0;
    let standalone = 0;
    for (const ladder of DUNGEON_FAME_LADDERS) {
      if (ladder.collectionIds.length > 0) {
        inCollections += 1;
      } else {
        standalone += 1;
      }
    }
    return { total: DUNGEON_FAME_LADDERS.length, inCollections, standalone };
  }, []);

  const filteredLadders = useMemo(() => {
    const tokens = ladderSearch
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    const list = DUNGEON_FAME_LADDERS.filter((ladder: DungeonFameLadder) => {
      if (
        ladderScope === 'in-collections' &&
        ladder.collectionIds.length === 0
      ) {
        return false;
      }
      if (ladderScope === 'standalone' && ladder.collectionIds.length > 0) {
        return false;
      }
      if (tokens.length === 0) return true;

      const dungeon = DUNGEON_BY_ID[ladder.dungeonId];
      const collectionNames = ladder.collectionIds
        .map((id) => FAME_COLLECTION_BY_ID[id]?.name ?? id)
        .join(' ');
      const haystack = [
        ladder.dungeonId,
        dungeon?.name ?? formatDungeonFallbackName(ladder.dungeonId),
        dungeon?.category ?? '',
        ...(dungeon?.spawns.map((s) => s.biome) ?? []),
        collectionNames,
        ladder.collectionIds.length === 0 ? 'standalone' : 'collection',
      ]
        .join(' ')
        .toLowerCase();

      return tokens.every((token) => haystack.includes(token));
    });

    return [...list].sort((a, b) => {
      const nameA = DUNGEON_BY_ID[a.dungeonId]?.name ?? a.dungeonId;
      const nameB = DUNGEON_BY_ID[b.dungeonId]?.name ?? b.dungeonId;
      if (ladderSort === 'scout-desc') {
        return b.scout - a.scout || nameA.localeCompare(nameB);
      }
      if (ladderSort === 'collections-desc') {
        return (
          b.collectionIds.length - a.collectionIds.length ||
          b.scout - a.scout ||
          nameA.localeCompare(nameB)
        );
      }
      return nameA.localeCompare(nameB);
    });
  }, [ladderSearch, ladderScope, ladderSort]);

  const filteredEnemyKillRows = useMemo(() => {
    if (killGroupFilter === 'All') return ENEMY_KILL_FAME_ROWS;
    return ENEMY_KILL_FAME_ROWS.filter((row) => row.group === killGroupFilter);
  }, [killGroupFilter]);

  // Interactive Handlers
  const toggleStat = (stat: BaseStatPot) => {
    setMaxedStats((prev) =>
      prev.includes(stat)
        ? prev.filter((s) => s !== stat)
        : BASE_STAT_POT_ORDER.filter((code) => prev.includes(code) || code === stat),
    );
  };

  const toggleCollection = (collectionId: string) => {
    setSelectedCollectionIds((prev) =>
      prev.includes(collectionId)
        ? prev.filter((id) => id !== collectionId)
        : [...prev, collectionId],
    );
  };

  const handleResetCalculator = () => {
    setBaseFameInput(String(DEFAULT_BASE_FAME));
    setMaxedStats(ALL_EIGHT_STATS);
    setSelectedCollectionIds(QUICK_SWEEP_4_IDS);
    setIncludeUniqueScoutFlats(true);
    setExtraFlatInput('0');
    setLoadedBanner('Reset to Quick Sweep 4 + 8/8 @ 5,000 Base');
  };

  const handleLoadSweepIntoCalculator = (
    title: string,
    collectionIds: string[],
  ) => {
    setSelectedCollectionIds([...collectionIds]);
    setCalcOpen(true);
    setLoadedBanner(`Loaded "${title}" (${collectionIds.length} sets)`);
    calculatorRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const toggleExpandCollection = (collectionId: string) => {
    setExpandedCollections((prev) => ({
      ...prev,
      [collectionId]: !prev[collectionId],
    }));
  };

  const isQuickSweep4Active = isSameIdSet(
    selectedCollectionIds,
    QUICK_SWEEP_4_IDS,
  );
  const isHeroPresetActive = isSameIdSet(
    selectedCollectionIds,
    HERO_OF_NEXUS_PRESET_IDS,
  );
  const isAll13Active = isSameIdSet(selectedCollectionIds, ALL_COLLECTION_IDS);

  return (
    <div className="space-y-6">
      {/* ====================================================================
          1. HERO HEADER CARD
      ==================================================================== */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/45">
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-rose-400 to-amber-500" />
        <div className="bg-vault-grid px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/45 bg-gradient-to-br from-amber-500/20 to-rose-500/20 text-amber-300 shadow-[inset_0_0_14px_rgba(251,191,36,0.2)]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-slate-50 sm:text-2xl">
                    2026 Fame Quests &amp; Dungeon Collections
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                    All{' '}
                    <span className="font-semibold text-amber-200">
                      {FAME_DUNGEON_COLLECTIONS.length} Dungeon Collections (+
                      {TOTAL_COLLECTION_PERCENT}% + +
                      {formatNumber(TOTAL_COLLECTION_FLAT)} flat)
                    </span>{' '}
                    and{' '}
                    <span className="font-semibold text-rose-200">
                      8/8 Maxing (+{TOTAL_MAXING_PERCENT}% + +
                      {formatNumber(TOTAL_MAXING_FLAT)} flat)
                    </span>{' '}
                    stack additively on raw Base Fame for up to{' '}
                    <span className="font-mono-stat font-semibold text-amber-300">
                      {MAX_BASE_MULTIPLIER}× Base Fame + Flat Bonuses
                    </span>{' '}
                    upon death (exact Dec 2026 live client formula).
                  </p>
                </div>
              </div>

              {/* Top Live Stat Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-amber-200">
                  <Trophy className="h-3.5 w-3.5 text-amber-300" />
                  {FAME_DUNGEON_COLLECTIONS.length} Dungeon Collections
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-rose-200">
                  <ListOrdered className="h-3.5 w-3.5 text-rose-300" />
                  {DUNGEON_FAME_LADDERS.length} Tracked Ladders
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-emerald-200">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                  Max +{MAX_TOTAL_PERCENT}% Base Fame
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-cyan-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300" />
                  0-Error Live Formula
                </span>
              </div>
            </div>

            {/* Compact Live Retirement Readout Pill */}
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-amber-400/30 bg-[#090b12]/90 px-3.5 py-2.5 shadow-inner shadow-black/40">
              <div>
                <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Calc Death Fame
                </div>
                <div className="mt-0.5 font-mono-stat text-base font-bold text-amber-300">
                  {formatNumber(breakdown.totalDeathFame)}
                </div>
              </div>
              <div className="h-8 w-px bg-[#1f2740]" />
              <div className="font-mono-stat text-[11px] leading-snug">
                <div className="font-semibold text-rose-200">
                  {baseFame > 0
                    ? `${breakdown.effectiveMultiplier.toFixed(2)}× Base`
                    : 'Flat Only'}
                </div>
                <div className="text-slate-400">
                  {selectedCollectionIds.length} sets · {maxedStats.length}/8
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          2. LIVE INTERACTIVE DEATH FAME CALCULATOR CARD
      ==================================================================== */}
      <section
        ref={calculatorRef}
        className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40 scroll-mt-4"
      >
        <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-rose-400/85 to-purple-400/70" />

        {/* Calculator Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c233b] px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/12 text-amber-300">
              <Calculator className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base font-bold tracking-wide text-slate-50 sm:text-lg">
                  Live Death Fame Calculator
                </h3>
                {loadedBanner && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold text-emerald-200">
                    <Check className="h-3 w-3" />
                    {loadedBanner}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-400 sm:text-xs">
                Toggle maxed stats &amp; Dungeon Collections below to preview
                exact retirement payout and Divine Pet feed value.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetCalculator}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#273152] bg-[#090b12] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-200"
              title="Reset calculator to default 5,000 Base Fame, 8/8, and Quick Sweep 4"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setCalcOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#273152] bg-[#090b12] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-300 transition-colors hover:border-[#3c4b75] hover:text-slate-100"
              aria-expanded={calcOpen}
            >
              <span>{calcOpen ? 'Hide' : 'Expand'}</span>
              {calcOpen ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {calcOpen && (
          <div className="grid grid-cols-1 gap-5 p-5 sm:p-6 lg:grid-cols-12">
            {/* LEFT COLUMN: CONTROLS */}
            <div className="space-y-4 lg:col-span-7">
              {/* 1. Base Fame Input + Star Badge + Quick Presets */}
              <div className="rounded-xl border border-[#1d253d] bg-[#090b12]/90 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="fame-base-input"
                    className="font-display text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Live Base Fame
                  </label>

                  {/* Live Class Star Badge */}
                  <div
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold ${
                      starInfo.stars >= 5
                        ? 'border-amber-300/65 bg-amber-400/20 text-amber-100'
                        : starInfo.stars >= 3
                          ? 'border-rose-400/45 bg-rose-500/15 text-rose-200'
                          : 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                    }`}
                    title="Class Quest Stars ONLY count live Base Fame while alive — Death Fame bonuses never unlock stars!"
                  >
                    <Star className="h-3 w-3 fill-current" />
                    <span>
                      {starInfo.stars}★
                      {starInfo.nextThreshold
                        ? ` · ${formatNumber(starInfo.remaining)} Base Fame to ${starInfo.nextThreshold.stars}★`
                        : ' · Class Mastered (5★)'}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                  <div className="relative w-full sm:w-44 shrink-0">
                    <input
                      id="fame-base-input"
                      type="number"
                      min={0}
                      max={9999999}
                      step={100}
                      value={baseFameInput}
                      onChange={(e) => setBaseFameInput(e.target.value)}
                      className="w-full rounded-lg border border-[#2a3556] bg-[#0e1322] px-3 py-2 font-mono-stat text-base font-bold text-amber-200 outline-none transition-colors focus:border-amber-400/70 focus:ring-1 focus:ring-amber-400/40"
                    />
                  </div>

                  {/* 5 Quick Preset Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {BASE_FAME_PRESETS.map((preset) => {
                      const active = baseFame === preset.value;
                      return (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => setBaseFameInput(String(preset.value))}
                          className={`rounded-lg border px-2.5 py-1.5 font-mono-stat text-[11px] font-semibold transition-all ${
                            active
                              ? 'border-amber-400/75 bg-amber-500/22 text-amber-100 shadow-sm shadow-amber-950/60'
                              : 'border-[#252f4d] bg-[#0e1322] text-slate-300 hover:border-[#3c4b75] hover:text-slate-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Class Stars count live Base Fame only — death multipliers never
                  unlock stars.
                </p>
              </div>

              {/* 2. Maxed Stats (0/8–8/8) with Authentic Pixel-Art Stat Potions */}
              <div className="rounded-xl border border-[#1d253d] bg-[#090b12]/90 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-300">
                      Maxed Stats
                    </span>
                    <span className="rounded-md border border-rose-400/35 bg-rose-500/12 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-rose-200">
                      {maxedStats.length}/8 · +
                      {formatPercent(breakdown.maxingPercent)}% · +
                      {formatNumber(breakdown.maxingFlat)}
                    </span>
                  </div>

                  {/* Quick 0/8, 6/8, 8/8 buttons */}
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setMaxedStats([])}
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-semibold transition-colors ${
                        maxedStats.length === 0
                          ? 'border-slate-400/70 bg-slate-500/25 text-slate-100'
                          : 'border-[#252f4d] bg-[#0e1322] text-slate-400 hover:border-[#3b4a74] hover:text-slate-200'
                      }`}
                    >
                      0/8
                    </button>
                    <button
                      type="button"
                      onClick={() => setMaxedStats(SIX_OF_EIGHT_STATS)}
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-semibold transition-colors ${
                        isSameIdSet(maxedStats, SIX_OF_EIGHT_STATS)
                          ? 'border-cyan-400/70 bg-cyan-500/22 text-cyan-100'
                          : 'border-[#252f4d] bg-[#0e1322] text-slate-400 hover:border-[#3b4a74] hover:text-slate-200'
                      }`}
                    >
                      6/8
                    </button>
                    <button
                      type="button"
                      onClick={() => setMaxedStats(ALL_EIGHT_STATS)}
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-semibold transition-colors ${
                        maxedStats.length === 8
                          ? 'border-amber-400/75 bg-amber-500/22 text-amber-100'
                          : 'border-[#252f4d] bg-[#0e1322] text-slate-400 hover:border-[#3b4a74] hover:text-slate-200'
                      }`}
                    >
                      8/8
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                  {BASE_STAT_POT_ORDER.map((stat) => {
                    const pot = STAT_POTIONS_BY_CODE[stat];
                    const bonus = STAT_BONUS_BY_CODE[stat];
                    const active = maxedStatSet.has(stat);
                    return (
                      <button
                        key={stat}
                        type="button"
                        onClick={() => toggleStat(stat)}
                        title={`${bonus.name} Maxed: +${formatPercent(bonus.percentBaseFame)}% Base Fame & +${bonus.flatFame} flat Fame`}
                        className={`flex flex-col items-center justify-center gap-0.5 rounded-lg border px-1.5 py-2 transition-all ${
                          active
                            ? pot.buttonActiveClass
                            : 'border-[#202842] bg-[#0d111d] text-slate-400 opacity-65 hover:opacity-100 hover:border-[#36446b]'
                        }`}
                      >
                        <img
                          src={pot.sprite}
                          alt={pot.fullName}
                          loading="lazy"
                          className="h-5 w-5 object-contain [image-rendering:pixelated]"
                        />
                        <span className="font-mono-stat text-[10px] font-bold leading-none">
                          {pot.shortLabel}
                        </span>
                        <span
                          className={`font-mono-stat text-[9px] leading-none ${
                            active ? 'text-amber-200' : 'text-slate-500'
                          }`}
                        >
                          +{formatPercent(bonus.percentBaseFame)}%
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Quick Collection Presets + Bottom Scout Flats / Extra Flat Row */}
              <div className="rounded-xl border border-[#1d253d] bg-[#090b12]/90 p-3.5 sm:p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-slate-300">
                    Quick Collection Presets
                  </span>
                  <span className="font-mono-stat text-[11px] text-slate-400">
                    <span className="font-semibold text-amber-200">
                      {selectedCollectionIds.length}
                    </span>{' '}
                    / {FAME_DUNGEON_COLLECTIONS.length} selected
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCollectionIds(QUICK_SWEEP_4_IDS)}
                    className={`rounded-lg border px-2.5 py-1.5 font-display text-xs font-semibold transition-all ${
                      isQuickSweep4Active
                        ? 'border-emerald-400/75 bg-emerald-500/20 text-emerald-100'
                        : 'border-[#252f4d] bg-[#0e1322] text-slate-300 hover:border-emerald-400/45 hover:text-emerald-100'
                    }`}
                  >
                    Quick Sweep (4)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedCollectionIds(HERO_OF_NEXUS_PRESET_IDS)
                    }
                    className={`rounded-lg border px-2.5 py-1.5 font-display text-xs font-semibold transition-all ${
                      isHeroPresetActive
                        ? 'border-cyan-400/75 bg-cyan-500/20 text-cyan-100'
                        : 'border-[#252f4d] bg-[#0e1322] text-slate-300 hover:border-cyan-400/45 hover:text-cyan-100'
                    }`}
                  >
                    Hero of Nexus ({HERO_OF_NEXUS_PRESET_IDS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCollectionIds(ALL_COLLECTION_IDS)}
                    className={`rounded-lg border px-2.5 py-1.5 font-display text-xs font-semibold transition-all ${
                      isAll13Active
                        ? 'border-amber-400/80 bg-amber-500/22 text-amber-100'
                        : 'border-[#252f4d] bg-[#0e1322] text-slate-300 hover:border-amber-400/50 hover:text-amber-100'
                    }`}
                  >
                    All {FAME_DUNGEON_COLLECTIONS.length} (+
                    {TOTAL_COLLECTION_PERCENT}%)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedCollectionIds([])}
                    className="rounded-lg border border-[#252f4d] bg-[#0e1322] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-400 transition-colors hover:border-rose-400/45 hover:text-rose-200"
                  >
                    Clear Collections
                  </button>
                </div>

                {/* Compact Selected Collections Pill Strip */}
                {selectedCollectionIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {selectedCollectionIds.map((id) => {
                      const col = FAME_COLLECTION_BY_ID[id];
                      if (!col) return null;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => toggleCollection(id)}
                          title={`Click to remove ${col.name} from calculator`}
                          className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-100 transition-colors hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-100"
                        >
                          <span>{col.name}</span>
                          <span className="font-mono-stat text-[10px] text-amber-300">
                            +{col.percentBaseFame}%
                          </span>
                          <X className="h-3 w-3 opacity-70" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Compact Bottom Row: Scout Flats Checkbox + Extra Flat Fame */}
                <div className="flex flex-col gap-3 border-t border-[#1a2238] pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-300 select-none">
                    <input
                      type="checkbox"
                      checked={includeUniqueScoutFlats}
                      onChange={(e) =>
                        setIncludeUniqueScoutFlats(e.target.checked)
                      }
                      className="h-4 w-4 rounded border-[#334168] bg-[#0e1322] accent-amber-400"
                    />
                    <span>
                      Include 1× Unique Dungeon Scout Flats{' '}
                      <span className="font-mono-stat text-[11px] text-emerald-300">
                        (+{breakdown.uniqueDungeonIds.length} unique dungeons)
                      </span>
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="fame-extra-flat"
                      className="whitespace-nowrap text-xs text-slate-400"
                      title="Extra flat Fame from kills, quests, repeat clears, or Ancestor (+20)"
                    >
                      Extra Flat Fame:
                    </label>
                    <input
                      id="fame-extra-flat"
                      type="number"
                      min={0}
                      max={9999999}
                      step={50}
                      value={extraFlatInput}
                      onChange={(e) => setExtraFlatInput(e.target.value)}
                      className="w-28 rounded-lg border border-[#2a3556] bg-[#0e1322] px-2.5 py-1 font-mono-stat text-xs font-semibold text-slate-100 outline-none transition-colors focus:border-amber-400/70"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: LIVE PAYOUT SUMMARY */}
            <div className="flex flex-col justify-between rounded-xl border border-amber-400/30 bg-gradient-to-br from-[#14182a] via-[#0d111e] to-[#090b12] p-4 sm:p-5 shadow-lg shadow-black/40 lg:col-span-5">
              <div className="space-y-4">
                {/* Headline Total Readout */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1e2640] pb-4">
                  <div>
                    <div className="font-mono-stat text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Estimated Total Death Fame
                    </div>
                    <div className="mt-1 font-mono-stat text-3xl font-bold tracking-tight text-amber-300 sm:text-4xl">
                      {formatNumber(breakdown.totalDeathFame)}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/18 px-2.5 py-1 font-mono-stat text-xs font-bold text-amber-100">
                      <Crown className="h-3.5 w-3.5 text-amber-300" />
                      {baseFame > 0
                        ? `${breakdown.effectiveMultiplier.toFixed(2)}× Base`
                        : 'Flat Bonuses'}
                    </span>
                    <span className="rounded-md border border-rose-400/40 bg-rose-500/14 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-rose-200">
                      +{formatPercent(breakdown.totalPercent)}% Base Fame
                    </span>
                  </div>
                </div>

                {/* Itemized Breakdown Rows */}
                <div className="divide-y divide-[#1a2238] text-xs">
                  <div className="flex items-center justify-between py-2">
                    <span className="text-slate-300">Base Fame</span>
                    <span className="font-mono-stat font-semibold text-slate-100">
                      {formatNumber(breakdown.baseFame)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="text-slate-300">
                      Dungeon Collections ({selectedCollectionIds.length}{' '}
                      selected)
                    </span>
                    <span className="text-right font-mono-stat text-amber-200">
                      +{formatPercent(breakdown.collectionPercent)}% (+
                      {formatNumber(breakdown.collectionPercentFame)}) &amp; +
                      {formatNumber(breakdown.collectionFlat)} flat
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 py-2">
                    <span className="text-slate-300">
                      Stat Maxing ({maxedStats.length}/8)
                    </span>
                    <span className="text-right font-mono-stat text-rose-200">
                      +{formatPercent(breakdown.maxingPercent)}% (+
                      {formatNumber(breakdown.maxingPercentFame)}) &amp; +
                      {formatNumber(breakdown.maxingFlat)} flat
                    </span>
                  </div>

                  {includeUniqueScoutFlats && (
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="text-slate-300">
                        Unique Dungeon Scout Flats (
                        {breakdown.uniqueDungeonIds.length} dungeons)
                      </span>
                      <span className="text-right font-mono-stat text-emerald-300">
                        +{formatNumber(breakdown.uniqueScoutFlat)} flat
                      </span>
                    </div>
                  )}

                  {breakdown.extraFlatFame > 0 && (
                    <div className="flex items-center justify-between gap-2 py-2">
                      <span className="text-slate-300">Extra Flat Bonuses</span>
                      <span className="text-right font-mono-stat text-cyan-300">
                        +{formatNumber(breakdown.extraFlatFame)} flat
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-2.5 font-semibold">
                    <span className="text-slate-200">Total Bonus Fame</span>
                    <span className="font-mono-stat text-emerald-300">
                      +{formatNumber(breakdown.totalBonusFame)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pet Fame Equivalency Strip + Formula Footnote */}
              <div className="mt-4 space-y-3 border-t border-[#1e2640] pt-3.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-[#232c48] bg-[#090b12]/90 px-3 py-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <PawPrint className="h-3 w-3 text-pink-300" />
                      <span>Divine Feeds</span>
                    </div>
                    <div className="mt-1 font-mono-stat text-sm font-bold text-pink-200">
                      {formatNumber(divineFeedsCount)}{' '}
                      <span className="text-[10px] font-normal text-slate-400">
                        ({divineFeedsExact.toFixed(1)}× @ 1,750)
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#232c48] bg-[#090b12]/90 px-3 py-2">
                    <div className="flex items-center justify-between gap-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <span>Divine Yard</span>
                      <span className="font-mono-stat text-amber-300">
                        {yardUpgradePercent}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#192038]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-400 transition-all duration-300"
                        style={{
                          width: `${Math.min(100, Math.max(0, yardUpgradePercent))}%`,
                        }}
                      />
                    </div>
                    <div className="mt-1 font-mono-stat text-[10px] text-slate-400">
                      of 87,500 Fame upgrade
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 font-mono-stat text-[10px] text-slate-400">
                  <Info className="h-3.5 w-3.5 shrink-0 text-amber-400/70" />
                  <span>
                    Live Exalt Formula: Base + Σ(Flat + ceil(Base × % / 100))
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ====================================================================
          3. THREE-VIEW MODE SWITCHER
      ==================================================================== */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#1f2740] bg-[#101421] p-2 shadow-lg shadow-black/35">
        <button
          type="button"
          onClick={() => setViewMode('collections')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 font-display text-xs font-bold tracking-wide transition-all sm:flex-none sm:text-sm ${
            viewMode === 'collections'
              ? 'border-amber-400/70 bg-gradient-to-r from-amber-500/20 to-rose-500/15 text-amber-100 shadow-sm shadow-amber-950/50'
              : 'border-transparent bg-transparent text-slate-400 hover:border-[#273152] hover:bg-[#0b0e18] hover:text-slate-100'
          }`}
        >
          <Trophy className="h-4 w-4 text-amber-300" />
          <span>Dungeon Collections ({FAME_DUNGEON_COLLECTIONS.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('sweeps')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 font-display text-xs font-bold tracking-wide transition-all sm:flex-none sm:text-sm ${
            viewMode === 'sweeps'
              ? 'border-rose-400/70 bg-gradient-to-r from-rose-500/20 to-amber-500/15 text-rose-100 shadow-sm shadow-rose-950/50'
              : 'border-transparent bg-transparent text-slate-400 hover:border-[#273152] hover:bg-[#0b0e18] hover:text-slate-100'
          }`}
        >
          <Compass className="h-4 w-4 text-rose-300" />
          <span>Quick Sweeps &amp; Biome Routes</span>
        </button>

        <button
          type="button"
          onClick={() => setViewMode('ladders')}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 font-display text-xs font-bold tracking-wide transition-all sm:flex-none sm:text-sm ${
            viewMode === 'ladders'
              ? 'border-cyan-400/70 bg-gradient-to-r from-cyan-500/20 to-indigo-500/15 text-cyan-100 shadow-sm shadow-cyan-950/50'
              : 'border-transparent bg-transparent text-slate-400 hover:border-[#273152] hover:bg-[#0b0e18] hover:text-slate-100'
          }`}
        >
          <ListOrdered className="h-4 w-4 text-cyan-300" />
          <span>All Bonuses &amp; {DUNGEON_FAME_LADDERS.length} Ladders</span>
        </button>
      </div>

      {/* ====================================================================
          SUB-VIEW 1: DUNGEON COLLECTIONS (13)
      ==================================================================== */}
      {viewMode === 'collections' && (
        <div className="space-y-4">
          {/* Search + Tier Filter Bar */}
          <div className="rounded-2xl border border-[#1f2740] bg-[#101421] p-4 shadow-lg shadow-black/35 space-y-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search collection or dungeon — e.g. Tunnel Rat, Shatters, Ice Citadel, Spectral Penitentiary..."
                  className="w-full rounded-xl border border-[#252f4d] bg-[#090b12] py-2 pl-9 pr-9 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition-colors focus:border-amber-400/65"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear collection search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-[#192038] hover:text-slate-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="font-mono-stat text-xs text-slate-400 shrink-0">
                Showing{' '}
                <span className="font-bold text-amber-200">
                  {filteredCollections.length}
                </span>{' '}
                of {FAME_DUNGEON_COLLECTIONS.length} collections
              </div>
            </div>

            {/* Tier Filter Pills */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTierFilter('all')}
                className={`rounded-lg border px-3 py-1.5 font-display text-xs font-semibold transition-all ${
                  tierFilter === 'all'
                    ? 'border-amber-400/75 bg-amber-500/20 text-amber-100'
                    : 'border-[#232c47] bg-[#090b12] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                }`}
              >
                All ({FAME_DUNGEON_COLLECTIONS.length})
              </button>

              {(['starter', 'mid', 'endgame', 'meta'] as FameCollectionTier[]).map(
                (tier) => {
                  const meta = TIER_META[tier];
                  const active = tierFilter === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() =>
                        setTierFilter((prev) => (prev === tier ? 'all' : tier))
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-display text-xs font-semibold transition-all ${
                        active
                          ? meta.pillActive
                          : 'border-[#232c47] bg-[#090b12] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${meta.dot}`}
                      />
                      <span>
                        {meta.label} ({tierCounts[tier]})
                      </span>
                    </button>
                  );
                },
              )}
            </div>
          </div>

          {/* Collection Cards Grid */}
          {filteredCollections.length === 0 ? (
            <div className="rounded-2xl border border-[#1f2740] bg-[#101421] p-8 text-center">
              <p className="font-display text-base font-semibold text-slate-200">
                No Dungeon Collections match &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try searching a dungeon name like Shatters, Ice Citadel, or reset
                the tier filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setTierFilter('all');
                }}
                className="mt-3 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-display text-xs font-semibold text-amber-100 hover:bg-amber-500/25"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {filteredCollections.map((collection) => {
                const tierStyle = TIER_META[collection.tier];
                const isSelected = selectedCollectionSet.has(collection.id);
                const livePayout = calculateCollectionPayout(
                  baseFame,
                  collection,
                );
                const isGiant = collection.dungeonIds.length > 20;
                const isExpanded = Boolean(expandedCollections[collection.id]);

                const matchingDungeonIds =
                  searchTokens.length > 0
                    ? collection.dungeonIds.filter((id) =>
                        dungeonMatchesTokens(id, searchTokens),
                      )
                    : [];

                let visibleDungeonIds: string[];
                let hiddenCount = 0;

                if (!isGiant || isExpanded) {
                  visibleDungeonIds = collection.dungeonIds;
                } else if (
                  searchTokens.length > 0 &&
                  matchingDungeonIds.length > 0
                ) {
                  visibleDungeonIds = matchingDungeonIds;
                  hiddenCount =
                    collection.dungeonIds.length - matchingDungeonIds.length;
                } else {
                  visibleDungeonIds = collection.dungeonIds.slice(0, 12);
                  hiddenCount = collection.dungeonIds.length - 12;
                }

                return (
                  <article
                    key={collection.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border bg-[#101421] shadow-lg shadow-black/35 transition-all ${
                      isSelected
                        ? 'border-amber-400/55 ring-1 ring-amber-400/25'
                        : 'border-[#1f2740] hover:border-[#2e3a60]'
                    }`}
                  >
                    <div
                      className={`h-1 w-full bg-gradient-to-r ${tierStyle.stripe}`}
                    />

                    <div className="flex flex-1 flex-col p-4 sm:p-5 space-y-3.5">
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold tracking-wide text-slate-50 sm:text-lg">
                              {collection.name}
                            </h3>
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wide ${tierStyle.badge}`}
                            >
                              {collection.difficultyLabel}
                            </span>
                            <span className="rounded-md border border-[#283252] bg-[#090b12] px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                              {collection.dungeonIds.length} dungeons
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            {collection.description}
                          </p>
                        </div>

                        {/* Toggle in Calculator Button */}
                        <button
                          type="button"
                          onClick={() => toggleCollection(collection.id)}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-display text-xs font-bold transition-all ${
                            isSelected
                              ? 'border-amber-400/75 bg-amber-500/22 text-amber-100 shadow-sm shadow-amber-950/60 hover:bg-amber-500/30'
                              : 'border-[#293456] bg-[#090b12] text-slate-300 hover:border-amber-400/55 hover:text-amber-100'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-amber-300" />
                              <span>In Calculator</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5 text-slate-400" />
                              <span>Add to Calc</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Reward Badges */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-1 font-mono-stat text-xs font-bold text-emerald-200">
                          +{formatNumber(collection.flatFame)} Flat
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg border border-rose-400/45 bg-rose-500/14 px-2.5 py-1 font-mono-stat text-xs font-bold text-rose-200">
                          +{collection.percentBaseFame}% Base Fame
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/16 px-2.5 py-1 font-mono-stat text-xs font-bold text-amber-200">
                          <Flame className="h-3.5 w-3.5 text-amber-300" />+
                          {formatNumber(livePayout)} Fame @{' '}
                          {formatNumber(baseFame)} Base
                        </span>
                      </div>

                      {/* Required Dungeons Grid */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Required Dungeons ({collection.dungeonIds.length})
                            {searchTokens.length > 0 &&
                              matchingDungeonIds.length > 0 && (
                                <span className="ml-1.5 text-amber-300">
                                  · {matchingDungeonIds.length} matched
                                </span>
                              )}
                          </span>
                          {onOpenDungeon && (
                            <span className="text-[10px] text-slate-500">
                              Click any dungeon to open in Dungeons tab
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {visibleDungeonIds.map((dungeonId) => {
                            const dungeon = DUNGEON_BY_ID[dungeonId];
                            const ladder = DUNGEON_FAME_LADDER_BY_ID[dungeonId];
                            const displayName =
                              dungeon?.name ??
                              formatDungeonFallbackName(dungeonId);
                            const spawnMeta = getPrimarySpawnMeta(dungeon);
                            const isMatch =
                              searchTokens.length > 0 &&
                              dungeonMatchesTokens(dungeonId, searchTokens);

                            const tooltip = [
                              displayName,
                              ladder
                                ? `Scout +${formatNumber(ladder.scout)} flat`
                                : null,
                              spawnMeta.fullLabel,
                              onOpenDungeon
                                ? 'Click to open in Dungeons tab'
                                : null,
                            ]
                              .filter(Boolean)
                              .join(' · ');

                            return (
                              <button
                                key={dungeonId}
                                type="button"
                                onClick={() => onOpenDungeon?.(displayName)}
                                title={tooltip}
                                className={`group inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-left transition-all ${
                                  isMatch
                                    ? 'border-amber-400/75 bg-amber-500/18 text-amber-50 ring-1 ring-amber-400/35'
                                    : 'border-[#222b47] bg-[#090b12]/90 text-slate-200 hover:border-amber-400/50 hover:bg-[#11172a]'
                                } ${onOpenDungeon ? 'cursor-pointer' : 'cursor-default'}`}
                              >
                                {dungeon?.sprite ? (
                                  <img
                                    src={dungeon.sprite}
                                    alt={displayName}
                                    loading="lazy"
                                    className="h-5 w-5 shrink-0 object-contain [image-rendering:pixelated]"
                                  />
                                ) : (
                                  <Layers className="h-4 w-4 shrink-0 text-slate-400" />
                                )}
                                <span className="text-xs font-medium leading-tight">
                                  {displayName}
                                </span>
                                <span
                                  className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold leading-none ${SPAWN_CHIP_STYLES[spawnMeta.tier]}`}
                                >
                                  {spawnMeta.shortLabel}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Smart Expand / Collapse Button for Giant Meta Collections */}
                        {isGiant && (
                          <div className="pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                toggleExpandCollection(collection.id)
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-1 font-display text-xs font-semibold text-amber-200 transition-colors hover:border-amber-400/70 hover:bg-amber-500/20"
                            >
                              {isExpanded ? (
                                <>
                                  <ChevronUp className="h-3.5 w-3.5" />
                                  <span>Show fewer</span>
                                </>
                              ) : (
                                <>
                                  <ChevronDown className="h-3.5 w-3.5" />
                                  <span>
                                    Show all {collection.dungeonIds.length}{' '}
                                    dungeons
                                    {hiddenCount > 0
                                      ? ` (+${hiddenCount} more)`
                                      : ''}
                                  </span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Optional 2026 Note Callout Bar */}
                      {collection.notes && (
                        <div className="mt-auto flex items-start gap-2 rounded-lg border border-amber-400/25 bg-amber-500/[0.06] px-3 py-2 text-xs text-amber-100/90">
                          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
                          <span>
                            <strong className="font-semibold text-amber-200">
                              2026 Note:{' '}
                            </strong>
                            {collection.notes}
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          SUB-VIEW 2: QUICK SWEEPS & BIOME ROUTES
      ==================================================================== */}
      {viewMode === 'sweeps' && (
        <div className="space-y-6">
          {/* 3-Tier Quick Fame Sweep Roadmap */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-amber-300" />
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                  3-Tier Quick Fame Sweep Roadmap
                </h3>
              </div>
              <span className="font-mono-stat text-xs text-slate-400">
                Live payouts calculated at{' '}
                <span className="font-semibold text-amber-200">
                  {formatNumber(baseFame)} Base Fame
                </span>
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {QUICK_FAME_SWEEPS.map((sweep) => {
                const riskStyle = RISK_STYLES[sweep.riskLevel];
                const sweepCalc = calculateDeathFame({
                  baseFame,
                  selectedCollectionIds: sweep.collectionIds,
                  maxedStats: [],
                  includeUniqueScoutFlats: true,
                  extraFlatFame: 0,
                });
                const isLoaded = isSameIdSet(
                  selectedCollectionIds,
                  sweep.collectionIds,
                );

                return (
                  <article
                    key={sweep.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border bg-[#101421] shadow-lg shadow-black/35 ${
                      isLoaded
                        ? 'border-amber-400/55 ring-1 ring-amber-400/25'
                        : 'border-[#1f2740]'
                    }`}
                  >
                    <div
                      className={`h-1 w-full bg-gradient-to-r ${riskStyle.stripe}`}
                    />
                    <div className="flex flex-1 flex-col p-4 sm:p-5 space-y-3.5">
                      {/* Header Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-amber-400/45 bg-amber-500/15 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-amber-200">
                          {sweep.badge}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-semibold ${riskStyle.badge}`}
                          >
                            {sweep.riskLevel}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md border border-[#283354] bg-[#090b12] px-2 py-0.5 font-mono-stat text-[10px] text-slate-300">
                            <Clock className="h-3 w-3 text-slate-400" />
                            {sweep.timeEstimate}
                          </span>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-display text-base font-bold text-slate-50">
                          {sweep.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {sweep.summary}
                        </p>
                      </div>

                      {/* Live Payout Box */}
                      <div className="rounded-xl border border-[#232d4a] bg-[#090b12]/90 px-3.5 py-2.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Sweep Bonus @ {formatNumber(baseFame)} Base
                          </span>
                          <span className="font-mono-stat text-sm font-bold text-amber-300">
                            +{formatNumber(sweepCalc.totalBonusFame)} Fame
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono-stat text-[11px] text-slate-400">
                          <span className="text-rose-200">
                            +{formatPercent(sweepCalc.collectionPercent)}% Base
                          </span>
                          <span className="text-emerald-300">
                            +{formatNumber(sweepCalc.collectionFlat)} set flat
                          </span>
                          <span className="text-cyan-300">
                            +{formatNumber(sweepCalc.uniqueScoutFlat)} scout (
                            {sweepCalc.uniqueDungeonIds.length})
                          </span>
                        </div>
                      </div>

                      {/* Included Collections */}
                      <div className="flex flex-wrap gap-1.5">
                        {sweep.collectionIds.map((colId) => {
                          const col = FAME_COLLECTION_BY_ID[colId];
                          if (!col) return null;
                          return (
                            <span
                              key={colId}
                              className="inline-flex items-center gap-1 rounded-md border border-[#253050] bg-[#0d111e] px-2 py-0.5 text-[11px] font-medium text-slate-200"
                            >
                              <span>{col.name}</span>
                              <span className="font-mono-stat text-[10px] text-amber-300">
                                +{col.percentBaseFame}%
                              </span>
                            </span>
                          );
                        })}
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {sweep.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Load CTA */}
                      <div className="mt-auto pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleLoadSweepIntoCalculator(
                              sweep.title,
                              sweep.collectionIds,
                            )
                          }
                          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl border px-3.5 py-2 font-display text-xs font-bold tracking-wide transition-all ${
                            isLoaded
                              ? 'border-emerald-400/65 bg-emerald-500/20 text-emerald-100'
                              : 'border-amber-400/55 bg-amber-500/15 text-amber-100 hover:border-amber-300/80 hover:bg-amber-500/25'
                          }`}
                        >
                          {isLoaded ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>Loaded in Calculator</span>
                            </>
                          ) : (
                            <>
                              <Calculator className="h-3.5 w-3.5" />
                              <span>Load into Calculator</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Top 7 Realm Rework Biome Overlap Routes */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-cyan-300" />
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                  Top {FAME_BIOME_ROUTES.length} Realm Rework Biome Overlap Routes
                </h3>
              </div>
              <span className="text-xs text-slate-400">
                Farm one biome to knock out 3–6 overlapping collections at once
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FAME_BIOME_ROUTES.map((route) => (
                <article
                  key={route.id}
                  className="flex flex-col rounded-2xl border border-[#1f2740] bg-[#101421] p-4 sm:p-5 shadow-lg shadow-black/35 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-base font-bold text-slate-50">
                          {route.biomeName}
                        </h4>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-semibold uppercase ${BIOME_TIER_BADGE[route.tier]}`}
                        >
                          {route.tier} Biome
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium text-amber-200/90">
                        {route.headline}
                      </p>
                    </div>

                    {onOpenBiome && (
                      <button
                        type="button"
                        onClick={() => onOpenBiome(route.biomeName)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-400/45 bg-cyan-500/12 px-2.5 py-1.5 font-display text-xs font-semibold text-cyan-100 transition-colors hover:border-cyan-300/75 hover:bg-cyan-500/22"
                      >
                        <span>View Biome in Dungeons</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Collections Helped */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Helps:
                    </span>
                    {route.collectionsHelped.map((colName) => (
                      <span
                        key={colName}
                        className="rounded-md border border-rose-400/35 bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-200"
                      >
                        {colName}
                      </span>
                    ))}
                  </div>

                  {/* Key Dungeons with Portal Sprites */}
                  <div className="flex flex-wrap gap-1.5">
                    {route.keyDungeons.map((dungeonLabel) => {
                      const matched = findDungeonByName(dungeonLabel);
                      return (
                        <button
                          key={dungeonLabel}
                          type="button"
                          onClick={() =>
                            onOpenDungeon?.(matched?.name ?? dungeonLabel)
                          }
                          title={
                            matched
                              ? `${matched.name} · Click to open in Dungeons tab`
                              : dungeonLabel
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border border-[#232c47] bg-[#090b12] px-2 py-1 text-xs text-slate-200 transition-colors ${
                            onOpenDungeon
                              ? 'cursor-pointer hover:border-amber-400/50 hover:text-amber-100'
                              : 'cursor-default'
                          }`}
                        >
                          {matched?.sprite && (
                            <img
                              src={matched.sprite}
                              alt={matched.name}
                              loading="lazy"
                              className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                            />
                          )}
                          <span>{dungeonLabel}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-auto rounded-lg border border-[#1c233b] bg-[#090b12]/80 px-3 py-2 text-xs leading-relaxed text-slate-300">
                    {route.note}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* 4 Essential 2026 Fame Rules & Myth-Busters */}
          <section className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-rose-300" />
              <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                Essential 2026 Fame Rules &amp; Myth-Busters
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FAME_PRO_TIPS.map((tip) => {
                const style = TIP_ACCENT_STYLES[tip.accent];
                return (
                  <article
                    key={tip.id}
                    className={`overflow-hidden rounded-2xl border shadow-lg shadow-black/35 ${style.card}`}
                  >
                    <div
                      className={`h-1 w-full bg-gradient-to-r ${style.stripe}`}
                    />
                    <div className="p-4 sm:p-5 space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${style.icon}`}
                        >
                          {tip.tag === 'Myth Busted' ? (
                            <AlertTriangle className="h-4 w-4" />
                          ) : tip.tag === 'Critical Rule' ? (
                            <ShieldAlert className="h-4 w-4" />
                          ) : (
                            <Sparkles className="h-4 w-4" />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${style.badge}`}
                          >
                            {tip.tag}
                          </span>
                          <h4 className="font-display text-sm font-bold text-slate-50 sm:text-base">
                            {tip.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-slate-300">
                        {tip.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ====================================================================
          SUB-VIEW 3: ALL BONUSES & 77 LADDERS
      ==================================================================== */}
      {viewMode === 'ladders' && (
        <div className="space-y-6">
          {/* 1. 77-Dungeon Individual Completion Ladders Table */}
          <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
            <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-amber-400/80 to-rose-400" />
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                    {DUNGEON_FAME_LADDERS.length}-Dungeon Individual Completion
                    Ladders
                  </h3>
                  <p className="text-xs text-slate-400">
                    Every tracked dungeon awards flat Fame at 1× Scout, 10×
                    Explorer, 20× Adventurer, 40× Conqueror, and 100× Master
                    (repeatable every +20 clears after 100).
                  </p>
                </div>

                {/* Sort Selector */}
                <div className="flex items-center gap-2 shrink-0">
                  <ArrowDownUp className="h-3.5 w-3.5 text-slate-400" />
                  <select
                    value={ladderSort}
                    onChange={(e) =>
                      setLadderSort(e.target.value as LadderSortMode)
                    }
                    aria-label="Sort dungeon ladders"
                    className="rounded-lg border border-[#283354] bg-[#090b12] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-200 outline-none focus:border-amber-400/65"
                  >
                    <option value="scout-desc">Highest Scout Fame</option>
                    <option value="collections-desc">Most Collections</option>
                    <option value="name-asc">Name A → Z</option>
                  </select>
                </div>
              </div>

              {/* Search + Scope Filter Pills */}
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={ladderSearch}
                    onChange={(e) => setLadderSearch(e.target.value)}
                    placeholder="Search any of the 77 dungeons or collection names..."
                    className="w-full rounded-xl border border-[#252f4d] bg-[#090b12] py-1.5 pl-9 pr-8 text-xs text-slate-100 placeholder:text-slate-500 outline-none focus:border-cyan-400/65"
                  />
                  {ladderSearch && (
                    <button
                      type="button"
                      onClick={() => setLadderSearch('')}
                      aria-label="Clear ladder search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setLadderScope('all')}
                    className={`rounded-lg border px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                      ladderScope === 'all'
                        ? 'border-cyan-400/75 bg-cyan-500/20 text-cyan-100'
                        : 'border-[#252f4d] bg-[#090b12] text-slate-300 hover:border-[#3c4b75]'
                    }`}
                  >
                    All ({ladderCounts.total})
                  </button>
                  <button
                    type="button"
                    onClick={() => setLadderScope('in-collections')}
                    className={`rounded-lg border px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                      ladderScope === 'in-collections'
                        ? 'border-amber-400/75 bg-amber-500/20 text-amber-100'
                        : 'border-[#252f4d] bg-[#090b12] text-slate-300 hover:border-[#3c4b75]'
                    }`}
                  >
                    In Collections ({ladderCounts.inCollections})
                  </button>
                  <button
                    type="button"
                    onClick={() => setLadderScope('standalone')}
                    className={`rounded-lg border px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                      ladderScope === 'standalone'
                        ? 'border-purple-400/75 bg-purple-500/20 text-purple-100'
                        : 'border-[#252f4d] bg-[#090b12] text-slate-300 hover:border-[#3c4b75]'
                    }`}
                  >
                    Standalone Only ({ladderCounts.standalone})
                  </button>
                </div>
              </div>

              {/* Responsive Ladders Table */}
              <div className="overflow-x-auto rounded-xl border border-[#1d253d] bg-[#090b12]">
                <table className="w-full min-w-[700px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1d253d] bg-[#0e1322] font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      <th className="px-3.5 py-2.5">Dungeon</th>
                      <th className="px-3 py-2.5">Collections</th>
                      <th className="px-3 py-2.5 text-right">Scout (1×)</th>
                      <th className="px-3 py-2.5 text-right">Explorer (10×)</th>
                      <th className="px-3 py-2.5 text-right">
                        Adventurer (20×)
                      </th>
                      <th className="px-3 py-2.5 text-right">
                        Conqueror (40×)
                      </th>
                      <th className="px-3.5 py-2.5 text-right">
                        Master (100× · Rep ×20)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171e33]">
                    {filteredLadders.map((ladder) => {
                      const dungeon = DUNGEON_BY_ID[ladder.dungeonId];
                      const displayName =
                        dungeon?.name ??
                        formatDungeonFallbackName(ladder.dungeonId);
                      const spawnMeta = getPrimarySpawnMeta(dungeon);
                      const collectionNames = ladder.collectionIds.map(
                        (id) => FAME_COLLECTION_BY_ID[id]?.name ?? id,
                      );

                      return (
                        <tr
                          key={ladder.dungeonId}
                          className="transition-colors hover:bg-[#11172a]"
                        >
                          <td className="px-3.5 py-2">
                            <button
                              type="button"
                              onClick={() => onOpenDungeon?.(displayName)}
                              className={`inline-flex items-center gap-2 text-left ${
                                onOpenDungeon
                                  ? 'cursor-pointer hover:text-amber-200'
                                  : 'cursor-default'
                              }`}
                            >
                              {dungeon?.sprite ? (
                                <img
                                  src={dungeon.sprite}
                                  alt={displayName}
                                  loading="lazy"
                                  className="h-5 w-5 shrink-0 object-contain [image-rendering:pixelated]"
                                />
                              ) : (
                                <Layers className="h-4 w-4 shrink-0 text-slate-500" />
                              )}
                              <div>
                                <div className="font-medium text-slate-100">
                                  {displayName}
                                </div>
                                <div className="text-[10px] text-slate-500">
                                  {spawnMeta.fullLabel}
                                </div>
                              </div>
                            </button>
                          </td>

                          <td className="px-3 py-2">
                            {ladder.collectionIds.length > 0 ? (
                              <span
                                title={collectionNames.join(', ')}
                                className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-amber-200"
                              >
                                {ladder.collectionIds.length}{' '}
                                {ladder.collectionIds.length === 1
                                  ? 'set'
                                  : 'sets'}
                              </span>
                            ) : (
                              <span className="inline-flex items-center rounded-md border border-purple-400/35 bg-purple-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-purple-200">
                                Standalone
                              </span>
                            )}
                          </td>

                          <td className="px-3 py-2 text-right font-mono-stat font-semibold text-emerald-300">
                            +{formatNumber(ladder.scout)}
                          </td>
                          <td className="px-3 py-2 text-right font-mono-stat text-cyan-300">
                            +{formatNumber(ladder.explorer)}
                          </td>
                          <td className="px-3 py-2 text-right font-mono-stat text-sky-300">
                            +{formatNumber(ladder.adventurer)}
                          </td>
                          <td className="px-3 py-2 text-right font-mono-stat text-purple-300">
                            +{formatNumber(ladder.conqueror)}
                          </td>
                          <td className="px-3.5 py-2 text-right font-mono-stat font-bold text-amber-300">
                            +{formatNumber(ladder.master)}
                          </td>
                        </tr>
                      );
                    })}
                    {filteredLadders.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-4 py-8 text-center text-slate-400"
                        >
                          No dungeon ladders match your current filter.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 2. Class Quest Stars (1★–5★) & Account Rank Colors (95 Stars) */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Class Quest Star Thresholds */}
            <div className="rounded-2xl border border-[#1f2740] bg-[#101421] p-4 sm:p-5 shadow-lg shadow-black/35 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                  <h3 className="font-display text-base font-bold text-slate-50">
                    Class Quest Stars (1★–5★)
                  </h3>
                </div>
                <span className="rounded-md border border-amber-400/35 bg-amber-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-amber-200">
                  Base Fame Only
                </span>
              </div>

              <div className="divide-y divide-[#1a2238] rounded-xl border border-[#1d253d] bg-[#090b12]">
                {CLASS_STAR_THRESHOLDS.map((row) => {
                  const achieved = baseFame >= row.baseFame;
                  return (
                    <div
                      key={row.stars}
                      className={`flex items-center justify-between px-3.5 py-2 text-xs ${
                        achieved ? 'bg-amber-500/[0.06]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-mono-stat font-bold ${
                            achieved ? 'text-amber-300' : 'text-slate-400'
                          }`}
                        >
                          {row.stars}★
                        </span>
                        <span className="text-slate-300">{row.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-stat font-semibold text-slate-100">
                          {formatNumber(row.baseFame)} Base Fame
                        </span>
                        {achieved && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400">
                Stars unlock live in-game as soon as a character reaches the
                Base Fame milestone — dying for bonuses does not grant stars.
              </p>
            </div>

            {/* Account Star Rank Colors (95 Stars across 19 Classes) */}
            <div className="rounded-2xl border border-[#1f2740] bg-[#101421] p-4 sm:p-5 shadow-lg shadow-black/35 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Crown className="h-4 w-4 text-amber-300" />
                  <h3 className="font-display text-base font-bold text-slate-50">
                    Account Rank Colors (95 Stars)
                  </h3>
                </div>
                <span className="font-mono-stat text-[11px] text-slate-400">
                  19 Classes × 5★
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STAR_RANK_COLORS.map((rank) => (
                  <div
                    key={rank.name}
                    className="flex items-center justify-between rounded-xl border border-[#1d253d] bg-[#090b12] px-3 py-2.5"
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-display text-xs font-bold ${rank.badgeClass}`}
                    >
                      <Star className="h-3 w-3 fill-current" />
                      {rank.name}
                    </span>
                    <span className="font-mono-stat text-xs font-semibold text-slate-200">
                      {rank.minStars === rank.maxStars
                        ? `${rank.maxStars}★`
                        : `${rank.minStars}–${rank.maxStars}★`}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                19 playable classes including Kensei and Samurai = 95 maximum
                account stars for White Star rank.
              </p>
            </div>
          </section>

          {/* 3. Action / Exploration / Co-op Bonuses + Special Ancestor Bonus */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-300" />
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                  Action, Exploration &amp; Co-op Fame Bonuses
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-amber-200">
                <Award className="h-3.5 w-3.5 text-amber-300" />
                Special: Ancestor (+20 Flat Fame · 1st Character)
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {ACTION_FAME_CATEGORIES.map((category) => (
                <article
                  key={category.id}
                  className="flex flex-col rounded-2xl border border-[#1f2740] bg-[#101421] p-4 shadow-lg shadow-black/35 space-y-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-slate-50">
                        {category.name}
                      </h4>
                      <span className="rounded border border-[#273254] bg-[#090b12] px-2 py-0.5 font-mono-stat text-[10px] text-slate-400">
                        {category.statLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {category.note}
                    </p>
                  </div>

                  <div className="divide-y divide-[#171e33] rounded-xl border border-[#1d253d] bg-[#090b12]">
                    {category.tiers.map((tier) => (
                      <div
                        key={`${category.id}-${tier.rank}-${tier.threshold}`}
                        className="flex items-center justify-between gap-2 px-3 py-1.5 text-xs"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-medium text-slate-200 truncate">
                            {tier.rank}
                          </span>
                          {tier.repeatable && (
                            <span className="rounded border border-cyan-400/40 bg-cyan-500/12 px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold leading-none text-cyan-200">
                              Rep
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 font-mono-stat">
                          <span className="text-[11px] text-slate-400">
                            {formatCompactCount(tier.threshold)}
                          </span>
                          <span className="font-semibold text-emerald-300">
                            +{formatNumber(tier.flatFame)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 4. Enemy & 20 Realm Rework Biome Kill Bonuses */}
          <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
            <div className="h-1 w-full bg-gradient-to-r from-rose-400 via-amber-400/75 to-emerald-400" />
            <div className="p-4 sm:p-5 space-y-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-2">
                  <Swords className="h-5 w-5 text-rose-300" />
                  <div>
                    <h3 className="font-display text-base font-bold text-slate-50 sm:text-lg">
                      Enemy Family &amp; 20 Realm Rework Biome Kill Bonuses
                    </h3>
                    <p className="text-xs text-slate-400">
                      5-tier flat Fame ladders for total kills, party kills, 9
                      enemy families, and every Realm Rework biome.
                    </p>
                  </div>
                </div>

                {/* Group Filter Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {ENEMY_KILL_GROUP_TABS.map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setKillGroupFilter(group)}
                      className={`rounded-lg border px-2.5 py-1 font-display text-xs font-semibold transition-colors ${
                        killGroupFilter === group
                          ? 'border-rose-400/75 bg-rose-500/20 text-rose-100'
                          : 'border-[#252f4d] bg-[#090b12] text-slate-300 hover:border-[#3c4b75]'
                      }`}
                    >
                      {group}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#1d253d] bg-[#090b12]">
                <table className="w-full min-w-[760px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#1d253d] bg-[#0e1322] font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      <th className="px-3.5 py-2.5">Category</th>
                      <th className="px-2.5 py-2.5 text-right">Tier 1</th>
                      <th className="px-2.5 py-2.5 text-right">Tier 2</th>
                      <th className="px-2.5 py-2.5 text-right">Tier 3</th>
                      <th className="px-2.5 py-2.5 text-right">Tier 4</th>
                      <th className="px-2.5 py-2.5 text-right">Tier 5</th>
                      <th className="px-3.5 py-2.5">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171e33]">
                    {filteredEnemyKillRows.map((row) => (
                      <tr
                        key={`${row.group}-${row.category}`}
                        className="transition-colors hover:bg-[#11172a]"
                      >
                        <td className="px-3.5 py-2">
                          <div className="flex items-center gap-1.5 font-medium text-slate-100">
                            <Skull className="h-3.5 w-3.5 shrink-0 text-rose-400/75" />
                            <span>{row.category}</span>
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {row.group}
                          </div>
                        </td>
                        {row.thresholds.map((threshold, idx) => (
                          <td
                            key={`${row.category}-t${idx}`}
                            className="px-2.5 py-2 text-right font-mono-stat"
                          >
                            <div className="text-[10px] text-slate-400">
                              {formatCompactCount(threshold)}
                            </div>
                            <div className="font-semibold text-emerald-300">
                              +{formatNumber(row.rewards[idx])}
                            </div>
                          </td>
                        ))}
                        <td className="px-3.5 py-2 text-[11px] text-slate-400">
                          {row.details}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 5. Removed Legacy Bonuses Badge Strip */}
          <section className="rounded-2xl border border-rose-500/25 bg-[#0e111d] p-4 sm:p-5 shadow-lg shadow-black/35 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Ban className="h-4 w-4 text-rose-400" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-rose-200">
                  Removed Legacy Fame Bonuses (Retired — No Longer Grant Fame)
                </h3>
              </div>
              <span className="font-mono-stat text-[11px] text-slate-500">
                {REMOVED_LEGACY_BONUSES.length} retired bonuses
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {REMOVED_LEGACY_BONUSES.map((bonus) => (
                <div
                  key={bonus.name}
                  title={bonus.status}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-rose-500/[0.06] px-2.5 py-1 text-xs"
                >
                  <span className="font-medium text-slate-400 line-through decoration-rose-400/75">
                    {bonus.name}
                  </span>
                  <span className="text-[10px] text-rose-300/85">
                    · {bonus.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
