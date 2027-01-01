import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  ArrowRight,
  Backpack,
  ChevronDown,
  ChevronUp,
  Compass,
  Filter,
  FlaskConical,
  GitBranch,
  Globe,
  KeyRound,
  LayoutGrid,
  Lightbulb,
  ListOrdered,
  Map as MapIcon,
  MapPin,
  RotateCcw,
  Search,
  ShieldAlert,
  Skull,
  Sparkles,
  Swords,
  Timer,
  X,
} from 'lucide-react';
import {
  ALL_DUNGEONS,
  REALM_BIOMES,
  getDungeonsForBiome,
  type BiomeTier,
  type DungeonCategory,
  type DungeonEntry,
  type RealmBiome,
  type SpawnTier,
} from '../data/dungeons';
import {
  DUNGEON_SURVIVAL_BY_ID,
  getDungeonSurvival,
  type DungeonSurvivalGuide,
} from '../data/dungeonSurvival';
import {
  BASE_STAT_POTIONS,
  STAT_POTIONS_BY_CODE,
  type BaseStatPot,
  type StatPotCode,
} from '../data/statPotions';
import {
  dungeonDropsBaseStat,
  dungeonHasAnyGreaterPot,
  getDungeonBossPotions,
  scoreDungeonPotionMatch,
  type BossPotionDrop,
} from '../data/dungeonPotions';
import { RealmBiomeMapPanel } from './RealmBiomeMapPanel';

export interface DungeonsViewProps {
  onOpenLootFinder: (dungeonQuery: string) => void;
  initialQuery?: string;
  initialBiome?: string;
}

type ViewMode = 'dungeon' | 'biome' | 'map';
type CategoryFilter = 'All' | DungeonCategory;
type SortMode = 'progression' | 'difficulty-asc' | 'difficulty-desc' | 'name';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Starter',
  'Adept',
  'Veteran',
  'Exaltation',
  'Oryx & Court',
  'Alien & Neo',
  'Event & Special',
];

const BIOME_TIER_ORDER: BiomeTier[] = ['Starter', 'Adept', 'Veteran'];

const BIOME_TIER_META: Record<
  BiomeTier,
  {
    label: string;
    subtitle: string;
    badge: string;
    dot: string;
    pillInactive: string;
    pillActive: string;
    headerAccent: string;
  }
> = {
  Starter: {
    label: 'Starter Biomes',
    subtitle: 'Level 1–20 zones for early leveling, rainbow pots, and starter UTs.',
    badge: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
    dot: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.65)]',
    pillInactive:
      'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-200/85 hover:border-emerald-400/55 hover:bg-emerald-500/15 hover:text-emerald-100',
    pillActive:
      'border-emerald-400/80 bg-emerald-500/25 text-emerald-50 shadow-sm shadow-emerald-950/60 ring-1 ring-emerald-400/40',
    headerAccent: 'from-emerald-400/70 via-emerald-500/25 to-transparent',
  },
  Adept: {
    label: 'Adept Biomes',
    subtitle: 'Mid-game Godlands hubs for stat maxing, Lantern Holder, and core UTs.',
    badge: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200',
    dot: 'bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.65)]',
    pillInactive:
      'border-cyan-500/25 bg-cyan-500/[0.06] text-cyan-200/85 hover:border-cyan-400/55 hover:bg-cyan-500/15 hover:text-cyan-100',
    pillActive:
      'border-cyan-400/80 bg-cyan-500/25 text-cyan-50 shadow-sm shadow-cyan-950/60 ring-1 ring-cyan-400/40',
    headerAccent: 'from-cyan-400/70 via-cyan-500/25 to-transparent',
  },
  Veteran: {
    label: 'Veteran Biomes',
    subtitle: 'Endgame zones hosting Exaltation beacons, Spectral Jailers, and Greater pots.',
    badge: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    dot: 'bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.65)]',
    pillInactive:
      'border-rose-500/25 bg-rose-500/[0.07] text-rose-200/85 hover:border-rose-400/55 hover:bg-rose-500/18 hover:text-rose-100',
    pillActive:
      'border-rose-400/80 bg-rose-500/25 text-rose-50 shadow-sm shadow-rose-950/60 ring-1 ring-rose-400/40',
    headerAccent: 'from-rose-400/70 via-amber-500/30 to-transparent',
  },
};

const SPAWN_TIER_STYLES: Record<SpawnTier, string> = {
  Starter: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
  Adept: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200',
  Veteran: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
  'Chain / Sub-Dungeon': 'border-purple-400/45 bg-purple-500/15 text-purple-200',
  'Realm-Wide': 'border-teal-400/45 bg-teal-500/15 text-teal-200',
  'Event / Key': 'border-slate-500/40 bg-slate-500/15 text-slate-300',
};

const CATEGORY_BADGE_STYLES: Record<DungeonCategory, string> = {
  Starter: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300',
  Adept: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-300',
  Veteran: 'border-rose-400/40 bg-rose-500/12 text-rose-300',
  Exaltation: 'border-purple-400/45 bg-purple-500/15 text-purple-200',
  'Oryx & Court': 'border-amber-400/40 bg-amber-500/12 text-amber-200',
  'Alien & Neo': 'border-teal-400/40 bg-teal-500/12 text-teal-200',
  'Event & Special': 'border-indigo-400/40 bg-indigo-500/12 text-indigo-200',
};

const REALM_BIOME_BY_LOWER = new Map<string, RealmBiome>(
  REALM_BIOMES.map((biome) => [biome.name.toLowerCase(), biome]),
);

const VETERAN_BIOME_NAMES = REALM_BIOMES.filter((b) => b.tier === 'Veteran').map(
  (b) => b.name,
);

const VETERAN_BIOME_LOWER_SET = new Set(
  VETERAN_BIOME_NAMES.map((name) => name.toLowerCase()),
);

const BIOMES_BY_TIER: Record<BiomeTier, RealmBiome[]> = {
  Starter: REALM_BIOMES.filter((b) => b.tier === 'Starter'),
  Adept: REALM_BIOMES.filter((b) => b.tier === 'Adept'),
  Veteran: REALM_BIOMES.filter((b) => b.tier === 'Veteran'),
};

const BIOME_TOTAL_COUNTS: Record<string, number> = Object.fromEntries(
  REALM_BIOMES.map((biome) => [biome.name, getDungeonsForBiome(biome.name).length]),
);

const EXALT_SOURCE_COUNT = ALL_DUNGEONS.filter(
  (d) => (d.exaltStats?.length ?? 0) > 0,
).length;

const SURVIVAL_GUIDE_COUNT = Object.keys(DUNGEON_SURVIVAL_BY_ID).length;

const DUNGEON_PROGRESSION_INDEX = new Map<string, number>(
  ALL_DUNGEONS.map((dungeon, idx) => [dungeon.id, idx]),
);

const THREAT_LEVEL_STYLES: Record<
  DungeonSurvivalGuide['threatLevel'],
  { badge: string; dot: string; label: string }
> = {
  Extreme: {
    badge:
      'border-rose-400/65 bg-rose-500/20 text-rose-100 shadow-sm shadow-rose-950/60',
    dot: 'bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.85)]',
    label: 'Extreme Threat',
  },
  High: {
    badge: 'border-amber-400/60 bg-amber-500/18 text-amber-100',
    dot: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.75)]',
    label: 'High Threat',
  },
  Veteran: {
    badge: 'border-purple-400/60 bg-purple-500/18 text-purple-100',
    dot: 'bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.75)]',
    label: 'Veteran Threat',
  },
};

const SPECIAL_TABLE_ACCENT_STYLES: Record<
  'cyan' | 'amber' | 'rose' | 'purple' | 'emerald',
  { card: string; label: string }
> = {
  cyan: {
    card: 'border-cyan-400/35 bg-cyan-500/[0.08]',
    label: 'text-cyan-200',
  },
  amber: {
    card: 'border-amber-400/35 bg-amber-500/[0.08]',
    label: 'text-amber-200',
  },
  rose: {
    card: 'border-rose-400/40 bg-rose-500/[0.09]',
    label: 'text-rose-200',
  },
  purple: {
    card: 'border-purple-400/40 bg-purple-500/[0.09]',
    label: 'text-purple-200',
  },
  emerald: {
    card: 'border-emerald-400/35 bg-emerald-500/[0.08]',
    label: 'text-emerald-200',
  },
};

function getStatusHazardPillClass(status: string): string {
  const lower = status.toLowerCase();
  if (lower.includes('50% healing reduction')) {
    return 'border-red-400/75 bg-red-500/25 text-red-100 font-bold ring-1 ring-red-400/35';
  }
  if (lower.includes('pet stasis')) {
    return 'border-fuchsia-400/70 bg-fuchsia-500/22 text-fuchsia-100 font-bold ring-1 ring-fuchsia-400/30';
  }
  if (lower.includes('sicken')) {
    return 'border-rose-400/70 bg-rose-500/22 text-rose-100 font-bold ring-1 ring-rose-400/25';
  }
  if (lower.includes('armor break')) {
    return 'border-orange-400/70 bg-orange-500/22 text-orange-100 font-bold';
  }
  if (lower.includes('frostbite')) {
    return 'border-cyan-400/70 bg-cyan-500/22 text-cyan-100 font-bold ring-1 ring-cyan-400/25';
  }
  if (lower.includes('curse')) {
    return 'border-purple-400/70 bg-purple-500/25 text-purple-100 font-bold ring-1 ring-purple-400/30';
  }
  return 'border-slate-500/40 bg-[#0d111d] text-slate-200';
}

