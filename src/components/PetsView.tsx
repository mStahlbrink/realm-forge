import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Coins,
  Crown,
  Egg,
  Flame,
  Gift,
  Heart,
  Info,
  Layers,
  MapPin,
  RefreshCw,
  Shield,
  Sparkles,
  Utensils,
  Zap,
} from 'lucide-react';
import {
  CLASS_PET_BENCHMARKS,
  F2P_FEED_POWER_FARMS,
  FREE_PET_FOOD_TABLE,
  PET_ABILITY_GUIDES,
  PET_EGG_FAMILIES,
  PET_RARITY_TIERS,
  getInCombatDamageThreshold,
  getInCombatDuration,
  getNaturalMpPerSec,
  getPetHealStats,
  getPetMhealStats,
  getPetRarityForLevel,
  type PetAbilityGuide,
  type PetEggFamily,
  type PetRarity,
  type PetRarityTier,
} from '../data/petsGuide';
import { findDungeonByName } from '../data/dungeons';
import { ClassSprite, ItemSprite } from './RotmgSprites';

export interface PetsViewProps {
  onOpenLootFinder: (dungeonQuery: string) => void;
  onSelectClass: (classId: string) => void;
}

type SectionFilter = 'all' | 'calc' | 'fusion' | 'abilities' | 'farms';

interface LevelPreset {
  label: string;
  rarity: PetRarity;
  level: number;
}

const LEVEL_PRESETS: readonly LevelPreset[] = [
  { label: '30/30 Common', rarity: 'Common', level: 30 },
  { label: '50/50 Uncommon', rarity: 'Uncommon', level: 50 },
  { label: '70/70 Rare', rarity: 'Rare', level: 70 },
  { label: '90/90 Legendary', rarity: 'Legendary', level: 90 },
  { label: '100/100 Divine', rarity: 'Divine', level: 100 },
];

const SECTION_TABS: ReadonlyArray<{ id: SectionFilter; label: string }> = [
  { id: 'all', label: 'All Sections' },
  { id: 'calc', label: 'Heal/MHeal Calc' },
  { id: 'fusion', label: 'Fusion & Costs' },
  { id: 'abilities', label: 'Abilities & Eggs' },
  { id: 'farms', label: 'Feed Power Farms' },
];

const RARITY_STYLES: Record<
  PetRarity,
  {
    badge: string;
    pillActive: string;
    bar: string;
    text: string;
    rowAccent: string;
  }
> = {
  Common: {
    badge: 'border-slate-500/45 bg-slate-500/15 text-slate-200',
    pillActive: 'border-slate-400/70 bg-slate-500/25 text-slate-100',
    bar: 'from-slate-400 via-slate-500/60 to-transparent',
    text: 'text-slate-300',
    rowAccent: 'border-l-slate-400',
  },
  Uncommon: {
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    pillActive: 'border-emerald-400/75 bg-emerald-500/22 text-emerald-100',
    bar: 'from-emerald-400 via-emerald-500/60 to-transparent',
    text: 'text-emerald-300',
    rowAccent: 'border-l-emerald-400',
  },
  Rare: {
    badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
    pillActive: 'border-cyan-400/75 bg-cyan-500/22 text-cyan-100',
    bar: 'from-cyan-400 via-cyan-500/60 to-transparent',
    text: 'text-cyan-300',
    rowAccent: 'border-l-cyan-400',
  },
  Legendary: {
    badge: 'border-purple-400/50 bg-purple-500/18 text-purple-200',
    pillActive: 'border-purple-400/75 bg-purple-500/25 text-purple-100',
    bar: 'from-purple-400 via-purple-500/60 to-transparent',
    text: 'text-purple-300',
    rowAccent: 'border-l-purple-400',
  },
  Divine: {
    badge: 'border-amber-400/55 bg-amber-500/18 text-amber-200',
    pillActive: 'border-amber-400/80 bg-amber-500/25 text-amber-100',
    bar: 'from-amber-400 via-amber-500/70 to-transparent',
    text: 'text-amber-300',
    rowAccent: 'border-l-amber-400',
  },
};

const TIER_BY_ACCENT: Record<PetRarityTier['accent'], PetRarity> = {
  slate: 'Common',
  emerald: 'Uncommon',
  cyan: 'Rare',
  purple: 'Legendary',
  amber: 'Divine',
};

const ABILITY_TIER_STYLES: Record<
  PetAbilityGuide['tier'],
  { badge: string; stripe: string; card: string; roleText: string }
> = {
  'S+': {
    badge:
      'border-amber-400/60 bg-gradient-to-r from-amber-500/25 to-yellow-500/15 text-amber-200 shadow-sm shadow-amber-950/50',
    stripe: 'from-amber-400 via-yellow-400/80 to-emerald-400/60',
    card: 'border-amber-400/35 bg-gradient-to-br from-[#171625] to-[#0c101b]',
    roleText: 'text-amber-300',
  },
  S: {
    badge: 'border-emerald-400/55 bg-emerald-500/18 text-emerald-200',
    stripe: 'from-emerald-400 via-cyan-400/70 to-transparent',
    card: 'border-emerald-400/30 bg-[#0d121f]',
    roleText: 'text-emerald-300',
  },
  A: {
    badge: 'border-cyan-400/50 bg-cyan-500/15 text-cyan-200',
    stripe: 'from-cyan-400 via-sky-400/60 to-transparent',
    card: 'border-[#222b47] bg-[#0c101c]',
    roleText: 'text-cyan-300',
  },
  B: {
    badge: 'border-purple-400/45 bg-purple-500/15 text-purple-200',
    stripe: 'from-purple-400/80 via-indigo-400/50 to-transparent',
    card: 'border-[#222b47] bg-[#0c101c]',
    roleText: 'text-purple-300',
  },
  C: {
    badge: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    stripe: 'from-rose-400/75 via-rose-500/40 to-transparent',
    card: 'border-rose-500/20 bg-[#0c101b]',
    roleText: 'text-rose-300',
  },
};

