import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Flame,
  MapPin,
  Play,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import type { ClassGuide, EquipmentSlot, GearItem, StageId } from '../types/rotmg';
import { sortGearBySlot } from '../utils/gearSort';
import { ArmorBadgeIcon, SlotIcon, WeaponIcon } from './RotmgIcons';
import { ClassSprite, ItemSprite } from './RotmgSprites';

export interface ClassHeaderProps {
  classGuide: ClassGuide;
  activeStageId: StageId;
  onSelectStage: (stageId: StageId) => void;
  onDungeonClick?: (dungeonName: string) => void;
}

const NAMED_ACCENTS: Record<string, string> = {
  amber: '#f59e0b',
  gold: '#facc15',
  emerald: '#10b981',
  green: '#22c55e',
  teal: '#14b8a6',
  cyan: '#06b6d4',
  sky: '#38bdf8',
  blue: '#3b82f6',
  indigo: '#6366f1',
  violet: '#8b5cf6',
  purple: '#a855f7',
  fuchsia: '#d946ef',
  pink: '#ec4899',
  rose: '#f43f5e',
  red: '#ef4444',
  orange: '#f97316',
  lime: '#84cc16',
  slate: '#94a3b8',
};

function resolveAccentHex(accentColor: string): string {
  const trimmed = accentColor.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('rgb') || trimmed.startsWith('hsl')) {
    return trimmed;
  }
  const key = trimmed.toLowerCase().replace(/^text-|^bg-|^border-/, '').split('-')[0];
  return NAMED_ACCENTS[key] ?? '#f59e0b';
}

const DIFFICULTY_STYLES: Record<ClassGuide['difficulty'], string> = {
  'Beginner Friendly': 'border-emerald-400/40 bg-emerald-500/12 text-emerald-300',
  Intermediate: 'border-amber-400/40 bg-amber-500/12 text-amber-300',
  'High Skill Ceiling': 'border-rose-400/40 bg-rose-500/12 text-rose-300',
};

const CORE_SLOTS: readonly EquipmentSlot[] = ['Weapon', 'Ability', 'Armor', 'Ring'];

const SLOT_ICON_COLORS: Record<EquipmentSlot, string> = {
  Weapon: 'text-amber-300',
  Ability: 'text-purple-300',
  Armor: 'text-cyan-300',
  Ring: 'text-rose-300',
  Utility: 'text-slate-300',
};

