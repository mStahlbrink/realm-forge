import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Compass,
  CornerDownLeft,
  Egg,
  Flame,
  Hammer,
  MapPin,
  Package,
  PawPrint,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { ALL_CLASSES } from '../data/classes';
import {
  ALL_DUNGEONS,
  REALM_BIOMES,
  getDungeonsForBiome,
  type BiomeTier,
} from '../data/dungeons';
import { ALL_FORGE_RECIPES } from '../data/forgeRecipes';
import { FAME_DUNGEON_COLLECTIONS } from '../data/fameQuests';
import { ITEM_TOOLTIPS } from '../data/itemTooltips';
import { resolveItemSprites } from '../data/spriteMap';
import { ALL_ST_SETS, type StSetVerdict } from '../data/stSets';
import { ARTIFACTS_CATALOG, resolveEnchantTarot } from '../data/tarotEnchants';
import { ClassSprite } from './RotmgSprites';

export type CommandJumpAction =
  | { type: 'class'; classId: string; rebuild?: boolean }
  | { type: 'dungeon'; query: string }
  | { type: 'biome'; biome: string }
  | { type: 'loot'; query: string }
  | { type: 'st-set'; query: string }
  | { type: 'enchant'; query: string }
  | { type: 'forge'; query: string }
  | { type: 'pets' }
  | { type: 'fame-quests'; query: string }
  | { type: 'mechanics' }
  | { type: 'meta' };

export interface GlobalCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelect: (action: CommandJumpAction) => void;
}

type PaletteCategory =
  | 'All'
  | 'Classes'
  | 'Dungeons'
  | 'Biomes'
  | 'Items & Forge'
  | 'ST Sets'
  | 'Enchants & Tarots'
  | 'Pets & Tools';

type ConcreteCategory = Exclude<PaletteCategory, 'All'>;

type BadgeTone =
  | 'amber'
  | 'emerald'
  | 'cyan'
  | 'orange'
  | 'purple'
  | 'rose'
  | 'sky'
  | 'violet'
  | 'pink'
  | 'slate'
  | 'yellow';

interface CommandBadge {
  text: string;
  tone: BadgeTone;
}

type CommandIcon =
  | { kind: 'class'; classId: string; alt: string }
  | {
      kind: 'sprite';
      src?: string;
      alt: string;
      fallback: 'dungeon' | 'item' | 'tarot' | 'forge';
    }
  | { kind: 'biome'; tier: BiomeTier }
  | {
      kind: 'tool';
      icon:
        | 'sparkles'
        | 'calc'
        | 'paw'
        | 'egg'
        | 'rebuild'
        | 'trophy'
        | 'forge'
        | 'mechanics'
        | 'award';
    };

interface IndexedCommand {
  id: string;
  category: ConcreteCategory;
  kindLabel: string;
  kindTone: BadgeTone;
  title: string;
  titleNorm: string;
  titleWords: string[];
  subtitle: string;
  searchBlob: string;
  searchBlobPadded: string;
  priorityWeight: number;
  icon: CommandIcon;
  badges: CommandBadge[];
  action: CommandJumpAction;
  secondaryAction?: {
    label: string;
    action: CommandJumpAction;
  };
}

const MAX_DISPLAYED_RESULTS = 36;

const CATEGORY_CHIPS: readonly PaletteCategory[] = [
  'All',
  'Classes',
  'Dungeons',
  'Biomes',
  'Items & Forge',
  'ST Sets',
  'Enchants & Tarots',
  'Pets & Tools',
];

const QUICK_JUMP_IDS: readonly string[] = [
  'class:archer',
  'dungeon:spectral-penitentiary',
  'biome:dead-church',
  'forge:amulet of restoration',
  'chase-enchant:flurry-of-blows',
  'tool:pet-calculator',
  'tool:fame-quests',
  'tool:2026-tier-list',
  'class:druid',
  'dungeon:oryxs-sanctuary',
  'st-set:phantom-archer-set',
  'tool:fresh-rebuild',
  'tool:forge-blueprints',
  'tool:mechanics-cheat-sheet',
];

const DUNGEON_ALIASES: Record<string, string[]> = {
  'oryxs-sanctuary': ['o3', 'osanc', 'sanctuary', 'beisa', 'dammah', 'leucoryx', 'gemsbok'],
  'wine-cellar': ['o2', 'wc', 'oryx 2', 'wc tops'],
  'oryxs-castle': ['o1', 'stone guardians', 'janus'],
  'undead-lair': ['udl', 'septavius', 'dbow', 'doom bow'],
  'lost-halls': ['lh', 'mbc', 'marble colossus', 'lost sentry'],
  'cultist-hideout': ['cult', 'malus'],
  'the-void': ['void', 'void entity'],
  'the-shatters': ['shatts', 'shatters', 'bridge sentinel', 'archmage', 'forgotten king'],
  'moonlight-village': ['mv', 'kaguya', 'miko', 'umi', 'alluring blossom'],
  'spectral-penitentiary': ['spec pen', 'spen', 'soul extract', 'vial of soul extract'],
  'kogbold-steamworks': ['kog', 'kogbold'],
  'advanced-kogbold-steamworks': ['akog', 'adv kog', 'adv kogbold', 'kogbold core'],
  'the-nest': ['nest', 'killer bee'],
  'plagued-nest': ['anest', 'adv nest', 'advanced nest', 'plagued'],
  'fungal-cavern': ['fungal', 'worm mother'],
  'crystal-cavern': ['cc', 'crystal', 'crystal entity'],
  'deadwater-docks': ['ddocks', 'jon bilgewater'],
  'woodland-labyrinth': ['wlab', 'murderous megamoth'],
  'the-crawling-depths': ['cdepths', 'son of arachna'],
  'mountain-temple': ['mt', 'daichi'],
  'cursed-library': ['lib', 'avalon'],
  'toxic-sewers': ['sews', 'sewer', 'gulpord'],
  'abyss-of-demons': ['abyss', 'malphas'],
  'puppet-masters-theatre': ['pup', 'puppet'],
  'puppet-masters-encore': ['encore'],
  'davy-jones-locker': ['davy', 'davys'],
  'ocean-trench': ['ot', 'thessal'],
  'high-tech-terror': ['htt', 'feral'],
  'the-third-dimension': ['3d', 'tesseract'],
  'pirate-cave': ['pcave', 'dreadstump'],
  'sprite-world': ['sprite', 'limon'],
  'snake-pit': ['snakepit', 'stheno'],
  'spider-den': ['ichor', 'healing ichor', 'arachna'],
  'haunted-cemetery': ['cem', 'cemetery', 'skuld'],
  'parasite-chambers': ['para', 'parasite'],
  'lair-of-draconis': ['lod', 'draconis'],
  'secluded-thicket': ['thicket', 'xolotl'],
  'ice-citadel': ['citadel', 'esben'],
  'sulfurous-wetlands': ['wetlands', 'sulfurous'],
  'tomb-of-the-ancients': ['tomb', 'bes', 'nut', 'geb'],
};

