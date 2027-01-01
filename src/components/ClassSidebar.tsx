import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { ArmorType, ClassGuide, WeaponType } from '../types/rotmg';
import { WeaponIcon } from './RotmgIcons';
import { ClassSprite } from './RotmgSprites';

export interface ClassSidebarProps {
  classes: ClassGuide[];
  selectedClassId: string;
  onSelectClass: (classId: string) => void;
  getClassExalts?: (classId: string) => number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const WEAPON_FILTERS: readonly ('All' | WeaponType)[] = [
  'All',
  'Sword',
  'Bow',
  'Staff',
  'Wand',
  'Dagger',
  'Katana',
];

const WEAPON_GROUP_ORDER: readonly WeaponType[] = [
  'Sword',
  'Bow',
  'Staff',
  'Wand',
  'Dagger',
  'Katana',
];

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

const ARMOR_TAG_STYLES: Record<ArmorType, string> = {
  Heavy: 'bg-sky-500/12 text-sky-300 border-sky-400/25',
  Leather: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
  Robe: 'bg-purple-500/12 text-purple-300 border-purple-400/25',
};

export function ClassSidebar({
  classes,
  selectedClassId,
  onSelectClass,
  getClassExalts,
  mobileOpen,
  onCloseMobile,
}: ClassSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [weaponFilter, setWeaponFilter] = useState<'All' | WeaponType>('All');

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const filteredClasses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return classes.filter((cls) => {
      if (weaponFilter !== 'All' && cls.weaponType !== weaponFilter) {
        return false;
      }
      if (!query) return true;
      return (
        cls.name.toLowerCase().includes(query) ||
        cls.weaponType.toLowerCase().includes(query) ||
        cls.abilityType.toLowerCase().includes(query) ||
        cls.armorType.toLowerCase().includes(query)
      );
    });
  }, [classes, searchQuery, weaponFilter]);

  const groupedClasses = useMemo(() => {
    const groups: { weaponType: WeaponType; items: ClassGuide[] }[] = [];
    for (const weaponType of WEAPON_GROUP_ORDER) {
      const items = filteredClasses.filter((cls) => cls.weaponType === weaponType);
      if (items.length > 0) {
        groups.push({ weaponType, items });
      }
    }
    return groups;
  }, [filteredClasses]);

  const handleSelect = (classId: string) => {
    onSelectClass(classId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#0c0f19] text-slate-100">
      {/* Top Search & Weapon Filter Header */}
      <div className="shrink-0 border-b border-[#1f2740] bg-[#101421]/90 p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]" />
            <h2 className="font-display text-xs font-bold tracking-[0.16em] text-slate-200 uppercase">
              Exalt Classes
            </h2>
            <span className="font-mono-stat rounded bg-[#181f33] px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 border border-[#27314f]">
              {filteredClasses.length}/{classes.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="inline-flex items-center justify-center rounded-md border border-[#26304d] bg-[#141a2c] p-1 text-slate-400 transition-colors hover:border-amber-400/50 hover:text-white lg:hidden"
            aria-label="Close class sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter class, weapon, ability, armor..."
            className="w-full rounded-lg border border-[#232d4a] bg-[#090b12] py-1.5 pr-8 pl-8 text-xs text-slate-100 placeholder-slate-500 transition-colors focus:border-amber-400/60 focus:outline-none focus:ring-1 focus:ring-amber-400/30"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:bg-[#1a2238] hover:text-slate-100"
              aria-label="Clear class search"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Quick Weapon-Type Filter Pills */}
        <div className="mt-2.5 flex flex-wrap gap-1">
          {WEAPON_FILTERS.map((filter) => {
            const isActive = weaponFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setWeaponFilter(filter)}
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-all ${
                  isActive
                    ? 'border-amber-400/60 bg-amber-500/15 text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.18)]'
                    : 'border-[#1f2740] bg-[#0d111d] text-slate-400 hover:border-[#324066] hover:text-slate-200'
                }`}
              >
                {filter !== 'All' && (
                  <WeaponIcon
                    weaponType={filter}
                    className={`h-3 w-3 ${isActive ? 'text-amber-300' : 'text-slate-400'}`}
                  />
                )}
                <span>{filter}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Class List */}
      <div className="flex-1 space-y-3.5 overflow-y-auto px-2.5 py-3">
        {groupedClasses.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#263150] bg-[#101421]/60 px-4 py-8 text-center">
            <p className="text-xs font-medium text-slate-300">No classes match your filter</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setWeaponFilter('All');
              }}
              className="mt-2.5 rounded-md border border-amber-400/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 transition-colors hover:bg-amber-500/20"
            >
              Reset filters
            </button>
          </div>
        ) : (
          groupedClasses.map((group) => (
            <div key={group.weaponType} className="space-y-1">
              <div className="flex items-center justify-between px-2 pt-0.5 pb-1">
                <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
                  <WeaponIcon weaponType={group.weaponType} className="h-3.5 w-3.5 text-slate-400" />
                  <span>{group.weaponType}s</span>
                </div>
                <span className="font-mono-stat text-[10px] text-slate-500">
                  {group.items.length}
                </span>
              </div>

              {group.items.map((cls) => {
                const isSelected = cls.id === selectedClassId;
                const exalts = getClassExalts ? getClassExalts(cls.id) : 0;
                const accent = resolveAccentHex(cls.accentColor);
                const isNew26 =
                  Boolean(cls.releaseNote) &&
                  (cls.id === 'druid' || /new/i.test(cls.releaseNote ?? ''));

                return (
                  <button
                    key={cls.id}
                    type="button"
                    onClick={() => handleSelect(cls.id)}
                    aria-current={isSelected ? 'page' : undefined}
                    className={`group relative w-full rounded-xl border px-2.5 py-2 text-left transition-all ${
                      isSelected
                        ? 'border-amber-400/55 bg-[#151c30] shadow-[0_0_20px_rgba(245,158,11,0.12)]'
                        : 'border-transparent bg-[#101421]/75 hover:border-[#273252] hover:bg-[#13192b]'
                    }`}
                  >
                    {/* Left active highlight rail */}
                    {isSelected && (
                      <span
                        className="absolute top-2 bottom-2 left-0 w-1 rounded-r-full"
                        style={{
                          backgroundColor: accent,
                          boxShadow: `0 0 10px ${accent}`,
                        }}
                      />
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#25304f] bg-[#090b12] p-0.5"
                          style={{
                            boxShadow: isSelected ? `inset 0 0 12px color-mix(in srgb, ${accent} 26%, transparent)` : undefined,
                          }}
                        >
                          <ClassSprite classId={cls.id} alt={cls.name} className="h-6 w-6" />
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1">
                            <span
                              className={`font-display truncate text-sm font-bold tracking-wide ${
                                isSelected ? 'text-white' : 'text-slate-200 group-hover:text-white'
                              }`}
                            >
                              {cls.name}
                            </span>

                            {cls.releaseNote && (
                              <span
                                className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider uppercase ${
                                  isNew26
                                    ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-[0_0_8px_rgba(16,185,129,0.28)]'
                                    : 'border border-cyan-400/40 bg-cyan-500/15 text-cyan-300'
                                }`}
                              >
                                {isNew26 ? "NEW '26" : "UPD '26"}
                              </span>
                            )}

                            {cls.videoReference && (
                              <span
                                title={`Video Guide by ${cls.videoReference.creator}`}
                                className="inline-flex items-center gap-0.5 rounded border border-rose-500/45 bg-rose-500/18 px-1 py-0.5 text-[9px] font-bold tracking-wider text-rose-300 uppercase"
                              >
                                <Play className="h-2.5 w-2.5 fill-current" />
                                VIDEO
                              </span>
                            )}
                          </div>

                          <div className="mt-0.5 flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center rounded border px-1.5 py-[1px] text-[9px] font-semibold tracking-wide uppercase ${ARMOR_TAG_STYLES[cls.armorType]}`}
                            >
                              {cls.armorType}
                            </span>
                            <span className="truncate text-[10px] text-slate-400">
                              {cls.abilityType}
                            </span>
                          </div>
                        </div>
                      </div>

                      {exalts > 0 && (
                        <span
                          title="Permanent Exaltations"
                          className="font-mono-stat shrink-0 rounded-md border border-amber-400/30 bg-amber-500/12 px-1.5 py-0.5 text-[10px] font-bold text-amber-300"
                        >
                          {exalts}/40
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ))
        )}
      </div>

      {/* Universal Pro Tip: Loot-Enchant Swap Set */}
      <div className="shrink-0 border-t border-[#1f2740] bg-[#0e1320] p-3">
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.06] p-2.5">
          <div className="flex items-center justify-between gap-1.5">
            <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-bold tracking-wide text-slate-100">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="truncate">Loot-Enchant Swap Set</span>
            </span>
            <span className="shrink-0 rounded border border-amber-400/30 bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-extrabold tracking-wider text-amber-300 uppercase">
              ALL CLASSES
            </span>
          </div>
          <p className="mt-1.5 text-[10.5px] leading-relaxed text-slate-300">
            4x Loot Bonus IV + Lucky Streak ring · Swap right before boss deaths &amp; chests.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-72 lg:shrink-0 lg:flex-col lg:border-r lg:border-[#1f2740]">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Class selector"
        >
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-80 max-w-[86vw] flex-col border-r border-[#243052] shadow-2xl shadow-black/80">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