export function ClassHeader({
  classGuide,
  activeStageId,
  onSelectStage,
  onDungeonClick,
}: ClassHeaderProps) {
  const accent = resolveAccentHex(classGuide.accentColor);

  const orderedStages = useMemo(
    () => [...classGuide.stages].sort((a, b) => a.stageNumber - b.stageNumber),
    [classGuide.stages],
  );

  const activeStageIndex = useMemo(() => {
    const idx = orderedStages.findIndex((stage) => stage.id === activeStageId);
    return idx >= 0 ? idx : 0;
  }, [orderedStages, activeStageId]);

  const activeStage = orderedStages[activeStageIndex];
  const prevStage = activeStageIndex > 0 ? orderedStages[activeStageIndex - 1] : undefined;
  const nextStage =
    activeStageIndex < orderedStages.length - 1
      ? orderedStages[activeStageIndex + 1]
      : undefined;

  const keyStageUpgrades = useMemo<GearItem[]>(() => {
    if (!activeStage) return [];

    const mustHaves = activeStage.items.filter((item) => item.priority === 'MUST HAVE');
    const greats = activeStage.items.filter((item) => item.priority === 'GREAT');

    const picks: GearItem[] = [];
    const seenIds = new Set<string>();

    const addPick = (item: GearItem) => {
      if (picks.length >= 4 || seenIds.has(item.id)) return;
      seenIds.add(item.id);
      picks.push(item);
    };

    // 1. Prefer distinct core slots (Weapon, Ability, Armor, Ring), choosing MUST HAVE before GREAT
    for (const slot of CORE_SLOTS) {
      const slotPick =
        mustHaves.find((item) => item.slot === slot && !seenIds.has(item.id)) ??
        greats.find((item) => item.slot === slot && !seenIds.has(item.id));
      if (slotPick) addPick(slotPick);
    }

    // 2. Fill remaining highlights up to 4: remaining MUST HAVE first (distinct Utility before duplicates)
    if (picks.length < 4) {
      const mustHaveUtility = mustHaves.find(
        (item) => item.slot === 'Utility' && !seenIds.has(item.id),
      );
      if (mustHaveUtility) addPick(mustHaveUtility);
    }

    for (const item of mustHaves) {
      if (picks.length >= 4) break;
      addPick(item);
    }

    // 3. Then remaining GREAT items (distinct Utility before duplicates)
    if (picks.length < 4) {
      const greatUtility = greats.find(
        (item) => item.slot === 'Utility' && !seenIds.has(item.id),
      );
      if (greatUtility) addPick(greatUtility);
    }

    for (const item of greats) {
      if (picks.length >= 4) break;
      addPick(item);
    }

    // Always sort strictly Weapon -> Ability -> Armor -> Ring -> Utility
    return sortGearBySlot(picks);
  }, [activeStage]);

  const statCells = useMemo(
    () => [
      { key: 'HP', value: classGuide.maxStats.hp, kind: 'hp' as const },
      { key: 'MP', value: classGuide.maxStats.mp, kind: 'mp' as const },
      { key: 'ATT', value: classGuide.maxStats.att, kind: 'stat' as const },
      { key: 'DEF', value: classGuide.maxStats.def, kind: 'stat' as const },
      { key: 'SPD', value: classGuide.maxStats.spd, kind: 'stat' as const },
      { key: 'DEX', value: classGuide.maxStats.dex, kind: 'stat' as const },
      { key: 'VIT', value: classGuide.maxStats.vit, kind: 'stat' as const },
      { key: 'WIS', value: classGuide.maxStats.wis, kind: 'stat' as const },
    ],
    [classGuide.maxStats],
  );

  const subVerdict = classGuide.subWeaponVerdict;
  const verdictVisual =
    subVerdict.verdict === 'RECOMMENDED'
      ? {
          container: 'border-emerald-500/35 bg-emerald-500/[0.07]',
          badge: 'border-emerald-400/50 bg-emerald-500/20 text-emerald-300',
          iconColor: 'text-emerald-400',
          Icon: CheckCircle2,
        }
      : subVerdict.verdict === 'AVOID'
        ? {
            container: 'border-rose-500/40 bg-rose-500/[0.08]',
            badge: 'border-rose-400/50 bg-rose-500/20 text-rose-300',
            iconColor: 'text-rose-400',
            Icon: AlertTriangle,
          }
        : {
            container: 'border-amber-500/35 bg-amber-500/[0.07]',
            badge: 'border-amber-400/50 bg-amber-500/20 text-amber-300',
            iconColor: 'text-amber-400',
            Icon: Compass,
          };

  const VerdictIcon = verdictVisual.Icon;

  return (
    <section className="space-y-4">
      {/* Main Hero Banner */}
      <div
        className="bg-vault-grid relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-xl shadow-black/40 sm:p-6"
        style={{
          backgroundImage: `radial-gradient(ellipse 65% 85% at 0% 0%, color-mix(in srgb, ${accent} 16%, transparent), transparent 68%)`,
        }}
      >
        <div className="relative z-10 flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          {/* Left Identity + Pills + Summary */}
          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#2a3659] bg-[#090b12] p-1.5 shadow-inner"
                style={{
                  boxShadow: `0 0 22px color-mix(in srgb, ${accent} 24%, transparent)`,
                }}
              >
                <ClassSprite classId={classGuide.id} alt={classGuide.name} className="h-10 w-10" />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl font-bold tracking-wide text-white sm:text-3xl">
                    {classGuide.name}
                  </h1>
                  {classGuide.releaseNote && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/50 bg-emerald-500/18 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.25)]">
                      <Sparkles className="h-3 w-3" />
                      {classGuide.releaseNote}
                    </span>
                  )}
                </div>

                {/* Equipment & Difficulty Pills */}
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-xs font-medium text-slate-200">
                    <WeaponIcon
                      weaponType={classGuide.weaponType}
                      className="h-3.5 w-3.5 text-amber-300"
                    />
                    {classGuide.weaponType}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-xs font-medium text-slate-200">
                    <SlotIcon slot="Ability" className="h-3.5 w-3.5 text-purple-300" />
                    {classGuide.abilityType}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-xs font-medium text-slate-200">
                    <ArmorBadgeIcon
                      armorType={classGuide.armorType}
                      className="h-3.5 w-3.5 text-cyan-300"
                    />
                    {classGuide.armorType} Armor
                  </span>
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${DIFFICULTY_STYLES[classGuide.difficulty]}`}
                  >
                    {classGuide.difficulty}
                  </span>
                </div>
              </div>
            </div>

            <p
              className={`text-sm leading-relaxed text-slate-300 ${
                classGuide.videoReference ? 'max-w-3xl' : 'max-w-5xl'
              }`}
            >
              {classGuide.summary}
            </p>

            {/* Playstyle Tags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {classGuide.playstyleTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#253050] bg-[#141a2d] px-2.5 py-0.5 text-[11px] font-medium text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Sebchoof Video Card (only rendered when available) */}
          {classGuide.videoReference && (
            <div className="flex w-full shrink-0 flex-col xl:w-80">
              <a
                href={classGuide.videoReference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-rose-500/40 bg-gradient-to-br from-rose-500/16 via-[#14182a] to-[#0e1220] p-3.5 transition-all hover:border-rose-400/75 hover:shadow-[0_0_24px_rgba(244,63,94,0.22)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white shadow-md shadow-rose-900/50 transition-transform group-hover:scale-105">
                  <Play className="h-5 w-5 fill-current pl-0.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold tracking-[0.14em] text-rose-300 uppercase">
                      {classGuide.videoReference.creator} Video Guide
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-rose-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs font-semibold text-white group-hover:text-rose-100">
                    {classGuide.videoReference.title}
                  </p>
                  {(classGuide.videoReference.date || classGuide.videoReference.note) && (
                    <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-slate-400">
                      {[classGuide.videoReference.date, classGuide.videoReference.note]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>
              </a>
            </div>
          )}
        </div>

        {/* 8/8 Standardized 2026 Base Stats Grid */}
        <div className="relative z-10 mt-5 border-t border-[#1e263f] pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-[0.14em] text-slate-400 uppercase">
              8/8 Standardized 2026 Base Stats
            </span>
            <span className="text-[10px] text-slate-500">
              Un-exalted maxed · Gold highlights stats &ge; 70
            </span>
          </div>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {statCells.map((cell) => {
              let valueStyle = 'text-slate-200';
              let boxStyle = 'border-[#202945] bg-[#0b0f1b]';
              let labelStyle = 'text-slate-400';

              if (cell.kind === 'hp') {
                valueStyle = 'text-rose-400';
                boxStyle = 'border-rose-500/30 bg-rose-500/[0.06]';
                labelStyle = 'text-rose-300/80';
              } else if (cell.kind === 'mp') {
                valueStyle = 'text-sky-400';
                boxStyle = 'border-sky-500/30 bg-sky-500/[0.06]';
                labelStyle = 'text-sky-300/80';
              } else if (cell.value >= 70) {
                valueStyle = 'text-amber-300';
                boxStyle =
                  'border-amber-400/35 bg-amber-500/[0.07] shadow-[inset_0_0_14px_rgba(245,158,11,0.08)]';
                labelStyle = 'text-amber-200/80';
              } else if (cell.value >= 50) {
                valueStyle = 'text-cyan-200';
                boxStyle = 'border-[#232f50] bg-[#0d1221]';
              }

              return (
                <div
                  key={cell.key}
                  className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2 ${boxStyle}`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-[0.14em] uppercase ${labelStyle}`}
                  >
                    {cell.key}
                  </span>
                  <span className={`font-mono-stat mt-0.5 text-base font-bold ${valueStyle}`}>
                    {cell.value}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sub-Weapon Verdict Callout Strip */}
      <div
        className={`flex flex-col gap-2 rounded-xl border px-4 py-3 sm:flex-row sm:items-center sm:gap-3.5 ${verdictVisual.container}`}
      >
        <div className="flex shrink-0 items-center gap-2">
          <VerdictIcon className={`h-4 w-4 shrink-0 ${verdictVisual.iconColor}`} />
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 font-display text-xs font-bold tracking-wider uppercase ${verdictVisual.badge}`}
          >
            {subVerdict.subWeaponName}: {subVerdict.verdict}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-200 sm:text-[13px]">
          {subVerdict.explanation}
        </p>
      </div>

      {/* Key Upgrades — This Stage Quick-Reference Bar */}
      {keyStageUpgrades.length > 0 && (
        <div className="rounded-2xl border border-[#1f2740] bg-[#101421] p-4 shadow-lg shadow-black/25">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Target className="h-4 w-4 text-amber-400" />
              <h2 className="font-display text-xs font-bold tracking-[0.15em] text-slate-100 uppercase">
                Key Upgrades — This Stage
              </h2>
              <span className="rounded-full border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-[10px] font-medium text-slate-400">
                Weapon &rarr; Ability &rarr; Armor &rarr; Ring
              </span>
            </div>

            {activeStage && (
              <div className="flex items-center gap-1.5">
                <span className="font-mono-stat rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                  S{activeStage.stageNumber} · {activeStage.shortTitle}
                </span>
                {prevStage && (
                  <button
                    type="button"
                    onClick={() => onSelectStage(prevStage.id)}
                    title={`Previous stage: Stage ${prevStage.stageNumber} (${prevStage.shortTitle})`}
                    className="inline-flex items-center gap-1 rounded-md border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-[10px] font-semibold text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    <span className="hidden sm:inline">S{prevStage.stageNumber}</span>
                  </button>
                )}
                {nextStage && (
                  <button
                    type="button"
                    onClick={() => onSelectStage(nextStage.id)}
                    title={`Next stage: Stage ${nextStage.stageNumber} (${nextStage.shortTitle})`}
                    className="inline-flex items-center gap-1 rounded-md border border-[#263152] bg-[#0b0f1b] px-2 py-0.5 text-[10px] font-semibold text-slate-300 transition-colors hover:border-amber-400/50 hover:text-amber-200"
                  >
                    <span className="hidden sm:inline">S{nextStage.stageNumber}</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {keyStageUpgrades.map((item) => {
              const isMustHave = item.priority === 'MUST HAVE';

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between gap-2.5 rounded-xl border p-3 transition-colors ${
                    isMustHave
                      ? 'border-amber-500/30 bg-[#0c101d] hover:border-amber-400/55'
                      : 'border-emerald-500/25 bg-[#0c101d] hover:border-emerald-400/45'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <ItemSprite
                      itemName={item.name}
                      slot={item.slot}
                      tierKind={item.tierKind}
                      size="sm"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 rounded border border-[#242e4d] bg-[#0b0f1b] px-1.5 py-0.5 text-[9px] font-semibold text-slate-200">
                          <SlotIcon
                            slot={item.slot}
                            className={`h-2.5 w-2.5 ${SLOT_ICON_COLORS[item.slot]}`}
                          />
                          {item.slot}
                        </span>
                        <span
                          className={`inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider uppercase ${
                            isMustHave
                              ? 'border border-amber-400/45 bg-amber-500/18 text-amber-300'
                              : 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                          }`}
                        >
                          {isMustHave && <Flame className="h-2.5 w-2.5" />}
                          {item.priority}
                        </span>
                      </div>

                      <p className="font-display mt-1.5 line-clamp-2 text-sm leading-snug font-bold text-slate-100">
                        {item.name}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#1c233a] pt-2">
                    {onDungeonClick ? (
                      <button
                        type="button"
                        onClick={() => onDungeonClick(item.dungeon)}
                        title={`View all classes that farm ${item.dungeon}`}
                        className="group/dungeon inline-flex max-w-full items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-semibold text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-white"
                      >
                        <MapPin className="h-3 w-3 shrink-0 text-cyan-400" />
                        <span className="truncate">{item.dungeon}</span>
                        <Search className="h-2.5 w-2.5 shrink-0 text-cyan-400/70 transition-transform group-hover/dungeon:scale-110" />
                      </button>
                    ) : (
                      <span className="inline-flex max-w-full items-center gap-1.5 text-[11px] font-medium text-cyan-300/90">
                        <MapPin className="h-3 w-3 shrink-0 text-cyan-400/80" />
                        <span className="truncate">{item.dungeon}</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