const NON_BIOME_SPAWN_GROUPS: Array<{
  tier: 'Chain / Sub-Dungeon' | 'Realm-Wide' | 'Event / Key';
  title: string;
  description: string;
}> = [
  {
    tier: 'Chain / Sub-Dungeon',
    title: 'Sub-Dungeon Chains',
    description: 'Portals opened inside another dungeon after defeating a prerequisite boss.',
  },
  {
    tier: 'Realm-Wide',
    title: 'Realm-Wide & Alien Portals',
    description:
      'Dropped across the Realm by Realm Closure, Alien UFOs, Commander Calbrik, and roaming events.',
  },
  {
    tier: 'Event / Key',
    title: 'Seasonal Events & Keys',
    description: 'Holiday setpieces, Tinkerer exchanges, and key-only legacy dungeons.',
  },
];

function isClickableBiomeName(biomeName: string): boolean {
  const lower = biomeName.toLowerCase();
  return REALM_BIOME_BY_LOWER.has(lower) || lower === 'any veteran biome';
}

function spawnsInAnyRealmBiome(dungeon: DungeonEntry): boolean {
  return dungeon.spawns.some((spawn) => isClickableBiomeName(spawn.biome));
}

function matchesBiomeFilter(
  dungeon: DungeonEntry,
  selectedBiome: string | null,
): boolean {
  if (!selectedBiome) return true;
  const target = selectedBiome.toLowerCase();

  if (target === 'any veteran biome') {
    return dungeon.spawns.some((spawn) => spawn.biomeTier === 'Veteran');
  }

  const isVeteranTarget = VETERAN_BIOME_LOWER_SET.has(target);
  return dungeon.spawns.some((spawn) => {
    const spawnLower = spawn.biome.toLowerCase();
    return (
      spawnLower === target ||
      (isVeteranTarget && spawnLower === 'any veteran biome')
    );
  });
}

