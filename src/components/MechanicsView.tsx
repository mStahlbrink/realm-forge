import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Flame,
  Hammer,
  Layers,
  Orbit,
  Sparkles,
  Swords,
} from 'lucide-react';
import { ALL_FORGE_RECIPES } from '../data/forgeRecipes';
import type { MetaSection } from '../data/meta2026';
import { ForgeGuideSection } from './ForgeGuideSection';

export interface MechanicsViewProps {
  sections: MetaSection[];
  initialSubView?: 'all' | 'cheatsheet' | 'forge';
  initialForgeQuery?: string;
}

type MechanicsSubView = 'all' | 'cheatsheet' | 'forge';

interface AccentTheme {
  topStripe: string;
  badge: string;
  iconBox: string;
  bulletHover: string;
  dot: string;
  labelText: string;
  pillActive: string;
}

const ACCENT_THEMES: Record<string, AccentTheme> = {
  amber: {
    topStripe: 'from-amber-400 via-amber-500/60 to-transparent',
    badge: 'border-amber-400/45 bg-amber-500/15 text-amber-200',
    iconBox: 'border-amber-400/40 bg-amber-500/12 text-amber-300',
    bulletHover: 'hover:border-amber-400/40',
    dot: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]',
    labelText: 'text-amber-200',
    pillActive: 'border-amber-400/60 bg-amber-500/15 text-amber-100',
  },
  purple: {
    topStripe: 'from-purple-400 via-purple-500/60 to-transparent',
    badge: 'border-purple-400/45 bg-purple-500/15 text-purple-200',
    iconBox: 'border-purple-400/40 bg-purple-500/12 text-purple-300',
    bulletHover: 'hover:border-purple-400/40',
    dot: 'bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.7)]',
    labelText: 'text-purple-200',
    pillActive: 'border-purple-400/60 bg-purple-500/15 text-purple-100',
  },
  cyan: {
    topStripe: 'from-cyan-400 via-cyan-500/60 to-transparent',
    badge: 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
    iconBox: 'border-cyan-400/40 bg-cyan-500/12 text-cyan-300',
    bulletHover: 'hover:border-cyan-400/40',
    dot: 'bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.7)]',
    labelText: 'text-cyan-200',
    pillActive: 'border-cyan-400/60 bg-cyan-500/15 text-cyan-100',
  },
  emerald: {
    topStripe: 'from-emerald-400 via-emerald-500/60 to-transparent',
    badge: 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200',
    iconBox: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-300',
    bulletHover: 'hover:border-emerald-400/40',
    dot: 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]',
    labelText: 'text-emerald-200',
    pillActive: 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100',
  },
  rose: {
    topStripe: 'from-rose-400 via-rose-500/60 to-transparent',
    badge: 'border-rose-400/45 bg-rose-500/15 text-rose-200',
    iconBox: 'border-rose-400/40 bg-rose-500/12 text-rose-300',
    bulletHover: 'hover:border-rose-400/40',
    dot: 'bg-rose-400 shadow-[0_0_6px_rgba(251,113,133,0.7)]',
    labelText: 'text-rose-200',
    pillActive: 'border-rose-400/60 bg-rose-500/15 text-rose-100',
  },
};

function renderSectionIcon(sectionId: string) {
  switch (sectionId) {
    case 'enchants':
      return <Sparkles className="h-5 w-5" />;
    case 'forge-inheritance':
      return <Flame className="h-5 w-5" />;
    case 'neo-alien':
      return <Orbit className="h-5 w-5" />;
    case 'subweapons':
      return <Swords className="h-5 w-5" />;
    case 'exalts':
      return <Award className="h-5 w-5" />;
    default:
      return <BookOpen className="h-5 w-5" />;
  }
}

