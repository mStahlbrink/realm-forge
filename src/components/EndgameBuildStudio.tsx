import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Backpack,
  Compass,
  Crown,
  Gem,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type {
  ClassGuide,
  EndgameBuildLoadout,
  EquipmentSlot,
  SlotEnchantGuide,
} from '../types/rotmg';
import { sortGearBySlot } from '../utils/gearSort';
import { SlotIcon } from './RotmgIcons';
import { ItemSprite } from './RotmgSprites';
import { EnchantTarotTrigger } from './EnchantTarotTooltip';

export interface EndgameBuildStudioProps {
  classGuide: ClassGuide;
  onDungeonClick?: (dungeonName: string) => void;
}

type BuildSlotKey = 'weapon' | 'ability' | 'armor' | 'ring';

interface SlotVisualConfig {
  key: BuildSlotKey;
  slot: EquipmentSlot;
  label: string;
  frameBorder: string;
  frameBg: string;
  iconColor: string;
  tagColor: string;
  cardBorder: string;
  topAccent: string;
}

const BUILD_SLOTS: SlotVisualConfig[] = [
  {
    key: 'weapon',
    slot: 'Weapon',
    label: 'Weapon',
    frameBorder: 'border-amber-400/50',
    frameBg: 'bg-amber-500/10',
    iconColor: 'text-amber-300',
    tagColor: 'text-amber-300',
    cardBorder: 'border-amber-500/25 hover:border-amber-400/50',
    topAccent: 'from-amber-400/80 via-amber-500/30 to-transparent',
  },
  {
    key: 'ability',
    slot: 'Ability',
    label: 'Ability',
    frameBorder: 'border-cyan-400/50',
    frameBg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-300',
    tagColor: 'text-cyan-300',
    cardBorder: 'border-cyan-500/25 hover:border-cyan-400/50',
    topAccent: 'from-cyan-400/80 via-cyan-500/30 to-transparent',
  },
  {
    key: 'armor',
    slot: 'Armor',
    label: 'Armor',
    frameBorder: 'border-purple-400/50',
    frameBg: 'bg-purple-500/10',
    iconColor: 'text-purple-300',
    tagColor: 'text-purple-300',
    cardBorder: 'border-purple-500/25 hover:border-purple-400/50',
    topAccent: 'from-purple-400/80 via-purple-500/30 to-transparent',
  },
  {
    key: 'ring',
    slot: 'Ring',
    label: 'Ring',
    frameBorder: 'border-orange-400/50',
    frameBg: 'bg-orange-500/10',
    iconColor: 'text-orange-300',
    tagColor: 'text-orange-300',
    cardBorder: 'border-orange-500/25 hover:border-orange-400/50',
    topAccent: 'from-orange-400/80 via-orange-500/30 to-transparent',
  },
];

const ENCHANT_SLOT_STYLES: Record<
  SlotEnchantGuide['slot'],
  {
    iconWrap: string;
    chipClass: string;
    borderAccent: string;
  }
> = {
  Weapon: {
    iconWrap: 'border-amber-400/40 bg-amber-500/10 text-amber-300',
    chipClass: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
    borderAccent: 'border-t-amber-400/70',
  },
  Ability: {
    iconWrap: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-300',
    chipClass: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200',
    borderAccent: 'border-t-cyan-400/70',
  },
  Armor: {
    iconWrap: 'border-purple-400/40 bg-purple-500/10 text-purple-300',
    chipClass: 'border-purple-500/30 bg-purple-500/10 text-purple-200',
    borderAccent: 'border-t-purple-400/70',
  },
  Ring: {
    iconWrap: 'border-orange-400/40 bg-orange-500/10 text-orange-300',
    chipClass: 'border-orange-500/30 bg-orange-500/10 text-orange-200',
    borderAccent: 'border-t-orange-400/70',
  },
};

