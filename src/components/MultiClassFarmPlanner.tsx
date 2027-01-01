import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Filter,
  Flame,
  Layers,
  MapPin,
  RotateCcw,
  Sparkles,
  Trophy,
  Users,
  Wand2,
} from 'lucide-react';
import { ALL_CLASSES, type DungeonLootEntry } from '../data/classes';
import {
  REALM_BIOMES,
  findDungeonByName,
  getDungeonsForBiome,
  type BiomeTier,
  type DungeonEntry,
  type RealmBiome,
  type SpawnTier,
} from '../data/dungeons';
import { BIOME_OVERWORLD_META } from '../data/realmMap';
import { ARTIFACTS_CATALOG, type ArtifactEntry } from '../data/tarotEnchants';
import type { EquipmentSlot, PriorityTag } from '../types/rotmg';
import { compareSlots, PRIORITY_ORDER } from '../utils/gearSort';
import { LootBagIcon, SlotIcon } from './RotmgIcons';
import { ClassSprite, ItemSprite } from './RotmgSprites';

export interface MultiClassFarmPlannerProps {
  dungeonIndex: DungeonLootEntry[];
  onSelectClassAndStage: (classId: string, stageNumber: number) => void;
}

type PriorityScope = 'ALL' | 'MUST HAVE';
type StageFocus = 'ALL' | 'EARLY_MID' | 'LATE_ENDGAME';

interface RosterPreset {
  id: string;
  label: string;
  classIds: string[];
}

interface RankedDungeon {
  dungeon: string;
  slug: string;
  meta?: DungeonEntry;
  items: DungeonLootEntry['items'];
  coveredClassIds: string[];
  coveredClassCount: number;
  mustHaveCount: number;
  totalDrops: number;
  artifacts: ArtifactEntry[];
  uniqueBiomes: Array<readonly [string, SpawnTier]>;
}

interface BiomeDungeonChip {
  dungeonKey: string;
  slug: string;
  entry: DungeonEntry;
  coveredClassCount: number;
  mustHaveCount: number;
  totalDrops: number;
}

interface RankedBiome {
  biome: RealmBiome;
  coveredClassCount: number;
  overlappingDungeonCount: number;
  matchingDungeonCount: number;
  mustHaveCount: number;
  totalDrops: number;
  overworldPots: string[];
  dungeons: BiomeDungeonChip[];
}

const STORAGE_KEY = 'realm-forge-farm-roster-v1';
const DEFAULT_ROSTER: string[] = ['archer', 'wizard', 'knight'];
const MAX_ROSTER_SIZE = 6;
const TOP_DUNGEONS_LIMIT = 15;

const VALID_CLASS_IDS = new Set<string>(ALL_CLASSES.map((c) => c.id));
const CLASS_NAME_BY_ID: Record<string, string> = Object.fromEntries(
  ALL_CLASSES.map((c) => [c.id, c.name]),
);

const ROSTER_PRESETS: RosterPreset[] = [
  {
    id: 'sebchoof-core',
    label: 'Sebchoof Core',
    classIds: ['archer', 'necromancer', 'sorcerer', 'warrior'],
  },
  {
    id: 'melee-exalt-trio',
    label: 'Melee Exalt Trio',
    classIds: ['knight', 'warrior', 'paladin'],
  },
  {
    id: 'ranged-dps',
    label: 'Ranged DPS',
    classIds: ['wizard', 'summoner', 'archer'],
  },
];

const PRIORITY_STYLES: Record<PriorityTag, string> = {
  'MUST HAVE': 'border-amber-400/50 bg-amber-500/15 text-amber-200',
  GREAT: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
  SWAPOUT: 'border-purple-400/45 bg-purple-500/15 text-purple-200',
  BUDGET: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  AVOID: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
};

const SLOT_STYLES: Record<EquipmentSlot, string> = {
  Weapon: 'border-amber-400/35 bg-amber-500/10 text-amber-200',
  Ability: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
  Armor: 'border-purple-400/35 bg-purple-500/10 text-purple-200',
  Ring: 'border-orange-400/35 bg-orange-500/10 text-orange-200',
  Utility: 'border-teal-400/35 bg-teal-500/10 text-teal-200',
};

const BIOME_TAG_STYLES: Record<SpawnTier, string> = {
  Starter: 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200',
  Adept: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
  Veteran: 'border-rose-400/40 bg-rose-500/12 text-rose-200',
  'Chain / Sub-Dungeon': 'border-purple-400/40 bg-purple-500/12 text-purple-200',
  'Realm-Wide': 'border-teal-400/40 bg-teal-500/12 text-teal-200',
  'Event / Key': 'border-slate-500/35 bg-slate-500/12 text-slate-300',
};

const BIOME_TIER_BADGE: Record<BiomeTier, string> = {
  Starter: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
  Adept: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200',
  Veteran: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
};

const STAT_POT_STYLES: Record<string, string> = {
  LIFE: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  MANA: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  ATT: 'border-purple-400/40 bg-purple-500/15 text-purple-200',
  DEF: 'border-slate-400/40 bg-slate-500/15 text-slate-200',
  SPD: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  DEX: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
  VIT: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
  WIS: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
};