export function MechanicsView({
  sections,
  initialSubView = 'all',
  initialForgeQuery,
}: MechanicsViewProps) {
  const [subView, setSubView] = useState<MechanicsSubView>(() =>
    initialForgeQuery?.trim() ? 'forge' : initialSubView,
  );
  const [activeSectionId, setActiveSectionId] = useState<string>('ALL');

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  useEffect(() => {
    if (initialForgeQuery?.trim()) {
      setSubView('forge');
    }
  }, [initialForgeQuery]);

  const visibleSections =
    activeSectionId === 'ALL'
      ? sections
      : sections.filter((section) => section.id === activeSectionId);

  const totalRules = sections.reduce((acc, s) => acc + s.bullets.length, 0);
  const totalForgeRecipes = ALL_FORGE_RECIPES.length;

  const showCheatSheet = subView === 'all' || subView === 'cheatsheet';
  const showForge = subView === 'all' || subView === 'forge';

  return (
    <div className="space-y-6">
      {/* Top Sub-View Switcher Bar */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] px-5 py-4 shadow-xl shadow-black/40 sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 via-violet-500/75 to-cyan-400/70" />

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-amber-400/40 bg-amber-500/12 px-2.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
                Mechanics &amp; Blacksmith Hub
              </span>
              <span className="font-mono-stat text-[11px] text-slate-400">
                <strong className="text-slate-200">{sections.length}</strong> Core Guides ·{' '}
                <strong className="text-amber-300">{totalRules}</strong> Rules ·{' '}
                <strong className="text-violet-300">{totalForgeRecipes}</strong> Forge Recipes
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Mechanics view filter"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={subView === 'all'}
              onClick={() => setSubView('all')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                subView === 'all'
                  ? 'border-amber-400/60 bg-gradient-to-r from-amber-500/20 to-violet-500/20 text-amber-100 shadow-[0_0_14px_rgba(251,191,36,0.14)]'
                  : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-amber-300" />
              <span>All Mechanics &amp; Forge</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={subView === 'cheatsheet'}
              onClick={() => setSubView('cheatsheet')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                subView === 'cheatsheet'
                  ? 'border-amber-400/65 bg-amber-500/18 text-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.16)]'
                  : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-amber-400/40 hover:text-slate-100'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>
                Mechanics Cheat Sheet{' '}
                <span className="font-mono-stat text-[11px] opacity-85">
                  ({sections.length})
                </span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={subView === 'forge'}
              onClick={() => setSubView('forge')}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-display text-xs font-semibold tracking-wide transition-all ${
                subView === 'forge'
                  ? 'border-violet-400/65 bg-violet-500/20 text-violet-100 shadow-[0_0_12px_rgba(167,139,250,0.18)]'
                  : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-violet-400/40 hover:text-slate-100'
              }`}
            >
              <Hammer className="h-3.5 w-3.5 text-violet-300" />
              <span>
                Forge Blueprints{' '}
                <span className="font-mono-stat text-[11px] opacity-85">
                  ({totalForgeRecipes})
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2026 RotMG Exalt Mechanics Cheat Sheet */}
      {showCheatSheet && (
        <div className="space-y-6">
          {/* Cheat Sheet Header + Section Filter Bar */}
          <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] px-5 py-5 shadow-xl shadow-black/40 sm:px-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/15 text-amber-300">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-slate-100 sm:text-2xl">
                    2026 RotMG Exalt Mechanics Cheat Sheet
                  </h2>
                  <span className="rounded-full border border-amber-400/40 bg-amber-500/12 px-2.5 py-0.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-amber-200">
                    Season 29 Meta
                  </span>
                </div>
                <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
                  Fast reference for Divine 4-Slot enchanting, Forge rarity-inheritance crafts,
                  Commander Calbrik &amp; Neo Wormholes, Post-Hitbox sub-weapons, and standardized
                  Exaltation routes.
                </p>
              </div>

              <div className="font-mono-stat text-xs text-slate-400">
                <span className="font-bold text-slate-200">{sections.length}</span> Core Guides ·{' '}
                <span className="font-bold text-amber-300">{totalRules}</span> Rules
              </div>
            </div>

            {/* Filter Pills */}
            <div className="mt-4 flex flex-wrap gap-2 border-t border-[#1c233b] pt-4">
              <button
                type="button"
                onClick={() => setActiveSectionId('ALL')}
                className={`rounded-lg border px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                  activeSectionId === 'ALL'
                    ? 'border-amber-400/60 bg-amber-500/15 text-amber-100'
                    : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                }`}
              >
                All Mechanics ({sections.length})
              </button>

              {sections.map((section) => {
                const theme = ACCENT_THEMES[section.accent] ?? ACCENT_THEMES.amber;
                const isSelected = activeSectionId === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() =>
                      setActiveSectionId((prev) => (prev === section.id ? 'ALL' : section.id))
                    }
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                      isSelected
                        ? theme.pillActive
                        : 'border-[#232c47] bg-[#0b0e18] text-slate-300 hover:border-[#37456d] hover:text-slate-100'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                    <span>{section.badge}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Mechanics Sections */}
          <div className="space-y-5">
            {visibleSections.map((section) => {
              const theme = ACCENT_THEMES[section.accent] ?? ACCENT_THEMES.amber;

              return (
                <section
                  key={section.id}
                  className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/35"
                >
                  {/* Colored Top Accent Stripe */}
                  <div
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.topStripe}`}
                  />

                  {/* Section Header */}
                  <div className="border-b border-[#1c233a] bg-[#121728]/80 px-5 py-4 sm:px-6">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${theme.iconBox}`}
                        >
                          {renderSectionIcon(section.id)}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest ${theme.badge}`}
                            >
                              {section.badge}
                            </span>
                            <span className="font-mono-stat text-[11px] text-slate-500">
                              {section.bullets.length} Key Points
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-lg font-bold tracking-wide text-slate-100 sm:text-xl">
                            {section.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {section.summary}
                    </p>
                  </div>

                  {/* Bullet Cards Grid */}
                  <div className="bg-vault-grid p-5 sm:p-6">
                    <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                      {section.bullets.map((bullet, idx) => (
                        <div
                          key={`${section.id}-bullet-${idx}`}
                          className={`flex flex-col rounded-xl border border-[#1f2740] bg-[#0b0e18] p-4 transition-colors ${theme.bulletHover}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${theme.dot}`}
                              aria-hidden="true"
                            />
                            <h4
                              className={`font-display text-sm font-bold leading-snug ${theme.labelText}`}
                            >
                              {bullet.label}
                            </h4>
                          </div>
                          <p className="mt-2 pl-4.5 text-xs leading-relaxed text-slate-300">
                            {bullet.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* 2026 Forge Blueprint & Material Guide */}
      {showForge && <ForgeGuideSection initialQuery={initialForgeQuery} />}
    </div>
  );
}
