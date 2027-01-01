import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowDownUp,
  Check,
  CheckCircle2,
  Coins,
  Crown,
  Dices,
  Flame,
  Gem,
  Layers,
  Lock,
  Plus,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Swords,
  TrendingUp,
  Unlock,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import {
  SIM_ARTIFACTS,
  SIM_ARTIFACT_BY_ID,
  SIM_AWAKENED_PRESETS,
  SIM_BASE_DUST_BY_SLOTS,
  SIM_ENCHANTS,
  SIM_ENCHANT_BY_ID,
  SIM_ENCHANT_GROUPS,
  SIM_LOCK_MULTIPLIERS,
  areEnchantsCompatible,
  computeOptimalLockPlan,
  findBestArtifactsForTarget,
  getArtifactMultiplier,
  getEligibleEnchants,
  isPoolIncluded,
  simulateTestRoll,
  validateTargetBuild,
  type SimArtifactRank,
  type SimDustColor,
  type SimEnchantEntry,
  type SimSlot,
  type SimTestRollOutcome,
} from '../data/enchantSimData';
import { ARTIFACT_BY_ID } from '../data/tarotEnchants';

interface SimQuickPreset {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  badgeTone: 'amber' | 'cyan' | 'emerald' | 'rose';
  slot: SimSlot;
  presetId: string | null;
  totalSlots: 1 | 2 | 3 | 4;
  itemDustColor: SimDustColor;
  targetIds: string[];
  artifactId: string | null;
}

const QUICK_PRESETS: readonly SimQuickPreset[] = [
  {
    id: 'divine-dps-weapon',
    label: 'Divine DPS Weapon',
    subtitle: 'Flurry + ATT -SPD Tradeoff + Rel ATT · Ivory Heart',
    badge: 'DPS Meta',
    badgeTone: 'amber',
    slot: 'Weapon',
    presetId: null,
    totalSlots: 4,
    itemDustColor: 'purple',
    targetIds: [
      'flurry-of-blows',
      'attack-minus-speed-tradeoff-iv',
      'relative-attack-bonus-iv',
    ],
    artifactId: 'ivory-heart',
  },
  {
    id: 'katalonian-neo-matrix',
    label: 'Katalonian Neo Matrix',
    subtitle: 'Katalonian Matrix + DEF -SPD Tradeoff · Katalund Tech',
    badge: 'Awakened',
    badgeTone: 'cyan',
    slot: 'Armor',
    presetId: 'neo-protective-matrix',
    totalSlots: 4,
    itemDustColor: 'purple',
    targetIds: [
      'katalonian-matrix-enhancement',
      'defense-minus-speed-tradeoff-iv',
    ],
    artifactId: 'katalund-technology',
  },
  {
    id: 'four-slot-loot-ring',
    label: '4-Slot Loot Ring',
    subtitle: 'Lucky Streak + Loot Bonus IV · Wheel of Fortune',
    badge: 'Loot Farm',
    badgeTone: 'emerald',
    slot: 'Ring',
    presetId: null,
    totalSlots: 4,
    itemDustColor: 'green',
    targetIds: ['lucky-streak', 'loot-bonus-iv'],
    artifactId: 'the-wheel-of-fortune',
  },
  {
    id: 'ability-casting-conflict',
    label: 'Ability Casting Conflict Test',
    subtitle: 'Stat Mod Mult IV × MP Cost Red IV · Live Trap Demo',
    badge: 'Conflict Trap',
    badgeTone: 'rose',
    slot: 'Ability',
    presetId: null,
    totalSlots: 4,
    itemDustColor: 'purple',
    targetIds: ['stat-mod-multiplier-iv', 'mp-cost-reduction-iv'],
    artifactId: 'ivory-heart',
  },
];

const DEFAULT_PRESET = QUICK_PRESETS[0];

const SLOT_OPTIONS: readonly { id: SimSlot; label: string }[] = [
  { id: 'Weapon', label: 'Weapon' },
  { id: 'Ability', label: 'Ability' },
  { id: 'Armor', label: 'Armor' },
  { id: 'Ring', label: 'Ring' },
];

const RARITY_SLOT_OPTIONS: readonly {
  slots: 1 | 2 | 3 | 4;
  label: string;
  rarity: string;
}[] = [
  { slots: 1, label: '1 Slot', rarity: 'Uncommon' },
  { slots: 2, label: '2 Slots', rarity: 'Rare' },
  { slots: 3, label: '3 Slots', rarity: 'Legendary' },
  { slots: 4, label: '4 Slots', rarity: 'Divine' },
];

const DUST_TIER_OPTIONS: readonly {
  id: SimDustColor;
  label: string;
  tierNote: string;
}[] = [
  { id: 'green', label: 'Green', tierNote: 'Early' },
  { id: 'red', label: 'Red', tierNote: 'Mid/Vet' },
  { id: 'purple', label: 'Purple', tierNote: 'Endgame' },
];

interface SandboxSession {
  rolls: number;
  itemDustSpent: number;
  artifactDustSpent: number;
  cardsConsumed: number;
  lockedIds: string[];
  lastOutcome: SimTestRollOutcome | null;
  lastBatchCount: number;
}

const EMPTY_SANDBOX: SandboxSession = {
  rolls: 0,
  itemDustSpent: 0,
  artifactDustSpent: 0,
  cardsConsumed: 0,
  lockedIds: [],
  lastOutcome: null,
  lastBatchCount: 0,
};

function formatPct(prob: number): string {
  if (!Number.isFinite(prob) || prob <= 0) return '0.00%';
  const pct = prob * 100;
  if (pct >= 10) return `${pct.toFixed(1)}%`;
  if (pct >= 1) return `${pct.toFixed(2)}%`;
  return `${pct.toFixed(3)}%`;
}

function formatRolls(rolls: number): string {
  if (!Number.isFinite(rolls)) return '∞';
  if (rolls >= 100) return Math.round(rolls).toLocaleString();
  return rolls.toFixed(1);
}

function formatInt(n: number): string {
  if (!Number.isFinite(n)) return '∞';
  return Math.round(n).toLocaleString();
}

function formatLift(lift: number): string {
  if (!Number.isFinite(lift)) return 'Unlocks';
  if (lift <= 0) return '0×';
  if (lift >= 100) return `${Math.round(lift)}×`;
  if (lift >= 10) return `${lift.toFixed(1)}×`;
  return `${lift.toFixed(2)}×`;
}

function formatMultBadge(mult: number): string {
  if (mult === 0) return '0× BLOCKED';
  if (mult >= 100) return `${Math.round(mult)}×`;
  if (Number.isInteger(mult)) return `${mult}×`;
  return `${Number(mult.toFixed(2))}×`;
}

function getDustName(color: SimDustColor): string {
  switch (color) {
    case 'green':
      return 'Green';
    case 'red':
      return 'Red';
    case 'purple':
      return 'Purple';
  }
}

function getDustTextClass(color: SimDustColor): string {
  switch (color) {
    case 'green':
      return 'text-emerald-300';
    case 'red':
      return 'text-rose-300';
    case 'purple':
      return 'text-purple-300';
  }
}