interface ChaseEnchantSeed {
  id: string;
  name: string;
  fallbackSummary: string;
  keywords: string[];
}

const CHASE_ENCHANT_SEEDS: readonly ChaseEnchantSeed[] = [
  {
    id: 'flurry-of-blows',
    name: 'Flurry of Blows',
    fallbackSummary: 'Chase weapon enchant — burst rate-of-fire scaling for endgame DPS.',
    keywords: ['weapon', 'rof', 'fire rate', 'dex', 'dps', 'unique', 'chase', 'enchant'],
  },
  {
    id: 'overwhelming-strikes',
    name: 'Overwhelming Strikes',
    fallbackSummary: 'Chase weapon enchant — massive flat damage amplifier per shot.',
    keywords: ['weapon', 'damage', 'att', 'dps', 'unique', 'chase', 'enchant'],
  },
  {
    id: 'pct-mana-regen-iv',
    name: '% Mana Regen IV',
    fallbackSummary: 'Top recovery enchant — percentage mana regeneration boost for ability spam.',
    keywords: ['mp', 'mana', 'regen', 'wis', 'recovery', 'chase', 'enchant'],
  },
  {
    id: 'stat-mod-multiplier-iv',
    name: 'Stat Mod Multiplier IV',
    fallbackSummary: 'Amplifies item stat modifiers by a percentage for massive stat sticks.',
    keywords: ['stat', 'mod', 'multiplier', 'unique', 'bis', 'chase', 'enchant'],
  },
  {
    id: 'mp-cost-reduction-iv',
    name: 'MP Cost Reduction IV',
    fallbackSummary: 'Reduces ability MP cost for permanent buffs and rapid ability cycling.',
    keywords: ['mp', 'mana', 'cost', 'reduction', 'casting', 'ability', 'chase', 'enchant'],
  },
  {
    id: 'relative-def-pct',
    name: 'Relative DEF (%)',
    fallbackSummary: 'Percentage Defense scaling — core roll for Neo Alien & tank builds.',
    keywords: ['def', 'defense', 'relative', 'tank', 'neo alien', 'chase', 'enchant'],
  },
  {
    id: 'katalonian-matrix-enhancement',
    name: 'Katalonian Matrix Enhancement',
    fallbackSummary: 'Awakened Neo Alien enchant — premier endgame matrix power roll.',
    keywords: ['alien', 'neo alien', 'matrix', 'awakened', 'katalonia', 'dex', 'def', 'enchant'],
  },
  {
    id: 'untarian-matrix-enhancement',
    name: 'Untarian Matrix Enhancement',
    fallbackSummary: 'Awakened Neo Alien enchant — specialized Untaris matrix power roll.',
    keywords: ['alien', 'neo alien', 'matrix', 'awakened', 'untaris', 'enchant'],
  },
  {
    id: 'lucky-streak',
    name: 'Lucky Streak',
    fallbackSummary: 'Ring-exclusive Awakened Reward enchant — premier Loot Drop swapout roll.',
    keywords: ['loot', 'drop', 'reward', 'ring', 'swapout', 'awakened', 'enchant'],
  },
  {
    id: 'hellfire-edge',
    name: 'Hellfire Edge',
    fallbackSummary: 'Awakened weapon enchant — fiery bonus damage proc boosted by Inferno artifacts.',
    keywords: ['fire', 'weapon', 'awakened', 'dps', 'inferno', 'enchant'],
  },
  {
    id: 'jesters-trick',
    name: "Jester's Trick",
    fallbackSummary: 'Unique / Awakened enchant boosted 15× by The Fool Tarot Card.',
    keywords: ['jester', 'fool', 'tarot', 'awakened', 'trick', 'enchant'],
  },
];

const BADGE_TONE_CLASSES: Record<BadgeTone, string> = {
  amber: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
  emerald: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200',
  cyan: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
  orange: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
  purple: 'border-purple-400/40 bg-purple-500/15 text-purple-200',
  rose: 'border-rose-400/40 bg-rose-500/15 text-rose-200',
  sky: 'border-sky-400/40 bg-sky-500/15 text-sky-200',
  violet: 'border-violet-400/40 bg-violet-500/15 text-violet-200',
  pink: 'border-pink-400/40 bg-pink-500/15 text-pink-200',
  slate: 'border-slate-500/35 bg-slate-500/15 text-slate-300',
  yellow: 'border-yellow-400/45 bg-yellow-500/15 text-yellow-200',
};

