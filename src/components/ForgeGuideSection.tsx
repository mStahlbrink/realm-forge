import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Flame,
  Hammer,
  Layers,
  MapPin,
  Orbit,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_FORGE_RECIPES,
  type ForgeCategory,
  type ForgeRecipe,
} from '../data/forgeRecipes';
import { ItemSprite } from './RotmgSprites';

type ForgeCategoryFilter = 'Featured Upgrades' | ForgeCategory | 'All';

const FEATURED_CATEGORIES: ReadonlySet<ForgeCategory> = new Set([
  'Rarity Inheritance',
  'Kogbold Upgrade',
  'Neo Alien Forge',
]);

const LARGE_CATEGORIES: ReadonlySet<ForgeCategoryFilter> = new Set([
  'All',
  'Exaltation UT',
  'Mid-Late UT',
]);

const INITIAL_RENDER_CAP = 24;

function formatDungeonRequirement(di: { count: number; label: string }): string {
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

function getCategoryStyle(category: ForgeCategory): {
  badge: string;
  cardHover: string;
  tabActive: string;
} {
  switch (category) {
    case 'Rarity Inheritance':
      return {
        badge: 'border-amber-400/50 bg-amber-500/18 text-amber-200',
        cardHover: 'hover:border-amber-400/50',
        tabActive: 'border-amber-400/60 bg-amber-500/18 text-amber-100',
      };
    case 'Neo Alien Forge':
      return {
        badge: 'border-teal-400/50 bg-teal-500/18 text-teal-200',
        cardHover: 'hover:border-teal-400/50',
        tabActive: 'border-teal-400/60 bg-teal-500/18 text-teal-100',
      };
    case 'Kogbold Upgrade':
      return {
        badge: 'border-orange-400/50 bg-orange-500/18 text-orange-200',
        cardHover: 'hover:border-orange-400/50',
        tabActive: 'border-orange-400/60 bg-orange-500/18 text-orange-100',
      };
    case 'Exaltation UT':
      return {
        badge: 'border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-200',
        cardHover: 'hover:border-fuchsia-400/45',
        tabActive: 'border-fuchsia-400/60 bg-fuchsia-500/18 text-fuchsia-100',
      };
    case 'Mid-Late UT':
      return {
        badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
        cardHover: 'hover:border-cyan-400/45',
        tabActive: 'border-cyan-400/60 bg-cyan-500/18 text-cyan-100',
      };
    case 'Early-Game UT':
      return {
        badge: 'border-sky-400/45 bg-sky-500/15 text-sky-200',
        cardHover: 'hover:border-sky-400/45',
        tabActive: 'border-sky-400/60 bg-sky-500/18 text-sky-100',
      };
  }
}

function matchesQuery(recipe: ForgeRecipe, q: string): boolean {
  if (!q) return true;
  const haystack = [
    recipe.name,
    recipe.category,
    recipe.slot ?? '',
    recipe.blueprintSource ?? '',
    recipe.inheritanceNote ?? '',
    ...recipe.requiredItems.map((i) => i.name),
    ...recipe.dungeonItems.map((d) => d.label),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(q);
}

function ForgeRecipeCard({ recipe }: { recipe: ForgeRecipe }) {
  const catStyle = getCategoryStyle(recipe.category);
  const hasMaterials = Boolean(
    recipe.materials.common ||
      recipe.materials.rare ||
      recipe.materials.legendary ||
      recipe.materials.mythical,
  );
  const hasRequirements =
    recipe.requiredItems.length > 0 || recipe.dungeonItems.length > 0 || hasMaterials;

  return (
    <article
      className={`flex h-full flex-col rounded-xl border bg-[#0b0e18] p-3.5 transition-colors ${
        recipe.inheritsRarity
          ? 'border-amber-400/35 shadow-[0_0_16px_rgba(245,158,11,0.06)]'
          : 'border-[#1f2740]'
      } ${catStyle.cardHover}`}
    >
      {/* Header Row: Sprite + Name + Badges */}
      <div className="flex items-start gap-3">
        <ItemSprite
          itemName={recipe.name}
          slot={recipe.slot ?? 'Utility'}
          tierKind={recipe.category === 'Neo Alien Forge' ? 'Neo Alien' : 'Forge'}
          size="sm"
        />

        <div className="min-w-0 flex-1">
          <h4 className="font-display text-sm font-bold leading-snug text-slate-100">
            {recipe.name}
          </h4>

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold tracking-wide ${catStyle.badge}`}
            >
              {recipe.category}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded border border-violet-400/40 bg-violet-500/18 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-violet-100">
              <Flame className="h-2.5 w-2.5 text-violet-300" />
              {recipe.forgefire} FF
            </span>
            <span
              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${
                recipe.blueprintRequired
                  ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                  : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              }`}
            >
              {recipe.blueprintRequired ? 'BP Required' : 'No BP'}
            </span>
          </div>
        </div>
      </div>

      {/* Required Base/Catalyst Items, Dungeon Materials & Ores */}
      {hasRequirements && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {recipe.requiredItems.map((req, idx) => (
            <span
              key={`req-${idx}`}
              className="rounded-md border border-violet-400/35 bg-violet-500/14 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-violet-100"
            >
              {req.count}× {req.name}
            </span>
          ))}
          {recipe.dungeonItems.map((di, idx) => (
            <span
              key={`di-${idx}`}
              className="rounded-md border border-fuchsia-400/35 bg-fuchsia-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-semibold text-fuchsia-200"
            >
              {formatDungeonRequirement(di)}
            </span>
          ))}
          {recipe.materials.common ? (
            <span className="rounded-md border border-slate-400/40 bg-slate-500/18 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-slate-200">
              {recipe.materials.common} Common
            </span>
          ) : null}
          {recipe.materials.rare ? (
            <span className="rounded-md border border-sky-300/45 bg-sky-400/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-sky-200">
              {recipe.materials.rare} Rare
            </span>
          ) : null}
          {recipe.materials.legendary ? (
            <span className="rounded-md border border-amber-400/50 bg-amber-500/18 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-amber-200">
              {recipe.materials.legendary} Legendary
            </span>
          ) : null}
          {recipe.materials.mythical ? (
            <span className="rounded-md border border-rose-400/50 bg-rose-500/20 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-rose-200">
              {recipe.materials.mythical} Mythical
            </span>
          ) : null}
        </div>
      )}

      {/* Glowing Amber Inheritance Note Box */}
      {recipe.inheritsRarity && (
        <div className="mt-3 rounded-lg border border-amber-400/45 bg-gradient-to-r from-amber-500/14 via-violet-500/10 to-amber-500/[0.06] px-2.5 py-2 shadow-[0_0_12px_rgba(245,158,11,0.12)]">
          <div className="flex items-center gap-1 font-mono-stat text-[9px] font-extrabold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
            <span>★ Inherits Rarity &amp; Slots</span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-amber-100/95">
            {recipe.inheritanceNote ??
              'Preserves base item rarity and enchantment slots when forged.'}
          </p>
        </div>
      )}

      {/* Blueprint Drop Source */}
      {recipe.blueprintRequired && recipe.blueprintSource && (
        <div className="mt-auto pt-3">
          <div className="flex items-start gap-1.5 border-t border-[#171d31] pt-2 text-[11px] leading-snug text-slate-400">
            <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-amber-400/80" />
            <span>
              <strong className="font-semibold text-slate-300">Blueprint:</strong>{' '}
              {recipe.blueprintSource}
            </span>
          </div>
        </div>
      )}
    </article>
  );
}

