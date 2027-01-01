import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Ban,
  CheckCircle2,
  Coins,
  Flame,
  Hammer,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { lookupForgeRecipe, type ForgeRecipe } from '../data/forgeRecipes';
import type { GearItem, ItemTierKind, PriorityTag } from '../types/rotmg';
import { LootBagIcon, SlotIcon } from './RotmgIcons';
import { ItemSprite } from './RotmgSprites';
import { EnchantTipPills } from './EnchantTarotTooltip';

function formatGearCardDungeonItem(di: { count: number; label: string }): string {
  const coreWithNamed = di.label.match(/^core item from .+\(([^)]+)\)\s*$/i);
  if (coreWithNamed) {
    return `${di.count}× ${coreWithNamed[1]}`;
  }
  const coreFrom = di.label.match(/^core item from (.+)$/i);
  if (coreFrom) {
    return `${di.count}× ${coreFrom[1]} ${di.count === 1 ? 'core' : 'cores'}`;
  }
  const itemFrom = di.label.match(/^item from (.+)$/i);
  if (itemFrom) {
    let place = itemFrom[1]
      .replace(/\s*\([^)]*\)$/, '')
      .replace(/^Lost Halls or Cultist Hideout or The Void$/i, 'LH / Cult / Void')
      .replace(/^Fungal Cavern or Crystal Cavern$/i, 'Fungal / Crystal')
      .replace(/^The\s+/i, '');
    if (/^Realm setpieces$/i.test(place)) {
      place = 'Realm Setpiece';
    }
    return `${di.count}× ${place} ${di.count === 1 ? 'item' : 'items'}`;
  }
  if (/^realm white$/i.test(di.label)) {
    return `${di.count}× Realm White${di.count === 1 ? '' : 's'}`;
  }
  return `${di.count}× ${di.label}`;
}

function formatGearCardIngredients(recipe: ForgeRecipe): string {
  const parts: string[] = [
    ...recipe.requiredItems.map((req) => `${req.count}× ${req.name}`),
    ...recipe.dungeonItems.map((di) => formatGearCardDungeonItem(di)),
  ];
  if (recipe.materials.common) parts.push(`${recipe.materials.common} Common`);
  if (recipe.materials.rare) parts.push(`${recipe.materials.rare} Rare`);
  if (recipe.materials.legendary) parts.push(`${recipe.materials.legendary} Legendary`);
  if (recipe.materials.mythical) parts.push(`${recipe.materials.mythical} Mythical`);
  return parts.join(' + ');
}

export interface GearCardProps {
  item: GearItem;
  onDungeonClick?: (dungeonName: string) => void;
}

const TIER_STYLES: Record<
  ItemTierKind,
  {
    leftBorder: string;
    glow: string;
    pill: string;
    bagBox: string;
  }
> = {
  UT: {
    leftBorder: 'border-l-purple-400',
    glow: 'hover:shadow-[0_0_24px_rgba(192,132,252,0.14)]',
    pill: 'border-purple-400/45 bg-purple-500/18 text-purple-200',
    bagBox: 'border-purple-400/35 bg-[#0a0d17] shadow-[inset_0_0_12px_rgba(192,132,252,0.14)]',
  },
  ST: {
    leftBorder: 'border-l-orange-500',
    glow: 'hover:shadow-[0_0_24px_rgba(249,115,22,0.16)]',
    pill: 'border-orange-400/50 bg-orange-500/18 text-orange-200',
    bagBox: 'border-orange-400/35 bg-[#0a0d17] shadow-[inset_0_0_12px_rgba(249,115,22,0.15)]',
  },
  'Neo Alien': {
    leftBorder: 'border-l-teal-400',
    glow: 'hover:shadow-[0_0_24px_rgba(45,212,191,0.18)]',
    pill: 'border-teal-400/50 bg-teal-500/18 text-teal-200',
    bagBox: 'border-teal-400/40 bg-[#081316] shadow-[inset_0_0_12px_rgba(45,212,191,0.18)]',
  },
  Forge: {
    leftBorder: 'border-l-violet-400',
    glow: 'hover:shadow-[0_0_24px_rgba(167,139,250,0.16)]',
    pill: 'border-amber-400/45 bg-violet-500/20 text-amber-200',
    bagBox: 'border-violet-400/40 bg-[#0c0a18] shadow-[inset_0_0_12px_rgba(167,139,250,0.16)]',
  },
  Tiered: {
    leftBorder: 'border-l-sky-400',
    glow: 'hover:shadow-[0_0_20px_rgba(56,189,248,0.12)]',
    pill: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
    bagBox: 'border-sky-400/30 bg-[#0a0f1a]',
  },
  Consumable: {
    leftBorder: 'border-l-blue-500',
    glow: 'hover:shadow-[0_0_20px_rgba(59,130,246,0.14)]',
    pill: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
    bagBox: 'border-blue-400/30 bg-[#0a0f1c]',
  },
};

