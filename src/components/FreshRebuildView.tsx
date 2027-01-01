import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Hammer,
  MapPin,
  RotateCcw,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import type {
  ClassGuide,
  EquipmentSlot,
  GearItem,
  ItemTierKind,
  PriorityTag,
  StageId,
} from '../types/rotmg';
import { PRIORITY_ORDER, sortGearBySlot } from '../utils/gearSort';
import {
  findDungeonByName,
  type DungeonEntry,
  type SpawnTier,
} from '../data/dungeons';
import {
  lookupForgeRecipe,
  type ForgeCategory,
  type ForgeRecipe,
} from '../data/forgeRecipes';
import { LootBagIcon, SlotIcon } from './RotmgIcons';
import { ClassSprite, ItemSprite } from './RotmgSprites';

export interface FreshRebuildViewProps {
  classGuide: ClassGuide;
  onDungeonClick: (dungeonName: string) => void;
  onJumpToStage: (stageId: StageId) => void;
  onExitRebuild: () => void;
}

const STARTER_DUNGEON_NAMES = [
  'Spider Den',
  'Snake Pit',
  'Sprite World',
  'Ancient Ruins',
  'Magic Woods',
] as const;

const CORE_SLOTS: readonly EquipmentSlot[] = [
  'Weapon',
  'Ability',
  'Armor',
  'Ring',
];

const TIER_PILL_STYLES: Record<ItemTierKind, string> = {
  UT: 'border-purple-400/45 bg-purple-500/18 text-purple-200',
  ST: 'border-orange-400/55 bg-orange-500/20 text-orange-200',
  'Neo Alien': 'border-teal-400/50 bg-teal-500/18 text-teal-200',
  Forge: 'border-violet-400/50 bg-violet-500/20 text-amber-200',
  Tiered: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  Consumable: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
};

const TIER_LEFT_BORDER: Record<ItemTierKind, string> = {
  UT: 'border-l-purple-400',
  ST: 'border-l-orange-500',
  'Neo Alien': 'border-l-teal-400',
  Forge: 'border-l-violet-400',
  Tiered: 'border-l-sky-400',
  Consumable: 'border-l-blue-500',
};

const PRIORITY_BADGE_STYLES: Record<PriorityTag, string> = {
  'MUST HAVE':
    'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.16)]',
  GREAT: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300',
  SWAPOUT: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-300',
  BUDGET: 'border-indigo-400/45 bg-indigo-500/15 text-indigo-300',
  AVOID: 'border-rose-500/60 bg-rose-500/20 text-rose-200',
};

const BIOME_TIER_BADGE: Record<SpawnTier, string> = {
  Starter: 'border-emerald-400/40 bg-emerald-500/14 text-emerald-200',
  Adept: 'border-cyan-400/40 bg-cyan-500/14 text-cyan-200',
  Veteran: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
  'Chain / Sub-Dungeon': 'border-purple-400/45 bg-purple-500/15 text-purple-200',
  'Realm-Wide': 'border-teal-400/45 bg-teal-500/15 text-teal-200',
  'Event / Key': 'border-slate-500/40 bg-slate-500/15 text-slate-300',
};

const FORGE_CATEGORY_STYLES: Record<ForgeCategory, string> = {
  'Rarity Inheritance':
    'border-amber-400/55 bg-amber-500/20 text-amber-200',
  'Kogbold Upgrade':
    'border-orange-400/50 bg-orange-500/18 text-orange-200',
  'Early-Game UT':
    'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  'Mid-Late UT':
    'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
  'Neo Alien Forge':
    'border-teal-400/50 bg-teal-500/18 text-teal-200',
  'Exaltation UT':
    'border-purple-400/45 bg-purple-500/18 text-purple-200',
};

const SLOT_ICON_COLORS: Record<EquipmentSlot, string> = {
  Weapon: 'text-amber-300',
  Ability: 'text-purple-300',
  Armor: 'text-cyan-300',
  Ring: 'text-rose-300',
  Utility: 'text-slate-300',
};

interface Phase2GearEntry {
  item: GearItem;
  slot: EquipmentSlot;
  priority: PriorityTag;
  stageNumber: number;
}

interface ForgeRushCandidate {
  recipe: ForgeRecipe;
  item: GearItem;
  stageNumber: number;
  score: number;
}

const LOW_PRIORITY_STARTER_FORGE_KEYS = new Set([
  "spider's eye ring",
  'snake eye ring',
  'fairy ring',
  'snakeskin armor',
  'robe of the tlatoani',
  'spider shuriken',
  'staff of the crystal serpent',
  'poison fang dagger',
  'forbidden jungle',
]);

function formatDungeonItemChip(count: number, label: string): string {
  const coreMatch = label.match(/^core item from .+?\(([^)]+)\)$/i);
  if (coreMatch) {
    return `${count}× ${coreMatch[1]}`;
  }
  const cleaned = label
    .replace(/^item from\s+/i, '')
    .replace(/^core item from\s+/i, '');
  if (/^item from\s+/i.test(label)) {
    return `${count}× ${cleaned} UT`;
  }
  return `${count}× ${cleaned}`;
}

