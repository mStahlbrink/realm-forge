import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Hammer,
  Package,
  Sparkles,
} from 'lucide-react';
import type { MetaSection } from '../data/meta2026';
import { SeasonalClassTierList } from './SeasonalClassTierList';

export interface MetaGuideViewProps {
  sections?: MetaSection[];
  onSelectClass?: (classId: string) => void;
  onNavigateTab?: (
    tab: 'enchants' | 'forge' | 'mechanics' | 'st-sets' | 'pets' | 'fame-quests',
  ) => void;
}

interface RelatedGuideCard {
  tab: 'enchants' | 'forge' | 'mechanics' | 'st-sets' | 'fame-quests';
  badge: string;
  title: string;
  description: string;
  icon: 'enchants' | 'forge' | 'mechanics' | 'st-sets' | 'fame-quests';
  border: string;
  badgeStyle: string;
  iconStyle: string;
  titleHover: string;
  arrowColor: string;
}

const RELATED_GUIDE_CARDS: RelatedGuideCard[] = [
  {
    tab: 'enchants',
    badge: 'Tarot & Artifacts',
    title: 'Enchants & Roll Simulator',
    description:
      'Divine 4-slot odds, Tarot Card & Artifact tables, dust tiers, and live enchant roll simulation.',
    icon: 'enchants',
    border: 'border-purple-400/25 hover:border-purple-400/60 hover:bg-purple-500/[0.06]',
    badgeStyle: 'border-purple-400/40 bg-purple-500/15 text-purple-200',
    iconStyle: 'border-purple-400/40 bg-purple-500/15 text-purple-300',
    titleHover: 'group-hover:text-purple-200',
    arrowColor: 'text-purple-300',
  },
  {
    tab: 'forge',
    badge: 'Blacksmith Hub',
    title: 'Forge Blueprints & Materials (283)',
    description:
      'All 283 live client recipes, Rarity-Inheritance upgrades, Neo Alien Reactors, Kogbold cores & drop sources.',
    icon: 'forge',
    border: 'border-violet-400/25 hover:border-violet-400/60 hover:bg-violet-500/[0.06]',
    badgeStyle: 'border-violet-400/40 bg-violet-500/15 text-violet-200',
    iconStyle: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
    titleHover: 'group-hover:text-violet-200',
    arrowColor: 'text-violet-300',
  },
  {
    tab: 'mechanics',
    badge: 'Season 29 Meta',
    title: '2026 Mechanics Cheat Sheet',
    description:
      'Divine enchanting rules, Forge rarity-inheritance, Neo Wormholes, Post-Hitbox sub-weapons & Exalt routes.',
    icon: 'mechanics',
    border: 'border-amber-400/25 hover:border-amber-400/60 hover:bg-amber-500/[0.06]',
    badgeStyle: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    iconStyle: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    titleHover: 'group-hover:text-amber-200',
    arrowColor: 'text-amber-300',
  },
  {
    tab: 'st-sets',
    badge: 'ST Collection',
    title: 'Complete 82 ST Sets Gallery',
    description:
      'Browse all 82 Special Tier sets across 19 classes with piece slots, bonuses & dungeon drop sources.',
    icon: 'st-sets',
    border: 'border-orange-400/25 hover:border-orange-400/60 hover:bg-orange-500/[0.06]',
    badgeStyle: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
    iconStyle: 'border-orange-400/40 bg-orange-500/15 text-orange-300',
    titleHover: 'group-hover:text-orange-200',
    arrowColor: 'text-orange-300',
  },
  {
    tab: 'fame-quests',
    badge: 'Death Fame',
    title: 'Fame Quests & Death Fame (13 Collections)',
    description:
      'All 13 Dungeon Collection bonuses, Tunnel Rat to Hero of the Nexus routes, and live Death Fame Calculator.',
    icon: 'fame-quests',
    border: 'border-rose-400/25 hover:border-rose-400/60 hover:bg-rose-500/[0.06]',
    badgeStyle: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
    iconStyle: 'border-rose-400/40 bg-rose-500/15 text-rose-300',
    titleHover: 'group-hover:text-rose-200',
    arrowColor: 'text-rose-300',
  },
];

function renderCardIcon(icon: RelatedGuideCard['icon']) {
  switch (icon) {
    case 'enchants':
      return <Sparkles className="h-4 w-4" />;
    case 'forge':
      return <Hammer className="h-4 w-4" />;
    case 'mechanics':
      return <BookOpen className="h-4 w-4" />;
    case 'st-sets':
      return <Package className="h-4 w-4" />;
    case 'fame-quests':
      return <Award className="h-4 w-4" />;
  }
}

export function MetaGuideView({
  onSelectClass,
  onNavigateTab,
}: MetaGuideViewProps) {
  return (
    <div className="space-y-6">
      {/* 2026 Seasonal Class S-E Tier List & Player % Share */}
      <SeasonalClassTierList onSelectClass={onSelectClass} />

      {/* Compact Quick-Jump Strip to Dedicated 2026 Reference Tabs */}
      <section className="relative overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] p-5 shadow-xl shadow-black/35 sm:p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-400/80 via-amber-400/80 to-rose-400/80" />

        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300">
              <Compass className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-base font-bold tracking-wide text-slate-100 sm:text-lg">
                Explore Related 2026 Guides
              </h2>
              <p className="text-xs text-slate-400">
                Jump directly into dedicated Enchanting, Forge, Mechanics, ST Sets, and Fame Quests tabs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {RELATED_GUIDE_CARDS.map((card) => (
            <button
              key={card.tab}
              type="button"
              onClick={() => onNavigateTab?.(card.tab)}
              className={`group flex flex-col justify-between rounded-xl border bg-[#0b0e18] p-4 text-left transition-all ${card.border}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${card.iconStyle}`}
                  >
                    {renderCardIcon(card.icon)}
                  </div>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${card.badgeStyle}`}
                  >
                    {card.badge}
                  </span>
                </div>

                <h3
                  className={`mt-3 flex items-center justify-between gap-2 font-display text-sm font-bold leading-snug text-slate-100 transition-colors ${card.titleHover}`}
                >
                  <span>{card.title}</span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${card.arrowColor}`}
                  />
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {card.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