export interface ForgeGuideSectionProps {
  initialQuery?: string;
}

export function ForgeGuideSection({ initialQuery }: ForgeGuideSectionProps = {}) {
  const trimmedInitial = initialQuery?.trim() ?? '';
  const [activeCategory, setActiveCategory] = useState<ForgeCategoryFilter>(
    trimmedInitial ? 'All' : 'Featured Upgrades',
  );
  const [searchQuery, setSearchQuery] = useState<string>(trimmedInitial);
  const [onlyNoBlueprint, setOnlyNoBlueprint] = useState<boolean>(false);
  const [onlyInheritsRarity, setOnlyInheritsRarity] = useState<boolean>(false);
  const [showAll, setShowAll] = useState<boolean>(Boolean(trimmedInitial));

  useEffect(() => {
    const next = initialQuery?.trim();
    if (next) {
      setSearchQuery(next);
      setActiveCategory('All');
      setOnlyNoBlueprint(false);
      setOnlyInheritsRarity(false);
      setShowAll(true);
    }
  }, [initialQuery]);

  const counts = useMemo(() => {
    const byCat: Record<ForgeCategory, number> = {
      'Rarity Inheritance': 0,
      'Neo Alien Forge': 0,
      'Kogbold Upgrade': 0,
      'Exaltation UT': 0,
      'Mid-Late UT': 0,
      'Early-Game UT': 0,
    };
    let noBp = 0;
    let inherits = 0;
    for (const r of ALL_FORGE_RECIPES) {
      byCat[r.category] += 1;
      if (!r.blueprintRequired) noBp += 1;
      if (r.inheritsRarity) inherits += 1;
    }
    const featured =
      byCat['Rarity Inheritance'] +
      byCat['Kogbold Upgrade'] +
      byCat['Neo Alien Forge'];
    return {
      byCat,
      featured,
      all: ALL_FORGE_RECIPES.length,
      noBp,
      inherits,
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRecipes = useMemo(() => {
    return ALL_FORGE_RECIPES.filter((r) => {
      if (activeCategory === 'Featured Upgrades') {
        if (!FEATURED_CATEGORIES.has(r.category)) return false;
      } else if (activeCategory !== 'All' && r.category !== activeCategory) {
        return false;
      }
      if (onlyNoBlueprint && r.blueprintRequired) return false;
      if (onlyInheritsRarity && !r.inheritsRarity) return false;
      return matchesQuery(r, normalizedQuery);
    });
  }, [activeCategory, onlyNoBlueprint, onlyInheritsRarity, normalizedQuery]);

  // Check if switching to "All" would find matches when searching within a narrower category
  const totalSearchMatchesAcrossAll = useMemo(() => {
    if (!normalizedQuery || activeCategory === 'All') return 0;
    return ALL_FORGE_RECIPES.filter((r) => {
      if (onlyNoBlueprint && r.blueprintRequired) return false;
      if (onlyInheritsRarity && !r.inheritsRarity) return false;
      return matchesQuery(r, normalizedQuery);
    }).length;
  }, [normalizedQuery, activeCategory, onlyNoBlueprint, onlyInheritsRarity]);

  const shouldCap =
    LARGE_CATEGORIES.has(activeCategory) &&
    !normalizedQuery &&
    !showAll &&
    filteredRecipes.length > INITIAL_RENDER_CAP;

  const visibleRecipes = shouldCap
    ? filteredRecipes.slice(0, INITIAL_RENDER_CAP)
    : filteredRecipes;

  const categoryPills: { id: ForgeCategoryFilter; label: string; count: number }[] = [
    { id: 'Featured Upgrades', label: 'Featured Upgrades', count: counts.featured },
    {
      id: 'Rarity Inheritance',
      label: 'Rarity Inheritance',
      count: counts.byCat['Rarity Inheritance'],
    },
    {
      id: 'Neo Alien Forge',
      label: 'Neo Alien Forge',
      count: counts.byCat['Neo Alien Forge'],
    },
    {
      id: 'Kogbold Upgrade',
      label: 'Kogbold Upgrade',
      count: counts.byCat['Kogbold Upgrade'],
    },
    {
      id: 'Exaltation UT',
      label: 'Exaltation UT',
      count: counts.byCat['Exaltation UT'],
    },
    { id: 'Mid-Late UT', label: 'Mid-Late UT', count: counts.byCat['Mid-Late UT'] },
    {
      id: 'Early-Game UT',
      label: 'Early-Game UT',
      count: counts.byCat['Early-Game UT'],
    },
    { id: 'All', label: 'All', count: counts.all },
  ];

  const handleSelectCategory = (cat: ForgeCategoryFilter) => {
    setActiveCategory(cat);
    setShowAll(false);
  };

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
      {/* Top Accent Stripe */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-400 via-fuchsia-500/75 to-amber-400/70" />

      {/* 1. Header & Rarity-Inheritance Pro Rules Strip */}
      <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#17132b] via-[#101421] to-[#14172a] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/45 bg-violet-500/18 text-violet-300">
                <Hammer className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                2026 Forge Blueprint &amp; Material Guide
              </h2>
              <span className="rounded-full border border-violet-400/45 bg-violet-500/15 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-violet-200">
                {counts.all} Live Client Recipes
              </span>
            </div>
            <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
              Searchable Blacksmith recipes across Rarity-Inheritance upgrades, Neo Alien
              Reactor chains, Kogbold Enhancement Cores, and Exaltation UTs — hover any item
              sprite for live RotMG stats.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-amber-200">
              {counts.inherits} Slot-Inheriting Crafts
            </span>
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold text-emerald-200">
              {counts.noBp} No-BP Recipes
            </span>
          </div>
        </div>

        {/* 3-Pill Quick Rules Bar */}
        <div className="mt-4 grid grid-cols-1 gap-2.5 lg:grid-cols-3">
          <div className="flex items-start gap-3 rounded-xl border border-amber-400/30 bg-[#0b0d17] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-amber-200">
                Rarity &amp; Slot Inheritance
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                Spectral Penitentiary (
                <span className="font-mono-stat text-fuchsia-200">Vial of Soul Extract</span>)
                &amp; Moonlight Village (
                <span className="font-mono-stat text-fuchsia-200">Concentrated Soul Fire</span>)
                upgrades preserve{' '}
                <strong className="text-amber-200">EXACT rarity, 3–4 slots &amp; shininess</strong>{' '}
                — never waste a Vial/Flame on a 0-slot base!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#232d4a] bg-[#0b0d17] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-violet-400/40 bg-violet-500/15 text-violet-300">
              <Layers className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-slate-100">
                Ore Tiers
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-1">
                <span className="rounded border border-slate-400/40 bg-slate-500/18 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-slate-200">
                  Common (Grey)
                </span>
                <span className="rounded border border-sky-300/45 bg-sky-400/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-sky-200">
                  Rare (Silver)
                </span>
                <span className="rounded border border-amber-400/50 bg-amber-500/18 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-amber-200">
                  Legendary (Gold)
                </span>
                <span className="rounded border border-rose-400/50 bg-rose-500/20 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-rose-200">
                  Mythical (Red)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-teal-400/30 bg-[#0b0d17] px-3.5 py-2.5">
            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-teal-400/40 bg-teal-500/15 text-teal-300">
              <Orbit className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-xs font-bold tracking-wide text-teal-200">
                Neo Forge Slot Floors
              </div>
              <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                <span className="font-mono-stat font-semibold text-teal-200">
                  Neo Entropy Reactor
                </span>{' '}
                guarantees <strong className="text-slate-100">≥2 slots</strong>;{' '}
                <span className="font-mono-stat font-semibold text-teal-200">
                  Neo Reality Reactor
                </span>{' '}
                guarantees <strong className="text-amber-200">≥3 slots</strong>!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Search + Category Filter Bar + Recipe Cards Grid */}
      <div className="bg-vault-grid p-5 sm:p-6">
        {/* Search Input + Quick Toggles Row */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-xl">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search item, base ingredient, blueprint dungeon, or catalyst (e.g. Vigor, Vial, Shatters, Neo Essence)..."
              aria-label="Search Forge recipes"
              className="w-full rounded-xl border border-[#283354] bg-[#090b12] py-2 pl-10 pr-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-400/70 focus:outline-none focus:ring-2 focus:ring-violet-400/20"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear Forge search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-[#192138] hover:text-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOnlyNoBlueprint((v) => !v);
                setShowAll(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-stat text-[11px] font-semibold transition-all ${
                onlyNoBlueprint
                  ? 'border-emerald-400/60 bg-emerald-500/18 text-emerald-100'
                  : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-emerald-400/40 hover:text-slate-100'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              <span>No Blueprint Needed</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setOnlyInheritsRarity((v) => !v);
                setShowAll(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-stat text-[11px] font-semibold transition-all ${
                onlyInheritsRarity
                  ? 'border-amber-400/60 bg-amber-500/18 text-amber-100'
                  : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-amber-400/40 hover:text-slate-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>Inherits Rarity/Slots Only</span>
            </button>

            <span className="ml-auto font-mono-stat text-[11px] text-slate-400 lg:ml-1">
              <strong className="text-slate-200">{visibleRecipes.length}</strong>
              {visibleRecipes.length !== filteredRecipes.length
                ? ` of ${filteredRecipes.length}`
                : ''}{' '}
              recipes
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-b border-[#1c233b] pb-4">
          {categoryPills.map((pill) => {
            const isSelected = activeCategory === pill.id;
            const activeClass =
              pill.id === 'Featured Upgrades'
                ? 'border-violet-400/65 bg-violet-500/20 text-violet-100 shadow-[0_0_12px_rgba(167,139,250,0.16)]'
                : pill.id === 'All'
                  ? 'border-slate-300/55 bg-slate-500/20 text-slate-100'
                  : getCategoryStyle(pill.id).tabActive;

            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => handleSelectCategory(pill.id)}
                className={`rounded-lg border px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                  isSelected
                    ? activeClass
                    : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                }`}
              >
                {pill.label}{' '}
                <span className="font-mono-stat text-[11px] opacity-80">
                  ({pill.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Helpful banner if user searched inside a narrower category and more matches exist in All */}
        {normalizedQuery &&
          activeCategory !== 'All' &&
          totalSearchMatchesAcrossAll > filteredRecipes.length && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-violet-400/35 bg-violet-500/[0.08] px-3.5 py-2 text-xs text-violet-100">
              <span>
                Found{' '}
                <strong className="font-mono-stat text-violet-200">
                  {totalSearchMatchesAcrossAll}
                </strong>{' '}
                matching recipes across all {counts.all} live recipes (showing{' '}
                <strong className="font-mono-stat">{filteredRecipes.length}</strong> in{' '}
                {activeCategory}).
              </span>
              <button
                type="button"
                onClick={() => handleSelectCategory('All')}
                className="rounded-lg border border-violet-400/50 bg-violet-500/20 px-2.5 py-1 font-display text-xs font-semibold text-violet-100 transition-colors hover:bg-violet-500/30"
              >
                Show All {totalSearchMatchesAcrossAll} Matches
              </button>
            </div>
          )}

        {/* 3. Recipe Cards Grid */}
        {visibleRecipes.length > 0 ? (
          <>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {visibleRecipes.map((recipe) => (
                <ForgeRecipeCard key={recipe.key} recipe={recipe} />
              ))}
            </div>

            {shouldCap && (
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-violet-400/50 bg-violet-500/15 px-5 py-2.5 font-display text-xs font-bold tracking-wide text-violet-100 shadow-lg shadow-black/30 transition-all hover:border-violet-300/70 hover:bg-violet-500/25"
                >
                  <ChevronDown className="h-4 w-4 text-violet-300" />
                  <span>Show All {filteredRecipes.length} Recipes</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-4 rounded-xl border border-[#1f2740] bg-[#0b0e18] px-4 py-8 text-center">
            <p className="text-sm text-slate-300">
              No Forge recipes match your current filters
              {searchQuery.trim() ? (
                <>
                  {' '}
                  for{' '}
                  <span className="font-mono-stat text-violet-200">
                    "{searchQuery.trim()}"
                  </span>
                </>
              ) : null}
              .
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {activeCategory !== 'All' && totalSearchMatchesAcrossAll > 0 && (
                <button
                  type="button"
                  onClick={() => handleSelectCategory('All')}
                  className="rounded-lg border border-violet-400/55 bg-violet-500/20 px-3 py-1.5 font-display text-xs font-semibold text-violet-100 transition-colors hover:bg-violet-500/30"
                >
                  Search All {counts.all} Recipes ({totalSearchMatchesAcrossAll} matches)
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Featured Upgrades');
                  setSearchQuery('');
                  setOnlyNoBlueprint(false);
                  setOnlyInheritsRarity(false);
                  setShowAll(false);
                }}
                className="rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-display text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-500/25"
              >
                Reset Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