function getDustPillClass(cost: number, color: SimDustColor): string {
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

function getTierBadgeClass(tier: string): string {
  switch (tier) {
    case 'AWAKENED':
      return 'border-fuchsia-400/50 bg-fuchsia-500/18 text-fuchsia-200';
    case 'UNIQUE':
      return 'border-amber-400/50 bg-amber-500/18 text-amber-200';
    case 'TIER4':
      return 'border-cyan-400/45 bg-cyan-500/14 text-cyan-200';
    case 'TIER3':
      return 'border-sky-400/35 bg-sky-500/12 text-sky-200';
    case 'TIER2':
      return 'border-slate-500/40 bg-slate-500/12 text-slate-300';
    case 'TIER1':
      return 'border-slate-600/40 bg-slate-700/20 text-slate-400';
    default:
      return 'border-emerald-400/45 bg-emerald-500/14 text-emerald-200';
  }
}

function getTierShortLabel(tier: string): string {
  switch (tier) {
    case 'AWAKENED':
      return 'Awakened';
    case 'UNIQUE':
      return 'Unique';
    case 'TIER4':
      return 'T4';
    case 'TIER3':
      return 'T3';
    case 'TIER2':
      return 'T2';
    case 'TIER1':
      return 'T1';
    default:
      return 'Alien';
  }
}

function getLockMultClass(mult: number): string {
  switch (mult) {
    case 1:
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200';
    case 2:
      return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
    case 4:
      return 'border-orange-400/50 bg-orange-500/18 text-orange-200';
    default:
      return 'border-rose-400/55 bg-rose-500/20 text-rose-200';
  }
}

function getPresetBadgeClass(tone: SimQuickPreset['badgeTone']): string {
  switch (tone) {
    case 'amber':
      return 'border-amber-400/45 bg-amber-500/15 text-amber-200';
    case 'cyan':
      return 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200';
    case 'emerald':
      return 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200';
    case 'rose':
      return 'border-rose-400/50 bg-rose-500/18 text-rose-200';
  }
}

function renderSlotIcon(slot: SimSlot) {
  switch (slot) {
    case 'Weapon':
      return <Swords className="h-3.5 w-3.5" />;
    case 'Ability':
      return <Wand2 className="h-3.5 w-3.5" />;
    case 'Armor':
      return <Shield className="h-3.5 w-3.5" />;
    case 'Ring':
      return <Gem className="h-3.5 w-3.5" />;
  }
}

function findSimEnchantIdFromRoll(name: string, desc: string): string | null {
  const found = SIM_ENCHANTS.find((e) => e.name === name && e.desc === desc);
  return found ? found.id : null;
}

export function EnchantRollSimulator() {
  const [slot, setSlot] = useState<SimSlot>(DEFAULT_PRESET.slot);
  const [presetId, setPresetId] = useState<string | null>(
    DEFAULT_PRESET.presetId,
  );
  const [totalSlots, setTotalSlots] = useState<1 | 2 | 3 | 4>(
    DEFAULT_PRESET.totalSlots,
  );
  const [itemDustColor, setItemDustColor] = useState<SimDustColor>(
    DEFAULT_PRESET.itemDustColor,
  );
  const [targetIds, setTargetIds] = useState<string[]>([
    ...DEFAULT_PRESET.targetIds,
  ]);
  const [artifactId, setArtifactId] = useState<string | null>(
    DEFAULT_PRESET.artifactId,
  );

  // Target Picker UI state
  const [pickerSearch, setPickerSearch] = useState<string>('');
  const [pickerGroup, setPickerGroup] = useState<string>('ALL');

  // Top 5 Artifact Ranker target selector (null = auto-follow rarest/step 1 target)
  const [rankerTargetOverride, setRankerTargetOverride] = useState<
    string | null
  >(null);

  // Interactive Test Roll Sandbox state
  const [autoLockTargets, setAutoLockTargets] = useState<boolean>(true);
  const [sandbox, setSandbox] = useState<SandboxSession>(EMPTY_SANDBOX);

  // Presets matching current slot
  const slotPresets = useMemo(
    () => SIM_AWAKENED_PRESETS.filter((p) => p.slot === slot),
    [slot],
  );

  // Grouped artifacts for selector dropdown
  const groupedArtifacts = useMemo(() => {
    const tarots = SIM_ARTIFACTS.filter(
      (a) => ARTIFACT_BY_ID[a.id]?.kind === 'Tarot Card',
    );
    const dungeon = SIM_ARTIFACTS.filter(
      (a) => ARTIFACT_BY_ID[a.id]?.kind === 'Dungeon Artifact',
    );
    const premium = SIM_ARTIFACTS.filter(
      (a) => ARTIFACT_BY_ID[a.id]?.kind === 'Premium Card',
    );
    return { tarots, dungeon, premium };
  }, []);

  // Eligible enchants for active slot + preset
  const eligibleEnchants = useMemo(
    () => getEligibleEnchants(slot, presetId, { artifactId }),
    [slot, presetId, artifactId],
  );

  const availableGroups = useMemo(() => {
    const present = new Set(eligibleEnchants.map((e) => e.group));
    return SIM_ENCHANT_GROUPS.filter((g) => present.has(g));
  }, [eligibleEnchants]);

  const selectedTargets: SimEnchantEntry[] = useMemo(
    () =>
      targetIds
        .map((id) => SIM_ENCHANT_BY_ID[id])
        .filter((e): e is SimEnchantEntry => Boolean(e)),
    [targetIds],
  );

  // Live validation + Optimal Lock-Order Plan
  const conflicts = useMemo(
    () =>
      validateTargetBuild({
        slot,
        presetId,
        targetIds,
        artifactId,
        totalSlots,
      }),
    [slot, presetId, targetIds, artifactId, totalSlots],
  );

  const errorConflicts = useMemo(
    () => conflicts.filter((c) => c.severity === 'error'),
    [conflicts],
  );
  const warningConflicts = useMemo(
    () => conflicts.filter((c) => c.severity === 'warning'),
    [conflicts],
  );

  const plan = useMemo(
    () =>
      computeOptimalLockPlan({
        slot,
        presetId,
        targetIds,
        totalSlots,
        artifactId,
        itemDustColor,
      }),
    [slot, presetId, targetIds, totalSlots, artifactId, itemDustColor],
  );

  // Active target for the Top 5 Artifact Ranker (defaults to rarest / Step 1 target!)
  const activeRankerTargetId = useMemo(() => {
    if (rankerTargetOverride && targetIds.includes(rankerTargetOverride)) {
      return rankerTargetOverride;
    }
    return plan.steps[0]?.targetEnchant.id ?? targetIds[0] ?? null;
  }, [rankerTargetOverride, targetIds, plan.steps]);

  const rankerContext = useMemo(() => {
    if (!activeRankerTargetId) {
      return {
        lockedIds: [] as string[],
        stepNumber: 1,
        openSlots: totalSlots,
      };
    }
    const idx = plan.steps.findIndex(
      (s) => s.targetEnchant.id === activeRankerTargetId,
    );
    if (idx >= 0) {
      return {
        lockedIds: plan.steps.slice(0, idx).map((s) => s.targetEnchant.id),
        stepNumber: idx + 1,
        openSlots: plan.steps[idx].openSlots,
      };
    }
    return {
      lockedIds: [] as string[],
      stepNumber: 1,
      openSlots: totalSlots,
    };
  }, [activeRankerTargetId, plan.steps, totalSlots]);

  const artifactRankings = useMemo(() => {
    if (!activeRankerTargetId) {
      return { baseline: null as SimArtifactRank | null, top5: [] as SimArtifactRank[] };
    }
    const all = findBestArtifactsForTarget({
      slot,
      presetId,
      targetId: activeRankerTargetId,
      lockedIds: rankerContext.lockedIds,
      totalSlots,
    });
    const baseline = all.find((r) => r.artifactId === null) ?? null;
    const top5 = all.filter((r) => r.artifactId !== null).slice(0, 5);
    return { baseline, top5 };
  }, [activeRankerTargetId, slot, presetId, rankerContext.lockedIds, totalSlots]);

  // Per-step best artifact hints (for multi-card swapping tips!)
  const stepBestArtifactHints = useMemo(() => {
    const map: Record<string, SimArtifactRank | null> = {};
    for (let i = 0; i < plan.steps.length; i++) {
      const step = plan.steps[i];
      const lockedBefore = plan.steps.slice(0, i).map((s) => s.targetEnchant.id);
      const ranks = findBestArtifactsForTarget({
        slot,
        presetId,
        targetId: step.targetEnchant.id,
        lockedIds: lockedBefore,
        totalSlots,
      });
      const best = ranks.find((r) => r.artifactId !== null && !r.blocked) ?? null;
      map[step.targetEnchant.id] = best;
    }
    return map;
  }, [plan.steps, slot, presetId, totalSlots]);

  // Filtered eligible enchants grouped for picker
  const filteredGroupedEnchants = useMemo(() => {
    const q = pickerSearch.trim().toLowerCase();
    const groups = new Map<string, SimEnchantEntry[]>();

    for (const e of eligibleEnchants) {
      if (pickerGroup !== 'ALL' && e.group !== pickerGroup) continue;
      if (q) {
        const hay = `${e.name} ${e.desc} ${e.group} ${e.tier}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      const list = groups.get(e.group) ?? [];
      list.push(e);
      groups.set(e.group, list);
    }

    return [...groups.entries()];
  }, [eligibleEnchants, pickerGroup, pickerSearch]);

  // Identify if current config matches one of the 4 Quick Presets
  const activeQuickPresetId = useMemo(() => {
    for (const p of QUICK_PRESETS) {
      if (
        p.slot === slot &&
        p.presetId === presetId &&
        p.totalSlots === totalSlots &&
        p.itemDustColor === itemDustColor &&
        p.artifactId === artifactId &&
        p.targetIds.length === targetIds.length &&
        p.targetIds.every((id) => targetIds.includes(id))
      ) {
        return p.id;
      }
    }
    return null;
  }, [slot, presetId, totalSlots, itemDustColor, artifactId, targetIds]);

  const activeArtRule = artifactId ? SIM_ARTIFACT_BY_ID[artifactId] : null;
  const activeArtMeta = artifactId ? ARTIFACT_BY_ID[artifactId] : null;

  // Handlers
  const handleLoadQuickPreset = (p: SimQuickPreset) => {
    setSlot(p.slot);
    setPresetId(p.presetId);
    setTotalSlots(p.totalSlots);
    setItemDustColor(p.itemDustColor);
    setTargetIds([...p.targetIds]);
    setArtifactId(p.artifactId);
    setPickerSearch('');
    setPickerGroup('ALL');
    setRankerTargetOverride(null);
    setSandbox(EMPTY_SANDBOX);
  };

  const handleSlotChange = (nextSlot: SimSlot) => {
    if (nextSlot === slot) return;
    setSlot(nextSlot);
    setPresetId(null);
    const nextEligibleIds = new Set(
      getEligibleEnchants(nextSlot, null, { artifactId }).map((e) => e.id),
    );
    setTargetIds((prev) => prev.filter((id) => nextEligibleIds.has(id)));
    setPickerGroup('ALL');
    setRankerTargetOverride(null);
    setSandbox(EMPTY_SANDBOX);
  };

  const handlePresetChange = (nextPresetId: string | null) => {
    setPresetId(nextPresetId);
    const nextEligibleIds = new Set(
      getEligibleEnchants(slot, nextPresetId, { artifactId }).map((e) => e.id),
    );
    setTargetIds((prev) => prev.filter((id) => nextEligibleIds.has(id)));
    setRankerTargetOverride(null);
    setSandbox(EMPTY_SANDBOX);
  };

  const handleTotalSlotsChange = (nextSlots: 1 | 2 | 3 | 4) => {
    setTotalSlots(nextSlots);
    setSandbox((prev) =>
      prev.lockedIds.length > nextSlots
        ? EMPTY_SANDBOX
        : { ...prev, lastOutcome: null },
    );
  };

  const handleToggleTarget = (enchantId: string) => {
    setTargetIds((prev) => {
      if (prev.includes(enchantId)) {
        return prev.filter((id) => id !== enchantId);
      }
      if (prev.length >= totalSlots) return prev;
      return [...prev, enchantId];
    });
    setSandbox(EMPTY_SANDBOX);
  };

  const handleRemoveTarget = (enchantId: string) => {
    setTargetIds((prev) => prev.filter((id) => id !== enchantId));
    setSandbox(EMPTY_SANDBOX);
  };

  const handleSimulateRolls = (count: number) => {
    setSandbox((prev) => {
      let rolls = prev.rolls;
      let itemDustSpent = prev.itemDustSpent;
      let artifactDustSpent = prev.artifactDustSpent;
      let cardsConsumed = prev.cardsConsumed;
      const curLocked = [...prev.lockedIds];
      let lastOutcome = prev.lastOutcome;
      let performed = 0;

      for (let i = 0; i < count; i++) {
        const allTargetsLocked =
          autoLockTargets &&
          targetIds.length > 0 &&
          errorConflicts.length === 0 &&
          targetIds.every((id) => curLocked.includes(id));

        if (allTargetsLocked || curLocked.length >= totalSlots) {
          break;
        }

        const outcome = simulateTestRoll({
          slot,
          presetId,
          lockedIds: curLocked,
          targetIds,
          totalSlots,
          artifactId,
        });

        rolls += 1;
        performed += 1;
        itemDustSpent += outcome.itemDustSpent;
        artifactDustSpent += outcome.artifactDustSpent;
        if (outcome.artifactConsumed) cardsConsumed += 1;

        const displayedSlots = outcome.slots.map((s) => ({ ...s }));

        if (autoLockTargets) {
          for (let sIdx = 0; sIdx < displayedSlots.length; sIdx++) {
            const sObj = displayedSlots[sIdx];
            if (sObj.locked || !sObj.isTargetHit) continue;
            const hitId = findSimEnchantIdFromRoll(
              sObj.enchant.name,
              sObj.enchant.desc,
            );
            if (
              hitId &&
              targetIds.includes(hitId) &&
              !curLocked.includes(hitId) &&
              curLocked.length < totalSlots
            ) {
              const hitEntry = SIM_ENCHANT_BY_ID[hitId];
              const compatibleWithLocked =
                hitEntry &&
                curLocked.every((lid) => {
                  const le = SIM_ENCHANT_BY_ID[lid];
                  return le ? areEnchantsCompatible(hitEntry, le) : true;
                });
              if (compatibleWithLocked) {
                curLocked.push(hitId);
                sObj.locked = true;
              }
            }
          }
        }

        lastOutcome = {
          ...outcome,
          slots: displayedSlots,
        };
      }

      if (performed === 0) return prev;

      return {
        rolls,
        itemDustSpent,
        artifactDustSpent,
        cardsConsumed,
        lockedIds: curLocked,
        lastOutcome,
        lastBatchCount: performed,
      };
    });
  };

  const handleToggleSandboxSlotLock = (slotIndex: number) => {
    setSandbox((prev) => {
      if (!prev.lastOutcome) return prev;
      const slotItem = prev.lastOutcome.slots[slotIndex];
      if (!slotItem) return prev;

      const enchantId = findSimEnchantIdFromRoll(
        slotItem.enchant.name,
        slotItem.enchant.desc,
      );
      if (!enchantId) return prev;

      const isCurrentlyLocked = prev.lockedIds.includes(enchantId);
      let nextLocked: string[];
      if (isCurrentlyLocked) {
        nextLocked = prev.lockedIds.filter((id) => id !== enchantId);
      } else {
        if (prev.lockedIds.length >= totalSlots) return prev;
        const entry = SIM_ENCHANT_BY_ID[enchantId];
        if (!entry) return prev;
        const compatible = prev.lockedIds.every((lid) => {
          const le = SIM_ENCHANT_BY_ID[lid];
          return le ? areEnchantsCompatible(entry, le) : true;
        });
        if (!compatible) return prev;
        nextLocked = [...prev.lockedIds, enchantId];
      }

      const nextSlots = prev.lastOutcome.slots.map((s, idx) =>
        idx === slotIndex ? { ...s, locked: !isCurrentlyLocked } : s,
      );

      return {
        ...prev,
        lockedIds: nextLocked,
        lastOutcome: {
          ...prev.lastOutcome,
          slots: nextSlots,
        },
      };
    });
  };

  const allTargetsCompletedInSandbox =
    targetIds.length > 0 &&
    errorConflicts.length === 0 &&
    targetIds.every((id) => sandbox.lockedIds.includes(id));

  const nextSandboxLockMult =
    SIM_LOCK_MULTIPLIERS[Math.min(sandbox.lockedIds.length, 3)];
  const nextSandboxItemDust =
    SIM_BASE_DUST_BY_SLOTS[totalSlots] * nextSandboxLockMult;

  const dustSavingsPct =
    plan.worstOrderItemDust > 0 && plan.dustSavedByOptimalOrder > 0
      ? Math.round((plan.dustSavedByOptimalOrder / plan.worstOrderItemDust) * 100)
      : 0;

  const hasBlacklistArtifactError = errorConflicts.some((c) =>
    c.message.includes('0× weight'),
  );

  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/45">
      {/* Top Accent Stripe */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-500 via-amber-400 to-cyan-400" />

      {/* 1. Header + 4 Quick-Load Presets */}
      <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#141a2e] via-[#101421] to-[#131829] px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-fuchsia-400/45 bg-fuchsia-500/15 text-fuchsia-300 shadow-[0_0_16px_rgba(217,70,239,0.18)]">
                <Dices className="h-5 w-5" />
              </div>
              <h2 className="font-display text-xl font-bold tracking-wide text-slate-50 sm:text-2xl">
                Live Enchant Roll Odds &amp; Dust Cost Simulator
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-slate-400">
              Exact client pool-weight math, live conflict/blacklist detection,
              optimal <span className="font-mono-stat text-slate-200">1×→2×→4×→8×</span>{' '}
              lock ordering, and interactive reroll sandbox.
            </p>
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-fuchsia-400/40 bg-fuchsia-500/12 px-3 py-1 font-mono-stat text-[11px] font-bold text-fuchsia-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Live Dec 2026 Client Weights · 310 Enchants · 27 Live Cards
          </span>
        </div>

        {/* 1-Click Quick-Load Presets */}
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <Zap className="h-3.5 w-3.5 text-amber-300" />
            1-Click Quick-Load Presets
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {QUICK_PRESETS.map((p) => {
              const isActive = activeQuickPresetId === p.id;
              const artSprite = p.artifactId
                ? ARTIFACT_BY_ID[p.artifactId]?.sprite
                : undefined;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleLoadQuickPreset(p)}
                  className={`group flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                    isActive
                      ? 'border-amber-400/70 bg-amber-500/[0.11] shadow-[0_0_18px_rgba(245,158,11,0.14)]'
                      : 'border-[#232c47] bg-[#0a0d16] hover:border-[#394874] hover:bg-[#0e1322]'
                  }`}
                >
                  {artSprite && (
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#242e4c] bg-[#070910]">
                      <img
                        src={artSprite}
                        alt=""
                        className="h-7 w-7 object-contain [image-rendering:pixelated]"
                      />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="font-display text-xs font-bold text-slate-100 group-hover:text-amber-200">
                        {p.label}
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider ${getPresetBadgeClass(p.badgeTone)}`}
                      >
                        {p.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
                      {p.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Configuration Bar */}
      <div className="border-b border-[#1f2740] bg-[#0d111d] px-5 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Slot Selector */}
          <div className="lg:col-span-5">
            <label className="mb-1.5 block font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
              1. Equipment Slot
            </label>
            <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#222b46] bg-[#090b12] p-1">
              {SLOT_OPTIONS.map((opt) => {
                const active = slot === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSlotChange(opt.id)}
                    className={`flex items-center justify-center gap-1 rounded-lg border px-1.5 py-2 font-display text-xs font-bold whitespace-nowrap transition-all ${
                      active
                        ? 'border-amber-400/60 bg-amber-500/20 text-amber-100 shadow-sm shadow-amber-500/15'
                        : 'border-transparent text-slate-400 hover:bg-[#13192b] hover:text-slate-200'
                    }`}
                  >
                    {renderSlotIcon(opt.id)}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rarity / Total Slots */}
          <div className="lg:col-span-4">
            <label className="mb-1.5 block font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
              2. Item Rarity &amp; Slots{' '}
              <span className="text-slate-500">
                (Base: {SIM_BASE_DUST_BY_SLOTS[totalSlots]} dust/roll)
              </span>
            </label>
            <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-[#222b46] bg-[#090b12] p-1">
              {RARITY_SLOT_OPTIONS.map((opt) => {
                const active = totalSlots === opt.slots;
                return (
                  <button
                    key={opt.slots}
                    type="button"
                    onClick={() => handleTotalSlotsChange(opt.slots)}
                    className={`flex flex-col items-center justify-center rounded-lg border px-1.5 py-1.5 transition-all ${
                      active
                        ? opt.slots === 4
                          ? 'border-fuchsia-400/60 bg-fuchsia-500/20 text-fuchsia-100'
                          : 'border-cyan-400/60 bg-cyan-500/20 text-cyan-100'
                        : 'border-transparent text-slate-400 hover:bg-[#13192b] hover:text-slate-200'
                    }`}
                  >
                    <span className="font-display text-xs font-bold leading-tight">
                      {opt.label}
                    </span>
                    <span className="font-mono-stat text-[9px] opacity-80">
                      {opt.rarity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Item Dust Tier */}
          <div className="lg:col-span-3">
            <label className="mb-1.5 block font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
              3. Item Dust Tier
            </label>
            <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#222b46] bg-[#090b12] p-1">
              {DUST_TIER_OPTIONS.map((opt) => {
                const active = itemDustColor === opt.id;
                const activeClass =
                  opt.id === 'green'
                    ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                    : opt.id === 'red'
                      ? 'border-rose-400/60 bg-rose-500/20 text-rose-100'
                      : 'border-purple-400/60 bg-purple-500/20 text-purple-100';
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setItemDustColor(opt.id)}
                    className={`flex flex-col items-center justify-center rounded-lg border px-1.5 py-1.5 transition-all ${
                      active
                        ? activeClass
                        : 'border-transparent text-slate-400 hover:bg-[#13192b] hover:text-slate-200'
                    }`}
                  >
                    <span className="font-display text-xs font-bold leading-tight">
                      {opt.label}
                    </span>
                    <span className="font-mono-stat text-[9px] opacity-80">
                      {opt.tierNote}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Awakened Item Preset */}
          <div className="lg:col-span-5">
            <label
              htmlFor="sim-awakened-preset"
              className="mb-1.5 block font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              4. Awakened Item Preset{' '}
              <span className="text-fuchsia-300/80">
                ({slotPresets.length} {slot} presets)
              </span>
            </label>
            <select
              id="sim-awakened-preset"
              value={presetId ?? ''}
              onChange={(e) =>
                handlePresetChange(e.target.value ? e.target.value : null)
              }
              className="w-full rounded-xl border border-[#273254] bg-[#090b12] px-3 py-2.5 text-sm text-slate-100 focus:border-fuchsia-400/70 focus:outline-none focus:ring-2 focus:ring-fuchsia-400/20"
            >
              <option value="">Standard / Any {slot} Item</option>
              {slotPresets.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Active Tarot Card / Dungeon Artifact Selector */}
          <div className="lg:col-span-7">
            <label
              htmlFor="sim-artifact-select"
              className="mb-1.5 flex items-center justify-between font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              <span>5. Active Tarot Card / Dungeon Artifact (27 Live)</span>
              {artifactId && (
                <button
                  type="button"
                  onClick={() => setArtifactId(null)}
                  className="text-rose-300 hover:text-rose-200"
                >
                  Unequip Card
                </button>
              )}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <select
                id="sim-artifact-select"
                value={artifactId ?? ''}
                onChange={(e) =>
                  setArtifactId(e.target.value ? e.target.value : null)
                }
                className="w-full rounded-xl border border-[#273254] bg-[#090b12] px-3 py-2.5 text-sm text-slate-100 focus:border-amber-400/70 focus:outline-none focus:ring-2 focus:ring-amber-400/20 sm:max-w-xs"
              >
                <option value="">No Artifact (1× Baseline · 0 Extra Dust)</option>
                <optgroup label="Major Arcana Tarot Cards (10)">
                  {groupedArtifacts.tarots.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.dustCost} {getDustName(a.dustColor)} Dust)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Dungeon Artifacts (15)">
                  {groupedArtifacts.dungeon.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.dustCost} {getDustName(a.dustColor)} Dust)
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Premium Cards (2)">
                  {groupedArtifacts.premium.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} (0 Dust)
                    </option>
                  ))}
                </optgroup>
              </select>

              {/* Compact Equipped Artifact Preview */}
              {activeArtRule && activeArtMeta ? (
                <div className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[#253052] bg-[#090b12] px-3 py-1.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/35 bg-[#070910]">
                    <img
                      src={activeArtMeta.sprite}
                      alt={activeArtMeta.name}
                      className="h-7 w-7 object-contain [image-rendering:pixelated]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-display text-xs font-bold text-slate-100">
                      {activeArtMeta.name}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${getDustPillClass(activeArtRule.dustCost, activeArtRule.dustColor)}`}
                      >
                        {activeArtRule.dustCost === 0
                          ? '0 Extra Dust'
                          : `${activeArtRule.dustCost} ${getDustName(activeArtRule.dustColor)} Dust`}
                      </span>
                      <span className="rounded border border-[#242e4b] bg-[#101524] px-1.5 py-0.5 font-mono-stat text-[10px] text-cyan-200">
                        50% consume (~2 rolls/card)
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-1 items-center gap-2.5 rounded-xl border border-dashed border-[#242e4b] bg-[#090b12]/70 px-3 py-2 text-xs text-slate-400">
                  <Layers className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>
                    Baseline roll pool — select a Tarot Card or Dungeon Artifact
                    to multiply odds.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Simulator Workspace */}
      <div className="bg-vault-grid space-y-6 p-5 sm:p-6">
        {/* 3. Target Enchants Selector + Live Conflict Detector */}
        <div className="rounded-xl border border-[#1f2740] bg-[#0b0e18]/95 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <h3 className="font-display text-base font-bold tracking-wide text-slate-100">
                Target Enchants
              </h3>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono-stat text-[11px] font-bold ${
                  targetIds.length > totalSlots
                    ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                    : 'border-cyan-400/40 bg-cyan-500/12 text-cyan-200'
                }`}
              >
                {targetIds.length} / {totalSlots} slots
              </span>
            </div>

            {targetIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setTargetIds([]);
                  setRankerTargetOverride(null);
                  setSandbox(EMPTY_SANDBOX);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-[#273252] bg-[#101524] px-2.5 py-1 font-mono-stat text-[11px] text-slate-300 transition-colors hover:border-rose-400/50 hover:text-rose-200"
              >
                <X className="h-3.5 w-3.5" />
                Clear Targets
              </button>
            )}
          </div>

          {/* Selected Target Chips */}
          {selectedTargets.length > 0 ? (
            <div className="mt-3 grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {selectedTargets.map((ench) => {
                const mult = getArtifactMultiplier(
                  ench.labels,
                  ench.namedKey,
                  artifactId,
                );
                const needsAlienCard = !isPoolIncluded(ench.labels, artifactId);
                const hasError = errorConflicts.some((c) =>
                  c.enchantIds.includes(ench.id),
                );
                const hasWarn =
                  !hasError &&
                  warningConflicts.some((c) => c.enchantIds.includes(ench.id));

                return (
                  <div
                    key={ench.id}
                    className={`flex items-start justify-between gap-2.5 rounded-xl border p-3 transition-colors ${
                      hasError
                        ? 'border-rose-500/60 bg-rose-500/[0.09]'
                        : hasWarn
                          ? 'border-amber-400/55 bg-amber-500/[0.08]'
                          : 'border-[#253052] bg-[#101421]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider ${getTierBadgeClass(ench.tier)}`}
                        >
                          {getTierShortLabel(ench.tier)}
                        </span>
                        <span className="font-display text-sm font-bold text-slate-100">
                          {ench.name}
                        </span>
                        {needsAlienCard ? (
                          <span className="rounded border border-rose-400/55 bg-rose-500/20 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-rose-200">
                            Needs Alien Tech
                          </span>
                        ) : artifactId && mult !== 1 ? (
                          <span
                            className={`rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold ${
                              mult === 0
                                ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                                : mult < 1
                                  ? 'border-amber-400/55 bg-amber-500/20 text-amber-200'
                                  : mult >= 15
                                    ? 'border-fuchsia-400/55 bg-fuchsia-500/20 text-fuchsia-200'
                                    : 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                            }`}
                          >
                            {formatMultBadge(mult)}
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-[11px] leading-snug text-slate-400">
                        {ench.desc}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTarget(ench.id)}
                      aria-label={`Remove ${ench.name}`}
                      className="shrink-0 rounded-lg border border-transparent p-1 text-slate-400 transition-colors hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-dashed border-[#273252] bg-[#090b12] px-4 py-4 text-center text-xs text-slate-400">
              Select 1 to {totalSlots} target enchantments below (or click a
              Quick-Load Preset above) to compute exact roll odds &amp; lock
              order.
            </div>
          )}

          {/* Live Conflict & Blacklist Alerts */}
          {errorConflicts.length > 0 && (
            <div
              role="alert"
              className="mt-3 rounded-xl border border-rose-500/60 bg-rose-500/[0.12] p-3.5 shadow-[0_0_20px_rgba(244,63,94,0.14)]"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <AlertOctagon className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-300" />
                  <div className="space-y-1">
                    <div className="font-display text-xs font-bold uppercase tracking-wider text-rose-200">
                      Incompatible Build / Pool Blacklist Detected
                    </div>
                    <ul className="space-y-1 text-xs leading-relaxed text-rose-100">
                      {errorConflicts.map((c, idx) => (
                        <li key={`${c.message}-${idx}`}>• {c.message}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {hasBlacklistArtifactError && artifactId && (
                  <button
                    type="button"
                    onClick={() => setArtifactId(null)}
                    className="shrink-0 rounded-lg border border-rose-300/50 bg-rose-500/25 px-2.5 py-1 font-display text-xs font-bold text-rose-100 transition-colors hover:bg-rose-500/35"
                  >
                    Unequip Blocking Card
                  </button>
                )}
              </div>
            </div>
          )}

          {warningConflicts.length > 0 && (
            <div className="mt-3 rounded-xl border border-amber-400/55 bg-amber-500/[0.1] p-3.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-300" />
                <div className="space-y-1">
                  <div className="font-display text-xs font-bold uppercase tracking-wider text-amber-200">
                    Artifact Weight Suppression Warning
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed text-amber-100">
                    {warningConflicts.map((c, idx) => (
                      <li key={`${c.message}-${idx}`}>• {c.message}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Eligible Enchants Search & Grouped Picker */}
          <div className="mt-4 border-t border-[#1b2238] pt-4">
            <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder={`Add eligible ${slot} enchant (${eligibleEnchants.length} available)...`}
                  aria-label="Search eligible enchantments"
                  className="w-full rounded-xl border border-[#242e4c] bg-[#090b12] py-2 pl-9 pr-8 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400/65 focus:outline-none"
                />
                {pickerSearch && (
                  <button
                    type="button"
                    onClick={() => setPickerSearch('')}
                    aria-label="Clear enchant search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setPickerGroup('ALL')}
                  className={`rounded-lg border px-2 py-1 font-mono-stat text-[10px] font-semibold transition-colors ${
                    pickerGroup === 'ALL'
                      ? 'border-amber-400/60 bg-amber-500/18 text-amber-100'
                      : 'border-[#222c49] bg-[#090b12] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  All ({eligibleEnchants.length})
                </button>
                {availableGroups.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setPickerGroup(g)}
                    className={`rounded-lg border px-2 py-1 font-mono-stat text-[10px] font-semibold transition-colors ${
                      pickerGroup === g
                        ? 'border-cyan-400/60 bg-cyan-500/18 text-cyan-100'
                        : 'border-[#222c49] bg-[#090b12] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-[#1d253d] bg-[#090b12]">
              {filteredGroupedEnchants.length > 0 ? (
                filteredGroupedEnchants.map(([groupName, entries]) => (
                  <div key={groupName}>
                    <div className="sticky top-0 z-10 flex items-center justify-between border-y border-[#1b2238] bg-[#0f1423]/95 px-3 py-1.5 backdrop-blur-sm">
                      <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-300">
                        {groupName}
                      </span>
                      <span className="font-mono-stat text-[10px] text-slate-500">
                        {entries.length}
                      </span>
                    </div>
                    <div className="divide-y divide-[#151b2d]">
                      {entries.map((ench) => {
                        const isSelected = targetIds.includes(ench.id);
                        const atSlotCap =
                          !isSelected && targetIds.length >= totalSlots;
                        const conflictsWithSelected =
                          !isSelected &&
                          selectedTargets.some(
                            (sel) => !areEnchantsCompatible(sel, ench),
                          );
                        const mult = artifactId
                          ? getArtifactMultiplier(
                              ench.labels,
                              ench.namedKey,
                              artifactId,
                            )
                          : 1;
                        const needsAlien = !isPoolIncluded(
                          ench.labels,
                          artifactId,
                        );

                        return (
                          <button
                            key={ench.id}
                            type="button"
                            disabled={atSlotCap}
                            onClick={() => handleToggleTarget(ench.id)}
                            className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left transition-colors ${
                              isSelected
                                ? 'bg-amber-500/[0.11] text-slate-100'
                                : atSlotCap
                                  ? 'cursor-not-allowed opacity-45'
                                  : 'hover:bg-[#13192b]'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase ${getTierBadgeClass(ench.tier)}`}
                                >
                                  {getTierShortLabel(ench.tier)}
                                </span>
                                <span className="font-display text-xs font-bold text-slate-100">
                                  {ench.name}
                                </span>
                                {conflictsWithSelected && (
                                  <span className="rounded border border-rose-400/45 bg-rose-500/15 px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold text-rose-200">
                                    Conflicts w/ Target
                                  </span>
                                )}
                                {needsAlien && (
                                  <span className="rounded border border-purple-400/40 bg-purple-500/12 px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold text-purple-200">
                                    Alien Tech
                                  </span>
                                )}
                                {artifactId && mult !== 1 && !needsAlien && (
                                  <span
                                    className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold ${
                                      mult === 0
                                        ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                                        : mult < 1
                                          ? 'border-amber-400/45 bg-amber-500/15 text-amber-200'
                                          : 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200'
                                    }`}
                                  >
                                    {formatMultBadge(mult)}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 truncate text-[11px] text-slate-400">
                                {ench.desc}
                              </p>
                            </div>

                            <span
                              className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 font-mono-stat text-[10px] font-bold ${
                                isSelected
                                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-100'
                                  : 'border-[#263152] bg-[#101524] text-slate-300'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Check className="h-3 w-3" />
                                  Added
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3 w-3" />
                                  Add
                                </>
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-xs text-slate-400">
                  No eligible {slot} enchants match "{pickerSearch}".
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4. Top 5 Best Tarot / Artifact Ranker + 5. Optimal Lock-Order Plan */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Top 5 Best Tarot / Artifact Ranker */}
          <div className="flex flex-col rounded-xl border border-[#1f2740] bg-[#0b0e18]/95 p-4 sm:p-5 xl:col-span-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <Crown className="h-4.5 w-4.5 text-amber-300" />
                  <h3 className="font-display text-base font-bold tracking-wide text-slate-100">
                    Top 5 Best Tarot &amp; Artifacts
                  </h3>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  True pool-weighted hit probability vs. rolling with no card.
                </p>
              </div>
            </div>

            {/* Target Selector Pills for Ranker */}
            {selectedTargets.length > 0 ? (
              <>
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Optimize:
                  </span>
                  {selectedTargets.map((t) => {
                    const isFocused = activeRankerTargetId === t.id;
                    const isRarest = plan.steps[0]?.targetEnchant.id === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setRankerTargetOverride(t.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono-stat text-[11px] font-semibold transition-all ${
                          isFocused
                            ? 'border-fuchsia-400/65 bg-fuchsia-500/20 text-fuchsia-100'
                            : 'border-[#232d4a] bg-[#101421] text-slate-300 hover:border-[#394874]'
                        }`}
                      >
                        <span className="max-w-[160px] truncate">{t.name}</span>
                        {isRarest && (
                          <span className="rounded bg-amber-500/25 px-1 py-0.5 text-[9px] text-amber-200">
                            Rarest
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Baseline Reference Bar */}
                {artifactRankings.baseline && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#1f2842] bg-[#101524] px-3 py-2 text-[11px]">
                    <span className="text-slate-400">
                      <strong className="text-slate-200">No Artifact</strong>{' '}
                      (Step {rankerContext.stepNumber} ·{' '}
                      {rankerContext.openSlots} open slot
                      {rankerContext.openSlots === 1 ? '' : 's'}):
                    </span>
                    <span className="font-mono-stat font-semibold text-slate-200">
                      {artifactRankings.baseline.blocked
                        ? 'Locked (Needs Alien Tech)'
                        : `${formatPct(artifactRankings.baseline.perRerollProb)} / reroll · ~${formatRolls(artifactRankings.baseline.expectedRolls)} rolls`}
                    </span>
                  </div>
                )}

                {/* Top 5 Ranked Rows */}
                <div className="mt-3 space-y-2">
                  {artifactRankings.top5.map((rank, index) => {
                    const artMeta = rank.artifactId
                      ? ARTIFACT_BY_ID[rank.artifactId]
                      : null;
                    const artRule = rank.artifactId
                      ? SIM_ARTIFACT_BY_ID[rank.artifactId]
                      : null;
                    const isEquipped = artifactId === rank.artifactId;
                    const isTop1 = index === 0 && !rank.blocked;

                    return (
                      <div
                        key={rank.artifactId ?? 'none'}
                        className={`flex items-center gap-2.5 rounded-xl border p-2.5 transition-all ${
                          isEquipped
                            ? 'border-emerald-400/60 bg-emerald-500/[0.09]'
                            : isTop1
                              ? 'border-fuchsia-400/45 bg-fuchsia-500/[0.06]'
                              : 'border-[#1f2740] bg-[#101421]'
                        }`}
                      >
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono-stat text-[11px] font-extrabold ${
                            isTop1
                              ? 'bg-amber-400/20 text-amber-200'
                              : 'bg-[#171f35] text-slate-400'
                          }`}
                        >
                          #{index + 1}
                        </div>

                        {artMeta && (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#253052] bg-[#070910]">
                            <img
                              src={artMeta.sprite}
                              alt={artMeta.name}
                              className="h-7 w-7 object-contain [image-rendering:pixelated]"
                            />
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate font-display text-xs font-bold text-slate-100">
                              {rank.artifactName}
                            </span>
                            {artRule && (
                              <span
                                className={`rounded border px-1 py-0.5 font-mono-stat text-[9px] font-semibold ${getDustPillClass(artRule.dustCost, artRule.dustColor)}`}
                              >
                                {artRule.dustCost === 0
                                  ? '0 Dust'
                                  : `${artRule.dustCost} ${getDustName(artRule.dustColor)}`}
                              </span>
                            )}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center gap-2 font-mono-stat text-[11px]">
                            <span className="font-bold text-cyan-200">
                              {formatPct(rank.perRerollProb)}{' '}
                              <span className="text-[10px] font-normal text-slate-400">
                                / reroll
                              </span>
                            </span>
                            <span className="text-slate-500">·</span>
                            <span className="text-slate-300">
                              {formatRolls(rank.expectedRolls)}{' '}
                              <span className="text-[10px] text-slate-400">
                                avg rolls
                              </span>
                            </span>
                          </div>
                        </div>

                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <span
                            className={`rounded-md border px-1.5 py-0.5 font-mono-stat text-[10px] font-extrabold ${
                              !Number.isFinite(rank.liftVsNone) ||
                              rank.liftVsNone >= 8
                                ? 'border-fuchsia-400/55 bg-fuchsia-500/20 text-fuchsia-100'
                                : rank.liftVsNone >= 3
                                  ? 'border-amber-400/55 bg-amber-500/18 text-amber-100'
                                  : 'border-cyan-400/45 bg-cyan-500/15 text-cyan-100'
                            }`}
                          >
                            {formatLift(rank.liftVsNone)}
                          </span>

                          <button
                            type="button"
                            onClick={() => setArtifactId(rank.artifactId)}
                            disabled={isEquipped || rank.blocked}
                            className={`rounded-lg border px-2 py-0.5 font-display text-[10px] font-bold transition-colors ${
                              isEquipped
                                ? 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200'
                                : rank.blocked
                                  ? 'cursor-not-allowed border-slate-700 bg-slate-800/40 text-slate-500'
                                  : 'border-amber-400/45 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25'
                            }`}
                          >
                            {isEquipped ? 'Equipped ✓' : 'Equip Card'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="mt-4 flex flex-1 items-center justify-center rounded-xl border border-dashed border-[#242e4c] bg-[#090b12] p-6 text-center text-xs text-slate-400">
                Add at least 1 target enchant to rank all 27 Tarot Cards &amp;
                Dungeon Artifacts by exact hit probability.
              </div>
            )}
          </div>

          {/* 5. Optimal Lock-Order Plan */}
          <div className="flex flex-col rounded-xl border border-[#1f2740] bg-[#0b0e18]/95 p-4 sm:p-5 xl:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <ArrowDownUp className="h-4.5 w-4.5 text-emerald-300" />
                  <h3 className="font-display text-base font-bold tracking-wide text-slate-100">
                    Optimal Lock-Order Plan
                  </h3>
                  <span className="rounded border border-purple-400/40 bg-purple-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-purple-200">
                    1× → 2× → 4× → 8×
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">
                  Evaluates every permutation to roll your rarest enchants first
                  at lowest lock cost.
                </p>
              </div>
            </div>

            {plan.steps.length > 0 ? (
              <>
                {/* Savings Banner */}
                {plan.dustSavedByOptimalOrder > 0 && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/[0.12] px-3.5 py-2.5 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-100">
                      <TrendingUp className="h-4 w-4 shrink-0 text-emerald-300" />
                      <span>
                        Optimal Lock Order Saves{' '}
                        <strong className="font-mono-stat text-emerald-200">
                          {formatInt(plan.dustSavedByOptimalOrder)}{' '}
                          {getDustName(plan.itemDustColor)} Dust ({dustSavingsPct}
                          %)
                        </strong>{' '}
                        vs. Reverse Order!
                      </span>
                    </div>
                    <span className="font-mono-stat text-[10px] text-emerald-200/80">
                      Worst order: {formatInt(plan.worstOrderItemDust)} dust
                    </span>
                  </div>
                )}

                {/* Summary KPI Row */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-[#1f2842] bg-[#101421] p-3">
                    <div className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      Expected Rolls
                    </div>
                    <div className="mt-1 font-mono-stat text-lg font-extrabold text-slate-50">
                      {formatRolls(plan.totalExpectedRolls)}
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[10px] text-slate-500">
                      {plan.steps.length} lock step
                      {plan.steps.length === 1 ? '' : 's'}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1f2842] bg-[#101421] p-3">
                    <div className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      Expected Item Dust
                    </div>
                    <div
                      className={`mt-1 font-mono-stat text-lg font-extrabold ${getDustTextClass(plan.itemDustColor)}`}
                    >
                      {formatInt(plan.totalExpectedItemDust)}
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[10px] text-slate-400">
                      {getDustName(plan.itemDustColor)} Dust
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1f2842] bg-[#101421] p-3">
                    <div className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      Artifact Dust
                    </div>
                    <div
                      className={`mt-1 font-mono-stat text-lg font-extrabold ${
                        plan.artifactDustColor
                          ? getDustTextClass(plan.artifactDustColor)
                          : 'text-slate-300'
                      }`}
                    >
                      {formatInt(plan.totalExpectedArtifactDust)}
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[10px] text-slate-400">
                      {plan.artifactDustColor
                        ? `${getDustName(plan.artifactDustColor)} Dust`
                        : activeArtRule
                          ? '0 Dust Card'
                          : 'No Card'}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#1f2842] bg-[#101421] p-3">
                    <div className="font-mono-stat text-[10px] uppercase tracking-wider text-slate-400">
                      Cards Consumed
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 font-mono-stat text-lg font-extrabold text-amber-200">
                      {activeArtMeta && (
                        <img
                          src={activeArtMeta.sprite}
                          alt=""
                          className="h-5 w-5 object-contain [image-rendering:pixelated]"
                        />
                      )}
                      <span>
                        {artifactId ? formatRolls(plan.totalExpectedCards) : '0'}
                      </span>
                    </div>
                    <div className="mt-0.5 font-mono-stat text-[10px] text-slate-500">
                      50% consume / roll
                    </div>
                  </div>
                </div>

                {/* Step-by-Step Ordered Cards */}
                <div className="mt-3 space-y-2.5">
                  {plan.steps.map((step) => {
                    const bestForStep =
                      stepBestArtifactHints[step.targetEnchant.id];
                    const showSwapTip =
                      bestForStep &&
                      bestForStep.artifactId &&
                      bestForStep.artifactId !== artifactId &&
                      step.perRerollProb > 0 &&
                      bestForStep.perRerollProb / step.perRerollProb >= 1.15;
                    const bestMeta =
                      showSwapTip && bestForStep.artifactId
                        ? ARTIFACT_BY_ID[bestForStep.artifactId]
                        : null;

                    return (
                      <div
                        key={step.targetEnchant.id}
                        className="rounded-xl border border-[#222c49] bg-[#101421] p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold ${getLockMultClass(step.lockMultiplier)}`}
                            >
                              <Lock className="h-3 w-3" />
                              Step {step.stepNumber} · {step.lockedCountBefore}{' '}
                              Locked ({step.lockMultiplier}×)
                            </span>
                            <span
                              className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase ${getTierBadgeClass(step.targetEnchant.tier)}`}
                            >
                              {getTierShortLabel(step.targetEnchant.tier)}
                            </span>
                            <span className="font-display text-sm font-bold text-slate-100">
                              {step.targetEnchant.name}
                            </span>
                          </div>

                          <span className="font-mono-stat text-[11px] font-semibold text-slate-400">
                            {step.openSlots} open slot
                            {step.openSlots === 1 ? '' : 's'}
                          </span>
                        </div>

                        <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-5">
                          <div className="rounded-lg border border-[#1a2238] bg-[#0a0d16] px-2.5 py-1.5">
                            <div className="font-mono-stat text-[9px] uppercase text-slate-500">
                              Per-Slot %
                            </div>
                            <div className="font-mono-stat text-xs font-bold text-slate-200">
                              {formatPct(step.perSlotProb)}
                            </div>
                          </div>

                          <div className="rounded-lg border border-cyan-400/25 bg-cyan-500/[0.06] px-2.5 py-1.5">
                            <div className="font-mono-stat text-[9px] uppercase text-cyan-300/80">
                              Per-Reroll %
                            </div>
                            <div className="font-mono-stat text-xs font-extrabold text-cyan-200">
                              {formatPct(step.perRerollProb)}
                            </div>
                          </div>

                          <div className="rounded-lg border border-[#1a2238] bg-[#0a0d16] px-2.5 py-1.5">
                            <div className="font-mono-stat text-[9px] uppercase text-slate-500">
                              Avg Rolls
                            </div>
                            <div className="font-mono-stat text-xs font-bold text-slate-100">
                              {formatRolls(step.expectedRolls)}
                            </div>
                          </div>

                          <div className="rounded-lg border border-[#1a2238] bg-[#0a0d16] px-2.5 py-1.5">
                            <div className="font-mono-stat text-[9px] uppercase text-slate-500">
                              Dust / Roll
                            </div>
                            <div className="font-mono-stat text-xs font-bold text-slate-200">
                              {step.itemDustPerRoll}
                              {step.artifactDustPerRoll > 0 && (
                                <span className="text-slate-400">
                                  +{step.artifactDustPerRoll}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="col-span-2 rounded-lg border border-[#1a2238] bg-[#0a0d16] px-2.5 py-1.5 sm:col-span-1">
                            <div className="font-mono-stat text-[9px] uppercase text-slate-500">
                              Exp. Step Dust
                            </div>
                            <div
                              className={`font-mono-stat text-xs font-extrabold ${getDustTextClass(plan.itemDustColor)}`}
                            >
                              {formatInt(step.expectedItemDust)}
                            </div>
                          </div>
                        </div>

                        {showSwapTip && bestMeta && (
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-400/30 bg-amber-500/[0.06] px-2.5 py-1.5 text-[11px]">
                            <div className="flex items-center gap-2 text-amber-100">
                              <img
                                src={bestMeta.sprite}
                                alt={bestMeta.name}
                                className="h-4 w-4 object-contain [image-rendering:pixelated]"
                              />
                              <span>
                                Pro tip for Step {step.stepNumber}: swapping to{' '}
                                <strong className="text-amber-200">
                                  {bestMeta.shortName}
                                </strong>{' '}
                                boosts this step to{' '}
                                <strong className="font-mono-stat text-cyan-200">
                                  {formatPct(bestForStep.perRerollProb)}
                                </strong>
                                /roll (~{formatRolls(bestForStep.expectedRolls)}{' '}
                                rolls).
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setArtifactId(bestForStep.artifactId)
                              }
                              className="rounded border border-amber-400/50 bg-amber-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-amber-100 hover:bg-amber-500/25"
                            >
                              Equip {bestMeta.shortName}
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="mt-4 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#242e4c] bg-[#090b12] p-6 text-center">
                {errorConflicts.length > 0 ? (
                  <>
                    <AlertOctagon className="h-7 w-7 text-rose-400" />
                    <p className="mt-2 font-display text-sm font-bold text-rose-200">
                      Lock Plan Paused — Resolve Conflict Above
                    </p>
                    <p className="mt-1 max-w-md text-xs text-slate-400">
                      Remove one of the incompatible targets (or unequip a
                      blocking 0× card) to calculate the optimal lock order and
                      dust budget.
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-slate-400">
                    Pick 1–{totalSlots} target enchantments above to generate
                    your optimal lock order and expected dust costs.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 6. Interactive "Test Roll!" Mini-Sandbox */}
        <div className="rounded-xl border border-[#242e4c] bg-[#0b0e18]/95 p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Flame className="h-4.5 w-4.5 text-amber-400" />
                <h3 className="font-display text-base font-bold tracking-wide text-slate-100">
                  Interactive &ldquo;Test Roll!&rdquo; Mini-Sandbox
                </h3>
                <span className="rounded border border-[#273252] bg-[#101524] px-2 py-0.5 font-mono-stat text-[10px] text-slate-300">
                  Next roll: {nextSandboxItemDust} {getDustName(itemDustColor)}
                  {activeArtRule && activeArtRule.dustCost > 0
                    ? ` + ${activeArtRule.dustCost} ${getDustName(activeArtRule.dustColor)}`
                    : ''}{' '}
                  Dust ({nextSandboxLockMult}×)
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Live mutual-exclusion sampler across all 310 enchants + 336
                Tier 1–3 buckets. Click any T4/Unique/Awakened slot to manually
                lock or unlock it.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoLockTargets((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono-stat text-[11px] font-semibold transition-all ${
                  autoLockTargets
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                    : 'border-[#263152] bg-[#101421] text-slate-400 hover:text-slate-200'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                Auto-Lock Hits: {autoLockTargets ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={() => handleSimulateRolls(1)}
                disabled={
                  allTargetsCompletedInSandbox ||
                  sandbox.lockedIds.length >= totalSlots
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/65 bg-gradient-to-r from-amber-500/25 to-fuchsia-500/20 px-3.5 py-2 font-display text-xs font-bold text-amber-100 shadow-sm shadow-amber-500/15 transition-all hover:from-amber-500/35 hover:to-fuchsia-500/30 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Dices className="h-4 w-4" />
                Simulate 1 Roll
              </button>

              <button
                type="button"
                onClick={() => handleSimulateRolls(10)}
                disabled={
                  allTargetsCompletedInSandbox ||
                  sandbox.lockedIds.length >= totalSlots
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/55 bg-cyan-500/18 px-3.5 py-2 font-display text-xs font-bold text-cyan-100 transition-colors hover:bg-cyan-500/28 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Zap className="h-4 w-4" />
                Simulate 10 Rolls
              </button>

              <button
                type="button"
                onClick={() => setSandbox(EMPTY_SANDBOX)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#273254] bg-[#101524] px-3 py-2 font-display text-xs font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Session
              </button>
            </div>
          </div>

          {errorConflicts.length > 0 && (
            <div className="mt-3 rounded-lg border border-amber-400/35 bg-amber-500/[0.08] px-3 py-2 text-[11px] text-amber-200">
              Your selected target list has a conflict — you can still test roll
              below, and the live sampler will enforce real mutual-exclusion
              rules so conflicting enchants never land together.
            </div>
          )}

          {allTargetsCompletedInSandbox && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/60 bg-emerald-500/[0.15] px-4 py-3 shadow-[0_0_24px_rgba(16,185,129,0.2)]">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-100">
                <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                <span>
                  All {targetIds.length} Target Enchants Hit &amp; Locked in{' '}
                  <span className="font-mono-stat text-emerald-200">
                    {sandbox.rolls} rolls
                  </span>{' '}
                  ({formatInt(sandbox.itemDustSpent)}{' '}
                  {getDustName(itemDustColor)} Dust)!
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSandbox(EMPTY_SANDBOX)}
                className="rounded-lg border border-emerald-300/50 bg-emerald-500/25 px-3 py-1 font-display text-xs font-bold text-emerald-50 hover:bg-emerald-500/35"
              >
                Roll Again
              </button>
            </div>
          )}

          {/* Session Counters */}
          <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="flex items-center justify-between rounded-xl border border-[#1d253d] bg-[#101421] px-3 py-2">
              <span className="font-mono-stat text-[10px] uppercase text-slate-400">
                Rolls
              </span>
              <span className="font-mono-stat text-sm font-extrabold text-slate-100">
                {sandbox.rolls.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#1d253d] bg-[#101421] px-3 py-2">
              <span className="flex items-center gap-1 font-mono-stat text-[10px] uppercase text-slate-400">
                <Coins className="h-3 w-3 text-slate-500" />
                Item Dust
              </span>
              <span
                className={`font-mono-stat text-sm font-extrabold ${getDustTextClass(itemDustColor)}`}
              >
                {sandbox.itemDustSpent.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#1d253d] bg-[#101421] px-3 py-2">
              <span className="font-mono-stat text-[10px] uppercase text-slate-400">
                Artifact Dust
              </span>
              <span
                className={`font-mono-stat text-sm font-extrabold ${
                  activeArtRule && activeArtRule.dustCost > 0
                    ? getDustTextClass(activeArtRule.dustColor)
                    : 'text-slate-300'
                }`}
              >
                {sandbox.artifactDustSpent.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#1d253d] bg-[#101421] px-3 py-2">
              <span className="font-mono-stat text-[10px] uppercase text-slate-400">
                Cards Consumed
              </span>
              <span className="font-mono-stat text-sm font-extrabold text-amber-200">
                {sandbox.cardsConsumed.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Simulated Item Slots Grid */}
          <div
            className={`mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 ${
              totalSlots === 4
                ? 'lg:grid-cols-4'
                : totalSlots === 3
                  ? 'lg:grid-cols-3'
                  : ''
            }`}
          >
            {Array.from({ length: totalSlots }).map((_, idx) => {
              const rolledSlot = sandbox.lastOutcome?.slots[idx] ?? null;

              if (!rolledSlot) {
                const lockedId = sandbox.lockedIds[idx];
                const lockedEntry = lockedId
                  ? SIM_ENCHANT_BY_ID[lockedId]
                  : null;
                if (lockedEntry) {
                  return (
                    <div
                      key={idx}
                      className="flex flex-col rounded-xl border border-emerald-400/55 bg-emerald-500/[0.08] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-stat text-[10px] font-bold uppercase text-emerald-300">
                          Slot {idx + 1} · Locked
                        </span>
                        <Lock className="h-3.5 w-3.5 text-emerald-300" />
                      </div>
                      <div className="mt-1.5 font-display text-sm font-bold text-slate-100">
                        {lockedEntry.name}
                      </div>
                      <p className="mt-1 text-[11px] text-slate-400">
                        {lockedEntry.desc}
                      </p>
                    </div>
                  );
                }

                return (
                  <div
                    key={idx}
                    className="flex min-h-[104px] flex-col items-center justify-center rounded-xl border border-dashed border-[#242e4c] bg-[#090b12] p-3 text-center"
                  >
                    <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Slot {idx + 1}
                    </span>
                    <span className="mt-1 text-[11px] text-slate-500">
                      Ready to roll
                    </span>
                  </div>
                );
              }

              const simId = findSimEnchantIdFromRoll(
                rolledSlot.enchant.name,
                rolledSlot.enchant.desc,
              );
              const canToggleLock = Boolean(simId);
              const isHit = rolledSlot.isTargetHit;

              return (
                <div
                  key={idx}
                  className={`flex flex-col rounded-xl border p-3 transition-all ${
                    isHit
                      ? 'border-emerald-400/75 bg-emerald-500/[0.12] shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : rolledSlot.locked
                        ? 'border-amber-400/55 bg-amber-500/[0.08]'
                        : 'border-[#1f2740] bg-[#101421]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-stat text-[10px] font-bold uppercase text-slate-400">
                        Slot {idx + 1}
                      </span>
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase ${getTierBadgeClass(rolledSlot.enchant.tier)}`}
                      >
                        {getTierShortLabel(rolledSlot.enchant.tier)}
                      </span>
                    </div>

                    {canToggleLock && (
                      <button
                        type="button"
                        onClick={() => handleToggleSandboxSlotLock(idx)}
                        title={
                          rolledSlot.locked
                            ? 'Unlock this slot'
                            : 'Lock this slot for next reroll'
                        }
                        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono-stat text-[9px] font-bold transition-colors ${
                          rolledSlot.locked
                            ? 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                            : 'border-[#273254] bg-[#0b0e18] text-slate-400 hover:border-amber-400/50 hover:text-amber-200'
                        }`}
                      >
                        {rolledSlot.locked ? (
                          <>
                            <Lock className="h-2.5 w-2.5" />
                            Locked
                          </>
                        ) : (
                          <>
                            <Unlock className="h-2.5 w-2.5" />
                            Lock
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-2 flex items-start gap-1.5">
                    {isHit && (
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" />
                    )}
                    <div className="font-display text-sm font-bold leading-snug text-slate-100">
                      {rolledSlot.enchant.name}
                    </div>
                  </div>

                  <p className="mt-1 flex-1 text-[11px] leading-snug text-slate-400">
                    {rolledSlot.enchant.desc}
                  </p>

                  {isHit && (
                    <div className="mt-2 inline-flex w-fit items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-500/20 px-1.5 py-0.5 font-mono-stat text-[9px] font-extrabold uppercase tracking-wider text-emerald-200">
                      <Sparkles className="h-2.5 w-2.5" />
                      Target Hit!
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {sandbox.lastOutcome && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-stat text-[11px] text-slate-400">
              <span>
                Locked slots:{' '}
                <strong className="text-slate-200">
                  {sandbox.lockedIds.length} / {totalSlots}
                </strong>{' '}
                (swap cards above anytime to simulate multi-card rolling)
              </span>
              {activeArtMeta && (
                <span
                  className={
                    sandbox.lastOutcome.artifactConsumed
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                  }
                >
                  Last roll: {activeArtMeta.shortName}{' '}
                  {sandbox.lastOutcome.artifactConsumed
                    ? 'consumed (50%)'
                    : 'survived (50%)'}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
