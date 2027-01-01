import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Filter,
  MapPin,
  RotateCcw,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { DungeonLootEntry } from '../data/classes';
import { findDungeonByName, type SpawnTier } from '../data/dungeons';
import type { EquipmentSlot, PriorityTag } from '../types/rotmg';
import { compareSlots, PRIORITY_ORDER } from '../utils/gearSort';
import { LootBagIcon, SlotIcon } from './RotmgIcons';
import { ClassSprite, ItemSprite } from './RotmgSprites';
import { MultiClassFarmPlanner } from './MultiClassFarmPlanner';

export interface DungeonFinderViewProps {
  dungeonIndex: DungeonLootEntry[];
  initialQuery?: string;
  onSelectClassAndStage: (classId: string, stageNumber: number) => void;
}

type FinderMode = 'search' | 'planner';

const POPULAR_DUNGEONS: string[] = [
  'Spectral Penitentiary',
  'Haunted Cemetery',
  'Mad Lab',
  "Oryx's Sanctuary",
  'The Shatters',
  'Moonlight Village',
  'Commander Calbrik & Neo Wormholes',
  'Fungal Cavern',
  'The Nest',
  'Kogbold Steamworks',
  'Ancient Ruins',
  'Spider Den',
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

interface FilteredDungeonCard {
  dungeon: string;
  items: DungeonLootEntry['items'];
  uniqueClassCount: number;
}

export function DungeonFinderView({
  dungeonIndex,
  initialQuery,
  onSelectClassAndStage,
}: DungeonFinderViewProps) {
  const [mode, setMode] = useState<FinderMode>('search');
  const [query, setQuery] = useState<string>(initialQuery ?? '');
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'MUST HAVE'>('ALL');

  useEffect(() => {
    if (initialQuery !== undefined) {
      setQuery(initialQuery);
      if (initialQuery.trim() !== '') {
        setMode('search');
      }
    }
  }, [initialQuery]);

  const filteredDungeons: FilteredDungeonCard[] = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const tokens = normalized ? normalized.split(/\s+/).filter(Boolean) : [];

    const results: FilteredDungeonCard[] = [];

    for (const entry of dungeonIndex) {
      const priorityItems =
        priorityFilter === 'MUST HAVE'
          ? entry.items.filter((drop) => drop.item.priority === 'MUST HAVE')
          : entry.items;

      if (priorityItems.length === 0) continue;

      let matchedItems = priorityItems;

      if (tokens.length > 0) {
        const dungeonLower = entry.dungeon.toLowerCase();
        const dungeonMatchesAll = tokens.every((t) => dungeonLower.includes(t));

        if (!dungeonMatchesAll) {
          matchedItems = priorityItems.filter((drop) => {
            const haystack = [
              entry.dungeon,
              drop.className,
              drop.item.name,
              drop.item.biomeOrBoss,
              drop.item.slot,
              drop.item.tierKind,
              drop.item.tierLabel ?? '',
              drop.stageTitle,
            ]
              .join(' ')
              .toLowerCase();
            return tokens.every((t) => haystack.includes(t));
          });
        }
      }

      if (matchedItems.length === 0) continue;

      const sortedItems = [...matchedItems].sort(
        (a, b) =>
          compareSlots(a.item.slot, b.item.slot) ||
          (PRIORITY_ORDER[a.item.priority] ?? 99) - (PRIORITY_ORDER[b.item.priority] ?? 99) ||
          a.className.localeCompare(b.className) ||
          a.item.name.localeCompare(b.item.name),
      );

      const uniqueClasses = new Set<string>();

      for (const drop of sortedItems) {
        uniqueClasses.add(drop.classId);
      }

      results.push({
        dungeon: entry.dungeon,
        items: sortedItems,
        uniqueClassCount: uniqueClasses.size,
      });
    }

    return results.sort(
      (a, b) =>
        b.uniqueClassCount - a.uniqueClassCount ||
        b.items.length - a.items.length ||
        a.dungeon.localeCompare(b.dungeon),
    );
  }, [dungeonIndex, query, priorityFilter]);

  const totalDropsShown = useMemo(
    () => filteredDungeons.reduce((sum, d) => sum + d.items.length, 0),
    [filteredDungeons],
  );

  const handlePillClick = (dungeonName: string) => {
    setQuery((prev) =>
      prev.trim().toLowerCase() === dungeonName.toLowerCase() ? '' : dungeonName,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Search Controls */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#131829] via-[#101421] to-[#131829] px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                  <Compass className="h-5 w-5" />
                </div>
                <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                  Loot Finder — What Classes Need Drops Here?
                </h2>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">
                Loot Finder cross-references every dungeon, event boss, Realm Rework biome, Forge
                recipe, item, and class. Results rank automatically by how many classes want drops
                there.
              </p>
            </div>

            {/* Live Stats Counters */}
            <div className="flex flex-wrap items-center gap-2.5">
              {mode === 'search' ? (
                <>
                  <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                    <span className="font-bold text-cyan-300">{filteredDungeons.length}</span>{' '}
                    <span className="text-slate-400">Sources</span>
                  </div>
                  <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                    <span className="font-bold text-amber-300">{totalDropsShown}</span>{' '}
                    <span className="text-slate-400">Class Drops</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                    <span className="font-bold text-amber-300">19</span>{' '}
                    <span className="text-slate-400">Classes</span>
                  </div>
                  <div className="rounded-lg border border-[#242e4d] bg-[#090b12] px-3 py-1.5 font-mono-stat text-xs">
                    <span className="font-bold text-cyan-300">21</span>{' '}
                    <span className="text-slate-400">Realm Biomes</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Loot Finder view mode"
            className="mt-4 inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#242e4d] bg-[#090b12] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'search'}
              onClick={() => setMode('search')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-display text-xs font-bold tracking-wide transition-all sm:text-sm ${
                mode === 'search'
                  ? 'border border-cyan-400/45 bg-cyan-500/18 text-cyan-100 shadow-sm shadow-cyan-950/50'
                  : 'border border-transparent text-slate-400 hover:bg-[#141a2c] hover:text-slate-200'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>Search by Dungeon</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'planner'}
              onClick={() => setMode('planner')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 font-display text-xs font-bold tracking-wide transition-all sm:text-sm ${
                mode === 'planner'
                  ? 'border border-amber-400/50 bg-amber-500/18 text-amber-100 shadow-sm shadow-amber-950/50'
                  : 'border border-transparent text-slate-400 hover:bg-[#141a2c] hover:text-amber-200'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Multi-Class Farm Planner</span>
              <span className="hidden rounded border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider text-amber-200 sm:inline-flex">
                Optimizer
              </span>
            </button>
          </div>

          {mode === 'search' && (
            <>
              {/* Search Input + Priority Filter Toggle */}
              <div className="mt-4 flex flex-col gap-3 md:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search dungeon, boss, biome, item, or class..."
                    aria-label="Search dungeons, biomes, bosses, items, or classes"
                    className="w-full rounded-xl border border-[#253050] bg-[#090b12] py-2.5 pr-10 pl-10 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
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

                {/* Priority Toggle */}
                <div
                  role="group"
                  aria-label="Filter drops by priority"
                  className="inline-flex shrink-0 items-center rounded-xl border border-[#253050] bg-[#090b12] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setPriorityFilter('ALL')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                      priorityFilter === 'ALL'
                        ? 'bg-[#1c2540] text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <Filter className="h-3.5 w-3.5" />
                    <span>All</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPriorityFilter('MUST HAVE')}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                      priorityFilter === 'MUST HAVE'
                        ? 'bg-amber-500/20 text-amber-200 shadow-sm ring-1 ring-amber-400/45'
                        : 'text-slate-400 hover:text-amber-200'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>MUST HAVE Only</span>
                  </button>
                </div>
              </div>

              {/* Quick Popular Dungeon Pills */}
              <div className="mt-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                    Quick Filter · Popular Farms
                  </div>
                  <div className="rounded-md border border-[#232c47] bg-[#090b12] px-2 py-0.5 font-mono-stat text-[10px] font-medium text-slate-400">
                    Order: Weapon → Ability → Armor → Ring
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_DUNGEONS.map((dungeonName) => {
                    const isSelected = query.trim().toLowerCase() === dungeonName.toLowerCase();
                    return (
                      <button
                        key={dungeonName}
                        type="button"
                        onClick={() => handlePillClick(dungeonName)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-all ${
                          isSelected
                            ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-100 shadow-sm shadow-cyan-950/50'
                            : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:bg-[#151c2f] hover:text-slate-100'
                        }`}
                      >
                        {dungeonName}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {mode === 'planner' ? (
        <MultiClassFarmPlanner
          dungeonIndex={dungeonIndex}
          onSelectClassAndStage={onSelectClassAndStage}
        />
      ) : filteredDungeons.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#1f2740] bg-[#101421] px-6 py-14 text-center">
          <Compass className="h-10 w-10 text-slate-500" />
          <h3 className="mt-3 font-display text-lg font-bold text-slate-200">
            No matching dungeon drops found
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-400">
            Try clearing your search query or switching from{' '}
            <span className="text-amber-300">MUST HAVE Only</span> back to{' '}
            <span className="text-slate-200">All</span>.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setPriorityFilter('ALL');
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDungeons.map((entry) => {
            const meta = findDungeonByName(entry.dungeon);
            const uniqueBiomes = meta
              ? Array.from(
                  new Map(
                    meta.spawns.map((spawn) => [spawn.biome, spawn.biomeTier] as const),
                  ).entries(),
                )
              : [];
            const shownBiomes = uniqueBiomes.slice(0, 3);
            const extraBiomeCount = Math.max(0, uniqueBiomes.length - shownBiomes.length);

            return (
              <article
                key={entry.dungeon}
                className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-lg shadow-black/35"
              >
                {/* Dungeon Card Header */}
                <div className="flex flex-col gap-2.5 border-b border-[#1f2740] bg-[#131829]/85 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 items-center gap-3">
                    {meta ? (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12] p-0.5">
                        <img
                          src={meta.sprite}
                          alt={meta.name}
                          loading="lazy"
                          className="h-7 w-7 shrink-0 object-contain [image-rendering:pixelated]"
                        />
                      </div>
                    ) : (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#090b12]">
                        <MapPin className="h-4 w-4 shrink-0 text-amber-400" />
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <h3 className="font-display text-lg font-bold tracking-wide text-slate-100">
                        {entry.dungeon}
                      </h3>

                      {shownBiomes.length > 0 && (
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
                              title={uniqueBiomes.map(([name]) => name).join(', ')}
                              className="rounded border border-[#2a3456] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-400"
                            >
                              +{extraBiomeCount}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-amber-200">
                      <Users className="h-3 w-3" />
                      {entry.uniqueClassCount}{' '}
                      {entry.uniqueClassCount === 1 ? 'Class' : 'Classes'}
                    </span>
                    <span className="rounded-full border border-[#2a3456] bg-[#090b12] px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold text-slate-300">
                      {entry.items.length} {entry.items.length === 1 ? 'Drop' : 'Drops'}
                    </span>
                  </div>
                </div>

                {/* Matching Class Drop Rows */}
                <div className="divide-y divide-[#1a2136]">
                  {entry.items.map((drop, idx) => (
                    <div
                      key={`${entry.dungeon}-${drop.classId}-${drop.item.id}-${idx}`}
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
                                <SlotIcon slot={drop.item.slot} className="h-3 w-3 shrink-0" />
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
                          onClick={() => onSelectClassAndStage(drop.classId, drop.stageNumber)}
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
      )}
    </div>
  );
}