const DUNGEON_ARTIFACTS: ArtifactEntry[] = ARTIFACTS_CATALOG.filter(
  (art) => art.kind === 'Dungeon Artifact',
);

const ALIEN_TECH_ARTIFACTS: ArtifactEntry[] = DUNGEON_ARTIFACTS.filter((art) =>
  art.id.endsWith('-technology'),
);

function normalizeSourceToken(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingThe(value: string): string {
  return value.replace(/^the\s+/, '');
}

function toDungeonSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ParsedArtifactSource {
  artifact: ArtifactEntry;
  normalizedSources: Set<string>;
  noTheSources: Set<string>;
}

const PARSED_DUNGEON_ARTIFACTS: ParsedArtifactSource[] = DUNGEON_ARTIFACTS.map(
  (artifact) => {
    const strippedParens = artifact.dropSource.replace(/\([^)]*\)/g, '');
    const parts = strippedParens
      .split(/\s*[&/]\s*/)
      .map(normalizeSourceToken)
      .filter(Boolean);
    return {
      artifact,
      normalizedSources: new Set(parts),
      noTheSources: new Set(parts.map(stripLeadingThe)),
    };
  },
);

function findArtifactsForDungeon(
  dungeonName: string,
  meta?: DungeonEntry,
): ArtifactEntry[] {
  const rawLower = normalizeSourceToken(dungeonName);
  const strippedLower = normalizeSourceToken(
    dungeonName.replace(/\([^)]*\)/g, ''),
  );

  // Unified Commander Calbrik & Neo Wormholes card encompasses all 4 Alien Tech artifacts
  if (
    rawLower.includes('neo wormholes') ||
    rawLower.includes('alien ufos / wormholes')
  ) {
    return ALIEN_TECH_ARTIFACTS;
  }

  const candidates = new Set<string>([rawLower, strippedLower]);
  if (meta?.name) {
    candidates.add(normalizeSourceToken(meta.name));
  }
  const candidatesNoThe = new Set<string>(
    Array.from(candidates).map(stripLeadingThe),
  );

  const matched: ArtifactEntry[] = [];
  for (const entry of PARSED_DUNGEON_ARTIFACTS) {
    let hit = false;
    for (const cand of candidates) {
      if (entry.normalizedSources.has(cand)) {
        hit = true;
        break;
      }
    }
    if (!hit) {
      for (const cand of candidatesNoThe) {
        if (entry.noTheSources.has(cand)) {
          hit = true;
          break;
        }
      }
    }
    if (hit) {
      matched.push(entry.artifact);
    }
  }
  return matched;
}

function loadInitialRoster(): string[] {
  if (typeof window === 'undefined') return [...DEFAULT_ROSTER];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [...DEFAULT_ROSTER];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [...DEFAULT_ROSTER];
    return Array.from(
      new Set(
        parsed.filter(
          (id): id is string =>
            typeof id === 'string' && VALID_CLASS_IDS.has(id),
        ),
      ),
    ).slice(0, MAX_ROSTER_SIZE);
  } catch {
    return [...DEFAULT_ROSTER];
  }
}

function matchesStageFocus(stageNumber: number, focus: StageFocus): boolean {
  if (focus === 'ALL') return true;
  if (focus === 'EARLY_MID') return stageNumber >= 1 && stageNumber <= 3;
  return stageNumber >= 4 && stageNumber <= 6;
}

function isPresetActive(selected: string[], presetIds: string[]): boolean {
  if (selected.length !== presetIds.length) return false;
  const set = new Set(selected);
  return presetIds.every((id) => set.has(id));
}

function getRankBadgeClass(rank: number): string {
  if (rank === 1) {
    return 'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-sm shadow-amber-500/20';
  }
  if (rank === 2) {
    return 'border-slate-300/45 bg-slate-300/15 text-slate-100';
  }
  if (rank === 3) {
    return 'border-orange-400/45 bg-orange-500/15 text-orange-200';
  }
  return 'border-[#2a3556] bg-[#090b12] text-slate-400';
}