const EGG_RATING_STYLES: Record<
  PetEggFamily['rating'],
  { badge: string; card: string; odds: string }
> = {
  Best: {
    badge: 'border-amber-400/60 bg-amber-500/20 text-amber-200',
    card: 'border-amber-400/45 bg-gradient-to-br from-amber-500/[0.11] via-[#121626] to-[#0b0f1b] shadow-md shadow-amber-950/30',
    odds: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
  },
  Good: {
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    card: 'border-[#232d4a] bg-[#0c101c]',
    odds: 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200',
  },
  Mixed: {
    badge: 'border-sky-400/40 bg-sky-500/12 text-sky-200',
    card: 'border-[#202944] bg-[#0b0f1a]',
    odds: 'border-[#2c3759] bg-[#101627] text-slate-300',
  },
  Avoid: {
    badge: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    card: 'border-rose-500/20 bg-[#0b0e18]',
    odds: 'border-rose-400/30 bg-rose-500/10 text-rose-300',
  },
};

const TOTAL_YARD_FAME = PET_RARITY_TIERS.reduce(
  (sum, tier) => sum + (tier.yardUpgradeFame ?? 0),
  0,
);
const TOTAL_YARD_GOLD = PET_RARITY_TIERS.reduce(
  (sum, tier) => sum + (tier.yardUpgradeGold ?? 0),
  0,
);
const FULL_TREE_FUSION_FAME =
  8 * 525 + 4 * 1750 + 2 * 7000 + 1 * 26250; // 16 Commons → 1 Divine

function formatNumber(n: number): string {
  return n.toLocaleString('en-US');
}