function matchesSearchTokens(dungeon: DungeonEntry, tokens: string[]): boolean {
  if (tokens.length === 0) return true;

  const includesAnyVeteran = dungeon.spawns.some(
    (s) => s.biome.toLowerCase() === 'any veteran biome',
  );
  const survival = getDungeonSurvival(dungeon.id);
  const bossPotions = getDungeonBossPotions(dungeon.id);
  const bossPotionSearchText = bossPotions.drops
    .map((drop) => {
      const meta = STAT_POTIONS_BY_CODE[drop.code];
      return `${drop.code} ${meta.shortLabel} ${meta.name} ${meta.fullName} ${meta.isGreater ? 'greater' : ''} ${drop.boss} ${drop.kind}`;
    })
    .join(' ');

  const haystack = [
    dungeon.name,
    dungeon.category,
    dungeon.exaltStats?.join(' ') ?? '',
    dungeon.exaltStats?.length ? 'exalt exaltation' : '',
    dungeon.statPots?.join(' ') ?? '',
    bossPotionSearchText,
    bossPotions.bossSummary,
    bossPotions.emptyNote ?? '',
    bossPotions.mysteryStatPot ? 'mystery stat pot mystery pot' : '',
    dungeon.farmingTip ?? '',
    dungeon.difficulty !== null ? `${dungeon.difficulty} ${dungeon.difficulty}/10` : 'unrated',
    ...dungeon.spawns.map(
      (s) => `${s.biome} ${s.biomeTier} ${s.enemies.join(' ')}`,
    ),
    includesAnyVeteran ? VETERAN_BIOME_NAMES.join(' ') : '',
    survival
      ? [
          'survival guide cheat',
          survival.threatLevel,
          survival.keyStatuses.join(' '),
          survival.bossOrderOrMechanic,
          ...survival.lethalWarnings.map((w) => `${w.title} ${w.detail}`),
        ].join(' ')
      : '',
  ]
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

function getEnemiesForBiome(dungeon: DungeonEntry, biomeName: string): string[] {
  const target = biomeName.toLowerCase();
  const isVeteran = VETERAN_BIOME_LOWER_SET.has(target);

  const directEnemies: string[] = [];
  const roamingEnemies: string[] = [];

  for (const spawn of dungeon.spawns) {
    const spawnLower = spawn.biome.toLowerCase();
    if (spawnLower === target) {
      directEnemies.push(...spawn.enemies);
    } else if (isVeteran && spawnLower === 'any veteran biome') {
      roamingEnemies.push(...spawn.enemies);
    }
  }

  return Array.from(new Set([...directEnemies, ...roamingEnemies]));
}

function getDifficultyBadgeClass(difficulty: number | null): string {
  if (difficulty === null) {
    return 'border-slate-500/40 bg-slate-500/12 text-slate-300';
  }
  if (difficulty <= 3) {
    return 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200';
  }
  if (difficulty <= 5.5) {
    return 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200';
  }
  if (difficulty <= 7.5) {
    return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
  }
  return 'border-rose-400/50 bg-rose-500/15 text-rose-200';
}

function getDropKindLabel(drop: BossPotionDrop): string {
  if (drop.kind === 'guaranteed') {
    return drop.optional
      ? 'Guaranteed drop (Optional/T-Room boss)'
      : 'Guaranteed boss drop';
  }
  if (drop.kind === 'pool') {
    return drop.optional
      ? 'Guaranteed random from pool (Optional/T-Room boss)'
      : 'Guaranteed random from pool';
  }
  return drop.optional ? 'Chance drop (Optional/T-Room boss)' : 'Chance drop';
}

function isDropHighlighted(
  code: StatPotCode,
  selectedPots: BaseStatPot[],
  greaterOnly: boolean,
): boolean {
  const meta = STAT_POTIONS_BY_CODE[code];
  if (selectedPots.length > 0) {
    return (
      selectedPots.includes(meta.baseStat) && (!greaterOnly || meta.isGreater)
    );
  }
  return greaterOnly && meta.isGreater;
}

function sortDropsForCompactStrip(
  drops: BossPotionDrop[],
  selectedPots: BaseStatPot[],
  greaterOnly: boolean,
): BossPotionDrop[] {
  const deduped: BossPotionDrop[] = [];
  const seenCodes = new Set<StatPotCode>();
  for (const drop of drops) {
    if (!seenCodes.has(drop.code)) {
      seenCodes.add(drop.code);
      deduped.push(drop);
    }
  }

  if (selectedPots.length === 0 && !greaterOnly) {
    return deduped;
  }

  return [...deduped].sort((a, b) => {
    const aMatch = isDropHighlighted(a.code, selectedPots, greaterOnly) ? 1 : 0;
    const bMatch = isDropHighlighted(b.code, selectedPots, greaterOnly) ? 1 : 0;
    return bMatch - aMatch;
  });
}

function renderSpawnTierIcon(tier: SpawnTier) {
  switch (tier) {
    case 'Chain / Sub-Dungeon':
      return <GitBranch className="h-3 w-3 shrink-0 opacity-85" />;
    case 'Realm-Wide':
      return <Globe className="h-3 w-3 shrink-0 opacity-85" />;
    case 'Event / Key':
      return <KeyRound className="h-3 w-3 shrink-0 opacity-85" />;
    default:
      return <MapPin className="h-3 w-3 shrink-0 opacity-85" />;
  }
}

export function DungeonsView({
  onOpenLootFinder,
  initialQuery,
  initialBiome,
}: DungeonsViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('dungeon');
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery ?? '');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('All');
  const [selectedBiome, setSelectedBiome] = useState<string | null>(
    initialBiome && initialBiome.trim() !== '' ? initialBiome : null,
  );
  const [exaltOnly, setExaltOnly] = useState<boolean>(false);
  const [survivalOnly, setSurvivalOnly] = useState<boolean>(false);
  const [selectedPots, setSelectedPots] = useState<BaseStatPot[]>([]);
  const [greaterOnly, setGreaterOnly] = useState<boolean>(false);
  const [potMatchMode, setPotMatchMode] = useState<'all' | 'any'>('all');
  const [expandedSurvivalIds, setExpandedSurvivalIds] = useState<Record<string, boolean>>({});
  const [sortMode, setSortMode] = useState<SortMode>('progression');
  const [nonBiomeExpanded, setNonBiomeExpanded] = useState<boolean>(true);

  useEffect(() => {
    if (initialQuery && initialQuery.trim() !== '') {
      setSearchQuery(initialQuery);
      setViewMode('dungeon');
      setCategoryFilter('All');
      setExaltOnly(false);
      setSurvivalOnly(false);
      setSelectedPots([]);
      setGreaterOnly(false);
      setPotMatchMode('all');
      if (!initialBiome || initialBiome.trim() === '') {
        setSelectedBiome(null);
      }
    }
  }, [initialQuery, initialBiome]);

  useEffect(() => {
    if (initialBiome && initialBiome.trim() !== '') {
      setSelectedBiome(initialBiome);
      setViewMode('dungeon');
      setCategoryFilter('All');
      setExaltOnly(false);
      setSurvivalOnly(false);
      setSelectedPots([]);
      setGreaterOnly(false);
      setPotMatchMode('all');
      if (!initialQuery || initialQuery.trim() === '') {
        setSearchQuery('');
      }
    }
  }, [initialBiome, initialQuery]);

  const searchTokens = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return normalized ? normalized.split(/\s+/).filter(Boolean) : [];
  }, [searchQuery]);

  // Dungeons matching search + biome + exalt/survival toggles (before category & potion filters)
  const baseContextDungeons = useMemo(() => {
    return ALL_DUNGEONS.filter((dungeon) => {
      if (exaltOnly && !(dungeon.exaltStats && dungeon.exaltStats.length > 0)) {
        return false;
      }
      if (survivalOnly && !DUNGEON_SURVIVAL_BY_ID[dungeon.id]) {
        return false;
      }
      if (!matchesBiomeFilter(dungeon, selectedBiome)) return false;
      if (!matchesSearchTokens(dungeon, searchTokens)) return false;
      return true;
    });
  }, [exaltOnly, survivalOnly, selectedBiome, searchTokens]);

  // Live matching dungeon counts for each of the 8 stat potion buttons
  const potionCounts = useMemo(() => {
    const scoped =
      categoryFilter === 'All'
        ? baseContextDungeons
        : baseContextDungeons.filter((d) => d.category === categoryFilter);

    const counts = {} as Record<BaseStatPot, number>;
    for (const pot of BASE_STAT_POTIONS) {
      counts[pot.baseStat] = scoped.filter((dungeon) =>
        dungeonDropsBaseStat(dungeon.id, pot.baseStat, { greaterOnly }),
      ).length;
    }
    return counts;
  }, [baseContextDungeons, categoryFilter, greaterOnly]);

  // Dungeons matching search + biome + exalt/survival + potion filters (used for live category pill counts)
  const preCategoryDungeons = useMemo(() => {
    return baseContextDungeons.filter((dungeon) => {
      if (selectedPots.length > 0) {
        if (potMatchMode === 'all') {
          return selectedPots.every((p) =>
            dungeonDropsBaseStat(dungeon.id, p, { greaterOnly }),
          );
        }
        return selectedPots.some((p) =>
          dungeonDropsBaseStat(dungeon.id, p, { greaterOnly }),
        );
      }
      if (greaterOnly) {
        return dungeonHasAnyGreaterPot(dungeon.id);
      }
      return true;
    });
  }, [baseContextDungeons, selectedPots, potMatchMode, greaterOnly]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      All: preCategoryDungeons.length,
      Starter: 0,
      Adept: 0,
      Veteran: 0,
      Exaltation: 0,
      'Oryx & Court': 0,
      'Alien & Neo': 0,
      'Event & Special': 0,
    };

    for (const dungeon of preCategoryDungeons) {
      counts[dungeon.category] += 1;
    }

    return counts;
  }, [preCategoryDungeons]);

  const filteredDungeons = useMemo(() => {
    const list =
      categoryFilter === 'All'
        ? preCategoryDungeons
        : preCategoryDungeons.filter((d) => d.category === categoryFilter);

    if (sortMode === 'progression') {
      if (selectedPots.length === 0) return list;

      return [...list].sort((a, b) => {
        const scoreDiff =
          scoreDungeonPotionMatch(b.id, selectedPots, greaterOnly) -
          scoreDungeonPotionMatch(a.id, selectedPots, greaterOnly);
        if (scoreDiff !== 0) return scoreDiff;
        return (
          (DUNGEON_PROGRESSION_INDEX.get(a.id) ?? 0) -
          (DUNGEON_PROGRESSION_INDEX.get(b.id) ?? 0)
        );
      });
    }

    return [...list].sort((a, b) => {
      if (sortMode === 'name') {
        return a.name.localeCompare(b.name);
      }
      const diffA = a.difficulty ?? (sortMode === 'difficulty-asc' ? 999 : -1);
      const diffB = b.difficulty ?? (sortMode === 'difficulty-asc' ? 999 : -1);
      if (diffA !== diffB) {
        return sortMode === 'difficulty-asc' ? diffA - diffB : diffB - diffA;
      }
      return a.name.localeCompare(b.name);
    });
  }, [preCategoryDungeons, categoryFilter, sortMode, selectedPots, greaterOnly]);

  const filteredIdSet = useMemo(
    () => new Set(filteredDungeons.map((d) => d.id)),
    [filteredDungeons],
  );

  // Non-biome dungeons (Chains, Realm-Wide, Event/Key) that pass current filters
  const filteredNonBiomeDungeons = useMemo(() => {
    if (selectedBiome) return [];
    return filteredDungeons.filter((d) => !spawnsInAnyRealmBiome(d));
  }, [filteredDungeons, selectedBiome]);

  const activeBiomeObj = useMemo(() => {
    if (!selectedBiome) return null;
    return REALM_BIOME_BY_LOWER.get(selectedBiome.toLowerCase()) ?? null;
  }, [selectedBiome]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    categoryFilter !== 'All' ||
    selectedBiome !== null ||
    exaltOnly ||
    survivalOnly ||
    selectedPots.length > 0 ||
    greaterOnly;

  const handleToggleBiome = (biomeName: string) => {
    setSelectedBiome((prev) =>
      prev && prev.toLowerCase() === biomeName.toLowerCase() ? null : biomeName,
    );
  };

  const handleTogglePot = (stat: BaseStatPot) => {
    setSelectedPots((prev) =>
      prev.includes(stat) ? prev.filter((item) => item !== stat) : [...prev, stat],
    );
  };

  const handleClearPotions = () => {
    setSelectedPots([]);
    setGreaterOnly(false);
    setPotMatchMode('all');
  };

  const handleToggleSurvival = (dungeonId: string) => {
    setExpandedSurvivalIds((prev) => ({
      ...prev,
      [dungeonId]: !prev[dungeonId],
    }));
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('All');
    setSelectedBiome(null);
    setExaltOnly(false);
    setSurvivalOnly(false);
    setSelectedPots([]);
    setGreaterOnly(false);
    setPotMatchMode('all');
    setSortMode('progression');
  };

  // Biome sections prepared for "By Biome" view
  const visibleBiomeSections = useMemo(() => {
    const selectedLower = selectedBiome?.toLowerCase() ?? null;

    return BIOME_TIER_ORDER.map((tier) => {
      const biomes = BIOMES_BY_TIER[tier]
        .filter((biome) => {
          if (!selectedLower) return true;
          if (selectedLower === 'any veteran biome') {
            return biome.tier === 'Veteran';
          }
          return biome.name.toLowerCase() === selectedLower;
        })
        .map((biome) => {
          const allInBiome = getDungeonsForBiome(biome.name);
          const matchedInBiome = allInBiome.filter((d) => filteredIdSet.has(d.id));
          const orderedDungeons =
            selectedPots.length > 0 && sortMode === 'progression'
              ? [...matchedInBiome].sort((a, b) => {
                  const scoreDiff =
                    scoreDungeonPotionMatch(b.id, selectedPots, greaterOnly) -
                    scoreDungeonPotionMatch(a.id, selectedPots, greaterOnly);
                  if (scoreDiff !== 0) return scoreDiff;
                  return (
                    (DUNGEON_PROGRESSION_INDEX.get(a.id) ?? 0) -
                    (DUNGEON_PROGRESSION_INDEX.get(b.id) ?? 0)
                  );
                })
              : matchedInBiome;
          return {
            biome,
            totalCount: allInBiome.length,
            dungeons: orderedDungeons,
          };
        })
        .filter((entry) => entry.dungeons.length > 0 || !hasActiveFilters);

      return {
        tier,
        biomes,
      };
    }).filter((section) => section.biomes.length > 0);
  }, [
    selectedBiome,
    filteredIdSet,
    hasActiveFilters,
    selectedPots,
    greaterOnly,
    sortMode,
  ]);

  const hasAnyBiomeViewResults =
    visibleBiomeSections.length > 0 || filteredNonBiomeDungeons.length > 0;

  return (
    <div className="space-y-6">
      {/* Header & Controls Section */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#131829] via-[#101421] to-[#131829] px-5 py-5 sm:px-6">
          {/* Title & Live Stat Chips */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                  <MapIcon className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                  Dungeons &amp; Realm Biome Spawns
                </h2>
              </div>
              <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
                Complete spawn atlas for every RotMG Exalt dungeon portal across all 21 Realm
                Rework biomes, sub-dungeon chains, Alien Wormholes, and seasonal events — with exact
                dropping enemies and 2026 Exaltation tips.
              </p>
            </div>

            {/* Live Stat Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-cyan-300">{ALL_DUNGEONS.length}</span>{' '}
                <span className="text-slate-400">Dungeons</span>
              </div>
              <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-emerald-300">{REALM_BIOMES.length}</span>{' '}
                <span className="text-slate-400">Realm Biomes</span>
              </div>
              <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                <span className="font-bold text-purple-300">{EXALT_SOURCE_COUNT}</span>{' '}
                <span className="text-slate-400">Exalt Sources</span>
              </div>
              {viewMode !== 'map' ? (
                <div className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 font-mono-stat text-xs">
                  <span className="font-bold text-amber-300">{filteredDungeons.length}</span>{' '}
                  <span className="text-amber-200/80">Shown</span>
                </div>
              ) : (
                <div className="rounded-lg border border-indigo-400/40 bg-indigo-500/12 px-3 py-1.5 font-mono-stat text-xs">
                  <span className="font-bold text-indigo-300">15</span>{' '}
                  <span className="text-indigo-200/80">Event Bosses</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Promo Banner for Biome Map, Event Whites & 8m Timers */}
          {viewMode !== 'map' && (
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className="group mt-4 flex w-full flex-col gap-2 rounded-xl border border-indigo-400/35 bg-gradient-to-r from-indigo-500/12 via-purple-500/10 to-cyan-500/10 px-4 py-2.5 text-left transition-all hover:border-indigo-300/65 hover:from-indigo-500/20 hover:via-purple-500/16 hover:to-cyan-500/16 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-2.5 sm:items-center">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-indigo-400/45 bg-indigo-500/20 text-indigo-200">
                  <Compass className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-xs font-bold tracking-wide text-slate-100 sm:text-sm">
                      Biome Map, Event Whites &amp; 8m Timers
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-emerald-200">
                      <Timer className="h-2.5 w-2.5" />
                      Live 8:00 Loops
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-300/90">
                    North-to-South Realm Rework map, overworld stat pots, Season 29 Calbrik
                    50%/66% tracker &amp; 15 Heroes of Oryx white drops.
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 self-end rounded-lg border border-indigo-400/45 bg-[#090b12]/80 px-3 py-1.5 font-display text-xs font-semibold text-indigo-200 transition-colors group-hover:border-indigo-300 group-hover:text-indigo-50 sm:self-center">
                <span>Open Map</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </button>
          )}

          {/* Search Input + View Mode Toggle + Sort */}
          <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {viewMode !== 'map' && (
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dungeon, biome, enemy/boss, exalt stat (ATT, WIS...), stat pot, or tip..."
                  aria-label="Search dungeons, biomes, enemies, exalt stats, or tips"
                  className="w-full rounded-xl border border-[#253050] bg-[#090b12] py-2.5 pr-10 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-[#1a2238] hover:text-slate-100"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              {/* View Mode Toggle */}
              <div
                role="group"
                aria-label="Select dungeons view mode"
                className="inline-flex shrink-0 flex-wrap items-center rounded-xl border border-[#253050] bg-[#090b12] p-1"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('dungeon')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    viewMode === 'dungeon'
                      ? 'bg-amber-500/20 text-amber-100 shadow-sm ring-1 ring-amber-400/45'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>By Dungeon</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('biome')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    viewMode === 'biome'
                      ? 'bg-cyan-500/20 text-cyan-100 shadow-sm ring-1 ring-cyan-400/45'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <MapIcon className="h-3.5 w-3.5" />
                  <span>By Biome</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('map')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    viewMode === 'map'
                      ? 'bg-indigo-500/25 text-indigo-100 shadow-sm ring-1 ring-indigo-400/55'
                      : 'text-slate-400 hover:text-indigo-200'
                  }`}
                >
                  <Compass className="h-3.5 w-3.5" />
                  <span>Biome Map &amp; Events</span>
                </button>
              </div>

              {/* Exalt Sources Toggle (Dungeon / Biome views) */}
              {viewMode !== 'map' && (
                <button
                  type="button"
                  onClick={() => setExaltOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                    exaltOnly
                      ? 'border-purple-400/65 bg-purple-500/20 text-purple-100 shadow-sm shadow-purple-950/60'
                      : 'border-[#253050] bg-[#090b12] text-slate-300 hover:border-purple-400/40 hover:text-purple-200'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-purple-300" />
                  <span>Exalt Only</span>
                </button>
              )}

              {/* Survival Guides Toggle (Dungeon / Biome views) */}
              {viewMode !== 'map' && (
                <button
                  type="button"
                  onClick={() => setSurvivalOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                    survivalOnly
                      ? 'border-rose-400/70 bg-gradient-to-r from-rose-500/25 to-amber-500/20 text-rose-50 shadow-sm shadow-rose-950/60 ring-1 ring-rose-400/35'
                      : 'border-[#253050] bg-[#090b12] text-slate-300 hover:border-rose-400/45 hover:text-rose-200'
                  }`}
                >
                  <ShieldAlert
                    className={`h-3.5 w-3.5 ${survivalOnly ? 'text-amber-300' : 'text-rose-400'}`}
                  />
                  <span>Survival Guides ({SURVIVAL_GUIDE_COUNT})</span>
                </button>
              )}

              {/* Sort Selector (By Dungeon mode) */}
              {viewMode === 'dungeon' && (
                <div className="relative inline-flex items-center">
                  <ArrowDownUp className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400" />
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    aria-label="Sort dungeons"
                    className="rounded-xl border border-[#253050] bg-[#090b12] py-2 pr-7 pl-8 font-display text-xs font-semibold text-slate-200 transition-colors focus:border-amber-400/60 focus:outline-none"
                  >
                    <option value="progression">
                      {selectedPots.length > 0
                        ? 'Best Boss Farms First'
                        : 'Progression Order'}
                    </option>
                    <option value="difficulty-asc">Difficulty: Low → High</option>
                    <option value="difficulty-desc">Difficulty: High → Low</option>
                    <option value="name">Name: A → Z</option>
                  </select>
                </div>
              )}
            </div>

            {viewMode === 'map' && (
              <p className="font-mono-stat text-[11px] text-slate-400">
                Tip: click any biome tile or event chip below to jump straight to its dungeon
                portals.
              </p>
            )}
          </div>

          {/* Category Filter Pills (hidden in Map mode) */}
          {viewMode !== 'map' && (
            <div className="mt-4 border-t border-[#1c233b] pt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  <Filter className="h-3 w-3" />
                  <span>Category Filter</span>
                </div>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 font-mono-stat text-[11px] font-semibold text-amber-300 transition-colors hover:text-amber-200"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset All Filters</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((category) => {
                  const isSelected = categoryFilter === category;
                  const count = categoryCounts[category];

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setCategoryFilter(category)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                        isSelected
                          ? 'border-amber-400/65 bg-amber-500/20 text-amber-100 shadow-sm shadow-amber-950/50'
                          : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:bg-[#151c2f] hover:text-slate-100'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`rounded px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${
                          isSelected
                            ? 'bg-amber-400/20 text-amber-200'
                            : 'bg-[#141b2e] text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Realm Biome Filter Bar (All 21 Realm Rework Biomes, hidden in Map mode) */}
          {viewMode !== 'map' && (
            <div className="mt-4 border-t border-[#1c233b] pt-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  <MapPin className="h-3 w-3" />
                  <span>Quick Realm Biome Filter · Click Any Biome to Filter Spawns</span>
                </div>

                {selectedBiome && (
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-cyan-400/45 bg-cyan-500/15 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-cyan-200">
                      Biome: {selectedBiome}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedBiome(null)}
                      className="inline-flex items-center gap-1 rounded-md border border-rose-400/40 bg-rose-500/12 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-rose-200 transition-colors hover:bg-rose-500/22"
                    >
                      <X className="h-3 w-3" />
                      <span>Clear Biome</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                {BIOME_TIER_ORDER.map((tier) => {
                  const tierMeta = BIOME_TIER_META[tier];
                  const biomes = BIOMES_BY_TIER[tier];

                  return (
                    <div
                      key={tier}
                      className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-2.5"
                    >
                      <div className="flex w-28 shrink-0 items-center gap-1.5 pt-1 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${tierMeta.dot}`} />
                        <span>
                          {tier} ({biomes.length})
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {biomes.map((biome) => {
                          const isSelected =
                            selectedBiome?.toLowerCase() === biome.name.toLowerCase();
                          return (
                            <button
                              key={biome.id}
                              type="button"
                              onClick={() => handleToggleBiome(biome.name)}
                              title={biome.summary}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-all ${
                                isSelected ? tierMeta.pillActive : tierMeta.pillInactive
                              }`}
                            >
                              <span>{biome.name}</span>
                              <span className="font-mono-stat text-[10px] opacity-70">
                                {BIOME_TOTAL_COUNTS[biome.name]}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Stat Potion Filter Bar (Directly Under Quick Realm Biome Filter, hidden in Map mode) */}
          {viewMode !== 'map' && (
            <div className="mt-4 border-t border-[#1c233b] pt-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    <FlaskConical className="h-3 w-3 text-cyan-400/80" />
                    <span>Stat Potion Filter · Click Potions to Filter Boss Drops</span>
                  </div>

                  {selectedPots.length > 0 && sortMode === 'progression' && (
                    <span
                      title="Dedicated guaranteed boss potion farms are sorted to the top automatically. Switch the Sort dropdown to override."
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-emerald-200"
                    >
                      <ArrowDownUp className="h-2.5 w-2.5" />
                      <span>Best Boss Farms First</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* Greater Only Toggle */}
                  <button
                    type="button"
                    onClick={() => setGreaterOnly((prev) => !prev)}
                    aria-pressed={greaterOnly}
                    title="Filter to dungeons whose bosses drop Greater Stat Potions (G-*)"
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold transition-all ${
                      greaterOnly
                        ? 'border-amber-400/75 bg-gradient-to-r from-amber-500/25 to-purple-500/20 text-amber-100 shadow-sm shadow-amber-950/60 ring-1 ring-amber-400/35'
                        : 'border-[#253050] bg-[#090b12] text-slate-300 hover:border-amber-400/45 hover:text-amber-200'
                    }`}
                  >
                    <Sparkles
                      className={`h-3 w-3 ${greaterOnly ? 'text-amber-300' : 'text-slate-400'}`}
                    />
                    <span>Greater Only</span>
                  </button>

                  {/* Match: All / Match: Any Toggle (when 2+ potions selected) */}
                  {selectedPots.length >= 2 && (
                    <div
                      role="group"
                      aria-label="Potion filter match mode"
                      className="inline-flex items-center rounded-lg border border-[#253050] bg-[#090b12] p-0.5 font-mono-stat text-[10px] font-semibold"
                    >
                      <button
                        type="button"
                        onClick={() => setPotMatchMode('all')}
                        aria-pressed={potMatchMode === 'all'}
                        title="Show dungeons whose bosses drop ALL selected potions"
                        className={`rounded-md px-2 py-0.5 transition-all ${
                          potMatchMode === 'all'
                            ? 'bg-amber-500/25 text-amber-100 ring-1 ring-amber-400/45'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Match: All
                      </button>
                      <button
                        type="button"
                        onClick={() => setPotMatchMode('any')}
                        aria-pressed={potMatchMode === 'any'}
                        title="Show dungeons whose bosses drop ANY of the selected potions"
                        className={`rounded-md px-2 py-0.5 transition-all ${
                          potMatchMode === 'any'
                            ? 'bg-cyan-500/25 text-cyan-100 ring-1 ring-cyan-400/45'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Match: Any
                      </button>
                    </div>
                  )}

                  {/* Active Potion Summary + Clear Button */}
                  {(selectedPots.length > 0 || greaterOnly) && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-amber-400/45 bg-amber-500/15 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-amber-200">
                        {selectedPots.length > 0
                          ? `Pots: ${selectedPots
                              .map((p) => (greaterOnly ? `G-${p}` : p))
                              .join(potMatchMode === 'all' ? ' + ' : ' / ')}`
                          : 'Greater Pots'}
                      </span>
                      <button
                        type="button"
                        onClick={handleClearPotions}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-400/40 bg-rose-500/12 px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-rose-200 transition-colors hover:bg-rose-500/22"
                      >
                        <X className="h-3 w-3" />
                        <span>Clear Potions</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* 8 Stat Potion Icon Buttons */}
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-8">
                {BASE_STAT_POTIONS.map((pot) => {
                  const displayCode = (
                    greaterOnly ? `G${pot.code}` : pot.code
                  ) as StatPotCode;
                  const displayMeta = STAT_POTIONS_BY_CODE[displayCode];
                  const isSelected = selectedPots.includes(pot.baseStat);
                  const count = potionCounts[pot.baseStat];

                  return (
                    <button
                      key={pot.baseStat}
                      type="button"
                      onClick={() => handleTogglePot(pot.baseStat)}
                      aria-pressed={isSelected}
                      title={
                        greaterOnly
                          ? `Filter dungeons whose bosses drop ${displayMeta.fullName} — ${count} ${count === 1 ? 'dungeon' : 'dungeons'}`
                          : `Filter dungeons whose bosses drop ${pot.fullName} (or Greater ${pot.name}) — ${count} ${count === 1 ? 'dungeon' : 'dungeons'}`
                      }
                      className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-left transition-all ${
                        isSelected
                          ? displayMeta.buttonActiveClass
                          : displayMeta.buttonInactiveClass
                      } ${count === 0 && !isSelected ? 'opacity-50' : ''}`}
                    >
                      <img
                        src={displayMeta.sprite}
                        alt={displayMeta.fullName}
                        className="h-5 w-5 shrink-0 object-contain [image-rendering:pixelated]"
                      />
                      <div className="min-w-0 flex-1 leading-tight">
                        <div className="whitespace-nowrap font-mono-stat text-[11px] font-bold tracking-wide">
                          {displayMeta.shortLabel}
                        </div>
                        <div className="truncate text-[10px] opacity-75">{pot.name}</div>
                      </div>
                      <span
                        className={`shrink-0 rounded px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${
                          isSelected
                            ? 'bg-black/30 text-white'
                            : 'bg-[#090b12]/70 opacity-85'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* VIEW MODE 3: BIOME MAP, EVENT WHITES & LIVE 8M TIMERS */}
      {viewMode === 'map' && (
        <RealmBiomeMapPanel
          onSelectBiome={(biomeName) => {
            setSelectedBiome(biomeName);
            setViewMode('dungeon');
          }}
          onOpenLootFinder={onOpenLootFinder}
        />
      )}

      {/* Active Biome Context Banner (in By Dungeon mode) */}
      {viewMode === 'dungeon' && selectedBiome && (
        <section className="flex flex-col gap-3 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-[#11192d] via-[#101421] to-[#11192d] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                  activeBiomeObj
                    ? BIOME_TIER_META[activeBiomeObj.tier].badge
                    : BIOME_TIER_META.Veteran.badge
                }`}
              >
                {activeBiomeObj ? `${activeBiomeObj.tier} Biome` : 'All 5 Veteran Biomes'}
              </span>
              <h3 className="font-display text-base font-bold text-slate-50">
                {selectedBiome}
              </h3>
              <span className="font-mono-stat text-xs text-amber-300">
                · {filteredDungeons.length}{' '}
                {filteredDungeons.length === 1 ? 'dungeon' : 'dungeons'} shown
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {activeBiomeObj
                ? activeBiomeObj.summary
                : 'Showing every dungeon that spawns across all 5 Veteran Biomes (Carboniferous, Floral Escape, Runic Tundra, Sanguine Forest, and Deep Sea Abyss), including roaming Spectral Jailers.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedBiome(null)}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-[#2a3558] bg-[#090b12] px-3 py-1.5 font-display text-xs font-semibold text-slate-200 transition-colors hover:border-rose-400/50 hover:text-rose-200 sm:self-center"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear Biome</span>
          </button>
        </section>
      )}

      {/* VIEW MODE 1: BY DUNGEON */}
      {viewMode === 'dungeon' && (
        <>
          {filteredDungeons.length === 0 ? (
            <EmptyResultsCard onReset={handleResetFilters} />
          ) : (
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
              {filteredDungeons.map((dungeon) => (
                <DungeonCard
                  key={dungeon.id}
                  dungeon={dungeon}
                  selectedBiome={selectedBiome}
                  selectedPots={selectedPots}
                  greaterOnly={greaterOnly}
                  isSurvivalExpanded={Boolean(expandedSurvivalIds[dungeon.id])}
                  onToggleSurvival={() => handleToggleSurvival(dungeon.id)}
                  onToggleBiome={handleToggleBiome}
                  onTogglePot={handleTogglePot}
                  onOpenLootFinder={onOpenLootFinder}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* VIEW MODE 2: BY BIOME */}
      {viewMode === 'biome' && (
        <>
          {!hasAnyBiomeViewResults ? (
            <EmptyResultsCard onReset={handleResetFilters} />
          ) : (
            <div className="space-y-8">
              {/* Starter (9), Adept (7), Veteran (5) Biome Groups */}
              {visibleBiomeSections.map(({ tier, biomes }) => {
                const tierMeta = BIOME_TIER_META[tier];

                return (
                  <section key={tier} className="space-y-4">
                    <div className="flex flex-col gap-1 border-b border-[#1d253d] pb-2.5 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider ${tierMeta.badge}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${tierMeta.dot}`} />
                          {tierMeta.label} ({biomes.length})
                        </span>
                        <span className="text-xs text-slate-400">{tierMeta.subtitle}</span>
                      </div>
                    </div>

                    <div
                      className={`grid grid-cols-1 gap-4 ${
                        biomes.length === 1 ? '' : 'xl:grid-cols-2'
                      }`}
                    >
                      {biomes.map(({ biome, totalCount, dungeons }) => {
                        const isFocused =
                          selectedBiome?.toLowerCase() === biome.name.toLowerCase();

                        return (
                          <article
                            key={biome.id}
                            className="flex flex-col overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-lg shadow-black/35"
                          >
                            {/* Top Accent Hairline */}
                            <div
                              className={`h-0.5 w-full bg-gradient-to-r ${tierMeta.headerAccent}`}
                            />

                            {/* Biome Header */}
                            <div className="border-b border-[#1c233b] bg-[#131829]/85 px-4 py-3.5 sm:px-5">
                              <div className="flex flex-wrap items-start justify-between gap-2">
                                <div className="space-y-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${tierMeta.badge}`}
                                    >
                                      {biome.tier}
                                    </span>
                                    <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                                      {biome.name}
                                    </h3>
                                  </div>
                                  <p className="text-xs leading-relaxed text-slate-400">
                                    {biome.summary}
                                  </p>
                                </div>

                                <div className="flex shrink-0 items-center gap-2">
                                  <span className="rounded-full border border-[#2a3456] bg-[#090b12] px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-slate-200">
                                    {dungeons.length === totalCount
                                      ? `${totalCount} ${totalCount === 1 ? 'Dungeon' : 'Dungeons'}`
                                      : `${dungeons.length}/${totalCount} Shown`}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleBiome(biome.name)}
                                    className={`rounded-lg border px-2 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                                      isFocused
                                        ? 'border-rose-400/50 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                                        : 'border-[#2a3456] bg-[#0b0e18] text-slate-300 hover:border-cyan-400/50 hover:text-cyan-200'
                                    }`}
                                  >
                                    {isFocused ? 'Show All' : 'Isolate'}
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Dungeons Spawning in This Biome */}
                            <div className="divide-y divide-[#182035]">
                              {dungeons.map((dungeon) => {
                                const biomeEnemies = getEnemiesForBiome(dungeon, biome.name);

                                return (
                                  <div
                                    key={`${biome.id}-${dungeon.id}`}
                                    className="flex flex-col gap-2.5 px-4 py-3 transition-colors hover:bg-[#141a2d] sm:flex-row sm:items-center sm:justify-between sm:px-5"
                                  >
                                    <div className="flex min-w-0 items-start gap-3">
                                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12] p-1">
                                        <img
                                          src={dungeon.sprite}
                                          alt={dungeon.name}
                                          loading="lazy"
                                          className="h-7 w-7 object-contain [image-rendering:pixelated]"
                                        />
                                      </div>

                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                          <span className="font-display text-sm font-bold text-slate-100">
                                            {dungeon.name}
                                          </span>

                                          <span
                                            className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${getDifficultyBadgeClass(
                                              dungeon.difficulty,
                                            )}`}
                                          >
                                            <Skull className="h-2.5 w-2.5" />
                                            {dungeon.difficulty !== null
                                              ? `${dungeon.difficulty}/10`
                                              : 'Event'}
                                          </span>

                                          {dungeon.exaltStats && dungeon.exaltStats.length > 0 && (
                                            <span className="inline-flex items-center gap-1 rounded border border-purple-400/50 bg-gradient-to-r from-purple-500/20 to-amber-500/20 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-amber-100">
                                              <Sparkles className="h-2.5 w-2.5 text-amber-300" />
                                              EXALT: {dungeon.exaltStats.join(' · ')}
                                            </span>
                                          )}
                                        </div>

                                        <div className="flex items-start gap-1.5 text-xs text-slate-300">
                                          <Swords className="mt-0.5 h-3 w-3 shrink-0 text-cyan-400/80" />
                                          <span className="leading-snug">
                                            {biomeEnemies.join(' · ')}
                                          </span>
                                        </div>

                                        <CompactBossPotionStrip
                                          dungeonId={dungeon.id}
                                          selectedPots={selectedPots}
                                          greaterOnly={greaterOnly}
                                          onTogglePot={handleTogglePot}
                                        />
                                      </div>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => onOpenLootFinder(dungeon.lootFinderQuery)}
                                      className="inline-flex shrink-0 items-center gap-1 self-end rounded-lg border border-[#2a3659] bg-[#0b0e18] px-2.5 py-1.5 font-display text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/15 hover:text-cyan-100 sm:self-center"
                                    >
                                      <span>Loot</span>
                                      <ArrowRight className="h-3 w-3" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {/* Collapsible Sub-Dungeons, Realm-Wide & Event Portals Section */}
              {filteredNonBiomeDungeons.length > 0 && (
                <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
                  <button
                    type="button"
                    onClick={() => setNonBiomeExpanded((prev) => !prev)}
                    className="flex w-full items-center justify-between gap-3 bg-[#131829]/90 px-5 py-4 text-left transition-colors hover:bg-[#171d32]"
                  >
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/45 bg-purple-500/15 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-purple-200">
                          <GitBranch className="h-3 w-3" />
                          Non-Biome Portals ({filteredNonBiomeDungeons.length})
                        </span>
                        <h3 className="font-display text-base font-bold tracking-wide text-slate-100 sm:text-lg">
                          Sub-Dungeons, Realm-Wide &amp; Event Portals
                        </h3>
                      </div>
                      <p className="text-xs text-slate-400">
                        Dungeons chained inside other portals (Cultist, Void, Crystal, O3),
                        Realm-Wide Alien/Neo Wormholes, and seasonal event/key portals.
                      </p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#2a3456] bg-[#090b12] px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-slate-300">
                      <span>{nonBiomeExpanded ? 'Hide' : 'Show'}</span>
                      {nonBiomeExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {nonBiomeExpanded && (() => {
                    const populatedGroups = NON_BIOME_SPAWN_GROUPS.map((group) => ({
                      group,
                      dungeons: filteredNonBiomeDungeons.filter((d) =>
                        d.spawns.some((s) => s.biomeTier === group.tier),
                      ),
                    })).filter((item) => item.dungeons.length > 0);

                    const gridColsClass =
                      populatedGroups.length === 1
                        ? 'grid-cols-1'
                        : populatedGroups.length === 2
                          ? 'grid-cols-1 lg:grid-cols-2'
                          : 'grid-cols-1 lg:grid-cols-3';

                    return (
                      <div className={`grid gap-4 border-t border-[#1c233b] p-4 sm:p-5 ${gridColsClass}`}>
                        {populatedGroups.map(({ group, dungeons: groupDungeons }) => (
                          <div
                            key={group.tier}
                            className="flex flex-col overflow-hidden rounded-xl border border-[#1f2842] bg-[#0c101b]"
                          >
                            <div className="border-b border-[#1b233a] bg-[#121728] px-4 py-3">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${SPAWN_TIER_STYLES[group.tier]}`}
                                >
                                  {renderSpawnTierIcon(group.tier)}
                                  {group.title}
                                </span>
                                <span className="font-mono-stat text-[11px] font-bold text-slate-400">
                                  {groupDungeons.length}
                                </span>
                              </div>
                              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
                                {group.description}
                              </p>
                            </div>

                            <div className="divide-y divide-[#171f33]">
                              {groupDungeons.map((dungeon) => {
                                const sourceText = dungeon.spawns
                                  .map((s) => `${s.biome}: ${s.enemies.join(', ')}`)
                                  .join(' · ');

                                return (
                                  <div
                                    key={dungeon.id}
                                    className="flex items-start justify-between gap-2.5 px-3.5 py-2.5 transition-colors hover:bg-[#131a2c]"
                                  >
                                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12] p-1">
                                        <img
                                          src={dungeon.sprite}
                                          alt={dungeon.name}
                                          loading="lazy"
                                          className="h-6 w-6 object-contain [image-rendering:pixelated]"
                                        />
                                      </div>

                                      <div className="min-w-0 flex-1 space-y-1">
                                        <div className="flex flex-wrap items-center gap-1.5">
                                          <span className="truncate font-display text-xs font-bold text-slate-100">
                                            {dungeon.name}
                                          </span>
                                          <span
                                            className={`rounded border px-1 py-0.5 font-mono-stat text-[9px] font-bold ${getDifficultyBadgeClass(
                                              dungeon.difficulty,
                                            )}`}
                                          >
                                            {dungeon.difficulty !== null
                                              ? `${dungeon.difficulty}/10`
                                              : 'Event'}
                                          </span>
                                          {dungeon.exaltStats &&
                                            dungeon.exaltStats.length > 0 && (
                                              <span className="rounded border border-purple-400/50 bg-purple-500/20 px-1 py-0.5 font-mono-stat text-[9px] font-bold text-amber-200">
                                                EXALT: {dungeon.exaltStats.join('/')}
                                              </span>
                                            )}
                                        </div>
                                        <div className="text-[11px] leading-snug text-slate-400">
                                          {sourceText}
                                        </div>
                                        <CompactBossPotionStrip
                                          dungeonId={dungeon.id}
                                          selectedPots={selectedPots}
                                          greaterOnly={greaterOnly}
                                          onTogglePot={handleTogglePot}
                                        />
                                      </div>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => onOpenLootFinder(dungeon.lootFinderQuery)}
                                      className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-md border border-[#283457] bg-[#090b12] px-2 py-1 font-display text-[11px] font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/15"
                                    >
                                      <span>Loot</span>
                                      <ArrowRight className="h-3 w-3" />
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </section>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

interface DungeonCardProps {
  dungeon: DungeonEntry;
  selectedBiome: string | null;
  selectedPots: BaseStatPot[];
  greaterOnly: boolean;
  isSurvivalExpanded: boolean;
  onToggleSurvival: () => void;
  onToggleBiome: (biomeName: string) => void;
  onTogglePot: (stat: BaseStatPot) => void;
  onOpenLootFinder: (dungeonQuery: string) => void;
}

function DungeonCard({
  dungeon,
  selectedBiome,
  selectedPots,
  greaterOnly,
  isSurvivalExpanded,
  onToggleSurvival,
  onToggleBiome,
  onTogglePot,
  onOpenLootFinder,
}: DungeonCardProps) {
  const hasExalt = Boolean(dungeon.exaltStats && dungeon.exaltStats.length > 0);
  const survival = getDungeonSurvival(dungeon.id);
  const bossPotions = getDungeonBossPotions(dungeon.id);
  const hasGuaranteedDrop = bossPotions.drops.some(
    (drop) => drop.kind === 'guaranteed' && !drop.optional,
  );
  const selectedLower = selectedBiome?.toLowerCase() ?? null;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border bg-[#101421] shadow-lg shadow-black/35 transition-colors ${
        hasExalt
          ? 'border-[#2b2650] hover:border-purple-400/45'
          : 'border-[#1f2740] hover:border-[#324068]'
      }`}
    >
      {/* Subtle Top Stripe for Exaltation Sources */}
      {hasExalt && (
        <div className="h-0.5 w-full bg-gradient-to-r from-purple-400 via-amber-400/80 to-transparent" />
      )}

      {/* Card Header */}
      <div className="flex items-start gap-3.5 border-b border-[#1b2238] bg-[#131829]/80 px-4 py-3.5 sm:px-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#283252] bg-[#090b12] p-1.5 shadow-inner shadow-black/60">
          <img
            src={dungeon.sprite}
            alt={dungeon.name}
            loading="lazy"
            className="h-9 w-9 object-contain [image-rendering:pixelated]"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold tracking-wide text-slate-50 sm:text-lg">
              {dungeon.name}
            </h3>

            {/* Tombstone Difficulty Badge */}
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-bold ${getDifficultyBadgeClass(
                dungeon.difficulty,
              )}`}
            >
              <Skull className="h-3 w-3" />
              {dungeon.difficulty !== null ? `Diff ${dungeon.difficulty}/10` : 'Unrated'}
            </span>
          </div>

          {/* Category + Exaltation Badges */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                CATEGORY_BADGE_STYLES[dungeon.category]
              }`}
            >
              {dungeon.category}
            </span>

            {hasExalt && dungeon.exaltStats && (
              <span className="inline-flex items-center gap-1 rounded border border-purple-400/55 bg-gradient-to-r from-purple-500/25 via-fuchsia-500/20 to-amber-500/20 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-100 shadow-sm shadow-purple-500/20">
                <Sparkles className="h-3 w-3 text-amber-300" />
                EXALT: {dungeon.exaltStats.join(' · ')}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col gap-3.5 px-4 py-4 sm:px-5">
        {/* Where to Find It (Biomes & Dropping Enemies) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Where to Find It · Biomes &amp; Enemies
            </span>
            <span className="font-mono-stat text-[10px] text-slate-500">
              {dungeon.spawns.length}{' '}
              {dungeon.spawns.length === 1 ? 'Location' : 'Locations'}
            </span>
          </div>

          <div className="space-y-1.5">
            {dungeon.spawns.map((spawn, idx) => {
              const clickable = isClickableBiomeName(spawn.biome);
              const spawnLower = spawn.biome.toLowerCase();
              const isSelectedRow =
                selectedLower !== null &&
                (spawnLower === selectedLower ||
                  (selectedLower === 'any veteran biome' &&
                    spawn.biomeTier === 'Veteran') ||
                  (VETERAN_BIOME_LOWER_SET.has(selectedLower) &&
                    spawnLower === 'any veteran biome'));

              return (
                <div
                  key={`${dungeon.id}-${spawn.biome}-${idx}`}
                  className={`flex flex-col gap-1.5 rounded-lg border px-2.5 py-2 transition-colors sm:flex-row sm:items-start sm:gap-2.5 ${
                    isSelectedRow
                      ? 'border-cyan-400/45 bg-cyan-500/[0.08]'
                      : 'border-[#1d253d] bg-[#0b0e18]/90'
                  }`}
                >
                  {clickable ? (
                    <button
                      type="button"
                      onClick={() => onToggleBiome(spawn.biome)}
                      title={`Filter dungeons by ${spawn.biome}`}
                      className={`inline-flex shrink-0 items-center gap-1 self-start rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-bold transition-all hover:brightness-125 ${
                        SPAWN_TIER_STYLES[spawn.biomeTier]
                      } ${
                        selectedLower === spawnLower
                          ? 'ring-1 ring-white/60 shadow-sm'
                          : ''
                      }`}
                    >
                      {renderSpawnTierIcon(spawn.biomeTier)}
                      <span>{spawn.biome}</span>
                    </button>
                  ) : (
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 self-start rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-bold ${
                        SPAWN_TIER_STYLES[spawn.biomeTier]
                      }`}
                    >
                      {renderSpawnTierIcon(spawn.biomeTier)}
                      <span>{spawn.biome}</span>
                    </span>
                  )}

                  <div className="flex min-w-0 flex-1 items-start gap-1.5 pt-0.5 text-xs leading-relaxed text-slate-200">
                    <Swords className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" />
                    <span className="min-w-0 break-words">
                      {spawn.enemies.map((enemy, enemyIdx) => (
                        <span key={`${enemy}-${enemyIdx}`}>
                          {enemyIdx > 0 && (
                            <span className="mx-1.5 text-slate-600">·</span>
                          )}
                          <span>{enemy}</span>
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Boss Potion Drops (Rendered on EVERY Dungeon Card — 80/80) */}
        <div className="space-y-1.5 rounded-xl border border-[#1d253d] bg-[#0b0e18]/80 px-3 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-400">
              <FlaskConical className="h-3 w-3 text-cyan-400/85" />
              <span>Boss Potion Drops</span>
            </span>

            {hasGuaranteedDrop && (
              <span className="inline-flex items-center gap-1 font-mono-stat text-[10px] text-amber-300/85">
                <span aria-hidden="true">★</span>
                <span>= Guaranteed</span>
              </span>
            )}
          </div>

          {bossPotions.drops.length > 0 ? (
            <>
              <div className="flex flex-wrap items-center gap-1.5">
                {bossPotions.drops.map((drop, idx) => {
                  const meta = STAT_POTIONS_BY_CODE[drop.code];
                  const kindLabel = getDropKindLabel(drop);
                  const isMatched = isDropHighlighted(
                    drop.code,
                    selectedPots,
                    greaterOnly,
                  );
                  const isGuaranteedMain =
                    drop.kind === 'guaranteed' && !drop.optional;
                  const isSofter =
                    drop.kind === 'chance' || Boolean(drop.optional);

                  return (
                    <button
                      key={`${drop.code}-${drop.boss}-${idx}`}
                      type="button"
                      onClick={() => onTogglePot(meta.baseStat)}
                      title={`${meta.fullName} — ${kindLabel} (${drop.boss}). Click to filter by ${meta.name} potions.`}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold tracking-wider transition-all hover:brightness-125 ${meta.chipClass} ${
                        isMatched
                          ? 'ring-1 ring-amber-300/80 brightness-110 shadow-sm'
                          : isSofter
                            ? 'opacity-90'
                            : ''
                      }`}
                    >
                      <img
                        src={meta.sprite}
                        alt={meta.fullName}
                        loading="lazy"
                        className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                      />
                      <span>{meta.shortLabel}</span>
                      {isGuaranteedMain && (
                        <span
                          className="text-[9px] leading-none text-amber-300"
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      )}
                      {drop.kind === 'pool' && (
                        <span
                          className="text-[10px] leading-none opacity-75"
                          aria-hidden="true"
                        >
                          ~
                        </span>
                      )}
                    </button>
                  );
                })}

                {bossPotions.mysteryStatPot && (
                  <span
                    title="Bosses can also drop Mystery Stat Pot (random SB stat potion)"
                    className="inline-flex items-center gap-1 rounded-md border border-indigo-400/45 bg-indigo-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold tracking-wide text-indigo-200"
                  >
                    <Sparkles className="h-2.5 w-2.5 text-purple-300" />
                    <span>+ Mystery Pot</span>
                  </span>
                )}
              </div>

              {bossPotions.bossSummary && (
                <p className="text-[11px] leading-snug text-slate-400">
                  {bossPotions.bossSummary}
                </p>
              )}
            </>
          ) : bossPotions.mysteryStatPot ? (
            <div className="flex flex-wrap items-center gap-2">
              <span
                title="No direct named stat potion drops — bosses can drop Mystery Stat Pot (random SB stat potion)"
                className="inline-flex items-center gap-1 rounded-md border border-indigo-400/45 bg-indigo-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold tracking-wide text-indigo-200"
              >
                <Sparkles className="h-2.5 w-2.5 text-purple-300" />
                <span>Mystery Stat Pot</span>
              </span>
              <span className="text-[11px] leading-snug text-slate-400">
                {bossPotions.emptyNote ?? bossPotions.bossSummary}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-slate-600/40 bg-slate-500/10 px-2 py-0.5 font-mono-stat text-[10px] font-semibold tracking-wide text-slate-400">
                No Boss Stat Potions
              </span>
              <span className="text-[11px] leading-snug text-slate-500">
                {bossPotions.emptyNote ?? bossPotions.bossSummary}
              </span>
            </div>
          )}
        </div>

        {/* 2026 Farming Tip */}
        {dungeon.farmingTip && (
          <div className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-3 py-2 text-xs leading-relaxed text-amber-100/90">
            <div className="flex items-start gap-2">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <p>
                <span className="mr-1.5 font-display font-bold uppercase tracking-wider text-amber-300">
                  2026 Tip:
                </span>
                {dungeon.farmingTip}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer CTA */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-[#1a2238] bg-[#0c101b]/85 px-4 py-3 sm:px-5">
        <span className="truncate font-mono-stat text-[11px] text-slate-400">
          {dungeon.spawns[0]?.biomeTier === 'Chain / Sub-Dungeon'
            ? `Chains from ${dungeon.spawns[0].biome}`
            : dungeon.spawns[0]?.biomeTier === 'Realm-Wide'
              ? 'Realm-Wide Encounter'
              : dungeon.spawns[0]?.biomeTier === 'Event / Key'
                ? 'Seasonal / Key Portal'
                : `${dungeon.spawns[0]?.biomeTier} Realm Spawn`}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {survival && (
            <button
              type="button"
              onClick={onToggleSurvival}
              aria-expanded={isSurvivalExpanded}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                isSurvivalExpanded
                  ? 'border-rose-400/70 bg-gradient-to-r from-rose-500/25 to-amber-500/20 text-rose-50 shadow-sm shadow-rose-950/60'
                  : 'border-rose-400/40 bg-rose-500/10 text-rose-200 hover:border-rose-300/65 hover:bg-rose-500/20 hover:text-rose-50'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5 text-rose-300" />
              <span>Survival Guide</span>
              {isSurvivalExpanded ? (
                <ChevronUp className="h-3.5 w-3.5 opacity-85" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 opacity-85" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenLootFinder(dungeon.lootFinderQuery)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/12 px-3 py-1.5 font-display text-xs font-semibold tracking-wide text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/22 hover:text-cyan-50"
          >
            <span>View Class Loot</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Inline Endgame Survival Cheat Sheet Drawer */}
      {survival && isSurvivalExpanded && (
        <div className="space-y-3.5 border-t border-rose-500/35 bg-gradient-to-b from-[#1a1020] via-[#120f1c] to-[#0b0d17] px-4 py-4 sm:px-5">
          {/* Drawer Header & Threat Level Badge */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-500/20 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-rose-400/45 bg-rose-500/15 text-rose-300">
                <ShieldAlert className="h-3.5 w-3.5" />
              </div>
              <span className="font-display text-xs font-bold uppercase tracking-wider text-rose-100">
                Endgame Survival Cheat Sheet
              </span>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                THREAT_LEVEL_STYLES[survival.threatLevel].badge
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  THREAT_LEVEL_STYLES[survival.threatLevel].dot
                }`}
              />
              {THREAT_LEVEL_STYLES[survival.threatLevel].label}
            </span>
          </div>

          {/* Insta-Pop / Lethal Warnings */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest text-rose-300/90">
              <AlertTriangle className="h-3 w-3 text-rose-400" />
              <span>Insta-Pop &amp; Lethal Warnings</span>
            </div>

            <ul className="space-y-1.5">
              {survival.lethalWarnings.map((warning) => (
                <li
                  key={warning.title}
                  className="flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-950/25 px-3 py-2 text-xs leading-relaxed"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                  <p className="text-slate-300">
                    <span className="font-display font-bold text-rose-100">
                      {warning.title}:
                    </span>{' '}
                    {warning.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Status Hazards */}
          <div className="space-y-1.5">
            <div className="font-mono-stat text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Key Status Hazards
            </div>
            <div className="flex flex-wrap gap-1.5">
              {survival.keyStatuses.map((status) => (
                <span
                  key={status}
                  className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] tracking-wide ${getStatusHazardPillClass(
                    status,
                  )}`}
                >
                  {status}
                </span>
              ))}
            </div>
          </div>

          {/* Bring These Consumables & Swapouts */}
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest text-emerald-300/90">
              <Backpack className="h-3 w-3 text-emerald-400" />
              <span>Bring These Consumables &amp; Swapouts</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {survival.consumablesAndSwapouts.map((item, idx) => (
                <span
                  key={item}
                  className={`rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                    idx % 2 === 0
                      ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-100'
                      : 'border-cyan-400/35 bg-cyan-500/10 text-cyan-100'
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Boss Order & Mechanics Callout + Optional Special Table */}
          <div className="space-y-2.5 rounded-xl border border-indigo-400/30 bg-[#0d1222]/90 px-3 py-2.5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                <ListOrdered className="h-3 w-3 text-indigo-400" />
                <span>Boss Order &amp; Mechanics</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-200">
                {survival.bossOrderOrMechanic}
              </p>
            </div>

            {survival.specialTable && survival.specialTable.length > 0 && (
              <div className="grid grid-cols-1 gap-1.5 border-t border-indigo-400/20 pt-2.5 sm:grid-cols-2">
                {survival.specialTable.map((row) => {
                  const accentStyle = row.accent
                    ? SPECIAL_TABLE_ACCENT_STYLES[row.accent]
                    : {
                        card: 'border-slate-500/30 bg-slate-500/10',
                        label: 'text-slate-100',
                      };

                  return (
                    <div
                      key={row.label}
                      className={`rounded-lg border px-2.5 py-1.5 ${accentStyle.card}`}
                    >
                      <div
                        className={`font-display text-[11px] font-bold tracking-wide ${accentStyle.label}`}
                      >
                        {row.label}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-slate-300">
                        {row.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

interface CompactBossPotionStripProps {
  dungeonId: string;
  selectedPots: BaseStatPot[];
  greaterOnly: boolean;
  onTogglePot: (stat: BaseStatPot) => void;
  maxVisible?: number;
}

function CompactBossPotionStrip({
  dungeonId,
  selectedPots,
  greaterOnly,
  onTogglePot,
  maxVisible = 6,
}: CompactBossPotionStripProps) {
  const bossPotions = getDungeonBossPotions(dungeonId);

  if (bossPotions.drops.length === 0) {
    if (bossPotions.mysteryStatPot) {
      return (
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          <span
            title={
              bossPotions.emptyNote ??
              bossPotions.bossSummary ??
              'Bosses can drop Mystery Stat Pot'
            }
            className="inline-flex items-center gap-1 rounded border border-indigo-400/40 bg-indigo-500/12 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-indigo-200"
          >
            <Sparkles className="h-2.5 w-2.5 text-purple-300" />
            <span>Mystery Pot</span>
          </span>
        </div>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-1 pt-0.5">
        <span
          title={
            bossPotions.emptyNote ??
            bossPotions.bossSummary ??
            'No boss stat potion drops'
          }
          className="inline-flex items-center rounded border border-slate-600/35 bg-slate-500/10 px-1.5 py-0.5 font-mono-stat text-[10px] font-medium text-slate-400"
        >
          No Pots
        </span>
      </div>
    );
  }

  const orderedDrops = sortDropsForCompactStrip(
    bossPotions.drops,
    selectedPots,
    greaterOnly,
  );
  const visibleDrops = orderedDrops.slice(0, maxVisible);
  const overflowDrops = orderedDrops.slice(maxVisible);

  const overflowTooltip =
    overflowDrops.length > 0
      ? `+${overflowDrops.length} more boss drops: ${overflowDrops
          .map((d) => STAT_POTIONS_BY_CODE[d.code].shortLabel)
          .join(', ')}${bossPotions.mysteryStatPot ? ' + Mystery Stat Pot' : ''}${
          bossPotions.bossSummary ? ` — ${bossPotions.bossSummary}` : ''
        }`
      : '';

  return (
    <div className="flex flex-wrap items-center gap-1 pt-0.5">
      {visibleDrops.map((drop, idx) => {
        const meta = STAT_POTIONS_BY_CODE[drop.code];
        const kindLabel = getDropKindLabel(drop);
        const isMatched = isDropHighlighted(drop.code, selectedPots, greaterOnly);
        const isGuaranteedMain = drop.kind === 'guaranteed' && !drop.optional;
        const isSofter = drop.kind === 'chance' || Boolean(drop.optional);

        return (
          <button
            key={`${drop.code}-${idx}`}
            type="button"
            onClick={() => onTogglePot(meta.baseStat)}
            title={`${meta.fullName} — ${kindLabel} (${drop.boss}). Click to filter by ${meta.name} potions.`}
            className={`inline-flex cursor-pointer items-center gap-1 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold leading-none transition-all hover:brightness-125 ${meta.chipClass} ${
              isMatched
                ? 'ring-1 ring-amber-300/80 brightness-110 shadow-sm'
                : isSofter
                  ? 'opacity-85'
                  : ''
            }`}
          >
            <img
              src={meta.sprite}
              alt={meta.fullName}
              loading="lazy"
              className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
            />
            <span>{meta.shortLabel}</span>
            {isGuaranteedMain && (
              <span
                className="text-[9px] leading-none text-amber-300"
                aria-hidden="true"
              >
                ★
              </span>
            )}
          </button>
        );
      })}

      {overflowDrops.length > 0 && (
        <span
          title={overflowTooltip}
          className="inline-flex items-center rounded border border-[#2a3456] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300"
        >
          +{overflowDrops.length}
        </span>
      )}

      {bossPotions.mysteryStatPot && overflowDrops.length === 0 && (
        <span
          title="Bosses can also drop Mystery Stat Pot (random SB stat potion)"
          className="inline-flex items-center gap-0.5 rounded border border-indigo-400/40 bg-indigo-500/12 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-indigo-200"
        >
          <Sparkles className="h-2.5 w-2.5 text-purple-300" />
          <span>+Mystery</span>
        </span>
      )}
    </div>
  );
}

function EmptyResultsCard({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#1f2740] bg-[#101421] px-6 py-14 text-center">
      <Compass className="h-10 w-10 text-slate-500" />
      <h3 className="mt-3 font-display text-lg font-bold text-slate-200">
        No matching dungeons found
      </h3>
      <p className="mt-1 max-w-md text-sm text-slate-400">
        Try clearing your search terms, switching categories back to{' '}
        <span className="text-amber-300">All</span>, or clearing the active biome and stat potion
        filters.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex items-center gap-2 rounded-xl border border-amber-400/45 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Reset All Filters
      </button>
    </div>
  );
}