const CHIP_ACTIVE_CLASSES: Record<PaletteCategory, string> = {
  All: 'border-amber-400/60 bg-amber-500/20 text-amber-100',
  Classes: 'border-amber-400/60 bg-amber-500/20 text-amber-100',
  Dungeons: 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100',
  Biomes: 'border-cyan-400/60 bg-cyan-500/20 text-cyan-100',
  'Items & Forge': 'border-violet-400/60 bg-violet-500/20 text-violet-100',
  'ST Sets': 'border-orange-400/60 bg-orange-500/20 text-orange-100',
  'Enchants & Tarots': 'border-purple-400/60 bg-purple-500/20 text-purple-100',
  'Pets & Tools': 'border-pink-400/60 bg-pink-500/20 text-pink-100',
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function splitWords(normalized: string): string[] {
  return normalized.split(/[\s\-/'():.,+&|]+/).filter(Boolean);
}

function getBiomeTone(tier: BiomeTier): BadgeTone {
  switch (tier) {
    case 'Starter':
      return 'emerald';
    case 'Adept':
      return 'amber';
    case 'Veteran':
      return 'rose';
  }
}

function getDifficultyTone(difficulty: number | null): BadgeTone {
  if (difficulty === null) return 'slate';
  if (difficulty <= 3) return 'emerald';
  if (difficulty <= 5.5) return 'amber';
  if (difficulty <= 7.5) return 'orange';
  return 'rose';
}

function getVerdictTone(verdict: StSetVerdict): BadgeTone {
  switch (verdict) {
    case 'Early/Mid Power Spike':
      return 'orange';
    case 'Endgame Viable':
      return 'emerald';
    case 'Niche / Swapout':
      return 'sky';
    case 'Collectible / Skip':
      return 'slate';
  }
}

function makeIndexedCommand(
  fields: Omit<IndexedCommand, 'titleNorm' | 'titleWords' | 'searchBlob' | 'searchBlobPadded'> & {
    searchParts: string[];
  },
): IndexedCommand {
  const { searchParts, ...rest } = fields;
  const titleNorm = normalizeText(rest.title);
  const titleWords = splitWords(titleNorm);
  const searchBlob = normalizeText(searchParts.filter(Boolean).join(' '));
  return {
    ...rest,
    titleNorm,
    titleWords,
    searchBlob,
    searchBlobPadded: ` ${searchBlob} `,
  };
}

interface CollectionDungeonLike {
  name?: string;
  dungeonName?: string;
  dungeon?: string;
  label?: string;
  dungeonId?: string;
  id?: string;
}

function getCollectionDungeonNames(collection: {
  name: string;
  dungeons?: ReadonlyArray<string | CollectionDungeonLike>;
  requiredDungeons?: ReadonlyArray<string | CollectionDungeonLike>;
  dungeonNames?: ReadonlyArray<string>;
  dungeonIds?: ReadonlyArray<string>;
}): string[] {
  const raw =
    collection.dungeons ??
    collection.requiredDungeons ??
    collection.dungeonNames ??
    collection.dungeonIds ??
    [];
  return raw
    .map((entry) =>
      typeof entry === 'string'
        ? entry
        : (entry.name ??
            entry.dungeonName ??
            entry.dungeon ??
            entry.label ??
            entry.dungeonId ??
            entry.id ??
            ''),
    )
    .filter(Boolean);
}

function buildSearchCorpus(): IndexedCommand[] {
  const entries: IndexedCommand[] = [];

  // 1. 19 Classes
  for (const cls of ALL_CLASSES) {
    const badges: CommandBadge[] = [
      { text: cls.weaponType, tone: 'amber' },
    ];
    if (cls.releaseNote) {
      badges.push({
        text: cls.releaseNote.toLowerCase().includes('new') ? 'NEW 2026' : 'REWORKED',
        tone: 'emerald',
      });
    }

    entries.push(
      makeIndexedCommand({
        id: `class:${cls.id}`,
        category: 'Classes',
        kindLabel: 'Class',
        kindTone: 'amber',
        title: cls.name,
        subtitle: `${cls.weaponType} · ${cls.abilityType} · ${cls.armorType} Armor · ${cls.difficulty}`,
        priorityWeight: 92,
        icon: { kind: 'class', classId: cls.id, alt: cls.name },
        badges,
        action: { type: 'class', classId: cls.id },
        searchParts: [
          cls.name,
          cls.id,
          'class guide progression',
          cls.weaponType,
          cls.abilityType,
          cls.armorType,
          `${cls.armorType} armor`,
          cls.difficulty,
          cls.releaseNote ?? '',
          cls.subWeaponVerdict.subWeaponName,
          ...cls.playstyleTags,
        ],
      }),
    );
  }

  // 2. 80 Dungeons
  for (const d of ALL_DUNGEONS) {
    const primaryBiome = d.spawns[0]?.biome ?? d.category;
    const diffLabel = d.difficulty !== null ? `${d.difficulty}/10` : 'Special';
    const badges: CommandBadge[] = [
      { text: diffLabel, tone: getDifficultyTone(d.difficulty) },
    ];
    if (d.exaltStats && d.exaltStats.length > 0) {
      badges.push({
        text: `EXALT ${d.exaltStats.join('/')}`,
        tone: 'purple',
      });
    }

    const subtitleParts = [primaryBiome, d.category];
    if (d.statPots && d.statPots.length > 0) {
      subtitleParts.push(`Pots: ${d.statPots.slice(0, 3).join(', ')}`);
    }

    const aliases = DUNGEON_ALIASES[d.id] ?? [];
    entries.push(
      makeIndexedCommand({
        id: `dungeon:${d.id}`,
        category: 'Dungeons',
        kindLabel: 'Dungeon',
        kindTone: 'emerald',
        title: d.name,
        subtitle: subtitleParts.join(' · '),
        priorityWeight: 86,
        icon: {
          kind: 'sprite',
          src: d.sprite,
          alt: d.name,
          fallback: 'dungeon',
        },
        badges,
        action: { type: 'dungeon', query: d.name },
        secondaryAction: {
          label: 'Loot →',
          action: { type: 'loot', query: d.lootFinderQuery },
        },
        searchParts: [
          d.name,
          d.id.replace(/-/g, ' '),
          d.category,
          d.lootFinderQuery,
          'dungeon portal',
          ...aliases,
          ...(d.exaltStats ? ['exalt', 'exaltation', ...d.exaltStats] : []),
          ...(d.statPots ?? []),
          ...d.spawns.flatMap((sp) => [sp.biome, sp.biomeTier, ...sp.enemies]),
        ],
      }),
    );
  }

  // 3. 21 Realm Biomes
  for (const b of REALM_BIOMES) {
    const biomeDungeons = getDungeonsForBiome(b.name);
    const portalPreview =
      biomeDungeons.length > 0
        ? `${biomeDungeons.length} portals: ${biomeDungeons
            .slice(0, 4)
            .map((d) => d.name)
            .join(', ')}${biomeDungeons.length > 4 ? ` +${biomeDungeons.length - 4}` : ''}`
        : b.summary;

    entries.push(
      makeIndexedCommand({
        id: `biome:${b.id}`,
        category: 'Biomes',
        kindLabel: 'Biome',
        kindTone: 'cyan',
        title: b.name,
        subtitle: portalPreview,
        priorityWeight: 80,
        icon: { kind: 'biome', tier: b.tier },
        badges: [{ text: b.tier, tone: getBiomeTone(b.tier) }],
        action: { type: 'biome', biome: b.name },
        searchParts: [
          b.name,
          b.id.replace(/-/g, ' '),
          b.tier,
          `${b.tier} biome`,
          'realm biome map portals',
          b.summary,
          ...biomeDungeons.map((d) => d.name),
        ],
      }),
    );
  }

  // 4. 82 ST Sets
  for (const s of ALL_ST_SETS) {
    const bonusSummary = s.totalBonus.map((st) => st.text).join(', ');
    const badges: CommandBadge[] = [
      { text: s.verdict, tone: getVerdictTone(s.verdict) },
    ];

    entries.push(
      makeIndexedCommand({
        id: `st-set:${s.id}`,
        category: 'ST Sets',
        kindLabel: 'ST Set',
        kindTone: 'orange',
        title: s.name,
        subtitle: `${s.className} · 4pc: ${bonusSummary}`,
        priorityWeight: 73,
        icon: { kind: 'class', classId: s.classId, alt: s.className },
        badges,
        action: { type: 'st-set', query: s.name },
        searchParts: [
          s.name,
          s.className,
          s.weaponType,
          s.verdict,
          'st set special tier',
          s.generation ?? '',
          ...s.primaryDungeons,
          ...s.pieces.flatMap((p) => [p.name, p.slot, ...p.sources]),
          ...s.totalBonus.map((st) => st.text),
        ],
      }),
    );
  }

  // 5. 27 Tarot Cards & Artifacts
  for (const a of ARTIFACTS_CATALOG) {
    const badges: CommandBadge[] = [
      {
        text: a.kind,
        tone:
          a.kind === 'Tarot Card'
            ? 'amber'
            : a.kind === 'Premium Card'
              ? 'yellow'
              : 'cyan',
      },
    ];
    if (a.dustCost > 0) {
      badges.push({
        text: `${a.dustCost} ${a.dustColor === 'green' ? 'Green' : a.dustColor === 'red' ? 'Red' : 'Purple'} Dust`,
        tone:
          a.dustColor === 'green'
            ? 'emerald'
            : a.dustColor === 'red'
              ? 'rose'
              : 'purple',
      });
    } else {
      badges.push({ text: '0 Dust', tone: 'yellow' });
    }

    const shortDrop = a.dropSource.split('•')[0].trim();
    entries.push(
      makeIndexedCommand({
        id: `artifact:${a.id}`,
        category: 'Enchants & Tarots',
        kindLabel: a.kind,
        kindTone: 'purple',
        title: a.name,
        subtitle: `${a.boostSummary} · Drop: ${shortDrop}`,
        priorityWeight: 76,
        icon: {
          kind: 'sprite',
          src: a.sprite,
          alt: a.name,
          fallback: 'tarot',
        },
        badges,
        action: { type: 'enchant', query: a.name },
        searchParts: [
          a.name,
          a.shortName,
          a.kind,
          'tarot card artifact enchant roll',
          a.boostSummary,
          a.dropSource,
          ...a.boostedLabels,
          ...(a.namedAwakened ?? []),
        ],
      }),
    );
  }

  // 6. 283 Forge Recipes
  const forgeKeySet = new Set<string>();
  for (const r of ALL_FORGE_RECIPES) {
    const normKey = normalizeText(r.key);
    forgeKeySet.add(normKey);
    const spriteSrc =
      resolveItemSprites(r.key)[0]?.src ?? resolveItemSprites(r.name)[0]?.src;

    const badges: CommandBadge[] = [
      { text: `${r.forgefire} FF`, tone: 'violet' },
    ];
    if (r.inheritsRarity) {
      badges.push({ text: 'INHERITS SLOTS', tone: 'amber' });
    }

    const reqText = [
      ...r.requiredItems.map((req) => `${req.count}× ${req.name}`),
      ...r.dungeonItems.map((di) => `${di.count}× ${di.label}`),
    ].join(' + ');

    entries.push(
      makeIndexedCommand({
        id: `forge:${normKey}`,
        category: 'Items & Forge',
        kindLabel: 'Forge',
        kindTone: 'violet',
        title: r.name,
        subtitle: `Forge Tab · ${r.category}${r.slot ? ` · ${r.slot}` : ''}${reqText ? ` · ${reqText}` : ''}`,
        priorityWeight: r.inheritsRarity ? 71 : 65,
        icon: {
          kind: 'sprite',
          src: spriteSrc,
          alt: r.name,
          fallback: 'forge',
        },
        badges,
        action: { type: 'forge', query: r.name },
        searchParts: [
          r.name,
          r.key,
          r.category,
          r.slot ?? '',
          `${r.forgefire} ff forgefire`,
          'forge tab recipe blacksmith craft ut',
          r.inheritsRarity ? 'inherits slots rarity inheritance shiny' : '',
          r.blueprintSource ?? '',
          r.summary,
          ...r.requiredItems.map((req) => req.name),
          ...r.dungeonItems.map((di) => di.label),
        ],
      }),
    );
  }

  // 7. All remaining items from the 653-item Sprite & Tooltip index (deduplicated against Forge Recipes)
  for (const [key, item] of Object.entries(ITEM_TOOLTIPS)) {
    const normKey = normalizeText(key);
    if (forgeKeySet.has(normKey)) continue;

    const spriteSrc = resolveItemSprites(key)[0]?.src;
    const badges: CommandBadge[] = [];
    if (item.tier) {
      badges.push({
        text: item.tier,
        tone:
          item.tier === 'ST'
            ? 'orange'
            : item.tier === 'UT'
              ? 'purple'
              : item.tier.startsWith('T')
                ? 'sky'
                : 'slate',
      });
    }
    if (item.awakened) {
      badges.push({ text: 'AWAKENED', tone: 'amber' });
    }

    const statPreview = item.stats
      .slice(0, 4)
      .map((st) => st.text)
      .join(', ');
    const subtitleParts = [item.subtype];
    if (item.setName) subtitleParts.push(item.setName);
    if (statPreview) subtitleParts.push(statPreview);

    entries.push(
      makeIndexedCommand({
        id: `item:${normKey}`,
        category: 'Items & Forge',
        kindLabel: 'Item',
        kindTone: 'sky',
        title: item.name,
        subtitle: subtitleParts.join(' · '),
        priorityWeight: 56,
        icon: {
          kind: 'sprite',
          src: spriteSrc,
          alt: item.name,
          fallback: 'item',
        },
        badges,
        action: { type: 'loot', query: item.name },
        searchParts: [
          item.name,
          key,
          item.tier,
          item.subtype,
          item.setName ?? '',
          item.awakened ?? '',
          'item gear loot drop',
          ...item.stats.map((st) => st.text),
          ...item.tags,
        ],
      }),
    );
  }

  // 8. Popular Chase Enchants
  for (const seed of CHASE_ENCHANT_SEEDS) {
    const resolved = resolveEnchantTarot(seed.name);
    const topBoost = resolved.bestArtifacts[0] ?? resolved.tarotCards[0];
    const badges: CommandBadge[] = [
      {
        text: resolved.category,
        tone:
          resolved.category === 'Awakened'
            ? 'amber'
            : resolved.category === 'Unique'
              ? 'purple'
              : 'cyan',
      },
    ];
    if (topBoost) {
      badges.push({
        text: `${topBoost.multiplierLabel} ${topBoost.artifact.shortName}`,
        tone: 'emerald',
      });
    }

    entries.push(
      makeIndexedCommand({
        id: `chase-enchant:${seed.id}`,
        category: 'Enchants & Tarots',
        kindLabel: 'Enchant',
        kindTone: 'purple',
        title: seed.name,
        subtitle: resolved.effectDescription || seed.fallbackSummary,
        priorityWeight: 83,
        icon: { kind: 'tool', icon: 'sparkles' },
        badges,
        action: { type: 'enchant', query: seed.name },
        searchParts: [
          seed.name,
          resolved.displayName,
          resolved.category,
          resolved.effectDescription,
          topBoost ? topBoost.artifact.name : '',
          ...seed.keywords,
        ],
      }),
    );
  }

  // 9. Quick Tools (Pets, Rebuild Mode, 2026 Tier List & Mechanics)
  const quickTools: Array<{
    id: string;
    title: string;
    subtitle: string;
    kindLabel: string;
    kindTone: BadgeTone;
    icon: Extract<CommandIcon, { kind: 'tool' }>['icon'];
    badges: CommandBadge[];
    action: CommandJumpAction;
    keywords: string[];
  }> = [
    {
      id: 'tool:pet-calculator',
      title: 'Pet Heal/MHeal Calculator',
      subtitle: 'Live HP/s & MP/s breakpoints, In-Combat delay math & 30–100 presets',
      kindLabel: 'Pets',
      kindTone: 'pink',
      icon: 'calc',
      badges: [{ text: 'Calculator', tone: 'pink' }],
      action: { type: 'pets' },
      keywords: [
        'pet',
        'pets',
        'heal',
        'mheal',
        'magic heal',
        'electric',
        'calculator',
        'in combat',
        'divine',
        'legendary',
        'rare',
      ],
    },
    {
      id: 'tool:pet-fusion-rules',
      title: 'Pet Fusion Rules',
      subtitle: 'Max-first-ability fusion math, pet yard fame costs & feed power farms',
      kindLabel: 'Pets',
      kindTone: 'pink',
      icon: 'paw',
      badges: [{ text: 'Fusion Guide', tone: 'pink' }],
      action: { type: 'pets' },
      keywords: [
        'pet',
        'fusion',
        'fuse',
        'fame',
        'yard',
        'feed power',
        'maxed',
        'uncommon',
        'rare',
        'legendary',
        'divine',
      ],
    },
    {
      id: 'tool:humanoid-egg-odds',
      title: 'Humanoid Egg Odds',
      subtitle: 'Guaranteed Heal 1st slot — fastest egg family for Heal / MHeal / Electric',
      kindLabel: 'Pets',
      kindTone: 'pink',
      icon: 'egg',
      badges: [{ text: 'Egg Family', tone: 'emerald' }],
      action: { type: 'pets' },
      keywords: [
        'pet',
        'egg',
        'humanoid',
        'odds',
        'hatch',
        'heal',
        'mheal',
        'electric',
        'family',
      ],
    },
    {
      id: 'tool:fresh-rebuild',
      title: 'Fresh Lv. 20 Rebuild Mode',
      subtitle: 'Zero-to-ready rebuild checklist — Spider Den ichors, starter UTs & checkpoints',
      kindLabel: 'Rebuild',
      kindTone: 'amber',
      icon: 'rebuild',
      badges: [{ text: 'Lv. 20 Mode', tone: 'amber' }],
      action: { type: 'class', classId: 'archer', rebuild: true },
      keywords: [
        'fresh',
        'lv 20',
        'level 20',
        'rebuild',
        'ppe',
        'starter',
        'new character',
        'death recovery',
        'ichors',
      ],
    },
    {
      id: 'tool:2026-tier-list',
      title: '2026 Class Tier List',
      subtitle: 'Seasonal 2026 class rankings, solo vs raid viability & meta overview',
      kindLabel: 'Meta',
      kindTone: 'amber',
      icon: 'trophy',
      badges: [{ text: '2026 Meta', tone: 'amber' }],
      action: { type: 'meta' },
      keywords: [
        'tier list',
        '2026',
        'meta',
        'best class',
        'ranking',
        'seasonal',
        'crucible',
        's tier',
      ],
    },
    {
      id: 'tool:forge-blueprints',
      title: `Forge Blueprints & Materials (${ALL_FORGE_RECIPES.length})`,
      subtitle:
        'Forge Tab · Search all blueprints, Forgefire costs, rarity-inheritance crafting & dungeon materials',
      kindLabel: 'Forge',
      kindTone: 'violet',
      icon: 'forge',
      badges: [{ text: 'Forge Tab', tone: 'violet' }],
      action: { type: 'forge', query: '' },
      keywords: [
        'forge',
        'forge tab',
        'blacksmith',
        'blueprints',
        'blueprint',
        'materials',
        'recipes',
        'forgefire',
        'craft',
        'crafting',
        'rarity inheritance',
        'inherits slots',
        'shiny',
        'ut',
      ],
    },
    {
      id: 'tool:fame-quests',
      title: `Fame Quests & Death Fame Calculator (${FAME_DUNGEON_COLLECTIONS.length} Collections)`,
      subtitle:
        'All 13 Dungeon Collection Fame Bonuses (Tunnel Rat → Hero of the Nexus) & live Death Fame Calculator',
      kindLabel: 'Fame',
      kindTone: 'rose',
      icon: 'award',
      badges: [{ text: 'Fame Quests', tone: 'rose' }],
      action: { type: 'fame-quests', query: '' },
      keywords: [
        'fame',
        'fame quest',
        'fame quests',
        'death fame',
        'fame bonus',
        'fame bonuses',
        'fame calculator',
        'death fame calculator',
        'dungeon collections',
        'tunnel rat',
        'hero of the nexus',
        'farther out',
        'enemy of the court',
        'base fame',
        'white star',
      ],
    },
    {
      id: 'tool:mechanics-cheat-sheet',
      title: 'Mechanics Cheat Sheet & Systems',
      subtitle: 'Neo Alien Overdrive, Sub-Weapons, Hitbox, In-Combat & Exalt routes',
      kindLabel: 'Mechanics',
      kindTone: 'cyan',
      icon: 'mechanics',
      badges: [{ text: 'Cheat Sheet', tone: 'cyan' }],
      action: { type: 'mechanics' },
      keywords: [
        'mechanics',
        'cheat sheet',
        'systems',
        'neo alien',
        'overdrive',
        'sub weapons',
        'hitbox',
        'exaltation',
        'damage formula',
        'in combat',
      ],
    },
  ];

  for (const tool of quickTools) {
    entries.push(
      makeIndexedCommand({
        id: tool.id,
        category: 'Pets & Tools',
        kindLabel: tool.kindLabel,
        kindTone: tool.kindTone,
        title: tool.title,
        subtitle: tool.subtitle,
        priorityWeight: 84,
        icon: { kind: 'tool', icon: tool.icon },
        badges: tool.badges,
        action: tool.action,
        searchParts: [tool.title, tool.subtitle, ...tool.keywords],
      }),
    );
  }

  // 10. All 13 Fame Quest Dungeon Collections
  for (const collection of FAME_DUNGEON_COLLECTIONS) {
    const dungeonNames = getCollectionDungeonNames(collection);
    const dungeonCount = dungeonNames.length;
    const flatLabel = `+${collection.flatFame.toLocaleString()}`;
    const pctLabel = `+${collection.percentBaseFame}%`;

    entries.push(
      makeIndexedCommand({
        id: `fame-collection:${collection.id}`,
        category: 'Pets & Tools',
        kindLabel: 'Fame Quest',
        kindTone: 'rose',
        title: collection.name,
        subtitle: `${flatLabel} flat · ${pctLabel} Base Fame · ${dungeonCount} ${dungeonCount === 1 ? 'dungeon' : 'dungeons'}`,
        priorityWeight: 79,
        icon: { kind: 'tool', icon: 'award' },
        badges: [
          { text: `${flatLabel} Flat`, tone: 'rose' },
          { text: `${pctLabel} Base`, tone: 'amber' },
        ],
        action: { type: 'fame-quests', query: collection.name },
        searchParts: [
          collection.name,
          collection.id.replace(/-/g, ' '),
          'fame',
          'fame quest',
          'fame quests',
          'death fame',
          'fame bonus',
          'fame bonuses',
          'dungeon collection',
          'dungeon collections',
          'base fame',
          ...dungeonNames,
        ],
      }),
    );
  }

  return entries;
}

/**
 * Ranks a pre-indexed command against a normalized query.
 * Exact title match > Exact prefix > Word-boundary match > Title substring > Metadata match.
 * Returns -1 when the item does not match.
 */
function scoreCommand(
  item: IndexedCommand,
  queryNorm: string,
  tokens: string[],
): number {
  let score = -1;

  // Single-phrase direct title scoring
  if (item.titleNorm === queryNorm) {
    score = 1000;
  } else if (item.titleNorm.startsWith(queryNorm)) {
    score = 720;
  } else if (
    item.titleWords.some((w) => w.startsWith(queryNorm)) ||
    ` ${item.titleNorm}`.includes(` ${queryNorm}`)
  ) {
    score = 520;
  } else if (item.titleNorm.includes(queryNorm)) {
    score = 330;
  }

  if (tokens.length > 1) {
    // Multi-word query: require every token to match title or search metadata
    let multiScore = 0;
    for (const tok of tokens) {
      if (item.titleNorm.startsWith(tok)) {
        multiScore += 190;
      } else if (item.titleWords.some((w) => w.startsWith(tok))) {
        multiScore += 140;
      } else if (item.titleNorm.includes(tok)) {
        multiScore += 90;
      } else if (item.searchBlobPadded.includes(` ${tok} `)) {
        multiScore += 75;
      } else if (item.searchBlobPadded.includes(` ${tok}`)) {
        multiScore += 55;
      } else if (item.searchBlob.includes(tok)) {
        multiScore += 28;
      } else {
        return -1;
      }
    }
    score = Math.max(score, multiScore);
  } else if (score < 0) {
    // Single-token query matching metadata / aliases / bosses / set pieces
    if (item.searchBlobPadded.includes(` ${queryNorm} `)) {
      score = 240;
    } else if (item.searchBlobPadded.includes(` ${queryNorm}`)) {
      score = 170;
    } else if (item.searchBlob.includes(queryNorm)) {
      score = 95;
    } else {
      return -1;
    }
  }

  // Gentle tie-breaking: entity priority + slight preference for tighter titles
  return score + item.priorityWeight * 0.2 - Math.min(item.title.length, 60) * 0.1;
}

function PixelSprite({
  src,
  alt,
  fallback,
}: {
  src?: string;
  alt: string;
  fallback: 'dungeon' | 'item' | 'tarot' | 'forge';
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    switch (fallback) {
      case 'dungeon':
        return <Compass className="h-4 w-4 text-emerald-300" />;
      case 'forge':
        return <Hammer className="h-4 w-4 text-violet-300" />;
      case 'tarot':
        return <Sparkles className="h-4 w-4 text-purple-300" />;
      case 'item':
        return <Package className="h-4 w-4 text-sky-300" />;
    }
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-6 w-6 object-contain select-none [image-rendering:pixelated]"
    />
  );
}

function CommandIconTile({ icon }: { icon: CommandIcon }) {
  switch (icon.kind) {
    case 'class':
      return (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-400/30 bg-[#121728]">
          <ClassSprite
            classId={icon.classId}
            className="h-6 w-6 shrink-0"
            alt={icon.alt}
          />
        </div>
      );
    case 'sprite':
      return (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#283252] bg-[#0e1322]">
          <PixelSprite
            key={icon.src ?? icon.fallback}
            src={icon.src}
            alt={icon.alt}
            fallback={icon.fallback}
          />
        </div>
      );
    case 'biome': {
      const tierStyle =
        icon.tier === 'Starter'
          ? 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300'
          : icon.tier === 'Adept'
            ? 'border-amber-400/35 bg-amber-500/12 text-amber-300'
            : 'border-rose-400/35 bg-rose-500/12 text-rose-300';
      return (
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${tierStyle}`}
        >
          <MapPin className="h-4 w-4" />
        </div>
      );
    }
    case 'tool': {
      const toolVisual = (() => {
        switch (icon.icon) {
          case 'sparkles':
            return {
              box: 'border-purple-400/35 bg-purple-500/12 text-purple-300',
              el: <Sparkles className="h-4 w-4" />,
            };
          case 'calc':
            return {
              box: 'border-pink-400/35 bg-pink-500/12 text-pink-300',
              el: <Calculator className="h-4 w-4" />,
            };
          case 'paw':
            return {
              box: 'border-pink-400/35 bg-pink-500/12 text-pink-300',
              el: <PawPrint className="h-4 w-4" />,
            };
          case 'egg':
            return {
              box: 'border-emerald-400/35 bg-emerald-500/12 text-emerald-300',
              el: <Egg className="h-4 w-4" />,
            };
          case 'rebuild':
            return {
              box: 'border-amber-400/35 bg-amber-500/12 text-amber-300',
              el: <RotateCcw className="h-4 w-4" />,
            };
          case 'trophy':
            return {
              box: 'border-amber-400/35 bg-amber-500/12 text-amber-300',
              el: <Trophy className="h-4 w-4" />,
            };
          case 'forge':
            return {
              box: 'border-violet-400/35 bg-violet-500/12 text-violet-300',
              el: <Hammer className="h-4 w-4" />,
            };
          case 'mechanics':
            return {
              box: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-300',
              el: <BookOpen className="h-4 w-4" />,
            };
          case 'award':
            return {
              box: 'border-rose-400/35 bg-rose-500/12 text-rose-300',
              el: <Award className="h-4 w-4" />,
            };
        }
      })();
      return (
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${toolVisual.box}`}
        >
          {toolVisual.el}
        </div>
      );
    }
  }
}

export function GlobalCommandPalette({
  open,
  onClose,
  onSelect,
}: GlobalCommandPaletteProps) {
  const [everOpened, setEverOpened] = useState(open);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<PaletteCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const keyboardNavRef = useRef(false);
  const previousFocusRef = useRef<Element | null>(null);

  // Lazily trigger corpus build the very first time the palette is opened
  useEffect(() => {
    if (open && !everOpened) {
      setEverOpened(true);
    }
  }, [open, everOpened]);

  const shouldIndex = everOpened || open;

  const corpus = useMemo<IndexedCommand[]>(() => {
    if (!shouldIndex) return [];
    return buildSearchCorpus();
  }, [shouldIndex]);

  const corpusById = useMemo<Record<string, IndexedCommand>>(() => {
    const map: Record<string, IndexedCommand> = {};
    for (const item of corpus) {
      map[item.id] = item;
    }
    return map;
  }, [corpus]);

  const quickJumps = useMemo<IndexedCommand[]>(() => {
    if (corpus.length === 0) return [];
    const list: IndexedCommand[] = [];
    for (const id of QUICK_JUMP_IDS) {
      const hit = corpusById[id];
      if (hit) list.push(hit);
    }
    return list;
  }, [corpus, corpusById]);

  const { displayedResults, totalMatches, categoryCounts, isQuickJumps } =
    useMemo(() => {
      const counts: Record<PaletteCategory, number> = {
        All: 0,
        Classes: 0,
        Dungeons: 0,
        Biomes: 0,
        'Items & Forge': 0,
        'ST Sets': 0,
        'Enchants & Tarots': 0,
        'Pets & Tools': 0,
      };

      const qNorm = normalizeText(query);

      if (!qNorm) {
        if (activeCategory === 'All') {
          return {
            displayedResults: quickJumps,
            totalMatches: quickJumps.length,
            categoryCounts: counts,
            isQuickJumps: true,
          };
        }

        const catItems = corpus
          .filter((item) => item.category === activeCategory)
          .sort((a, b) => b.priorityWeight - a.priorityWeight);

        return {
          displayedResults: catItems.slice(0, MAX_DISPLAYED_RESULTS),
          totalMatches: catItems.length,
          categoryCounts: counts,
          isQuickJumps: false,
        };
      }

      const tokens = splitWords(qNorm);
      const scoredForCategory: Array<{ item: IndexedCommand; score: number }> =
        [];

      for (const item of corpus) {
        const score = scoreCommand(item, qNorm, tokens);
        if (score < 0) continue;
        counts.All += 1;
        counts[item.category] += 1;
        if (activeCategory === 'All' || item.category === activeCategory) {
          scoredForCategory.push({ item, score });
        }
      }

      scoredForCategory.sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        return a.item.title.localeCompare(b.item.title);
      });

      return {
        displayedResults: scoredForCategory
          .slice(0, MAX_DISPLAYED_RESULTS)
          .map((x) => x.item),
        totalMatches: scoredForCategory.length,
        categoryCounts: counts,
        isQuickJumps: false,
      };
    }, [corpus, quickJumps, query, activeCategory]);

  const clampedActiveIndex =
    displayedResults.length === 0
      ? -1
      : Math.min(activeIndex, displayedResults.length - 1);

  const handleJump = useCallback(
    (action: CommandJumpAction) => {
      onSelect(action);
      onClose();
    },
    [onSelect, onClose],
  );

  // Reset state, auto-focus input, and lock body scroll when opening
  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement;
    setQuery('');
    setActiveCategory('All');
    setActiveIndex(0);
    keyboardNavRef.current = false;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const rafId = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [open]);

  // Reset selection index whenever query or category changes
  useEffect(() => {
    setActiveIndex(0);
    keyboardNavRef.current = false;
  }, [query, activeCategory]);

  // Global keyboard handler while modal is open
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        keyboardNavRef.current = true;
        setActiveIndex((prev) =>
          displayedResults.length > 0 ? (prev + 1) % displayedResults.length : 0,
        );
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        keyboardNavRef.current = true;
        setActiveIndex((prev) =>
          displayedResults.length > 0
            ? (prev - 1 + displayedResults.length) % displayedResults.length
            : 0,
        );
        return;
      }

      if (e.key === 'Enter') {
        if (e.isComposing) return;
        const activeEl = document.activeElement;
        if (activeEl instanceof HTMLButtonElement) {
          return;
        }
        if (clampedActiveIndex >= 0 && displayedResults[clampedActiveIndex]) {
          e.preventDefault();
          handleJump(displayedResults[clampedActiveIndex].action);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, displayedResults, clampedActiveIndex, handleJump]);

  // Auto-scroll highlighted row into view during keyboard navigation
  useEffect(() => {
    if (!open || !keyboardNavRef.current || clampedActiveIndex < 0) return;
    const node = itemRefs.current[clampedActiveIndex];
    if (node) {
      node.scrollIntoView({ block: 'nearest' });
    }
    keyboardNavRef.current = false;
  }, [open, clampedActiveIndex, displayedResults]);

  const handleClearQuery = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  const handleCategoryClick = (cat: PaletteCategory) => {
    setActiveCategory(cat);
    inputRef.current?.focus();
  };

  const handleSecondaryClick = (
    e: ReactMouseEvent<HTMLButtonElement>,
    action: CommandJumpAction,
  ) => {
    e.stopPropagation();
    handleJump(action);
  };

  const handleSecondaryKeyDown = (
    e: ReactKeyboardEvent<HTMLButtonElement>,
    action: CommandJumpAction,
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      handleJump(action);
    }
  };

  if (!open || typeof document === 'undefined') {
    return null;
  }

  const hasQuery = query.trim().length > 0;
  const activeOptionId =
    clampedActiveIndex >= 0 && displayedResults[clampedActiveIndex]
      ? `gcp-option-${displayedResults[clampedActiveIndex].id}`
      : undefined;

  return createPortal(
    <div
      className="fixed inset-0 z-[9990] flex items-start justify-center p-3 pt-[5vh] sm:p-4 sm:pt-[9vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Realm Forge Global Command Palette"
    >
      {/* Dark glass backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Palette Modal Surface */}
      <div className="relative z-10 flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#2b3658] bg-[#0c101c]/98 text-slate-100 shadow-[0_24px_80px_rgba(0,0,0,0.88),0_0_0_1px_rgba(245,158,11,0.12)]">
        {/* Top gradient hairline */}
        <div className="h-[2px] w-full shrink-0 bg-gradient-to-r from-amber-400/80 via-purple-400/75 to-cyan-400/80" />

        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 border-b border-[#1c243b] bg-[#0e1322] px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 19 classes, 653 items, 80 dungeons, 21 biomes, 82 ST sets, 283 Forge recipes, Fame Quests, Enchants & Pets..."
            role="combobox"
            aria-expanded="true"
            aria-controls="gcp-results-listbox"
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none sm:text-[15px]"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={handleClearQuery}
              aria-label="Clear search"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#26314f] bg-[#141a2e] text-slate-400 transition-colors hover:border-amber-400/50 hover:text-slate-100"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex shrink-0 items-center rounded-md border border-[#2a3556] bg-[#13192b] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-400 transition-colors hover:border-slate-400/50 hover:text-slate-200"
          >
            ESC
          </button>
        </div>

        {/* Category Filter Chips */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto border-b border-[#192036] bg-[#0a0d17] px-4 py-2.5"
          role="tablist"
          aria-label="Filter results by category"
        >
          {CATEGORY_CHIPS.map((cat) => {
            const isActive = activeCategory === cat;
            const count = hasQuery ? categoryCounts[cat] : null;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryClick(cat)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? CHIP_ACTIVE_CLASSES[cat]
                    : 'border-[#1f2842] bg-[#111626] text-slate-400 hover:border-[#313e63] hover:text-slate-200'
                }`}
              >
                <span>{cat}</span>
                {count !== null && (
                  <span
                    className={`rounded px-1 py-0.5 font-mono-stat text-[10px] leading-none ${
                      isActive
                        ? 'bg-black/25 text-current'
                        : 'bg-[#0b0e18] text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Results Section Label */}
        <div className="flex items-center justify-between border-b border-[#151b2e] bg-[#0b0f1b] px-4 py-1.5">
          <span className="inline-flex items-center gap-1.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {isQuickJumps ? (
              <>
                <Flame className="h-3 w-3 text-amber-400" />
                Quick Jumps
              </>
            ) : hasQuery ? (
              <>
                Search Results
                {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
              </>
            ) : (
              <>Browse {activeCategory}</>
            )}
          </span>
          <span className="font-mono-stat text-[10px] text-slate-500">
            {totalMatches > MAX_DISPLAYED_RESULTS
              ? `Top ${MAX_DISPLAYED_RESULTS} of ${totalMatches}`
              : `${displayedResults.length} ${displayedResults.length === 1 ? 'result' : 'results'}`}
          </span>
        </div>

        {/* Results List */}
        <div
          id="gcp-results-listbox"
          role="listbox"
          aria-label="Search results"
          className="flex-1 overflow-y-auto px-2 py-2"
        >
          {displayedResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[#242e4d] bg-[#121728] text-slate-400">
                <Search className="h-5 w-5" />
              </div>
              <p className="font-display text-sm font-semibold text-slate-200">
                No matches for &ldquo;{query.trim()}&rdquo;
              </p>
              <p className="mt-1 max-w-sm text-xs text-slate-400">
                Try searching a class (Archer, Druid), dungeon shorthand (O3, MV, Spec Pen),
                biome (Dead Church), Fame Quest (Tunnel Rat), Forge item, ST set, Tarot Card, or Pet tool.
              </p>
              {activeCategory !== 'All' && (
                <button
                  type="button"
                  onClick={() => handleCategoryClick('All')}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-500/25"
                >
                  Search across All categories
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-1">
              {displayedResults.map((item, idx) => {
                const isSelected = idx === clampedActiveIndex;
                return (
                  <div
                    key={item.id}
                    id={`gcp-option-${item.id}`}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => {
                      keyboardNavRef.current = false;
                      setActiveIndex(idx);
                    }}
                    onClick={() => handleJump(item.action)}
                    className={`group flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 transition-colors ${
                      isSelected
                        ? 'border-amber-400/50 bg-[#151c31] shadow-[inset_0_0_0_1px_rgba(245,158,11,0.12)]'
                        : 'border-transparent bg-transparent hover:border-[#242e4d] hover:bg-[#111728]'
                    }`}
                  >
                    <CommandIconTile icon={item.icon} />

                    {/* Main Title & Subtitle */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`truncate text-sm font-semibold ${
                            isSelected ? 'text-amber-100' : 'text-slate-100'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span
                          className={`inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold uppercase tracking-wider ${BADGE_TONE_CLASSES[item.kindTone]}`}
                        >
                          {item.kindLabel}
                        </span>
                        {item.badges.map((badge, bIdx) => (
                          <span
                            key={`${item.id}-badge-${bIdx}`}
                            className={`inline-flex shrink-0 items-center rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold ${BADGE_TONE_CLASSES[badge.tone]}`}
                          >
                            {badge.text}
                          </span>
                        ))}
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>

                    {/* Right Action Cluster */}
                    <div className="flex shrink-0 items-center gap-2">
                      {item.secondaryAction && (
                        <button
                          type="button"
                          onClick={(e) =>
                            handleSecondaryClick(e, item.secondaryAction!.action)
                          }
                          onKeyDown={(e) =>
                            handleSecondaryKeyDown(e, item.secondaryAction!.action)
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/12 px-2 py-1 font-mono-stat text-[10px] font-semibold text-cyan-200 transition-colors hover:border-cyan-300/70 hover:bg-cyan-500/25 hover:text-cyan-50"
                          title={`Open Loot Finder for ${item.title}`}
                        >
                          {item.secondaryAction.label}
                        </button>
                      )}
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md transition-colors ${
                          isSelected
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'text-slate-600 group-hover:text-slate-300'
                        }`}
                        aria-hidden="true"
                      >
                        {isSelected ? (
                          <CornerDownLeft className="h-3.5 w-3.5" />
                        ) : (
                          <ArrowRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Keyboard Hint Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1b233a] bg-[#090c15] px-4 py-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-3 font-mono-stat">
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#293354] bg-[#121728] px-1.5 py-0.5 text-[10px] text-slate-200">
                ↑↓
              </kbd>
              <span>Navigate</span>
            </span>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#293354] bg-[#121728] px-1.5 py-0.5 text-[10px] text-slate-200">
                ↵
              </kbd>
              <span>Jump</span>
            </span>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1">
              <kbd className="rounded border border-[#293354] bg-[#121728] px-1.5 py-0.5 text-[10px] text-slate-200">
                ESC
              </kbd>
              <span>Close</span>
            </span>
          </div>
          <span className="hidden font-mono-stat text-[10px] text-slate-500 sm:inline">
            {corpus.length.toLocaleString()} indexed entries
          </span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