export function PetsView({ onOpenLootFinder, onSelectClass }: PetsViewProps) {
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('all');

  // Interactive Calculator State
  const [healLevel, setHealLevel] = useState<number>(70);
  const [mhealLevel, setMhealLevel] = useState<number>(70);
  const [playerVit, setPlayerVit] = useState<number>(50);
  const [playerDef, setPlayerDef] = useState<number>(45);
  const [armorExaltTier, setArmorExaltTier] = useState<number>(0);

  const heal = useMemo(() => getPetHealStats(healLevel), [healLevel]);
  const mheal = useMemo(() => getPetMhealStats(mhealLevel), [mhealLevel]);
  const healRarity = getPetRarityForLevel(healLevel);
  const mhealRarity = getPetRarityForLevel(mhealLevel);

  const icDuration = useMemo(
    () => getInCombatDuration(playerVit, armorExaltTier),
    [playerVit, armorExaltTier],
  );
  const icDamageThreshold = useMemo(
    () => getInCombatDamageThreshold(playerDef),
    [playerDef],
  );

  const inCooldownPlateau =
    (healLevel >= 85 && healLevel <= 90) ||
    (mhealLevel >= 85 && mhealLevel <= 90);

  const healIcRetainedPct = Math.round((heal.icPerSec / heal.oocPerSec) * 100);
  const mhealIcRetainedPct = Math.round(
    (mheal.icPerSec / mheal.oocPerSec) * 100,
  );

  const classBenchmarkRows = useMemo(
    () =>
      CLASS_PET_BENCHMARKS.map((b) => {
        const naturalOoc = getNaturalMpPerSec(b.naturalWisBaseline, false);
        const naturalIc = getNaturalMpPerSec(b.naturalWisBaseline, true);
        const oocCombined = Number((mheal.oocPerSec + naturalOoc).toFixed(2));
        const icCombined = Number((mheal.icPerSec + naturalIc).toFixed(2));
        const meetsOoc = oocCombined >= b.mpPerSecNeeded;
        const meetsIc = icCombined >= b.mpPerSecNeeded;
        const shortfall = meetsOoc
          ? 0
          : Math.max(0.1, Number((b.mpPerSecNeeded - oocCombined).toFixed(1)));
        const oocPct = Math.min(
          100,
          Math.round((oocCombined / b.mpPerSecNeeded) * 100),
        );
        const icPct = Math.min(
          100,
          Math.round((icCombined / b.mpPerSecNeeded) * 100),
        );
        return {
          benchmark: b,
          naturalOoc,
          naturalIc,
          oocCombined,
          icCombined,
          meetsOoc,
          meetsIc,
          shortfall,
          oocPct,
          icPct,
        };
      }),
    [mheal.oocPerSec, mheal.icPerSec],
  );

  const showSection = (id: Exclude<SectionFilter, 'all'>) =>
    sectionFilter === 'all' || sectionFilter === id;

  return (
    <div className="space-y-6">
      {/* ====================================================================
          HERO HEADER CARD
      ==================================================================== */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/45">
        <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-400" />
        <div className="bg-vault-grid px-5 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[inset_0_0_14px_rgba(52,211,153,0.18)]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-slate-50 sm:text-2xl">
                    2026 Zero-to-Divine Pet Guide &amp; Calculator
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                    Live RotMG Exalt Heal / Magic Heal tick curves, Vital Combat
                    breakpoints, brick-proof Fusion rules, Wardrobe Family Swap,
                    and the fastest F2P Feed Power routes.
                  </p>
                </div>
              </div>

              {/* Overview Badges */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-amber-200">
                  <Crown className="h-3.5 w-3.5 text-amber-300" />
                  Common 30 → Divine 100
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-purple-200">
                  <Coins className="h-3.5 w-3.5 text-purple-300" />
                  {formatNumber(TOTAL_YARD_FAME)} Total Yard Fame
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-cyan-200">
                  <RefreshCw className="h-3.5 w-3.5 text-cyan-300" />
                  1,000 Fame Family Swap
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/40 bg-rose-500/12 px-2.5 py-1 font-mono-stat text-[11px] font-semibold text-rose-200">
                  <Shield className="h-3.5 w-3.5 text-rose-300" />
                  In-Combat = +2.0s Pet CD
                </span>
              </div>
            </div>

            {/* Compact Live Pet Readout Pill */}
            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-[#253050] bg-[#090b12]/90 px-3.5 py-2.5">
              <div>
                <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  Active Calc Pet
                </div>
                <div className="mt-0.5 flex items-center gap-2 font-mono-stat text-sm font-bold">
                  <span className="text-emerald-300">H {healLevel}</span>
                  <span className="text-slate-600">/</span>
                  <span className="text-cyan-300">MH {mhealLevel}</span>
                </div>
              </div>
              <div className="h-8 w-px bg-[#1f2740]" />
              <div className="font-mono-stat text-[11px] leading-snug">
                <div className="text-emerald-300">
                  {heal.oocPerSec.toFixed(1)} HP/s
                </div>
                <div className="text-cyan-300">
                  {mheal.oocPerSec.toFixed(1)} MP/s
                </div>
              </div>
            </div>
          </div>

          {/* Section Filter / Anchor Tabs */}
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#1d253d] pt-4">
            {SECTION_TABS.map((tab) => {
              const active = sectionFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSectionFilter(tab.id)}
                  className={`rounded-lg border px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                    active
                      ? 'border-amber-400/65 bg-amber-500/18 text-amber-100 shadow-sm shadow-amber-950/50'
                      : 'border-[#232c47] bg-[#090b12]/80 text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 1 — INTERACTIVE HEAL & MHEAL CALCULATOR + VITAL COMBAT
      ==================================================================== */}
      {showSection('calc') && (
        <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
          <div className="h-1 w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-500" />
          <div className="p-5 sm:p-6 space-y-5">
            {/* Section Title + 1-Click Presets */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/12 text-cyan-300">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                    1. Interactive Heal &amp; Magic Heal Calculator
                  </h3>
                  <p className="text-xs text-slate-400">
                    Slide any level 1–100 to inspect exact Out-of-Combat vs
                    In-Combat regeneration and class perma-buff breakpoints.
                  </p>
                </div>
              </div>

              {/* 1-Click Preset Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {LEVEL_PRESETS.map((preset) => {
                  const isActive =
                    healLevel === preset.level && mhealLevel === preset.level;
                  const style = RARITY_STYLES[preset.rarity];
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setHealLevel(preset.level);
                        setMhealLevel(preset.level);
                      }}
                      className={`rounded-lg border px-2.5 py-1 font-mono-stat text-[11px] font-semibold transition-all ${
                        isActive
                          ? style.pillActive
                          : 'border-[#252f4d] bg-[#090b12] text-slate-300 hover:border-[#3c4b75] hover:text-slate-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual Sliders + Live Output Cards */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* HEAL CARD */}
              <div className="rounded-xl border border-emerald-500/25 bg-[#090b12] p-4 shadow-inner shadow-black/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                      <Heart className="h-4 w-4" />
                    </span>
                    <span className="font-display text-base font-bold text-slate-100">
                      Heal{' '}
                      <span className="font-mono-stat text-emerald-300">
                        (Lv {heal.level})
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${RARITY_STYLES[healRarity].badge}`}
                    >
                      {healRarity}
                    </span>
                    <span className="rounded-md border border-emerald-400/40 bg-emerald-500/12 px-2 py-0.5 font-mono-stat text-xs font-bold text-emerald-200">
                      {heal.amount} HP / tick
                    </span>
                  </div>
                </div>

                {/* Slider */}
                <div className="mt-3.5">
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={healLevel}
                    aria-label="Heal Level"
                    onChange={(e) => setHealLevel(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#1a2238] accent-emerald-400"
                  />
                  <div className="mt-1 flex justify-between font-mono-stat text-[10px] text-slate-500">
                    <span>Lv 1</span>
                    <span>30</span>
                    <span>50</span>
                    <span>70</span>
                    <span>90</span>
                    <span>100</span>
                  </div>
                </div>

                {/* OoC vs IC Output Grid */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] p-3">
                    <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-emerald-300/90">
                      Out of Combat
                    </div>
                    <div className="mt-1 font-mono-stat text-xl font-bold text-emerald-300">
                      {heal.oocPerSec.toFixed(2)}{' '}
                      <span className="text-xs font-semibold text-emerald-200/80">
                        HP/s
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[11px] text-slate-300">
                      CD: <span className="text-slate-100">{heal.oocCooldown.toFixed(2)}s</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-rose-500/30 bg-rose-500/[0.07] p-3">
                    <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-rose-300/90">
                      In-Combat (+2.0s)
                    </div>
                    <div className="mt-1 font-mono-stat text-xl font-bold text-rose-300">
                      {heal.icPerSec.toFixed(2)}{' '}
                      <span className="text-xs font-semibold text-amber-200/85">
                        HP/s
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between font-mono-stat text-[11px] text-slate-300">
                      <span>
                        CD: <span className="text-slate-100">{heal.icCooldown.toFixed(2)}s</span>
                      </span>
                      <span className="text-[10px] text-amber-300">
                        {healIcRetainedPct}% kept
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* MAGIC HEAL CARD */}
              <div className="rounded-xl border border-cyan-500/25 bg-[#090b12] p-4 shadow-inner shadow-black/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                      <Zap className="h-4 w-4" />
                    </span>
                    <span className="font-display text-base font-bold text-slate-100">
                      Magic Heal{' '}
                      <span className="font-mono-stat text-cyan-300">
                        (Lv {mheal.level})
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${RARITY_STYLES[mhealRarity].badge}`}
                    >
                      {mhealRarity}
                    </span>
                    <span className="rounded-md border border-cyan-400/40 bg-cyan-500/12 px-2 py-0.5 font-mono-stat text-xs font-bold text-sky-200">
                      {mheal.amount} MP / tick
                    </span>
                  </div>
                </div>

                {/* Slider */}
                <div className="mt-3.5">
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={mhealLevel}
                    aria-label="Magic Heal Level"
                    onChange={(e) => setMhealLevel(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#1a2238] accent-cyan-400"
                  />
                  <div className="mt-1 flex justify-between font-mono-stat text-[10px] text-slate-500">
                    <span>Lv 1</span>
                    <span>30</span>
                    <span>50</span>
                    <span>70</span>
                    <span>90</span>
                    <span>100</span>
                  </div>
                </div>

                {/* OoC vs IC Output Grid */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <div className="rounded-lg border border-sky-500/30 bg-sky-500/[0.08] p-3">
                    <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-sky-300/90">
                      Out of Combat
                    </div>
                    <div className="mt-1 font-mono-stat text-xl font-bold text-sky-300">
                      {mheal.oocPerSec.toFixed(2)}{' '}
                      <span className="text-xs font-semibold text-cyan-200/80">
                        MP/s
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[11px] text-slate-300">
                      CD: <span className="text-slate-100">{mheal.oocCooldown.toFixed(2)}s</span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/[0.07] p-3">
                    <div className="font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-amber-300/90">
                      In-Combat (+2.0s)
                    </div>
                    <div className="mt-1 font-mono-stat text-xl font-bold text-amber-300">
                      {mheal.icPerSec.toFixed(2)}{' '}
                      <span className="text-xs font-semibold text-amber-200/80">
                        MP/s
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between font-mono-stat text-[11px] text-slate-300">
                      <span>
                        CD: <span className="text-slate-100">{mheal.icCooldown.toFixed(2)}s</span>
                      </span>
                      <span className="text-[10px] text-amber-200/90">
                        {mhealIcRetainedPct}% kept
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Lv 85–90 1.42s Cooldown Plateau Callout */}
            {inCooldownPlateau && (
              <div className="flex items-start gap-3 rounded-xl border border-purple-400/45 bg-purple-500/10 px-4 py-3 text-xs text-purple-100">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-purple-300" />
                <p className="leading-relaxed">
                  <strong className="font-display text-purple-200">
                    Live Lv 85–90 Cooldown Plateau (1.42s):
                  </strong>{' '}
                  Between Level 85 and Level 90, pet activation cooldown stays
                  flat at <span className="font-mono-stat font-bold text-purple-200">1.42s</span>{' '}
                  while every level still scales up your HP/MP healed per tick
                  (60→69 HP, 28→33 MP). Pushing into Divine (Lv 91→100) breaks
                  the plateau and drops cooldown all the way down to{' '}
                  <span className="font-mono-stat font-bold text-amber-300">1.00s</span>{' '}
                  at Lv 100!
                </p>
              </div>
            )}

            {/* Vital Combat VIT / DEF Mini-Panel */}
            <div className="rounded-xl border border-[#222c4a] bg-[#0b0f1b] p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-amber-300" />
                  <h4 className="font-display text-sm font-bold tracking-wide text-slate-100">
                    Vital Combat VIT / DEF Breakpoint Checker
                  </h4>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/12 px-2.5 py-1 font-mono-stat text-xs">
                    <span className="text-slate-300">In-Combat Duration:</span>
                    <span className="font-bold text-rose-200">
                      {icDuration.toFixed(2)}s
                    </span>
                    <span className="text-[10px] text-slate-400">(floor 1.0s)</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1 font-mono-stat text-xs">
                    <span className="text-slate-300">IC Trigger:</span>
                    <span className="font-bold text-emerald-200">
                      {icDamageThreshold} dmg
                    </span>
                    <span className="text-[10px] text-slate-400">(cap 60)</span>
                  </div>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-4 md:grid-cols-3">
                {/* VIT Slider */}
                <div className="rounded-lg border border-[#1d253d] bg-[#090b12] px-3 py-2.5">
                  <div className="flex items-center justify-between font-mono-stat text-xs">
                    <span className="text-slate-300">Player VIT</span>
                    <span className="font-bold text-rose-300">{playerVit} VIT</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={110}
                    value={playerVit}
                    aria-label="Player Vitality"
                    onChange={(e) => setPlayerVit(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#1a2238] accent-rose-400"
                  />
                  <div className="mt-1 flex justify-between font-mono-stat text-[10px] text-slate-500">
                    <span>30</span>
                    <span>50</span>
                    <span>75</span>
                    <span>110</span>
                  </div>
                </div>

                {/* DEF Slider */}
                <div className="rounded-lg border border-[#1d253d] bg-[#090b12] px-3 py-2.5">
                  <div className="flex items-center justify-between font-mono-stat text-xs">
                    <span className="text-slate-300">Total DEF</span>
                    <span className="font-bold text-emerald-300">{playerDef} DEF</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={125}
                    value={playerDef}
                    aria-label="Player Defense"
                    onChange={(e) => setPlayerDef(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#1a2238] accent-emerald-400"
                  />
                  <div className="mt-1 flex justify-between font-mono-stat text-[10px] text-slate-500">
                    <span>15</span>
                    <span>45</span>
                    <span>85</span>
                    <span>125</span>
                  </div>
                </div>

                {/* Armor Exalt Tier Slider */}
                <div className="rounded-lg border border-[#1d253d] bg-[#090b12] px-3 py-2.5">
                  <div className="flex items-center justify-between font-mono-stat text-xs">
                    <span className="text-slate-300">Armor Exalt Tier</span>
                    <span className="font-bold text-amber-300">
                      Tier {armorExaltTier} / 5{' '}
                      <span className="text-[10px] text-slate-400">
                        (-{(armorExaltTier * 0.2).toFixed(1)}s)
                      </span>
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={5}
                    step={1}
                    value={armorExaltTier}
                    aria-label="Armor Exalt Tier"
                    onChange={(e) => setArmorExaltTier(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#1a2238] accent-amber-400"
                  />
                  <div className="mt-1 flex justify-between font-mono-stat text-[10px] text-slate-500">
                    <span>0</span>
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                    <span>5</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Class Perma-Buff & Spam Checker */}
            <div>
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h4 className="font-display text-base font-bold tracking-wide text-slate-100">
                    Class Perma-Buff &amp; Ability Spam Checker
                  </h4>
                  <p className="text-xs text-slate-400">
                    Combines your <span className="font-mono-stat text-cyan-300">Lv {mhealLevel} MHeal</span>{' '}
                    with each class’s base 8/8 WIS natural MP regen (doubled Out-of-Combat).
                  </p>
                </div>
                <span className="font-mono-stat text-[11px] text-slate-400">
                  MHeal: <span className="text-sky-300">{mheal.oocPerSec.toFixed(1)} OoC</span> ·{' '}
                  <span className="text-amber-300">{mheal.icPerSec.toFixed(1)} IC</span> MP/s
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
                {classBenchmarkRows.map(
                  ({
                    benchmark: b,
                    oocCombined,
                    icCombined,
                    meetsOoc,
                    meetsIc,
                    shortfall,
                    oocPct,
                    icPct,
                  }) => {
                    const statusBadge =
                      meetsOoc && meetsIc ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/55 bg-emerald-500/18 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          PERMA OoC + IC
                        </span>
                      ) : meetsOoc ? (
                        <span className="inline-flex items-center gap-1 rounded-md border border-cyan-400/50 bg-cyan-500/16 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-cyan-200">
                          <CheckCircle2 className="h-3 w-3" />
                          PERMA OoC
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/50 bg-amber-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
                          NEEDS +{shortfall.toFixed(1)} MP/s
                        </span>
                      );

                    return (
                      <article
                        key={b.classId}
                        className="flex flex-col rounded-xl border border-[#212a46] bg-[#0b0f1b] p-3.5 transition-colors hover:border-[#34436e]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#283354] bg-[#090b12] p-1">
                              <ClassSprite
                                classId={b.classId}
                                alt={b.className}
                                className="h-7 w-7"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <h5 className="font-display text-sm font-bold text-slate-100">
                                  {b.className}
                                </h5>
                                <span className="font-mono-stat text-[10px] text-indigo-300">
                                  {b.naturalWisBaseline} WIS
                                </span>
                              </div>
                              <div className="truncate text-[11px] font-medium text-slate-300">
                                {b.goalLabel}
                              </div>
                              <div className="truncate font-mono-stat text-[10px] text-slate-500">
                                {b.abilityExample}
                              </div>
                            </div>
                          </div>

                          <div className="shrink-0">{statusBadge}</div>
                        </div>

                        {/* MP/s Comparison Bars */}
                        <div className="mt-3 space-y-2 rounded-lg border border-[#1a2239] bg-[#090b12] p-2.5 font-mono-stat text-[11px]">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">
                                OoC Total{' '}
                                <span className="text-sky-300 font-semibold">
                                  {oocCombined.toFixed(1)}
                                </span>
                                <span className="text-slate-500">
                                  {' '}
                                  / {b.mpPerSecNeeded} MP/s
                                </span>
                              </span>
                              <span
                                className={
                                  meetsOoc
                                    ? 'text-emerald-300 font-semibold'
                                    : 'text-amber-300 font-semibold'
                                }
                              >
                                {oocPct}%
                              </span>
                            </div>
                            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#171e33]">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  meetsOoc ? 'bg-emerald-400' : 'bg-amber-400'
                                }`}
                                style={{ width: `${oocPct}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-slate-400">
                                IC Total{' '}
                                <span className="text-amber-300 font-semibold">
                                  {icCombined.toFixed(1)}
                                </span>
                                <span className="text-slate-500">
                                  {' '}
                                  / {b.mpPerSecNeeded} MP/s
                                </span>
                              </span>
                              <span
                                className={
                                  meetsIc
                                    ? 'text-emerald-300 font-semibold'
                                    : 'text-slate-400'
                                }
                              >
                                {icPct}%
                              </span>
                            </div>
                            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#171e33]">
                              <div
                                className={`h-full rounded-full transition-all ${
                                  meetsIc ? 'bg-emerald-400' : 'bg-cyan-500/75'
                                }`}
                                style={{ width: `${icPct}%` }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Enchant Tip */}
                        <p className="mt-2.5 flex-1 text-[11px] leading-relaxed text-slate-400">
                          <span className="font-semibold text-purple-300">
                            2026 Tip:
                          </span>{' '}
                          {b.enchantTip}
                        </p>

                        {/* Jump to Class Guide */}
                        <div className="mt-3 pt-2.5 border-t border-[#192138]">
                          <button
                            type="button"
                            onClick={() => onSelectClass(b.classId)}
                            className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#273355] bg-[#101627] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-200 transition-all hover:border-amber-400/55 hover:bg-amber-500/12 hover:text-amber-100"
                          >
                            <span>Open {b.className} Guide</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  },
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          SECTION 2 — ZERO-TO-DIVINE FUSION & PET YARD COST ROADMAP
      ==================================================================== */}
      {showSection('fusion') && (
        <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
          <div className="h-1 w-full bg-gradient-to-r from-rose-400 via-amber-400 to-purple-400" />
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/12 text-amber-300">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                    2. Zero-to-Divine Fusion &amp; Pet Yard Cost Roadmap
                  </h3>
                  <p className="text-xs text-slate-400">
                    Exact Pet Yard upgrades, fusion fees, feed costs, and
                    minimum Feed Power thresholds across all 5 tiers.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 font-mono-stat text-[11px]">
                <span className="rounded-lg border border-purple-400/35 bg-purple-500/10 px-2.5 py-1 text-purple-200">
                  Yard Total: {formatNumber(TOTAL_YARD_FAME)} Fame ({formatNumber(TOTAL_YARD_GOLD)}g)
                </span>
                <span className="rounded-lg border border-amber-400/35 bg-amber-500/10 px-2.5 py-1 text-amber-200">
                  16→1 Tree Fusions: {formatNumber(FULL_TREE_FUSION_FAME)} Fame
                </span>
              </div>
            </div>

            {/* DO NOT BRICK YOUR PET CALLOUT */}
            <div className="rounded-xl border border-rose-500/45 bg-gradient-to-r from-rose-500/14 via-amber-500/10 to-[#111524] p-4 shadow-md shadow-rose-950/30">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-rose-400/50 bg-rose-500/20 text-rose-300">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-rose-200 sm:text-base">
                    DO NOT BRICK YOUR PET — EXACT FUSION RULES
                  </h4>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                      <span>
                        <strong className="text-amber-200">
                          Max Ability 1 ONLY on BOTH pets
                        </strong>{' '}
                        (<span className="font-mono-stat text-amber-200">30+30→50</span>,{' '}
                        <span className="font-mono-stat text-emerald-200">50+50→70</span>,{' '}
                        <span className="font-mono-stat text-cyan-200">70+70→90</span>,{' '}
                        <span className="font-mono-stat text-purple-200">90+90→100</span>) —{' '}
                        <strong className="text-rose-200">
                          ALWAYS verify the fusion preview says{' '}
                          <span className="rounded border border-emerald-400/50 bg-emerald-500/20 px-1.5 py-0.5 font-mono-stat text-[11px] text-emerald-200">
                            MAXED
                          </span>
                        </strong>{' '}
                        before clicking Fuse!
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>
                        <strong className="text-slate-100">Left Slot</strong> =
                        primary pet (keeps its exact abilities, skin, and
                        family).{' '}
                        <strong className="text-rose-200">Right Slot</strong> =
                        sacrificed fodder pet (must be the{' '}
                        <strong>same rarity &amp; same family</strong>).
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>
                        <strong className="text-cyan-200">F2P Tradeoff:</strong>{' '}
                        <em>Max 1st Only</em> saves total Feed Power, while{' '}
                        <em>Max 1st + 2nd</em> saves huge Fame because feeding
                        jumps steeply each tier (
                        <span className="font-mono-stat text-amber-200">
                          175 → 625 → 1,750 Fame/feed
                        </span>
                        ).
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Desktop Responsive Cost Table */}
            <div className="hidden overflow-x-auto rounded-xl border border-[#222b47] bg-[#090b12] md:block">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#1f2842] bg-[#0d1220] font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3">Rarity</th>
                    <th className="px-3 py-3">Max Cap</th>
                    <th className="px-3 py-3">Abilities</th>
                    <th className="px-3 py-3">Pet Yard Upgrade</th>
                    <th className="px-3 py-3">Fusion Cost (Next Tier)</th>
                    <th className="px-3 py-3">Feed / Item</th>
                    <th className="px-4 py-3 text-right">Rec. Min FP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#182036]">
                  {PET_RARITY_TIERS.map((tier) => {
                    const rarityKey = TIER_BY_ACCENT[tier.accent];
                    const style = RARITY_STYLES[rarityKey];
                    return (
                      <tr
                        key={tier.rarity}
                        className="transition-colors hover:bg-[#111729]/80"
                      >
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-display text-xs font-bold tracking-wide ${style.badge}`}
                          >
                            {tier.rarity}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 font-mono-stat font-bold text-slate-100">
                          Lv {tier.maxLevel}
                        </td>
                        <td className="px-3 py-3.5 text-slate-300">
                          {tier.abilitiesUnlocked}
                        </td>
                        <td className="px-3 py-3.5 font-mono-stat">
                          {tier.yardUpgradeFame !== null ? (
                            <div>
                              <span className="font-bold text-purple-200">
                                {formatNumber(tier.yardUpgradeFame)} Fame
                              </span>
                              <div className="text-[10px] text-amber-300/85">
                                {formatNumber(tier.yardUpgradeGold ?? 0)} Gold
                              </div>
                            </div>
                          ) : (
                            <span className="text-slate-500">Starter Yard</span>
                          )}
                        </td>
                        <td className="px-3 py-3.5">
                          {tier.fuseToNextFame !== null ? (
                            <div>
                              <div className="font-mono-stat font-bold text-cyan-200">
                                {formatNumber(tier.fuseToNextFame)} Fame{' '}
                                <span className="font-normal text-amber-300/85">
                                  · {formatNumber(tier.fuseToNextGold ?? 0)} Gold
                                </span>
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {tier.fuseTargetLabel}
                              </div>
                            </div>
                          ) : (
                            <span className="font-mono-stat font-semibold text-amber-300">
                              {tier.fuseTargetLabel}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 font-mono-stat">
                          <div className="font-bold text-rose-200">
                            {formatNumber(tier.feedFame)} Fame
                          </div>
                          <div className="text-[10px] text-amber-300/85">
                            {formatNumber(tier.feedGold)} Gold
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <span className="inline-flex rounded-md border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono-stat text-[11px] font-bold text-emerald-200">
                            {tier.recommendedMinFp}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Rarity Cards */}
            <div className="grid grid-cols-1 gap-3 md:hidden">
              {PET_RARITY_TIERS.map((tier) => {
                const rarityKey = TIER_BY_ACCENT[tier.accent];
                const style = RARITY_STYLES[rarityKey];
                return (
                  <div
                    key={tier.rarity}
                    className={`rounded-xl border border-[#222b47] border-l-2 bg-[#090b12] p-3.5 ${style.rowAccent}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-md border px-2 py-0.5 font-display text-xs font-bold ${style.badge}`}
                        >
                          {tier.rarity}
                        </span>
                        <span className="font-mono-stat text-xs font-bold text-slate-100">
                          Cap Lv {tier.maxLevel}
                        </span>
                      </div>
                      <span className="rounded-md border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-emerald-200">
                        {tier.recommendedMinFp}
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2 font-mono-stat text-[11px]">
                      <div className="rounded-lg border border-[#1a2238] bg-[#0d111e] p-2">
                        <div className="text-[10px] text-slate-400">Yard Upgrade</div>
                        <div className="mt-0.5 font-bold text-purple-200">
                          {tier.yardUpgradeFame !== null
                            ? `${formatNumber(tier.yardUpgradeFame)} F / ${formatNumber(tier.yardUpgradeGold ?? 0)}g`
                            : 'Starter Yard'}
                        </div>
                      </div>
                      <div className="rounded-lg border border-[#1a2238] bg-[#0d111e] p-2">
                        <div className="text-[10px] text-slate-400">Feed Cost</div>
                        <div className="mt-0.5 font-bold text-rose-200">
                          {formatNumber(tier.feedFame)} F / {formatNumber(tier.feedGold)}g
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-[11px] text-slate-300">
                      <span>{tier.abilitiesUnlocked}</span>
                      <span className="font-mono-stat text-cyan-200">
                        {tier.fuseToNextFame !== null
                          ? `Fuse: ${formatNumber(tier.fuseToNextFame)} F (${formatNumber(tier.fuseToNextGold ?? 0)}g)`
                          : tier.fuseTargetLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          SECTION 3 — BEST ABILITY COMBOS, EGG ODDS & WARDROBE FAMILY SWAP
      ==================================================================== */}
      {showSection('abilities') && (
        <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
          <div className="h-1 w-full bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400" />
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/12 text-emerald-300">
                <Egg className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                  3. Best Ability Combos, Egg Hatching Odds &amp; Wardrobe Family Swap
                </h3>
                <p className="text-xs text-slate-400">
                  Target Heal + Magic Heal + Electric, prioritize Humanoid eggs,
                  and abuse Pet Wardrobe Family Swaps to never waste a good hatch.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* LEFT COLUMN: Ability Tier Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
                    Pet Ability Tier List
                  </h4>
                  <span className="font-mono-stat text-[11px] text-amber-300">
                    BiS: Heal / MHeal / Electric
                  </span>
                </div>

                {PET_ABILITY_GUIDES.map((ab) => {
                  const style = ABILITY_TIER_STYLES[ab.tier];
                  return (
                    <article
                      key={ab.name}
                      className={`overflow-hidden rounded-xl border ${style.card}`}
                    >
                      <div
                        className={`h-0.5 w-full bg-gradient-to-r ${style.stripe}`}
                      />
                      <div className="p-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex min-w-8 items-center justify-center rounded-md border px-2 py-0.5 font-mono-stat text-xs font-extrabold ${style.badge}`}
                            >
                              {ab.tier}
                            </span>
                            <h5 className="font-display text-sm font-bold text-slate-100">
                              {ab.name}
                            </h5>
                          </div>
                          <span
                            className={`font-mono-stat text-[10px] font-semibold uppercase tracking-wider ${style.roleText}`}
                          >
                            {ab.slotRole}
                          </span>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {ab.summary}
                        </p>

                        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.06] px-2.5 py-2 text-[11px] leading-relaxed text-slate-200">
                            <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                              Pros:{' '}
                            </span>
                            {ab.pros}
                          </div>
                          <div className="rounded-lg border border-rose-500/20 bg-rose-500/[0.05] px-2.5 py-2 text-[11px] leading-relaxed text-slate-300">
                            <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-rose-300">
                              Cons:{' '}
                            </span>
                            {ab.cons}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* RIGHT COLUMN: Egg Odds + Wardrobe Family Swap */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-200">
                    Egg Family Hatching Odds
                  </h4>
                  <span className="font-mono-stat text-[11px] text-emerald-300">
                    Humanoid = 100% Heal Slot 1
                  </span>
                </div>

                {/* Pet Egg Family Cards */}
                <div className="space-y-2.5">
                  {PET_EGG_FAMILIES.map((egg) => {
                    const style = EGG_RATING_STYLES[egg.rating];
                    const isHumanoid = egg.family === 'Humanoid';
                    return (
                      <article
                        key={egg.family}
                        className={`rounded-xl border p-3.5 ${style.card}`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {isHumanoid && (
                              <Crown className="h-4 w-4 text-amber-300" />
                            )}
                            <h5 className="font-display text-sm font-bold text-slate-50">
                              {egg.family}
                            </h5>
                            <span
                              className={`rounded-md border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${style.badge}`}
                            >
                              {isHumanoid ? '#1 Best' : egg.rating}
                            </span>
                          </div>
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold ${style.odds}`}
                          >
                            {egg.healMhealOdds}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-300">
                          {egg.starterNotes}
                        </p>
                      </article>
                    );
                  })}
                </div>

                {/* Glowing Cyan Pet Wardrobe Family Swap Box */}
                <div className="mt-auto overflow-hidden rounded-xl border border-cyan-400/50 bg-gradient-to-br from-cyan-500/15 via-[#0e1a2b] to-[#090d16] p-4 shadow-[0_0_24px_rgba(34,211,238,0.12)]">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/55 bg-cyan-500/20 text-cyan-200">
                      <RefreshCw className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h5 className="font-display text-sm font-bold tracking-wide text-cyan-100 sm:text-base">
                          Pet Wardrobe Family Swap
                        </h5>
                        <span className="rounded-md border border-cyan-400/50 bg-cyan-500/20 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-cyan-200">
                          GAME CHANGER
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap gap-2 font-mono-stat text-[11px]">
                        <span className="rounded-lg border border-cyan-400/35 bg-[#090f1a] px-2.5 py-1 text-cyan-200">
                          <strong>200 Fame</strong> · Same-Family Skin Swap
                        </span>
                        <span className="rounded-lg border border-amber-400/45 bg-[#090f1a] px-2.5 py-1 text-amber-200">
                          <strong>1,000 Fame</strong> / 100 Gold · Change Pet Family
                        </span>
                      </div>

                      <p className="mt-2.5 text-xs leading-relaxed text-cyan-50/90">
                        <strong>Crack EVERY egg that drops!</strong> Applying an
                        unlocked skin from another family in the Pet Wardrobe
                        changes your pet’s Family for just{' '}
                        <span className="font-mono-stat font-bold text-amber-200">
                          1,000 Fame
                        </span>
                        . That means you can keep a{' '}
                        <span className="font-semibold text-emerald-200">
                          Heal / MHeal / Electric
                        </span>{' '}
                        hatch from <em>any</em> egg family — and turn any spare
                        Uncommon/Rare egg into fusion fodder for your main pet!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ====================================================================
          SECTION 4 — BEST F2P FEED POWER FARMS & FREE PET FOOD GUIDE
      ==================================================================== */}
      {showSection('farms') && (
        <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
          <div className="h-1 w-full bg-gradient-to-r from-purple-400 via-amber-400 to-emerald-400" />
          <div className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/12 text-purple-300">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-slate-50">
                    4. Best F2P Feed Power Farms &amp; Free Pet Food Guide
                  </h3>
                  <p className="text-xs text-slate-400">
                    Hover any item sprite for live stats, or click a dungeon
                    portal to jump straight into Loot Finder.
                  </p>
                </div>
              </div>
              <span className="font-mono-stat text-[11px] text-amber-300">
                Forge Loop: Dismantle Junk UTs → 750 FP Planewalkers
              </span>
            </div>

            {/* F2P Feed Power Farms Grid */}
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {F2P_FEED_POWER_FARMS.map((farm) => {
                const dungeonMeta = findDungeonByName(farm.dungeon);
                const fpColor =
                  farm.feedPower >= 1000
                    ? 'border-amber-400/55 bg-amber-500/18 text-amber-200'
                    : farm.feedPower >= 750
                      ? 'border-purple-400/50 bg-purple-500/16 text-purple-200'
                      : 'border-cyan-400/45 bg-cyan-500/14 text-cyan-200';

                return (
                  <article
                    key={`${farm.itemName}-${farm.dungeon}`}
                    className="flex flex-col rounded-xl border border-[#222b47] bg-[#0b0f1b] p-4 transition-all hover:border-purple-400/45 hover:bg-[#0d1221]"
                  >
                    <div className="flex items-start gap-3">
                      <ItemSprite
                        itemName={farm.itemName}
                        slot={farm.slot}
                        tierKind={farm.tierKind}
                        size="sm"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="font-display text-sm font-bold leading-snug text-slate-100">
                              {farm.itemName}
                            </h4>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <span className="rounded border border-[#2b3658] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-slate-300">
                                {farm.tierKind} · {farm.slot}
                              </span>
                              <span className="rounded border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-emerald-200">
                                {farm.bestFor}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono-stat text-xs font-extrabold ${fpColor}`}
                          >
                            {formatNumber(farm.feedPower)} FP
                          </span>
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                          {farm.note}
                        </p>
                      </div>
                    </div>

                    {/* Footer Dungeon Jump Button */}
                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#192138] pt-3">
                      <span className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-500">
                        Farm Source
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenLootFinder(farm.dungeon)}
                        title={`Open ${farm.dungeon} in Loot Finder`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#283457] bg-[#101628] px-2.5 py-1 text-xs font-medium text-slate-200 transition-all hover:border-cyan-400/55 hover:bg-cyan-500/12 hover:text-cyan-100"
                      >
                        {dungeonMeta ? (
                          <img
                            src={dungeonMeta.sprite}
                            alt={dungeonMeta.name}
                            loading="lazy"
                            decoding="async"
                            className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                          />
                        ) : (
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                        )}
                        <span>{farm.dungeon}</span>
                        <ArrowRight className="h-3 w-3 text-slate-400" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Free Pet Food Reference Strip */}
            <div className="rounded-xl border border-[#232d4c] bg-[#090b12] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4 text-amber-300" />
                  <h4 className="font-display text-sm font-bold tracking-wide text-slate-100">
                    Free Login Calendar, Mission &amp; Battle Pass Pet Food Reference
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-stat text-[11px] text-slate-400">
                  <Utensils className="h-3.5 w-3.5 text-amber-300" />
                  Save 2,300+ FP food for Divine!
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {FREE_PET_FOOD_TABLE.map((food) => {
                  const isDivineTier = food.feedPower >= 2300;
                  return (
                    <div
                      key={food.name}
                      className={`rounded-lg border p-3 ${
                        isDivineTier
                          ? 'border-amber-400/35 bg-gradient-to-br from-amber-500/[0.09] to-[#0d111e]'
                          : 'border-[#1d253d] bg-[#0d111e]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-xs font-bold text-slate-100">
                          {food.name}
                        </span>
                        <span
                          className={`shrink-0 rounded-md border px-2 py-0.5 font-mono-stat text-[11px] font-extrabold ${
                            isDivineTier
                              ? 'border-amber-400/50 bg-amber-500/18 text-amber-200'
                              : 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                          }`}
                        >
                          {formatNumber(food.feedPower)} FP
                        </span>
                      </div>
                      <div className="mt-1.5 text-[11px] text-slate-400">
                        <span className="text-slate-500">Source:</span>{' '}
                        {food.source}
                      </div>
                      <div className="mt-1 font-mono-stat text-[10px] font-semibold text-emerald-300">
                        Best Use: {food.bestUse}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