const PRIORITY_STYLES: Record<
  PriorityTag,
  {
    badge: string;
    Icon: typeof Flame;
  }
> = {
  'MUST HAVE': {
    badge:
      'border-amber-400/60 bg-amber-500/20 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
    Icon: Flame,
  },
  GREAT: {
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300',
    Icon: CheckCircle2,
  },
  SWAPOUT: {
    badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-300',
    Icon: ArrowLeftRight,
  },
  BUDGET: {
    badge: 'border-indigo-400/45 bg-indigo-500/15 text-indigo-300',
    Icon: Coins,
  },
  AVOID: {
    badge: 'border-rose-500/60 bg-rose-500/20 text-rose-200',
    Icon: AlertTriangle,
  },
};

export function GearCard({ item, onDungeonClick }: GearCardProps) {
  const isAvoid = item.priority === 'AVOID';
  const tierVisual = TIER_STYLES[item.tierKind];
  const priorityVisual = PRIORITY_STYLES[item.priority];
  const PriorityIcon = priorityVisual.Icon;
  const displayTier = item.tierLabel ?? item.tierKind;
  const forgeRecipe = useMemo(() => lookupForgeRecipe(item.name), [item.name]);
  const showForgeStrip = Boolean(
    forgeRecipe &&
      (item.isForgeUpgrade ||
        forgeRecipe.inheritsRarity ||
        forgeRecipe.category === 'Neo Alien Forge' ||
        forgeRecipe.category === 'Kogbold Upgrade' ||
        item.tierKind === 'Forge'),
  );
  const forgeIngredientsLine = useMemo(
    () => (showForgeStrip && forgeRecipe ? formatGearCardIngredients(forgeRecipe) : ''),
    [showForgeStrip, forgeRecipe],
  );

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-xl border border-l-4 transition-all ${
        isAvoid
          ? 'border-[#3b1c28] border-l-rose-500 bg-[#140d15]'
          : `border-[#1f2740] bg-[#101421] hover:border-[#2e3a5e] ${tierVisual.leftBorder} ${tierVisual.glow}`
      }`}
    >
      {/* Top Card Body */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* Header Row: Loot Bag + Name + Badges */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {/* Authentic RotMG Item Sprite Box */}
            <div className="relative shrink-0">
              <ItemSprite
                itemName={item.name}
                slot={item.slot}
                tierKind={item.tierKind}
                size="md"
              />
            </div>

            <div className="min-w-0">
              {/* Slot + Tier + Special Tags */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={`font-mono-stat inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase ${tierVisual.pill}`}
                >
                  <LootBagIcon tierKind={item.tierKind} className="h-3 w-3 shrink-0" />
                  {displayTier}
                </span>

                <span className="inline-flex items-center gap-1 rounded border border-[#242e4d] bg-[#0b0f1b] px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                  <SlotIcon slot={item.slot} className="h-3 w-3 text-slate-400" />
                  {item.slot}
                </span>

                {item.isForgeUpgrade && (
                  <span className="inline-flex items-center gap-0.5 rounded border border-violet-400/45 bg-violet-500/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-violet-200 uppercase">
                    <Hammer className="h-2.5 w-2.5" />
                    FORGE
                  </span>
                )}

                {item.isAwakenedNotable && (
                  <span className="inline-flex items-center gap-0.5 rounded border border-amber-400/45 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-amber-200 uppercase">
                    <Sparkles className="h-2.5 w-2.5" />
                    AWAKENED
                  </span>
                )}
              </div>

              {/* Item Name */}
              <h3
                className={`font-display mt-1 text-base leading-snug font-bold tracking-wide ${
                  isAvoid ? 'text-rose-200' : 'text-white'
                }`}
              >
                {item.name}
              </h3>
            </div>
          </div>

          {/* Sebchoof Priority Badge */}
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-extrabold tracking-wider uppercase ${priorityVisual.badge}`}
          >
            <PriorityIcon className="h-3 w-3 shrink-0" />
            {item.priority}
          </span>
        </div>

        {/* Dungeon / Source Pill + Boss / Biome Detail */}
        <div className="flex flex-col gap-1.5 rounded-lg border border-[#1d253d] bg-[#0a0e19] p-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {onDungeonClick ? (
              <button
                type="button"
                onClick={() => onDungeonClick(item.dungeon)}
                title={`View all classes that farm ${item.dungeon}`}
                className="group/dungeon inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-white"
              >
                <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
                <span>{item.dungeon}</span>
                <Search className="h-2.5 w-2.5 text-cyan-400/70 transition-transform group-hover/dungeon:scale-110" />
              </button>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-xs font-semibold text-cyan-200">
                <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
                {item.dungeon}
              </span>
            )}
          </div>

          <p className="text-[11px] leading-snug text-slate-400">
            <span className="font-semibold text-slate-300">Drop / Biome:</span>{' '}
            {item.biomeOrBoss}
          </p>
        </div>

        {/* Why / Synergy Explanation */}
        <p
          className={`text-xs leading-relaxed sm:text-[13px] ${
            isAvoid ? 'text-rose-200/85' : 'text-slate-300'
          }`}
        >
          {item.why}
        </p>

        {/* Compact Violet Forge Recipe Mini-Strip (flagship forge / rarity-inheritance / Neo Alien / Kogbold items) */}
        {showForgeStrip && forgeRecipe && (
          <div className="rounded-lg border border-violet-400/35 bg-gradient-to-r from-violet-500/[0.11] to-fuchsia-500/[0.04] px-3 py-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-[0.11em] text-violet-300 uppercase">
                  <Hammer className="h-3 w-3 shrink-0 text-violet-400" />
                  <span>Forge Recipe</span>
                </span>
                <span className="font-mono-stat rounded border border-violet-400/40 bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-bold text-violet-100">
                  {forgeRecipe.forgefire} FF
                </span>
                <span
                  className={`font-mono-stat rounded border px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                    forgeRecipe.blueprintRequired
                      ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                      : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                  }`}
                >
                  {forgeRecipe.blueprintRequired ? 'BP' : 'No BP'}
                </span>
              </div>

              {forgeRecipe.inheritsRarity && (
                <span className="font-mono-stat inline-flex items-center rounded border border-amber-400/55 bg-gradient-to-r from-amber-500/22 to-violet-500/22 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-200 uppercase shadow-[0_0_10px_rgba(245,158,11,0.18)]">
                  ★ INHERITS SLOTS
                </span>
              )}
            </div>

            {forgeIngredientsLine && (
              <p className="mt-1 font-mono-stat text-[11px] leading-snug text-violet-100/90">
                {forgeIngredientsLine}
              </p>
            )}
          </div>
        )}

        {/* Golden 2026 Enchant / Awakened Tip Box */}
        {item.enchantTip && (
          <div className="rounded-lg border border-amber-400/30 bg-gradient-to-r from-amber-500/[0.09] to-yellow-500/[0.04] px-3 py-2">
            <div className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.12em] text-amber-300 uppercase">
              <Sparkles className="h-3 w-3 shrink-0 text-amber-400" />
              <span>2026 Enchant / Awakened Tip</span>
            </div>
            <p className="mt-1 text-xs leading-snug text-amber-100/90">
              {item.enchantTip}
            </p>
            <EnchantTipPills tipText={item.enchantTip} />
          </div>
        )}
      </div>

      {/* Avoid Warning Footer */}
      {isAvoid && (
        <div className="border-t border-[#1b2238] px-4 py-2.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-rose-300/85">
            <Ban className="h-3.5 w-3.5 shrink-0 text-rose-400" />
            <span>Trap / Skip item — save your dust, forge mats &amp; bag space.</span>
          </div>
        </div>
      )}
    </article>
  );
}