function getBadgeStyle(badge: string): string {
  const upper = badge.toUpperCase();
  if (upper.includes('PRIMARY') || (upper.includes('BIS') && !upper.includes('NON-ALIEN'))) {
    return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
  }
  if (upper.includes('NEO') || upper.includes('ALIEN')) {
    return 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200';
  }
  if (upper.includes('NON-ALIEN') || upper.includes('DPS')) {
    return 'border-purple-400/45 bg-purple-500/15 text-purple-200';
  }
  if (upper.includes('TANK') || upper.includes('COMFORT') || upper.includes('UTILITY')) {
    return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200';
  }
  return 'border-orange-400/45 bg-orange-500/15 text-orange-200';
}

function getSlotSubtype(classGuide: ClassGuide, key: BuildSlotKey): string {
  switch (key) {
    case 'weapon':
      return classGuide.weaponType;
    case 'ability':
      return classGuide.abilityType;
    case 'armor':
      return `${classGuide.armorType} Armor`;
    case 'ring':
      return 'Accessory';
  }
}

export function EndgameBuildStudio({
  classGuide,
  onDungeonClick,
}: EndgameBuildStudioProps) {
  const [selectedBuildId, setSelectedBuildId] = useState<string>('');

  const activeBuild: EndgameBuildLoadout | undefined =
    classGuide.endgameBuilds.find((b) => b.id === selectedBuildId) ??
    classGuide.endgameBuilds[0];

  const sortedSwapouts = useMemo(
    () => sortGearBySlot(classGuide.essentialSwapouts),
    [classGuide.essentialSwapouts],
  );

  const renderSourceBadge = (source: string) => {
    if (onDungeonClick) {
      return (
        <button
          type="button"
          onClick={() => onDungeonClick(source)}
          title={`Search "${source}" in Loot Finder`}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#283252] bg-[#0b0e18] px-2.5 py-1 text-left text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-200"
        >
          <Compass className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
          <span className="line-clamp-1">{source}</span>
        </button>
      );
    }

    return (
      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#283252] bg-[#0b0e18] px-2.5 py-1 text-xs font-medium text-slate-300">
        <Compass className="h-3.5 w-3.5 shrink-0 text-slate-400" />
        <span className="line-clamp-1">{source}</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Section 1: Interactive Build Switcher + 4-Slot RotMG Loadout HUD */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#131829] via-[#101421] to-[#131829] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Crown className="h-5 w-5 text-amber-400" />
                <h2 className="font-display text-xl font-bold tracking-wide text-slate-100">
                  Endgame Build Studio
                </h2>
                <span className="rounded-full border border-[#2a3456] bg-[#090b12] px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                  {classGuide.endgameBuilds.length}{' '}
                  {classGuide.endgameBuilds.length === 1 ? 'Loadout' : 'Loadouts'}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-400">
                Compare curated 2026 {classGuide.name} endgame configurations and inspect drop
                sources across all 4 equipment slots.
              </p>
            </div>

            {classGuide.endgameBuilds.length > 0 && (
              <div
                role="tablist"
                aria-label={`${classGuide.name} endgame builds`}
                className="flex flex-wrap gap-2"
              >
                {classGuide.endgameBuilds.map((build) => {
                  const isActive = activeBuild?.id === build.id;
                  return (
                    <button
                      key={build.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedBuildId(build.id)}
                      className={`group flex items-center gap-2 rounded-xl border px-3.5 py-2 text-left transition-all ${
                        isActive
                          ? 'border-amber-400/60 bg-amber-500/12 text-white shadow-md shadow-amber-950/30'
                          : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:bg-[#141a2b] hover:text-slate-100'
                      }`}
                    >
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${getBadgeStyle(
                          build.badge,
                        )}`}
                      >
                        {build.badge}
                      </span>
                      <span className="font-display text-sm font-semibold">{build.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {activeBuild ? (
          <div className="p-5 sm:p-6">
            {/* Active Build Summary Banner */}
            <div className="mb-5 flex flex-col gap-2 rounded-xl border border-[#232c48] bg-[#0b0e18]/90 px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest ${getBadgeStyle(
                      activeBuild.badge,
                    )}`}
                  >
                    {activeBuild.badge}
                  </span>
                  <h3 className="font-display text-base font-bold text-slate-100">
                    {activeBuild.name}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{activeBuild.summary}</p>
              </div>
            </div>

            {/* Visual 4-Slot RotMG Equipment Bar */}
            <div className="bg-vault-grid rounded-2xl border border-[#242e4d] bg-[#090b12] p-4 shadow-inner shadow-black/60">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-mono-stat text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  RotMG Character Loadout HUD · 4 Active Slots
                </span>
                {onDungeonClick && (
                  <span className="text-[11px] text-cyan-400/90">
                    Click any source to open Loot Finder
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {BUILD_SLOTS.map((slotCfg) => {
                  const gear = activeBuild[slotCfg.key];
                  return (
                    <div
                      key={slotCfg.key}
                      className={`relative flex flex-col overflow-hidden rounded-xl border bg-[#101421] p-4 transition-colors ${slotCfg.cardBorder}`}
                    >
                      <div
                        className={`pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${slotCfg.topAccent}`}
                      />

                      <div className="flex items-start gap-3">
                        {/* In-game recessed RotMG item sprite slot */}
                        <ItemSprite
                          itemName={gear.name}
                          slot={slotCfg.slot}
                          size="lg"
                          className={`border-2 ${slotCfg.frameBorder}`}
                        />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-stat text-[10px] font-bold uppercase tracking-widest ${slotCfg.tagColor}`}
                            >
                              {slotCfg.label}
                            </span>
                            <span className="truncate font-mono-stat text-[10px] text-slate-500">
                              {getSlotSubtype(classGuide, slotCfg.key)}
                            </span>
                          </div>
                          <h4 className="mt-0.5 font-display text-base font-bold leading-snug text-slate-50">
                            {gear.name}
                          </h4>
                        </div>
                      </div>

                      <div className="mt-3">{renderSourceBadge(gear.source)}</div>

                      <p className="mt-3 flex-1 border-t border-[#1b2238] pt-2.5 text-xs leading-relaxed text-slate-300">
                        {gear.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 text-sm text-slate-400">
            No endgame builds configured for {classGuide.name}.
          </div>
        )}
      </section>

      {/* Section 2: Essential Endgame Swapout Tray */}
      <section className="rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-xl shadow-black/35 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/35 bg-purple-500/10 text-purple-300">
              <Backpack className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold tracking-wide text-slate-100">
                Essential Endgame Swapout Tray
              </h3>
              <p className="text-xs text-slate-400">
                Mandatory backpack pieces for situational clearing, survivability, and boss phases.
              </p>
            </div>
          </div>
          <span className="rounded-full border border-purple-400/30 bg-purple-500/10 px-2.5 py-0.5 font-mono-stat text-[11px] font-semibold text-purple-200">
            {classGuide.essentialSwapouts.length} Swapouts
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {sortedSwapouts.map((swap, idx) => (
            <div
              key={`${swap.slot}-${swap.name}-${idx}`}
              className="flex flex-col rounded-xl border border-[#1f2740] bg-[#0b0e18] p-4 transition-colors hover:border-[#324068]"
            >
              <div className="flex items-start gap-3">
                <ItemSprite
                  itemName={swap.name}
                  slot={swap.slot}
                  size="sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {swap.slot}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-slate-100">{swap.name}</h4>
                </div>
              </div>

              <div className="mt-2.5">{renderSourceBadge(swap.source)}</div>

              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-300">
                {swap.purpose}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: 2026 Divine 4-Slot Enchantment & Awakening Matrix */}
      <section className="rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-xl shadow-black/35 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/10 text-amber-300">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold tracking-wide text-slate-100">
                2026 Divine 4-Slot Enchantment &amp; Awakening Matrix
              </h3>
              <p className="text-xs text-slate-400">
                Optimal roll priorities, Awakened chase enchants, and exclusivity traps per slot.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/12 px-3 py-1 font-mono-stat text-[11px] font-semibold text-purple-200">
              <Sparkles className="h-3 w-3 text-purple-300" />
              <span>Hover any enchant for Tarot &amp; Artifact odds</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono-stat text-[11px] font-semibold text-amber-200">
              <Gem className="h-3.5 w-3.5 text-amber-300" />
              <span>Divine · 4 Slots</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {classGuide.enchantGuide.map((guide) => {
            const style = ENCHANT_SLOT_STYLES[guide.slot];
            return (
              <div
                key={guide.slot}
                className={`flex flex-col rounded-xl border border-[#1f2740] border-t-2 bg-[#0b0e18] p-4 ${style.borderAccent}`}
              >
                {/* Slot Card Header */}
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border ${style.iconWrap}`}
                    >
                      <SlotIcon slot={guide.slot} className="h-4 w-4" />
                    </div>
                    <h4 className="font-display text-base font-bold text-slate-100">
                      {guide.slot} Enchants
                    </h4>
                  </div>

                  {/* Decorative 4-Slot Divine Pips */}
                  <div
                    className="flex items-center gap-1"
                    title="Divine 4-Slot Enchant Capacity"
                    aria-hidden="true"
                  >
                    {[0, 1, 2, 3].map((slotIdx) => (
                      <span
                        key={slotIdx}
                        className="h-2 w-2 rotate-45 rounded-[1px] border border-amber-300/80 bg-amber-400/75 shadow-[0_0_6px_rgba(251,191,36,0.45)]"
                      />
                    ))}
                  </div>
                </div>

                {/* Prioritized Enchant Chips */}
                <div>
                  <span className="font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    Top Priority Rolls
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {guide.topPriority.map((enchant, idx) => (
                      <EnchantTarotTrigger
                        key={`${guide.slot}-prio-${idx}`}
                        enchantText={enchant}
                        className="inline-flex rounded-md"
                      >
                        <span
                          className={`inline-flex cursor-help items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-all hover:brightness-125 hover:ring-1 hover:ring-amber-300/50 ${style.chipClass}`}
                        >
                          <span className="font-mono-stat text-[10px] font-bold opacity-75">
                            #{idx + 1}
                          </span>
                          <span className="underline decoration-dotted decoration-current/45 underline-offset-2">
                            {enchant}
                          </span>
                        </span>
                      </EnchantTarotTrigger>
                    ))}
                  </div>
                </div>

                {/* Golden Sparkle Awakened Picks */}
                {guide.awakenedPicks && guide.awakenedPicks.length > 0 && (
                  <div className="mt-3.5 rounded-lg border border-amber-400/35 bg-gradient-to-br from-amber-500/12 via-amber-500/6 to-transparent p-3">
                    <div className="flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest text-amber-300">
                      <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                      <span>Awakened Picks</span>
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {guide.awakenedPicks.map((pick, idx) => (
                        <li key={`${guide.slot}-awakened-${idx}`}>
                          <EnchantTarotTrigger
                            enchantText={pick}
                            className="-mx-1.5 flex w-full items-start gap-2 rounded-md px-1.5 py-0.5 text-xs leading-relaxed text-amber-100 transition-all hover:bg-amber-400/12 hover:text-amber-50 hover:ring-1 hover:ring-amber-300/40"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-amber-300" />
                            <span className="underline decoration-dotted decoration-amber-300/45 underline-offset-2">
                              {pick}
                            </span>
                          </EnchantTarotTrigger>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Incompatibility / Stat Notes */}
                {guide.avoidOrNote && (
                  <div className="mt-3.5 flex items-start gap-2 rounded-lg border border-rose-500/25 bg-rose-500/8 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                    <span>{guide.avoidOrNote}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Budget Exalt-Ready Checkpoint Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-[#0e1920] via-[#101421] to-[#111827] p-5 shadow-lg shadow-black/35">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-emerald-400 via-cyan-400 to-amber-400" />
        <div className="flex flex-col gap-3 pl-2 sm:flex-row sm:items-start">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold tracking-wide text-emerald-200">
                Budget Exalt-Ready Checkpoint
              </h3>
              <span className="inline-flex items-center gap-1 rounded border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                <Wrench className="h-3 w-3" />
                O3 / Shatters / MV Minimum
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{classGuide.budgetCheckpoint}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