export function MultiClassFarmPlanner({
  dungeonIndex,
  onSelectClassAndStage,
}: MultiClassFarmPlannerProps) {
  const [selectedClassIds, setSelectedClassIds] = useState<string[]>(loadInitialRoster);
  const [priorityScope, setPriorityScope] = useState<PriorityScope>('ALL');
  const [stageFocus, setStageFocus] = useState<StageFocus>('ALL');
  const [showAllDungeons, setShowAllDungeons] = useState<boolean>(false);
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedClassIds));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }, [selectedClassIds]);

  useEffect(() => {
    setShowAllDungeons(false);
  }, [selectedClassIds, priorityScope, stageFocus]);

  const toggleClass = (classId: string) => {
    setSelectedClassIds((prev) => {
      if (prev.includes(classId)) {
        return prev.filter((id) => id !== classId);
      }
      if (prev.length >= MAX_ROSTER_SIZE) {
        return prev;
      }
      return [...prev, classId];
    });
  };

  const applyPreset = (classIds: string[]) => {
    setSelectedClassIds(classIds.slice(0, MAX_ROSTER_SIZE));
  };

  const selectedCount = selectedClassIds.length;
  const rosterFull = selectedCount >= MAX_ROSTER_SIZE;

  const rankedDungeons: RankedDungeon[] = useMemo(() => {
    if (selectedClassIds.length === 0) return [];
    const selectedSet = new Set(selectedClassIds);
    const results: RankedDungeon[] = [];

    for (const entry of dungeonIndex) {
      const matchedItems = entry.items.filter(
        (drop) =>
          selectedSet.has(drop.classId) &&
          (priorityScope === 'ALL' || drop.item.priority === 'MUST HAVE') &&
          matchesStageFocus(drop.stageNumber, stageFocus),
      );

      if (matchedItems.length === 0) continue;

      const sortedItems = [...matchedItems].sort(
        (a, b) =>
          compareSlots(a.item.slot, b.item.slot) ||
          (PRIORITY_ORDER[a.item.priority] ?? 99) -
            (PRIORITY_ORDER[b.item.priority] ?? 99) ||
          a.className.localeCompare(b.className) ||
          a.item.name.localeCompare(b.item.name),
      );

      const coveredSet = new Set<string>();
      let mustHaveCount = 0;

      for (const drop of sortedItems) {
        coveredSet.add(drop.classId);
        if (drop.item.priority === 'MUST HAVE') {
          mustHaveCount += 1;
        }
      }

      const coveredClassIds = selectedClassIds.filter((id) => coveredSet.has(id));
      const meta = findDungeonByName(entry.dungeon);
      const artifacts = findArtifactsForDungeon(entry.dungeon, meta);
      const uniqueBiomes = meta
        ? Array.from(
            new Map(
              meta.spawns.map((spawn) => [spawn.biome, spawn.biomeTier] as const),
            ).entries(),
          )
        : [];

      results.push({
        dungeon: entry.dungeon,
        slug: toDungeonSlug(entry.dungeon),
        meta,
        items: sortedItems,
        coveredClassIds,
        coveredClassCount: coveredClassIds.length,
        mustHaveCount,
        totalDrops: sortedItems.length,
        artifacts,
        uniqueBiomes,
      });
    }

    return results.sort(
      (a, b) =>
        b.coveredClassCount - a.coveredClassCount ||
        b.mustHaveCount - a.mustHaveCount ||
        b.totalDrops - a.totalDrops ||
        a.dungeon.localeCompare(b.dungeon),
    );
  }, [dungeonIndex, selectedClassIds, priorityScope, stageFocus]);

  const topBiomes: RankedBiome[] = useMemo(() => {
    if (rankedDungeons.length === 0) return [];

    // Map each resolved DungeonEntry.id -> aggregated ranked dungeon data
    const rankedByDungeonId = new Map<
      string,
      {
        dungeonKey: string;
        slug: string;
        coveredClassIds: Set<string>;
        mustHaveCount: number;
        totalDrops: number;
      }
    >();

    // Track direct biome-only sources such as "Sanguine Forest (Realm Biome)"
    const directBiomeEntries = new Map<string, RankedDungeon[]>();

    for (const rd of rankedDungeons) {
      if (rd.meta) {
        const existing = rankedByDungeonId.get(rd.meta.id);
        if (existing) {
          for (const cid of rd.coveredClassIds) {
            existing.coveredClassIds.add(cid);
          }
          existing.mustHaveCount += rd.mustHaveCount;
          existing.totalDrops += rd.totalDrops;
        } else {
          rankedByDungeonId.set(rd.meta.id, {
            dungeonKey: rd.dungeon,
            slug: rd.slug,
            coveredClassIds: new Set(rd.coveredClassIds),
            mustHaveCount: rd.mustHaveCount,
            totalDrops: rd.totalDrops,
          });
        }
      } else {
        const lower = rd.dungeon.toLowerCase();
        for (const biome of REALM_BIOMES) {
          const bLower = biome.name.toLowerCase();
          if (lower === bLower || lower.startsWith(`${bLower} (`)) {
            const list = directBiomeEntries.get(biome.name) ?? [];
            list.push(rd);
            directBiomeEntries.set(biome.name, list);
          }
        }
      }
    }

    const scored: RankedBiome[] = [];

    for (const biome of REALM_BIOMES) {
      // getDungeonsForBiome automatically expands 'Any Veteran Biome' across all 5 Veteran biomes
      const spawningDungeons = getDungeonsForBiome(biome.name);
      const coveredClasses = new Set<string>();
      const chips: BiomeDungeonChip[] = [];
      let overlappingDungeonCount = 0;
      let mustHaveCount = 0;
      let totalDrops = 0;

      for (const dungeonMeta of spawningDungeons) {
        const match = rankedByDungeonId.get(dungeonMeta.id);
        if (!match) continue;

        for (const cid of match.coveredClassIds) {
          coveredClasses.add(cid);
        }
        const covCount = match.coveredClassIds.size;
        if (covCount >= 2) {
          overlappingDungeonCount += 1;
        }
        mustHaveCount += match.mustHaveCount;
        totalDrops += match.totalDrops;

        chips.push({
          dungeonKey: match.dungeonKey,
          slug: match.slug,
          entry: dungeonMeta,
          coveredClassCount: covCount,
          mustHaveCount: match.mustHaveCount,
          totalDrops: match.totalDrops,
        });
      }

      const directEntries = directBiomeEntries.get(biome.name) ?? [];
      for (const direct of directEntries) {
        for (const cid of direct.coveredClassIds) {
          coveredClasses.add(cid);
        }
        mustHaveCount += direct.mustHaveCount;
        totalDrops += direct.totalDrops;
      }

      if (chips.length === 0 && totalDrops === 0) continue;

      chips.sort(
        (a, b) =>
          b.coveredClassCount - a.coveredClassCount ||
          b.mustHaveCount - a.mustHaveCount ||
          b.totalDrops - a.totalDrops ||
          a.entry.name.localeCompare(b.entry.name),
      );

      scored.push({
        biome,
        coveredClassCount: coveredClasses.size,
        overlappingDungeonCount,
        matchingDungeonCount: chips.length,
        mustHaveCount,
        totalDrops,
        overworldPots: BIOME_OVERWORLD_META[biome.name]?.overworldPots ?? [],
        dungeons: chips,
      });
    }

    return scored
      .sort(
        (a, b) =>
          b.coveredClassCount - a.coveredClassCount ||
          b.overlappingDungeonCount - a.overlappingDungeonCount ||
          b.matchingDungeonCount - a.matchingDungeonCount ||
          b.mustHaveCount - a.mustHaveCount ||
          b.totalDrops - a.totalDrops ||
          a.biome.name.localeCompare(b.biome.name),
      )
      .slice(0, 4);
  }, [rankedDungeons]);

  const totalMatchingDrops = useMemo(
    () => rankedDungeons.reduce((sum, d) => sum + d.totalDrops, 0),
    [rankedDungeons],
  );

  const fullOverlapCount = useMemo(
    () =>
      selectedCount >= 2
        ? rankedDungeons.filter((d) => d.coveredClassCount === selectedCount).length
        : 0,
    [rankedDungeons, selectedCount],
  );

  const visibleDungeons = showAllDungeons
    ? rankedDungeons
    : rankedDungeons.slice(0, TOP_DUNGEONS_LIMIT);

  const jumpToDungeonCard = (slug: string) => {
    const idx = rankedDungeons.findIndex((d) => d.slug === slug);
    if (idx >= TOP_DUNGEONS_LIMIT && !showAllDungeons) {
      setShowAllDungeons(true);
    }
    setHighlightedSlug(slug);
    window.setTimeout(() => {
      const el = document.getElementById(`farm-dungeon-${slug}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
    window.setTimeout(() => {
      setHighlightedSlug((curr) => (curr === slug ? null : curr));
    }, 2200);
  };

  return (
    <div className="space-y-6">
      {/* 1. Active Roster Selector */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#141a2e] via-[#101421] to-[#151a2c] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/45 bg-amber-500/15 text-amber-300">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold tracking-wide text-slate-100 sm:text-lg">
                  Active Roster — What Should I Farm?
                </h3>
                <p className="text-xs text-slate-400">
                  Pick the characters you are currently building to find the highest-overlap Realm
                  biomes &amp; dungeons.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono-stat text-xs font-bold ${
                  selectedCount > 0
                    ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                    : 'border-slate-600/50 bg-[#090b12] text-slate-400'
                }`}
              >
                <span>
                  {selectedCount} Selected · pick 1–{MAX_ROSTER_SIZE}
                </span>
              </span>
            </div>
          </div>

          {/* 1-Click Quick Presets */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Quick Presets:
            </span>
            {ROSTER_PRESETS.map((preset) => {
              const active = isPresetActive(selectedClassIds, preset.classIds);
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.classIds)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
                    active
                      ? 'border-amber-400/60 bg-amber-500/20 text-amber-100 shadow-sm shadow-amber-950/50'
                      : 'border-[#253050] bg-[#090b12] text-slate-300 hover:border-amber-400/40 hover:bg-[#151c30] hover:text-amber-100'
                  }`}
                >
                  <Flame className="h-3 w-3 text-amber-400" />
                  <span>{preset.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedClassIds([])}
              disabled={selectedCount === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#253050] bg-[#090b12] px-2.5 py-1 text-xs font-medium text-slate-400 transition-colors hover:border-rose-400/45 hover:bg-rose-500/10 hover:text-rose-200 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* All 19 Classes Clickable Grid/Wrap */}
        <div className="px-5 py-4 sm:px-6">
          <div className="flex flex-wrap gap-1.5">
            {ALL_CLASSES.map((cls) => {
              const isSelected = selectedClassIds.includes(cls.id);
              const isDisabled = !isSelected && rosterFull;

              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => toggleClass(cls.id)}
                  disabled={isDisabled}
                  aria-pressed={isSelected}
                  title={
                    isDisabled
                      ? `Max ${MAX_ROSTER_SIZE} classes selected — deselect one to add ${cls.name}`
                      : `${isSelected ? 'Remove' : 'Add'} ${cls.name} (${cls.weaponType} · ${cls.armorType})`
                  }
                  className={`group inline-flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-all ${
                    isSelected
                      ? 'border-amber-400/70 bg-amber-500/18 text-amber-100 shadow-[0_0_16px_rgba(245,158,11,0.22)] ring-1 ring-amber-400/35'
                      : isDisabled
                        ? 'cursor-not-allowed border-[#1b2238] bg-[#0b0e17] text-slate-500 opacity-50'
                        : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#3c4a75] hover:bg-[#151c30] hover:text-slate-100'
                  }`}
                >
                  <ClassSprite
                    classId={cls.id}
                    alt={cls.name}
                    className="h-6 w-6 shrink-0"
                  />
                  <span className="font-display tracking-wide">{cls.name}</span>
                  {isSelected && (
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-400/25 text-amber-200">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Filter Controls Row */}
          <div className="mt-4 flex flex-col gap-3 border-t border-[#1b233a] pt-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              {/* Priority Scope */}
              <div
                role="group"
                aria-label="Filter farm planner by priority scope"
                className="inline-flex items-center rounded-xl border border-[#253050] bg-[#090b12] p-1"
              >
                <button
                  type="button"
                  onClick={() => setPriorityScope('ALL')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    priorityScope === 'ALL'
                      ? 'bg-[#1c2540] text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Filter className="h-3.5 w-3.5" />
                  <span>All Drops</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPriorityScope('MUST HAVE')}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    priorityScope === 'MUST HAVE'
                      ? 'bg-amber-500/20 text-amber-200 shadow-sm ring-1 ring-amber-400/45'
                      : 'text-slate-400 hover:text-amber-200'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>MUST HAVE Only</span>
                </button>
              </div>

              {/* Stage Focus */}
              <div
                role="group"
                aria-label="Filter farm planner by progression stage focus"
                className="inline-flex flex-wrap items-center rounded-xl border border-[#253050] bg-[#090b12] p-1"
              >
                <button
                  type="button"
                  onClick={() => setStageFocus('ALL')}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    stageFocus === 'ALL'
                      ? 'bg-[#1c2540] text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>All Stages</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStageFocus('EARLY_MID')}
                  className={`rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    stageFocus === 'EARLY_MID'
                      ? 'bg-cyan-500/20 text-cyan-200 shadow-sm ring-1 ring-cyan-400/45'
                      : 'text-slate-400 hover:text-cyan-200'
                  }`}
                >
                  Early–Mid (S1–S3)
                </button>
                <button
                  type="button"
                  onClick={() => setStageFocus('LATE_ENDGAME')}
                  className={`rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    stageFocus === 'LATE_ENDGAME'
                      ? 'bg-purple-500/20 text-purple-200 shadow-sm ring-1 ring-purple-400/45'
                      : 'text-slate-400 hover:text-purple-200'
                  }`}
                >
                  Late–Endgame (S4–S6)
                </button>
              </div>
            </div>

            {/* Live Route Summary Pills */}
            {selectedCount > 0 && (
              <div className="flex flex-wrap items-center gap-2 font-mono-stat text-[11px]">
                {selectedCount >= 2 && (
                  <span className="rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1 text-emerald-200">
                    <span className="font-bold">{fullOverlapCount}</span> Full {selectedCount}/
                    {selectedCount} Overlaps
                  </span>
                )}
                <span className="rounded-lg border border-[#242e4d] bg-[#090b12] px-2.5 py-1 text-slate-300">
                  <span className="font-bold text-cyan-300">{rankedDungeons.length}</span> Sources
                </span>
                <span className="rounded-lg border border-[#242e4d] bg-[#090b12] px-2.5 py-1 text-slate-300">
                  <span className="font-bold text-amber-300">{totalMatchingDrops}</span> Drops
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Empty Roster State */}
      {selectedCount === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#283354] bg-[#101421] px-6 py-14 text-center">
          <Users className="h-10 w-10 text-amber-400/70" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-100">
            Select 1–{MAX_ROSTER_SIZE} Classes to Optimize Your Farm Route
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Pick characters from the roster bar above or launch a 1-click preset to rank the best
            Realm Rework biomes and overlapping dungeons to grind right now.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {ROSTER_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.classIds)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/15 px-3.5 py-2 font-display text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
              >
                <Flame className="h-3.5 w-3.5" />
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : rankedDungeons.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#1f2740] bg-[#101421] px-6 py-14 text-center">
          <Compass className="h-10 w-10 text-slate-500" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-200">
            No matching drops for this filter combination
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Try switching back to <span className="text-slate-200">All Drops</span> or{' '}
            <span className="text-slate-200">All Stages</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setPriorityScope('ALL');
              setStageFocus('ALL');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          {/* 2. Top Realm Biomes to Camp Right Now */}
          {topBiomes.length > 0 && (
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400" />
                  <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-100">
                    Top Realm Biomes to Camp Right Now
                  </h3>
                </div>
                <span className="font-mono-stat text-[11px] text-slate-400">
                  Ranked across 21 Realm Rework biomes · click a portal to jump below
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {topBiomes.map((item, idx) => {
                  const rank = idx + 1;
                  const isTop = rank === 1;
                  const isFullCoverage =
                    selectedCount >= 2 && item.coveredClassCount === selectedCount;
                  const shownDungeons = item.dungeons.slice(0, 5);
                  const extraDungeonCount = Math.max(
                    0,
                    item.dungeons.length - shownDungeons.length,
                  );

                  return (
                    <article
                      key={item.biome.id}
                      className={`relative overflow-hidden rounded-2xl border p-4 shadow-lg shadow-black/35 transition-all ${
                        isTop
                          ? 'border-amber-400/50 bg-gradient-to-br from-[#181d33] via-[#111524] to-[#131829] shadow-amber-950/30'
                          : 'border-[#1f2740] bg-[#101421]'
                      }`}
                    >
                      {/* Top Header */}
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                                isTop
                                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                                  : 'border-[#2b365a] bg-[#090b12] text-slate-300'
                              }`}
                            >
                              {isTop ? (
                                <>
                                  <Trophy className="h-3 w-3 text-amber-300" />
                                  <span>#1 BEST BIOME</span>
                                </>
                              ) : (
                                <span>#{rank}</span>
                              )}
                            </span>

                            <h4 className="font-display text-base font-bold tracking-wide text-slate-50">
                              {item.biome.name}
                            </h4>

                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                                BIOME_TIER_BADGE[item.biome.tier]
                              }`}
                            >
                              {item.biome.tier}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-stat text-[11px] text-slate-400">
                            <span>
                              <strong className="text-slate-200">
                                {item.matchingDungeonCount}
                              </strong>{' '}
                              {item.matchingDungeonCount === 1 ? 'dungeon' : 'dungeons'}
                            </span>
                            {item.overlappingDungeonCount > 0 && (
                              <span>
                                ·{' '}
                                <strong className="text-emerald-300">
                                  {item.overlappingDungeonCount}
                                </strong>{' '}
                                multi-class
                              </span>
                            )}
                            <span>
                              ·{' '}
                              <strong className="text-amber-300">
                                {item.mustHaveCount}
                              </strong>{' '}
                              Must-Have ({item.totalDrops} drops)
                            </span>
                          </div>
                        </div>

                        {/* Coverage Badge */}
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono-stat text-[11px] font-bold ${
                            isFullCoverage
                              ? 'border-emerald-400/55 bg-emerald-500/18 text-emerald-200'
                              : 'border-amber-400/40 bg-amber-500/12 text-amber-200'
                          }`}
                        >
                          <Users className="h-3 w-3" />
                          <span>
                            {item.coveredClassCount}/{selectedCount}{' '}
                            {selectedCount === 1 ? 'Class' : 'Classes'} Covered
                          </span>
                        </span>
                      </div>

                      {/* Overworld Stat Pots */}
                      {item.overworldPots.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5">
                          <span className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                            Overworld Pots:
                          </span>
                          {item.overworldPots.map((pot) => (
                            <span
                              key={pot}
                              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${
                                STAT_POT_STYLES[pot] ??
                                'border-slate-500/40 bg-slate-500/15 text-slate-200'
                              }`}
                            >
                              {pot}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Matching Spawning Dungeon Portals */}
                      {shownDungeons.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {shownDungeons.map((chip) => {
                            const chipFull =
                              selectedCount >= 2 &&
                              chip.coveredClassCount === selectedCount;
                            return (
                              <button
                                key={chip.entry.id}
                                type="button"
                                onClick={() => jumpToDungeonCard(chip.slug)}
                                title={`Jump to ${chip.entry.name} (${chip.coveredClassCount}/${selectedCount} classes · ${chip.totalDrops} drops)`}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs font-medium transition-all ${
                                  chipFull
                                    ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100 hover:border-emerald-400/65 hover:bg-emerald-500/20'
                                    : 'border-[#263152] bg-[#090b12] text-slate-200 hover:border-cyan-400/50 hover:bg-[#141b2e]'
                                }`}
                              >
                                <img
                                  src={chip.entry.sprite}
                                  alt={chip.entry.name}
                                  loading="lazy"
                                  className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                                />
                                <span className="truncate max-w-[175px]">
                                  {chip.entry.name}
                                </span>
                                {selectedCount >= 2 && (
                                  <span
                                    className={`font-mono-stat text-[10px] font-bold ${
                                      chipFull ? 'text-emerald-300' : 'text-amber-300/90'
                                    }`}
                                  >
                                    {chip.coveredClassCount}/{selectedCount}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                          {extraDungeonCount > 0 && (
                            <span
                              title={item.dungeons
                                .slice(5)
                                .map((d) => d.entry.name)
                                .join(', ')}
                              className="inline-flex items-center rounded-lg border border-[#242e4d] bg-[#090b12] px-2 py-1 font-mono-stat text-[10px] font-semibold text-slate-400"
                            >
                              +{extraDungeonCount} more
                            </span>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Ranked Best Dungeons to Farm (Overlap Leaderboard) */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-400" />
                <h3 className="font-display text-base font-bold uppercase tracking-wider text-slate-100">
                  Ranked Best Dungeons to Farm
                </h3>
                <span className="rounded-md border border-[#242e4d] bg-[#090b12] px-2 py-0.5 font-mono-stat text-[11px] font-semibold text-cyan-300">
                  Showing {visibleDungeons.length} of {rankedDungeons.length}
                </span>
              </div>

              <div className="rounded-md border border-[#232c47] bg-[#090b12] px-2.5 py-1 font-mono-stat text-[10px] font-medium text-slate-400">
                Item Order: Weapon → Ability → Armor → Ring → Utility
              </div>
            </div>

            <div className="space-y-4">
              {visibleDungeons.map((entry, idx) => {
                const rank = idx + 1;
                const isFullOverlap =
                  selectedCount >= 2 && entry.coveredClassCount === selectedCount;
                const shownBiomes = entry.uniqueBiomes.slice(0, 3);
                const extraBiomeCount = Math.max(
                  0,
                  entry.uniqueBiomes.length - shownBiomes.length,
                );
                const isHighlighted = highlightedSlug === entry.slug;
                const coveredNames = entry.coveredClassIds
                  .map((id) => CLASS_NAME_BY_ID[id] ?? id)
                  .join(', ');

                return (
                  <article
                    key={entry.dungeon}
                    id={`farm-dungeon-${entry.slug}`}
                    className={`overflow-hidden rounded-2xl border bg-[#101421] shadow-lg shadow-black/35 transition-all ${
                      isHighlighted
                        ? 'border-cyan-400/80 ring-2 ring-cyan-400/35'
                        : isFullOverlap
                          ? 'border-emerald-400/35'
                          : 'border-[#1f2740]'
                    }`}
                  >
                    {/* Dungeon Card Header */}
                    <div className="flex flex-col gap-3 border-b border-[#1f2740] bg-[#131829]/90 px-5 py-3.5 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex min-w-0 items-start gap-3">
                        {/* Rank Pill */}
                        <span
                          className={`mt-0.5 inline-flex h-8 min-w-[2.25rem] shrink-0 items-center justify-center rounded-lg border px-1.5 font-mono-stat text-xs font-bold ${getRankBadgeClass(
                            rank,
                          )}`}
                        >
                          #{rank}
                        </span>

                        {/* Portal Sprite */}
                        {entry.meta ? (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12] p-0.5">
                            <img
                              src={entry.meta.sprite}
                              alt={entry.meta.name}
                              loading="lazy"
                              className="h-7 w-7 shrink-0 object-contain [image-rendering:pixelated]"
                            />
                          </div>
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12]">
                            <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                          </div>
                        )}

                        {/* Dungeon Name + Exalt + Artifacts + Biomes */}
                        <div className="min-w-0 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display text-lg font-bold tracking-wide text-slate-100">
                              {entry.dungeon}
                            </h4>

                            {entry.meta?.exaltStats &&
                              entry.meta.exaltStats.length > 0 && (
                                <span className="inline-flex items-center gap-1 rounded border border-purple-400/45 bg-purple-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-purple-200">
                                  <Sparkles className="h-2.5 w-2.5 text-purple-300" />
                                  EXALT: {entry.meta.exaltStats.join(' / ')}
                                </span>
                              )}
                          </div>

                          {/* Spawn Biomes + Dungeon Artifact Pills */}
                          {(shownBiomes.length > 0 || entry.artifacts.length > 0) && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {shownBiomes.map(([biomeName, biomeTier]) => (
                                <span
                                  key={biomeName}
                                  className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${BIOME_TAG_STYLES[biomeTier]}`}
                                >
                                  <MapPin className="h-2.5 w-2.5 shrink-0 opacity-80" />
                                  {biomeName}
                                </span>
                              ))}
                              {extraBiomeCount > 0 && (
                                <span
                                  title={entry.uniqueBiomes
                                    .map(([name]) => name)
                                    .join(', ')}
                                  className="rounded border border-[#2a3456] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-400"
                                >
                                  +{extraBiomeCount}
                                </span>
                              )}

                              {entry.artifacts.map((art) => (
                                <span
                                  key={art.id}
                                  title={`${art.name} (${art.dustCost} ${art.dustColor} dust) — ${art.boostSummary}`}
                                  className="inline-flex items-center gap-1.5 rounded border border-fuchsia-400/40 bg-fuchsia-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-fuchsia-200"
                                >
                                  <img
                                    src={art.sprite}
                                    alt={art.name}
                                    loading="lazy"
                                    className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                                  />
                                  <Wand2 className="h-2.5 w-2.5 shrink-0 text-fuchsia-300/80" />
                                  <span>{art.shortName}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Right Overlap & Count Badges */}
                      <div className="flex flex-wrap items-center gap-2 lg:shrink-0">
                        <span
                          title={`Benefits: ${coveredNames}`}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-stat text-[11px] font-bold ${
                            isFullOverlap
                              ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.22)]'
                              : entry.coveredClassCount >= 2
                                ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                                : 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                          }`}
                        >
                          <Users className="h-3 w-3" />
                          <span>
                            {entry.coveredClassCount}/{selectedCount}{' '}
                            {selectedCount === 1 ? 'Class' : 'Classes'}
                          </span>
                        </span>

                        {entry.mustHaveCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-amber-200">
                            <Sparkles className="h-3 w-3" />
                            <span>{entry.mustHaveCount} Must-Have</span>
                          </span>
                        )}

                        <span className="rounded-full border border-[#2a3456] bg-[#090b12] px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold text-slate-300">
                          {entry.totalDrops}{' '}
                          {entry.totalDrops === 1 ? 'Drop' : 'Drops'}
                        </span>
                      </div>
                    </div>

                    {/* Matching Class Drop Rows */}
                    <div className="divide-y divide-[#1a2136]">
                      {entry.items.map((drop, dropIdx) => (
                        <div
                          key={`${entry.dungeon}-${drop.classId}-${drop.item.id}-${dropIdx}`}
                          className="flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-[#141a2c] lg:flex-row lg:items-center lg:justify-between"
                        >
                          {/* Left: Class + Item Identity */}
                          <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
                            {/* Class Pill */}
                            <div className="flex w-40 shrink-0 items-center gap-2.5">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12] p-0.5">
                                <ClassSprite
                                  classId={drop.classId}
                                  alt={drop.className}
                                  className="h-7 w-7"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="truncate font-display text-sm font-bold text-slate-100">
                                  {drop.className}
                                </div>
                                <div className="truncate font-mono-stat text-[10px] text-slate-400">
                                  Stage {drop.stageNumber} · {drop.stageTitle}
                                </div>
                              </div>
                            </div>

                            {/* Item Details */}
                            <div className="flex min-w-0 flex-1 items-start gap-3">
                              <ItemSprite
                                itemName={drop.item.name}
                                slot={drop.item.slot}
                                tierKind={drop.item.tierKind}
                                size="sm"
                              />
                              <div className="min-w-0 flex-1 space-y-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-display text-sm font-bold text-slate-50">
                                    {drop.item.name}
                                  </span>

                                  <span
                                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                                      SLOT_STYLES[drop.item.slot]
                                    }`}
                                  >
                                    <SlotIcon
                                      slot={drop.item.slot}
                                      className="h-3 w-3 shrink-0"
                                    />
                                    {drop.item.slot}
                                  </span>

                                  {drop.item.tierLabel && (
                                    <span className="inline-flex items-center gap-1 rounded border border-[#2b3556] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-slate-300">
                                      <LootBagIcon
                                        tierKind={drop.item.tierKind}
                                        className="h-3 w-3 shrink-0"
                                      />
                                      {drop.item.tierLabel}
                                    </span>
                                  )}

                                  <span
                                    className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
                                      PRIORITY_STYLES[drop.item.priority]
                                    }`}
                                  >
                                    {drop.item.priority}
                                  </span>
                                </div>

                                <div className="space-y-0.5 text-xs leading-relaxed">
                                  <div className="font-medium text-cyan-300/90">
                                    {drop.item.biomeOrBoss}
                                  </div>
                                  <p className="text-slate-300">{drop.item.why}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right: Jump Action */}
                          <div className="flex shrink-0 items-center justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                onSelectClassAndStage(
                                  drop.classId,
                                  drop.stageNumber,
                                )
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#2b365a] bg-[#0b0e18] px-3 py-1.5 font-display text-xs font-semibold text-slate-200 transition-all hover:border-amber-400/55 hover:bg-amber-500/12 hover:text-amber-200"
                            >
                              <span>
                                {drop.className} · Stage {drop.stageNumber}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Expand / Collapse Toggle when > 15 Matching Sources */}
            {rankedDungeons.length > TOP_DUNGEONS_LIMIT && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => setShowAllDungeons((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2b365a] bg-[#101421] px-5 py-2.5 font-display text-xs font-bold uppercase tracking-wider text-slate-200 shadow-md shadow-black/30 transition-all hover:border-amber-400/55 hover:bg-[#151c30] hover:text-amber-200"
                >
                  {showAllDungeons ? (
                    <>
                      <ChevronUp className="h-4 w-4 text-amber-400" />
                      <span>Show Top {TOP_DUNGEONS_LIMIT} Only</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-4 w-4 text-amber-400" />
                      <span>
                        Show All {rankedDungeons.length} Matching Sources
                      </span>
                    </>
                  )}
                </button>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