function formatShortBlueprintSource(source?: string): string {
  if (!source) return 'Required';
  const primary = source.split(/\s*\(/)[0].trim();
  if (primary.length <= 28) return primary;
  return `${primary.slice(0, 26).trim()}…`;
}

function getStatPotBadgeClass(pot: string): string {
  switch (pot.toUpperCase()) {
    case 'SPD':
      return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200';
    case 'DEX':
      return 'border-orange-400/40 bg-orange-500/15 text-orange-200';
    case 'DEF':
      return 'border-slate-400/45 bg-slate-500/20 text-slate-200';
    case 'ATT':
      return 'border-purple-400/40 bg-purple-500/15 text-purple-200';
    case 'WIS':
      return 'border-sky-400/40 bg-sky-500/15 text-sky-200';
    case 'VIT':
      return 'border-rose-400/40 bg-rose-500/15 text-rose-200';
    default:
      return 'border-amber-400/40 bg-amber-500/15 text-amber-200';
  }
}

function scoreForgeCandidate(
  recipe: ForgeRecipe,
  item: GearItem,
  stageNumber: number,
): number {
  let score = 0;

  // 1. Category base priority (Rarity Inheritance & Kogbold > Early/Mid UTs > Neo/Exalt fallbacks)
  switch (recipe.category) {
    case 'Rarity Inheritance':
      score += 1050;
      break;
    case 'Kogbold Upgrade':
      score += 880;
      break;
    case 'Early-Game UT':
      score += LOW_PRIORITY_STARTER_FORGE_KEYS.has(recipe.key) ? 310 : 660;
      break;
    case 'Mid-Late UT':
      score += 630;
      break;
    case 'Neo Alien Forge':
      score += recipe.inheritsRarity && recipe.forgefire <= 700 ? 500 : 420;
      break;
    case 'Exaltation UT':
      score += 290;
      break;
  }

  // Demote event shard turn-ins slightly so true dungeon/ore UT crafts surface first
  const isAoOShardTurnIn = recipe.requiredItems.some((req) =>
    /agents of oryx shard/i.test(req.name),
  );
  if (isAoOShardTurnIn) {
    score -= 150;
  }

  // 2. Stage relevance (strongly prefer Stages 2-5 over Stage 1 trivial drops or Stage 6 uber endgame)
  if (stageNumber >= 2 && stageNumber <= 4) {
    score += 130;
  } else if (stageNumber === 5) {
    score += 75;
  } else if (stageNumber === 6) {
    score += 15;
  } else {
    score -= 260;
  }

  // 3. Class-guide priority & explicit Forge upgrade metadata
  if (item.priority === 'MUST HAVE') score += 170;
  else if (item.priority === 'GREAT') score += 95;
  else if (item.priority === 'SWAPOUT') score += 35;
  else if (item.priority === 'BUDGET') score += 20;

  if (item.isForgeUpgrade) score += 85;
  if (recipe.inheritsRarity) score += 70;

  // 4. Rebuild accessibility (No BP, low Forgefire, no Mythical ore wall)
  if (!recipe.blueprintRequired) score += 45;
  if (recipe.forgefire <= 500) score += 50;
  else if (recipe.forgefire <= 700) score += 25;
  if (!recipe.materials.mythical) score += 45;

  return score;
}

export function FreshRebuildView({
  classGuide,
  onDungeonClick,
  onJumpToStage,
  onExitRebuild,
}: FreshRebuildViewProps) {
  const stage1 = useMemo(
    () =>
      classGuide.stages.find(
        (s) => s.id === 'starter' || s.stageNumber === 1,
      ),
    [classGuide.stages],
  );
  const stage2 = useMemo(
    () =>
      classGuide.stages.find((s) => s.stageNumber === 2 || s.id === 'early'),
    [classGuide.stages],
  );
  const stage3 = useMemo(
    () =>
      classGuide.stages.find(
        (s) => s.stageNumber === 3 || s.id === 'early-mid',
      ),
    [classGuide.stages],
  );
  const stage4 = useMemo(
    () => classGuide.stages.find((s) => s.stageNumber === 4 || s.id === 'mid'),
    [classGuide.stages],
  );
  const stage5 = useMemo(
    () => classGuide.stages.find((s) => s.stageNumber === 5 || s.id === 'late'),
    [classGuide.stages],
  );

  // Survival staple dungeon references for portal sprites
  const snakePitDungeon = useMemo(() => findDungeonByName('Snake Pit'), []);
  const manorDungeon = useMemo(
    () => findDungeonByName('Manor of the Immortals'),
    [],
  );

  // Phase 1: Stage 1 non-AVOID items sorted Weapon -> Ability -> Armor -> Ring -> Utility
  const phase1Items = useMemo(() => {
    const raw = (stage1?.items ?? []).filter(
      (item) => item.priority !== 'AVOID',
    );
    return sortGearBySlot(raw);
  }, [stage1]);

  // Phase 1: First 5-Min Starter Dungeons
  const starterDungeons = useMemo<DungeonEntry[]>(() => {
    return STARTER_DUNGEON_NAMES.map((name) => findDungeonByName(name)).filter(
      (d): d is DungeonEntry => d !== undefined,
    );
  }, []);

  // Phase 2: Top MUST HAVE / GREAT + worthwhile early/mid ST pieces from Stage 2 & 3, max 8, sorted by slot
  const phase2Entries = useMemo<Phase2GearEntry[]>(() => {
    const combined: Phase2GearEntry[] = [];
    const byName = new Map<string, Phase2GearEntry>();

    const ingest = (items: GearItem[], stageNumber: number) => {
      for (const item of items) {
        if (item.priority === 'AVOID') continue;
        const normKey = item.name.trim().toLowerCase();
        const existing = byName.get(normKey);
        if (!existing) {
          const entry: Phase2GearEntry = {
            item,
            slot: item.slot,
            priority: item.priority,
            stageNumber,
          };
          byName.set(normKey, entry);
          combined.push(entry);
        } else if (
          (PRIORITY_ORDER[item.priority] ?? 99) <
          (PRIORITY_ORDER[existing.priority] ?? 99)
        ) {
          existing.item = item;
          existing.priority = item.priority;
          existing.stageNumber = stageNumber;
        }
      }
    };

    if (stage2) ingest(stage2.items, stage2.stageNumber);
    if (stage3) ingest(stage3.items, stage3.stageNumber);

    // Primary pool: MUST HAVE, GREAT, and worthwhile ST pieces (non-AVOID)
    const primaryPool = combined.filter(
      (e) =>
        e.priority === 'MUST HAVE' ||
        e.priority === 'GREAT' ||
        e.item.tierKind === 'ST',
    );
    const pool = primaryPool.length >= 4 ? primaryPool : combined;

    const rankCompare = (a: Phase2GearEntry, b: Phase2GearEntry) => {
      const pDiff =
        (PRIORITY_ORDER[a.priority] ?? 99) -
        (PRIORITY_ORDER[b.priority] ?? 99);
      if (pDiff !== 0) return pDiff;
      // Within equal priority, highlight early/mid ST synergy slightly, then earlier stage
      const aSt = a.item.tierKind === 'ST' ? 0 : 1;
      const bSt = b.item.tierKind === 'ST' ? 0 : 1;
      if (aSt !== bSt) return aSt - bSt;
      return a.stageNumber - b.stageNumber;
    };

    const chosen: Phase2GearEntry[] = [];
    const chosenIds = new Set<string>();

    const pick = (entry: Phase2GearEntry) => {
      if (chosen.length >= 8 || chosenIds.has(entry.item.id)) return;
      chosenIds.add(entry.item.id);
      chosen.push(entry);
    };

    // Pass 1: Guarantee coverage across Weapon, Ability, Armor, Ring first
    for (const slot of CORE_SLOTS) {
      const slotCandidates = pool
        .filter((e) => e.slot === slot && !chosenIds.has(e.item.id))
        .sort(rankCompare);
      if (slotCandidates[0]) pick(slotCandidates[0]);
    }

    // Pass 2: Include remaining MUST HAVE upgrades before GREAT/ST fill
    const remainingMustHaves = pool
      .filter((e) => e.priority === 'MUST HAVE' && !chosenIds.has(e.item.id))
      .sort((a, b) => a.stageNumber - b.stageNumber);
    for (const entry of remainingMustHaves) {
      if (chosen.length >= 8) break;
      pick(entry);
    }

    // Pass 3: Fill up to 8 with best remaining GREAT + ST items
    const remaining = pool
      .filter((e) => !chosenIds.has(e.item.id))
      .sort(rankCompare);
    for (const entry of remaining) {
      if (chosen.length >= 8) break;
      pick(entry);
    }

    // Strictly sort Weapon -> Ability -> Armor -> Ring -> Utility
    return sortGearBySlot(chosen);
  }, [stage2, stage3]);

  // Phase 3: Top 6 priority Forge crafts scanned across all non-AVOID class items
  const forgeTargets = useMemo<ForgeRushCandidate[]>(() => {
    const byRecipeKey = new Map<string, ForgeRushCandidate>();

    for (const stage of classGuide.stages) {
      for (const item of stage.items) {
        if (item.priority === 'AVOID') continue;
        const recipe = lookupForgeRecipe(item.name);
        if (!recipe) continue;

        const score = scoreForgeCandidate(recipe, item, stage.stageNumber);
        const existing = byRecipeKey.get(recipe.key);
        if (!existing || score > existing.score) {
          byRecipeKey.set(recipe.key, {
            recipe,
            item,
            stageNumber: stage.stageNumber,
            score,
          });
        }
      }
    }

    return Array.from(byRecipeKey.values())
      .sort((a, b) => b.score - a.score || a.recipe.forgefire - b.recipe.forgefire)
      .slice(0, 6);
  }, [classGuide.stages]);

  const subVerdict = classGuide.subWeaponVerdict;
  const verdictVisual =
    subVerdict.verdict === 'RECOMMENDED'
      ? {
          box: 'border-emerald-400/35 bg-emerald-500/[0.08]',
          badge: 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200',
          iconColor: 'text-emerald-300',
          Icon: CheckCircle2,
        }
      : subVerdict.verdict === 'AVOID'
        ? {
            box: 'border-rose-500/40 bg-rose-500/[0.09]',
            badge: 'border-rose-400/55 bg-rose-500/20 text-rose-200',
            iconColor: 'text-rose-300',
            Icon: AlertTriangle,
          }
        : {
            box: 'border-amber-400/35 bg-amber-500/[0.08]',
            badge: 'border-amber-400/55 bg-amber-500/20 text-amber-200',
            iconColor: 'text-amber-300',
            Icon: Compass,
          };
  const VerdictIcon = verdictVisual.Icon;

  const stage4Id: StageId = stage4?.id ?? 'mid';
  const stage5Id: StageId = stage5?.id ?? 'late';

  return (
    <div className="space-y-6">
      {/* =====================================================================
          TOP REBUILD BANNER + PERMADEATH SURVIVAL STAPLES
      ===================================================================== */}
      <section className="relative overflow-hidden rounded-2xl border border-rose-500/40 bg-gradient-to-br from-[#19101c] via-[#111524] to-[#13121f] shadow-xl shadow-black/45">
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-400" />

        <div className="p-5 sm:p-6 space-y-5">
          {/* Header Row */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-rose-400/45 bg-[#0a0c15] p-1.5 shadow-[0_0_24px_rgba(244,63,94,0.22)]">
                <ClassSprite
                  classId={classGuide.id}
                  alt={classGuide.name}
                  className="h-10 w-10"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-rose-400/50 bg-rose-500/20 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-rose-200">
                    <RotateCcw className="h-3 w-3" />
                    Permadeath Recovery Mode
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    <Clock className="h-3 w-3" />
                    4 Phases · 30 Min
                  </span>
                </div>

                <h2 className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl">
                  Just Died on {classGuide.name}? — 30-Min Zero-to-6/8 Rebuild
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-3xl">
                  Fastest permadeath recovery loop: starter survival consumables &rarr; 6/8 pots
                  &amp; early power spikes &rarr; cheapest Forge upgrades &rarr; safe Exalt
                  re-entry.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onExitRebuild}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-[#2c385c] bg-[#0c101d] px-3.5 py-2 font-display text-xs font-bold tracking-wide text-slate-200 transition-all hover:border-amber-400/60 hover:bg-amber-500/12 hover:text-amber-100"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to 6-Stage Guide</span>
            </button>
          </div>

          {/* Permadeath Survival Staples Pill Strip */}
          <div className="rounded-xl border border-[#252d49] bg-[#0b0e19]/90 p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-amber-300">
                <Zap className="h-3.5 w-3.5 text-amber-400" />
                Permadeath Survival Staples (Click to open Loot Finder)
              </span>
              <span className="font-mono-stat text-[10px] text-slate-400">
                Stock immediately at Lv. 1–20
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
              {/* 1. Healing Ichor */}
              <button
                type="button"
                onClick={() => onDungeonClick('Spider Den')}
                className="group flex items-center gap-2.5 rounded-lg border border-blue-400/30 bg-[#101629] px-3 py-2 text-left transition-all hover:border-blue-300/65 hover:bg-blue-500/12"
              >
                <ItemSprite
                  itemName="Healing Ichor"
                  slot="Utility"
                  tierKind="Consumable"
                  size="xs"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-display text-xs font-bold text-blue-100 group-hover:text-white">
                      Healing Ichor
                    </span>
                    <Search className="h-3 w-3 shrink-0 text-blue-300/70 group-hover:text-blue-200" />
                  </div>
                  <p className="truncate text-[11px] text-slate-400">
                    <span className="font-semibold text-emerald-300">Spider Den</span> · Mid
                    Plains / Nature Ruins
                  </p>
                </div>
              </button>

              {/* 2. Snake Oil */}
              <button
                type="button"
                onClick={() => onDungeonClick('Snake Pit')}
                className="group flex items-center gap-2.5 rounded-lg border border-emerald-400/30 bg-[#101926] px-3 py-2 text-left transition-all hover:border-emerald-300/65 hover:bg-emerald-500/12"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-emerald-400/35 bg-[#090d16] p-0.5">
                  {snakePitDungeon ? (
                    <img
                      src={snakePitDungeon.sprite}
                      alt="Snake Pit"
                      loading="lazy"
                      className="h-5 w-5 object-contain [image-rendering:pixelated]"
                    />
                  ) : (
                    <SlotIcon slot="Utility" className="h-4 w-4 text-emerald-300" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-display text-xs font-bold text-emerald-100 group-hover:text-white">
                      Snake Oil
                    </span>
                    <Search className="h-3 w-3 shrink-0 text-emerald-300/70 group-hover:text-emerald-200" />
                  </div>
                  <p className="truncate text-[11px] text-slate-400">
                    <span className="font-semibold text-emerald-300">Snake Pit</span> · High
                    Forest / Abandoned City
                  </p>
                </div>
              </button>

              {/* 3. Holy Water */}
              <button
                type="button"
                onClick={() => onDungeonClick('Manor of the Immortals')}
                className="group flex items-center gap-2.5 rounded-lg border border-cyan-400/30 bg-[#101729] px-3 py-2 text-left transition-all hover:border-cyan-300/65 hover:bg-cyan-500/12"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-cyan-400/35 bg-[#090d16] p-0.5">
                  {manorDungeon ? (
                    <img
                      src={manorDungeon.sprite}
                      alt="Manor of the Immortals"
                      loading="lazy"
                      className="h-5 w-5 object-contain [image-rendering:pixelated]"
                    />
                  ) : (
                    <SlotIcon slot="Utility" className="h-4 w-4 text-cyan-300" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-display text-xs font-bold text-cyan-100 group-hover:text-white">
                      Holy Water
                    </span>
                    <Search className="h-3 w-3 shrink-0 text-cyan-300/70 group-hover:text-cyan-200" />
                  </div>
                  <p className="truncate text-[11px] text-slate-400">
                    <span className="font-semibold text-cyan-300">Manor</span> · Dead Church ·
                    cures Sick/Quiet/Confuse
                  </p>
                </div>
              </button>

              {/* 4. 4-Slot Loot Swap Set */}
              <button
                type="button"
                onClick={() => onDungeonClick('Loot Swap')}
                className="group flex items-center gap-2.5 rounded-lg border border-amber-400/35 bg-[#171524] px-3 py-2 text-left transition-all hover:border-amber-300/70 hover:bg-amber-500/12"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-amber-400/40 bg-amber-500/15 text-amber-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate font-display text-xs font-bold text-amber-100 group-hover:text-white">
                      4-Slot Loot Swap Set
                    </span>
                    <Search className="h-3 w-3 shrink-0 text-amber-300/70 group-hover:text-amber-200" />
                  </div>
                  <p className="truncate text-[11px] text-slate-400">
                    Cheap 3–4 slot drops · <span className="text-amber-200">Loot Bonus IV</span> +
                    Lucky Streak
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHASE 1 (MIN 0-5) · STARTER KIT & FIRST DUNGEON LOOP
      ===================================================================== */}
      <section className="rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-lg shadow-black/30 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c233b] pb-3.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                Phase 1
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#2a3454] bg-[#0b0f1b] px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                <Clock className="h-3 w-3 text-emerald-400" />
                Min 0–5
              </span>
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                Starter Kit &amp; First Dungeon Loop
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Grab safe Lv. 20 basics for {classGuide.name}, stock consumables, and chain the 5
              fastest Starter dungeons to kickstart SPD &amp; DEX maxing.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232c48] bg-[#0b0f1b] px-2.5 py-1 font-mono-stat text-[10px] font-medium text-slate-300">
            <ArrowUpDown className="h-3 w-3 text-emerald-400" />
            Weapon &rarr; Ability &rarr; Armor &rarr; Ring &rarr; Utility
          </span>
        </div>

        {/* Starter Kit Items (Stage 1 non-AVOID) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-slate-300">
              {classGuide.name} Lv. 1–20 Starter Kit ({phase1Items.length} picks)
            </h4>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {phase1Items.map((item) => (
              <CompactRebuildGearCard
                key={item.id}
                item={item}
                onDungeonClick={onDungeonClick}
              />
            ))}
          </div>

          {stage1?.keyTip && (
            <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/[0.07] px-3.5 py-2.5 text-xs leading-relaxed text-emerald-100/95">
              <span className="font-display mr-2 font-bold uppercase tracking-wider text-emerald-300">
                Starter Tip:
              </span>
              {stage1.keyTip}
            </div>
          )}
        </div>

        {/* First 5-Min Starter Dungeons */}
        <div className="space-y-2.5 border-t border-[#1c233b] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
              First 5-Min Starter Dungeons
            </h4>
            <span className="font-mono-stat text-[10px] text-slate-400">
              Click any portal to view its class loot in Loot Finder
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {starterDungeons.map((dungeon) => {
              const primarySpawn = dungeon.spawns[0];
              const starterAltSpawn =
                primarySpawn && primarySpawn.biomeTier !== 'Starter'
                  ? dungeon.spawns.find((s) => s.biomeTier === 'Starter')
                  : undefined;
              const isAllSixPots = (dungeon.statPots?.length ?? 0) >= 6;

              return (
                <button
                  key={dungeon.id}
                  type="button"
                  onClick={() => onDungeonClick(dungeon.lootFinderQuery)}
                  className="group flex flex-col justify-between gap-2.5 rounded-xl border border-[#222c4a] bg-[#0b0f1b] p-3 text-left transition-all hover:border-emerald-400/55 hover:bg-[#11182c]"
                >
                  <div className="space-y-2">
                    <div className="flex items-start gap-2.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2a3558] bg-[#070910] p-1">
                        <img
                          src={dungeon.sprite}
                          alt={dungeon.name}
                          loading="lazy"
                          className="h-7 w-7 object-contain [image-rendering:pixelated] transition-transform duration-150 group-hover:scale-110"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-display truncate text-sm font-bold text-slate-100 group-hover:text-white">
                          {dungeon.name}
                        </p>
                        {dungeon.difficulty !== null && (
                          <span className="font-mono-stat text-[10px] text-slate-400">
                            Diff {dungeon.difficulty}/10
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stat Pots */}
                    <div className="flex flex-wrap items-center gap-1">
                      {isAllSixPots ? (
                        <span className="rounded border border-amber-400/45 bg-amber-500/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-amber-200">
                          All 6 Rainbow Pots
                        </span>
                      ) : dungeon.statPots && dungeon.statPots.length > 0 ? (
                        dungeon.statPots.map((pot) => (
                          <span
                            key={pot}
                            className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${getStatPotBadgeClass(pot)}`}
                          >
                            {pot} Pot
                          </span>
                        ))
                      ) : (
                        <span className="rounded border border-blue-400/40 bg-blue-500/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-blue-200">
                          Ichors (+150 HP)
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Top Realm Biome Badge */}
                  {primarySpawn && (
                    <div className="space-y-1 border-t border-[#1b2238] pt-2">
                      <div className="flex flex-wrap items-center gap-1">
                        <span
                          className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${BIOME_TIER_BADGE[primarySpawn.biomeTier]}`}
                        >
                          <MapPin className="h-2.5 w-2.5 shrink-0" />
                          {primarySpawn.biome}
                        </span>
                      </div>
                      {starterAltSpawn && (
                        <p className="truncate text-[10px] text-slate-400">
                          Safe Starter: {starterAltSpawn.biome}
                        </p>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PHASE 2 (MIN 5-15) · FASTEST 6/8 & EARLY POWER SPIKES
      ===================================================================== */}
      <section className="rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-lg shadow-black/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1c233b] pb-3.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-amber-400/55 bg-amber-500/20 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-amber-200">
                Phase 2
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#2a3454] bg-[#0b0f1b] px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                <Clock className="h-3 w-3 text-amber-400" />
                Min 5–15
              </span>
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                Fastest 6/8 &amp; Early Power Spikes (Early &rarr; Mid)
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Top MUST HAVE, GREAT, and high-value early/mid ST upgrades from Stages 2 &amp; 3 for{' '}
              {classGuide.name} — hover any item sprite for exact stats &amp; procs.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232c48] bg-[#0b0f1b] px-2.5 py-1 font-mono-stat text-[10px] font-medium text-slate-300">
            <ArrowUpDown className="h-3 w-3 text-amber-400" />
            Weapon &rarr; Ability &rarr; Armor &rarr; Ring &rarr; Utility
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {phase2Entries.map((entry) => (
            <CompactRebuildGearCard
              key={entry.item.id}
              item={entry.item}
              stageBadge={`S${entry.stageNumber}`}
              onDungeonClick={onDungeonClick}
            />
          ))}
        </div>

        {/* Stage 2 & Stage 3 Pro Tips */}
        {(stage2?.keyTip || stage3?.keyTip) && (
          <div className="grid grid-cols-1 gap-2.5 pt-1 lg:grid-cols-2">
            {stage2?.keyTip && (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-3 text-xs leading-relaxed text-amber-100/95">
                <span className="font-display mr-2 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="h-3 w-3" />
                  Stage 2 Pro Tip:
                </span>
                {stage2.keyTip}
              </div>
            )}
            {stage3?.keyTip && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/[0.07] px-3.5 py-3 text-xs leading-relaxed text-cyan-100/95">
                <span className="font-display mr-2 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-cyan-300">
                  <Sparkles className="h-3 w-3" />
                  Stage 3 Pro Tip:
                </span>
                {stage3.keyTip}
              </div>
            )}
          </div>
        )}
      </section>

      {/* =====================================================================
          PHASE 3 (MIN 15-30) · PRIORITY FORGE CRAFTS TO RUSH FIRST
      ===================================================================== */}
      <section className="rounded-2xl border border-[#282348] bg-[#101421] p-5 shadow-lg shadow-black/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f2442] pb-3.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-violet-400/55 bg-violet-500/20 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-violet-200">
                Phase 3
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#2a3454] bg-[#0b0f1b] px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                <Clock className="h-3 w-3 text-violet-400" />
                Min 15–30
              </span>
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                Priority Forge Crafts to Rush First
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              Highest-value Forge crafts for {classGuide.name}: Rarity-Inheritance &amp; Kogbold
              upgrades first, then low-cost Early/Mid UTs that bypass dry RNG.
            </p>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/12 px-2.5 py-1 font-mono-stat text-[10px] font-bold text-violet-200">
            <Hammer className="h-3 w-3 text-violet-300" />
            Top {forgeTargets.length} Forge Rush Picks
          </span>
        </div>

        {forgeTargets.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#2a3354] bg-[#0b0f1b] p-6 text-center text-xs text-slate-400">
            No Forge recipes matched for {classGuide.name}.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
            {forgeTargets.map((entry, idx) => {
              const { recipe, item, stageNumber } = entry;
              const shortBp = formatShortBlueprintSource(recipe.blueprintSource);

              return (
                <article
                  key={recipe.key}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${
                    recipe.inheritsRarity
                      ? 'border-amber-400/45 bg-gradient-to-br from-[#191521] via-[#111422] to-[#0d101c] hover:border-amber-300/75'
                      : 'border-[#232b49] bg-[#0c101d] hover:border-violet-400/50'
                  }`}
                >
                  <div className="space-y-3">
                    {/* Top Meta Row: Rank + Category + Forgefire */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-stat inline-flex items-center rounded border border-[#2f3a60] bg-[#090c15] px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                          #{idx + 1}
                        </span>
                        <span
                          className={`font-mono-stat inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${FORGE_CATEGORY_STYLES[recipe.category]}`}
                        >
                          {recipe.category}
                        </span>
                      </div>

                      <span className="font-mono-stat inline-flex items-center gap-1 rounded-md border border-orange-400/45 bg-orange-500/15 px-2 py-0.5 text-[11px] font-bold text-orange-200">
                        <Flame className="h-3 w-3 text-orange-400" />
                        {recipe.forgefire} FF
                      </span>
                    </div>

                    {/* Sprite + Item Name + Stage/Blueprint Row */}
                    <div className="flex items-start gap-3">
                      <ItemSprite
                        itemName={recipe.name}
                        slot={recipe.slot ?? item.slot}
                        tierKind={item.tierKind}
                        size="sm"
                      />

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-display truncate text-sm font-bold text-white">
                            {recipe.name}
                          </h4>
                          <span className="font-mono-stat shrink-0 rounded border border-[#253050] bg-[#090c15] px-1.5 py-0.5 text-[9px] font-semibold text-slate-400">
                            S{stageNumber}
                          </span>
                        </div>

                        {/* Blueprint Status Pill */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          {recipe.blueprintRequired ? (
                            <span
                              title={
                                recipe.blueprintSource
                                  ? `Blueprint Source: ${recipe.blueprintSource}`
                                  : 'Blueprint required'
                              }
                              className="inline-flex max-w-full items-center gap-1 rounded border border-purple-400/40 bg-purple-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-purple-200"
                            >
                              <ScrollText className="h-2.5 w-2.5 shrink-0 text-purple-300" />
                              <span className="truncate">BP: {shortBp}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-200">
                              <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
                              No BP
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Rarity Inheritance Amber Warning Badge */}
                    {recipe.inheritsRarity && (
                      <div className="rounded-lg border border-amber-400/50 bg-amber-500/14 px-2.5 py-2 space-y-1">
                        <div className="flex items-center gap-1.5 font-mono-stat text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>INHERITS RARITY &amp; SLOTS</span>
                        </div>
                        {recipe.inheritanceNote && (
                          <p className="text-[11px] leading-snug text-amber-100/90">
                            {recipe.inheritanceNote}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Ore & Required Base / Dungeon Item Chips */}
                    <div className="flex flex-wrap gap-1.5">
                      {recipe.materials.common !== undefined && (
                        <span className="font-mono-stat rounded border border-slate-400/40 bg-slate-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                          {recipe.materials.common} Common Ore
                        </span>
                      )}
                      {recipe.materials.rare !== undefined && (
                        <span className="font-mono-stat rounded border border-sky-400/45 bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-200">
                          {recipe.materials.rare} Rare Ore
                        </span>
                      )}
                      {recipe.materials.legendary !== undefined && (
                        <span className="font-mono-stat rounded border border-amber-400/45 bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-200">
                          {recipe.materials.legendary} Legendary Ore
                        </span>
                      )}
                      {recipe.materials.mythical !== undefined && (
                        <span className="font-mono-stat rounded border border-rose-400/50 bg-rose-500/18 px-1.5 py-0.5 text-[10px] font-semibold text-rose-200">
                          {recipe.materials.mythical} Mythical Ore
                        </span>
                      )}

                      {recipe.requiredItems.map((req) => (
                        <span
                          key={req.name}
                          className="rounded border border-violet-400/40 bg-violet-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-violet-100"
                        >
                          {req.count}× {req.name}
                        </span>
                      ))}

                      {recipe.dungeonItems.map((di, i) => (
                        <span
                          key={`${di.label}-${i}`}
                          title={`${di.count}× ${di.label}`}
                          className="rounded border border-cyan-400/35 bg-cyan-500/12 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-200"
                        >
                          {formatDungeonItemChip(di.count, di.label)}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer: Farm Source Jump */}
                  <div className="flex items-center justify-between gap-2 border-t border-[#1b2238] pt-2.5">
                    <button
                      type="button"
                      onClick={() => onDungeonClick(item.dungeon)}
                      className="group/src inline-flex max-w-full items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-white"
                    >
                      <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
                      <span className="truncate">{item.dungeon}</span>
                      <Search className="h-2.5 w-2.5 shrink-0 text-cyan-400/70 group-hover/src:scale-110" />
                    </button>

                    <span className="font-mono-stat shrink-0 text-[10px] font-bold text-slate-400">
                      {item.priority}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* =====================================================================
          PHASE 4 (MIN 30+) · SAFE EXALT-ENTRY CHECKPOINT
      ===================================================================== */}
      <section className="relative overflow-hidden rounded-2xl border border-emerald-400/40 bg-gradient-to-br from-[#0d1c1e] via-[#0f1726] to-[#0d1424] shadow-xl shadow-black/35">
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-400" />

        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/55 bg-emerald-500/20 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                Phase 4
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-cyan-200">
                <Clock className="h-3 w-3" />
                Min 30+
              </span>
              <h3 className="font-display text-lg font-bold tracking-wide text-white">
                Safe Exalt-Entry Checkpoint
              </h3>
            </div>

            <span className="font-mono-stat rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-200">
              {classGuide.name} Ready Check
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
            {/* Budget / Exalt-Ready Checkpoint */}
            <div className="rounded-xl border border-emerald-400/35 bg-[#091219]/90 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Exalt-Ready Budget Checkpoint</span>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
                {classGuide.budgetCheckpoint}
              </p>
            </div>

            {/* Sub-Weapon Verdict Reminder */}
            <div className={`rounded-xl border p-4 space-y-1.5 ${verdictVisual.box}`}>
              <div className="flex flex-wrap items-center gap-2">
                <VerdictIcon className={`h-4 w-4 shrink-0 ${verdictVisual.iconColor}`} />
                <span className="font-display text-xs font-bold uppercase tracking-[0.12em] text-slate-200">
                  Sub-Weapon Rebuild Rule:
                </span>
                <span
                  className={`inline-flex items-center rounded border px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-wider ${verdictVisual.badge}`}
                >
                  {subVerdict.subWeaponName}: {subVerdict.verdict}
                </span>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-slate-200">
                {subVerdict.explanation}
              </p>
            </div>
          </div>

          {/* Quick Stage Jump Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-cyan-500/20 pt-4">
            <p className="text-xs text-cyan-100/80">
              Hit your 6/8 checkpoint? Jump straight into the full progression guide:
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onJumpToStage(stage4Id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-cyan-500/18 px-3.5 py-2 font-display text-xs font-bold text-cyan-100 transition-all hover:border-cyan-300 hover:bg-cyan-500/28 hover:text-white"
              >
                <span>Stage 4: Mid-Late</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onJumpToStage(stage5Id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/18 px-3.5 py-2 font-display text-xs font-bold text-emerald-100 transition-all hover:border-emerald-300 hover:bg-emerald-500/28 hover:text-white"
              >
                <span>Stage 5: Late</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onJumpToStage('endgame')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/55 bg-purple-500/20 px-3.5 py-2 font-display text-xs font-bold text-purple-100 transition-all hover:border-purple-300 hover:bg-purple-500/30 hover:text-white"
              >
                <Trophy className="h-3.5 w-3.5 text-amber-300" />
                <span>Stage 6: Endgame BiS</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface CompactRebuildGearCardProps {
  item: GearItem;
  stageBadge?: string;
  onDungeonClick: (dungeonName: string) => void;
}

function CompactRebuildGearCard({
  item,
  stageBadge,
  onDungeonClick,
}: CompactRebuildGearCardProps) {
  const displayTier = item.tierLabel ?? item.tierKind;

  return (
    <article
      className={`flex flex-col justify-between gap-2.5 rounded-xl border border-[#202945] border-l-4 ${TIER_LEFT_BORDER[item.tierKind]} bg-[#0c101d] p-3.5 transition-colors hover:border-[#324068]`}
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-start gap-2.5">
            <ItemSprite
              itemName={item.name}
              slot={item.slot}
              tierKind={item.tierKind}
              size="sm"
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1">
                <span className="inline-flex items-center gap-1 rounded border border-[#253050] bg-[#090c15] px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                  <SlotIcon
                    slot={item.slot}
                    className={`h-2.5 w-2.5 ${SLOT_ICON_COLORS[item.slot]}`}
                  />
                  {item.slot}
                </span>

                <span
                  className={`font-mono-stat inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase ${TIER_PILL_STYLES[item.tierKind]}`}
                >
                  <LootBagIcon tierKind={item.tierKind} className="h-2.5 w-2.5 shrink-0" />
                  {displayTier}
                </span>

                {stageBadge && (
                  <span className="font-mono-stat rounded border border-[#253050] bg-[#090c15] px-1.5 py-0.5 text-[9px] font-bold text-slate-400">
                    {stageBadge}
                  </span>
                )}
              </div>

              <h4 className="font-display mt-1 text-sm leading-snug font-bold text-white">
                {item.name}
              </h4>
            </div>
          </div>

          <span
            className={`inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${PRIORITY_BADGE_STYLES[item.priority]}`}
          >
            {item.priority}
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-300">{item.why}</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1a2237] pt-2">
        <button
          type="button"
          onClick={() => onDungeonClick(item.dungeon)}
          title={`Open ${item.dungeon} in Loot Finder`}
          className="group/dungeon inline-flex max-w-full items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-white"
        >
          <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
          <span className="truncate">{item.dungeon}</span>
          <Search className="h-2.5 w-2.5 shrink-0 text-cyan-400/70 transition-transform group-hover/dungeon:scale-110" />
        </button>

        {item.enchantTip && (
          <span
            title={item.enchantTip}
            className="inline-flex max-w-full items-center gap-1 truncate rounded border border-amber-400/25 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-200"
          >
            <Sparkles className="h-2.5 w-2.5 shrink-0 text-amber-300" />
            <span className="truncate">{item.enchantTip}</span>
          </span>
        )}
      </div>
    </article>
  );
}
