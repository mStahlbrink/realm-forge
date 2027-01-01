// RotMG Exalt (Dec 2026 Live Client XML) Fame Quests, Dungeon Collections,
// 77-Dungeon Completion Ladders, Action/Enemy Kill Bonuses & Death Fame Engine.

import type { BaseStatPot } from './statPotions';

export type FameCollectionTier = 'starter' | 'mid' | 'endgame' | 'meta';

export interface FameDungeonCollection {
  id: string;
  name: string;
  xmlId: string;
  description: string;
  tier: FameCollectionTier;
  difficultyLabel: string;
  flatFame: number;
  percentBaseFame: number;
  dungeonIds: string[];
  notes?: string;
}

export interface StatMaxingBonus {
  stat: BaseStatPot;
  name: string;
  flatFame: number;
  percentBaseFame: number;
}

export interface DungeonFameLadder {
  dungeonId: string;
  scout: number;
  explorer: number;
  adventurer: number;
  conqueror: number;
  master: number;
  collectionIds: string[];
}

export interface FameSweepTier {
  id: string;
  badge: string;
  title: string;
  timeEstimate: string;
  riskLevel: 'Zero Risk' | 'Low–Mid Risk' | 'Endgame Risk';
  summary: string;
  collectionIds: string[];
  highlights: string[];
}

export interface FameBiomeRoute {
  id: string;
  biomeName: string;
  tier: 'Starter' | 'Adept' | 'Veteran';
  headline: string;
  collectionsHelped: string[];
  keyDungeons: string[];
  note: string;
}

export interface FameProTip {
  id: string;
  tag: 'Myth Busted' | 'Critical Rule' | '2026 Meta';
  accent: 'rose' | 'amber' | 'cyan' | 'emerald';
  title: string;
  detail: string;
}

export interface ActionFameCategory {
  id: string;
  name: string;
  statLabel: string;
  tiers: Array<{
    rank: string;
    threshold: number;
    flatFame: number;
    repeatable?: boolean;
  }>;
  note: string;
}

export interface EnemyKillFameRow {
  category: string;
  group: 'Core' | 'Enemy Families (9)' | 'Realm Rework Biomes (20)';
  thresholds: [number, number, number, number, number];
  rewards: [number, number, number, number, number];
  details: string;
}

export interface DeathFameInput {
  baseFame: number;
  selectedCollectionIds: string[];
  maxedStats: BaseStatPot[];
  includeUniqueScoutFlats: boolean;
  extraFlatFame: number;
}

export interface DeathFameBreakdown {
  baseFame: number;
  collectionFlat: number;
  collectionPercent: number;
  collectionPercentFame: number;
  maxingFlat: number;
  maxingPercent: number;
  maxingPercentFame: number;
  uniqueDungeonIds: string[];
  uniqueScoutFlat: number;
  extraFlatFame: number;
  totalPercent: number;
  totalPercentFame: number;
  totalFlatBonuses: number;
  totalBonusFame: number;
  totalDeathFame: number;
  effectiveMultiplier: number;
}

export interface ClassStarThreshold {
  stars: number;
  baseFame: number;
  label: string;
}

export interface StarRankColor {
  name: string;
  minStars: number;
  maxStars: number;
  badgeClass: string;
}

export interface RemovedLegacyBonus {
  name: string;
  status: string;
}

// ============================================================================
// 1. ALL 13 DUNGEON COLLECTION FAME BONUSES (Dec 2026 Live Client XML)
//    Combined total: +46,100 Flat Fame + +120.0% Base Fame across 65 dungeons
// ============================================================================

const HERO_OF_THE_NEXUS_DUNGEON_IDS: string[] = [
  'pirate-cave',
  'forest-maze',
  'spider-den',
  'snake-pit',
  'forbidden-jungle',
  'the-hive',
  'ancient-ruins',
  'magic-woods',
  'sprite-world',
  'candyland-hunting-grounds',
  'cave-of-a-thousand-treasures',
  'undead-lair',
  'abyss-of-demons',
  'manor-of-the-immortals',
  'puppet-masters-theatre',
  'toxic-sewers',
  'cursed-library',
  'haunted-cemetery',
  'mad-lab',
  'parasite-chambers',
  'davy-jones-locker',
  'mountain-temple',
  'the-third-dimension',
  'lair-of-draconis',
  'deadwater-docks',
  'woodland-labyrinth',
  'the-crawling-depths',
  'ocean-trench',
  'ice-citadel',
  'tomb-of-the-ancients',
  'fungal-cavern',
  'crystal-cavern',
  'the-nest',
  'the-shatters',
  'lost-halls',
  'cultist-hideout',
  'the-void',
  'sulfurous-wetlands',
  'kogbold-steamworks',
  'oryxs-castle',
  'lair-of-shaitan',
  'puppet-masters-encore',
  'cnidarian-reef',
  'secluded-thicket',
  'high-tech-terror',
  'oryxs-chamber',
  'wine-cellar',
  'oryxs-sanctuary',
  'spectral-penitentiary',
];

const CLASSIC_SEASONAL_AND_ALIEN_IDS: string[] = [
  'belladonnas-garden',
  'ice-tomb',
  'mad-god-mayhem',
  'battle-for-the-nexus',
  'santa-workshop',
  'the-machine',
  'malogia',
  'untaris',
  'forax',
  'katalund',
  'rainbow-road',
  'beachzone',
];

export const FAME_DUNGEON_COLLECTIONS: FameDungeonCollection[] = [
  {
    id: 'first-steps',
    name: 'First Steps',
    xmlId: 'FirstSteps',
    description:
      'Complete all 5 introductory Rookie/Starter realm dungeons on a single character.',
    tier: 'starter',
    difficultyLabel: 'Starter · 5 Dungeons',
    flatFame: 100,
    percentBaseFame: 2.5,
    dungeonIds: [
      'pirate-cave',
      'forest-maze',
      'forbidden-jungle',
      'spider-den',
      'the-hive',
    ],
    notes:
      'Fastest collection in RotMG — knock out all 5 in under 10 minutes via Beach, Nature Ruins & Mid Plains.',
  },
  {
    id: 'far-out',
    name: 'Far Out',
    xmlId: 'FarOut',
    description:
      'Clear all 4 standard Alien Wormholes dropped by Alien UFO encounters.',
    tier: 'mid',
    difficultyLabel: 'Alien · 4 Dungeons',
    flatFame: 2000,
    percentBaseFame: 5.0,
    dungeonIds: ['malogia', 'untaris', 'forax', 'katalund'],
    notes:
      'Only 4 standard Alien Wormholes from regular Alien UFOs (spawns heavily in Abandoned City).',
  },
  {
    id: 'epic-battles',
    name: 'Epic Battles',
    xmlId: 'EpicBattles',
    description:
      'Conquer the 5 classic Epic & early Exaltation dungeons for a high-ROI multiplier spike.',
    tier: 'mid',
    difficultyLabel: 'Veteran/Exalt · 5 Dungeons',
    flatFame: 2000,
    percentBaseFame: 7.5,
    dungeonIds: [
      'deadwater-docks',
      'woodland-labyrinth',
      'the-crawling-depths',
      'the-nest',
      'secluded-thicket',
    ],
    notes:
      'Top Fame-per-minute multiplier set — only 5 dungeons for +2,000 flat + 7.5% Base Fame.',
  },
  {
    id: 'enemy-of-the-court',
    name: 'Enemy of the Court',
    xmlId: 'EnemyoftheCourt',
    description:
      'Defeat all 5 Court of Oryx bosses (now accessible directly via overworld Realm Rework portals).',
    tier: 'mid',
    difficultyLabel: 'Court · 5 Dungeons',
    flatFame: 3000,
    percentBaseFame: 7.5,
    dungeonIds: [
      'lair-of-shaitan',
      'puppet-masters-encore',
      'cnidarian-reef',
      'secluded-thicket',
      'high-tech-terror',
    ],
    notes:
      'Huge Realm Rework speedup: all 5 Court portals now drop directly in Adept/Veteran biomes without waiting for Janus.',
  },
  {
    id: 'farther-out',
    name: 'Farther Out',
    xmlId: 'FartherOut',
    description:
      'Clear all 4 Season 29 Neo Alien Wormholes opened by Commander Calbrik in Veteran realms.',
    tier: 'endgame',
    difficultyLabel: 'Neo Alien (2026) · 4 Dungeons',
    flatFame: 3000,
    percentBaseFame: 7.5,
    dungeonIds: ['neo-malogia', 'neo-untaris', 'neo-forax', 'neo-katalund'],
    notes:
      'Added in 2026 (Season 29): complete all 4 Neo Alien Wormholes from Commander Calbrik in Runic Tundra.',
  },
  {
    id: 'king-of-the-mountains',
    name: 'King of the Mountains',
    xmlId: 'KingoftheMountains',
    description:
      'Clear the 12 core Adept/Godlands progression dungeons, including Sulfurous Wetlands and Spectral Penitentiary.',
    tier: 'endgame',
    difficultyLabel: 'Mountain/Adept+ · 12 Dungeons',
    flatFame: 1000,
    percentBaseFame: 5.0,
    dungeonIds: [
      'sprite-world',
      'snake-pit',
      'abyss-of-demons',
      'toxic-sewers',
      'mad-lab',
      'magic-woods',
      'puppet-masters-theatre',
      'haunted-cemetery',
      'cursed-library',
      'ancient-ruins',
      'sulfurous-wetlands',
      'spectral-penitentiary',
    ],
    notes:
      'Includes both Sulfurous Wetlands and Exaltation dungeon Spectral Penitentiary in live 2026 client XML.',
  },
  {
    id: 'tunnel-rat',
    name: 'Tunnel Rat',
    xmlId: 'TunnelRat',
    description:
      'Complete all 12 classic Wild Shadow era dungeons from Pirate Cave through Oryx’s Castle, O1, and Wine Cellar (O2).',
    tier: 'mid',
    difficultyLabel: 'Wild Shadow Era · 12 Dungeons',
    flatFame: 3000,
    percentBaseFame: 7.5,
    dungeonIds: [
      'pirate-cave',
      'forbidden-jungle',
      'spider-den',
      'snake-pit',
      'undead-lair',
      'abyss-of-demons',
      'manor-of-the-immortals',
      'ocean-trench',
      'tomb-of-the-ancients',
      'oryxs-castle',
      'oryxs-chamber',
      'wine-cellar',
    ],
    notes:
      'Live Fame Rework Tunnel Rat requires 12 Wild Shadow era dungeons including Oryx Castle/O1/O2 — does NOT require Sprite World or Forest Maze.',
  },
  {
    id: 'explosive-journey',
    name: 'Explosive Journey',
    xmlId: 'ExplosiveJourney',
    description:
      'Complete all 13 Kabam-era dungeons, spanning Mad Lab and Candyland through Ice Citadel and The Shatters.',
    tier: 'endgame',
    difficultyLabel: 'Kabam Era · 13 Dungeons',
    flatFame: 3000,
    percentBaseFame: 7.5,
    dungeonIds: [
      'davy-jones-locker',
      'mad-lab',
      'candyland-hunting-grounds',
      'haunted-cemetery',
      'cave-of-a-thousand-treasures',
      'lair-of-draconis',
      'deadwater-docks',
      'woodland-labyrinth',
      'the-crawling-depths',
      'the-shatters',
      'lair-of-shaitan',
      'puppet-masters-theatre',
      'ice-citadel',
    ],
    notes:
      'Ice Citadel replaced Ice Cave in-place. Candyland requires defeating Cupcake (final boss) for completion credit.',
  },
  {
    id: 'conqueror-of-the-realm',
    name: 'Conqueror of the Realm',
    xmlId: 'ConqueroroftheRealm',
    description:
      'Clear all 13 major Realm Encounter boss portals from Davy Jones’ Locker to Lost Halls, Kogbold Steamworks, and The Shatters.',
    tier: 'endgame',
    difficultyLabel: 'Encounter Bosses · 13 Dungeons',
    flatFame: 4000,
    percentBaseFame: 10.0,
    dungeonIds: [
      'davy-jones-locker',
      'ice-citadel',
      'lair-of-draconis',
      'mountain-temple',
      'the-third-dimension',
      'ocean-trench',
      'tomb-of-the-ancients',
      'the-shatters',
      'the-nest',
      'fungal-cavern',
      'crystal-cavern',
      'lost-halls',
      'kogbold-steamworks',
    ],
    notes:
      'Major Realm Encounter portals including Ice Citadel, Kogbold Steamworks, Fungal/Crystal, Lost Halls (MBC), and The Shatters.',
  },
  {
    id: 'travel-of-the-decade',
    name: 'Travel of the Decade',
    xmlId: 'TraveloftheDecade',
    description:
      'Clear the 19-dungeon DECA-era roster from The Hive through Cultist, Void, Oryx’s Sanctuary (O3), and Spectral Penitentiary.',
    tier: 'endgame',
    difficultyLabel: 'DECA Era · 19 Dungeons',
    flatFame: 5000,
    percentBaseFame: 10.0,
    dungeonIds: [
      'puppet-masters-encore',
      'the-hive',
      'toxic-sewers',
      'mountain-temple',
      'the-third-dimension',
      'the-nest',
      'lost-halls',
      'cultist-hideout',
      'the-void',
      'cnidarian-reef',
      'parasite-chambers',
      'magic-woods',
      'secluded-thicket',
      'cursed-library',
      'oryxs-sanctuary',
      'ancient-ruins',
      'high-tech-terror',
      'sulfurous-wetlands',
      'spectral-penitentiary',
    ],
    notes:
      'DECA-era progression suite spanning The Hive up to Void, Oryx Sanctuary (O3), and Spectral Penitentiary. Does not require Fungal/Crystal or Kogbold.',
  },
  {
    id: 'seasons-beatins',
    name: "Season's Beatins",
    xmlId: 'SeasonsBeatins',
    description:
      'Complete all 16 seasonal, novelty, standard Alien, and 2026 Neo Alien event dungeons.',
    tier: 'meta',
    difficultyLabel: 'Seasonal & Alien · 16 Dungeons',
    flatFame: 5000,
    percentBaseFame: 12.5,
    dungeonIds: [
      ...CLASSIC_SEASONAL_AND_ALIEN_IDS,
      'neo-malogia',
      'neo-untaris',
      'neo-forax',
      'neo-katalund',
    ],
    notes:
      'Updated in 2026 to 16 dungeons (includes all 4 Neo Alien dungeons). Santa Workshop requires clearing Room 3 Suspiciously Large Present.',
  },
  {
    id: 'hero-of-the-nexus',
    name: 'Hero of the Nexus',
    xmlId: 'HerooftheNexus',
    description:
      'Complete every single one of the 49 permanent standard dungeons in RotMG on one character.',
    tier: 'meta',
    difficultyLabel: 'All 49 Standard Dungeons',
    flatFame: 5000,
    percentBaseFame: 12.5,
    dungeonIds: [...HERO_OF_THE_NEXUS_DUNGEON_IDS],
    notes:
      'Completing all 49 standard dungeons unlocks 9 collections at once (+26,100 collection flat + 70% Base Fame, plus +6,717 in 1× Scout flats!).',
  },
  {
    id: 'realm-of-the-mad-god',
    name: 'Realm of the Mad God',
    xmlId: 'RealmoftheMadGod',
    description:
      'Ultimate completionist crown: clear all 49 standard dungeons plus all 12 classic seasonal & standard Alien dungeons.',
    tier: 'meta',
    difficultyLabel: 'Ultimate · 61 Dungeons',
    flatFame: 10000,
    percentBaseFame: 25.0,
    dungeonIds: [
      ...HERO_OF_THE_NEXUS_DUNGEON_IDS,
      ...CLASSIC_SEASONAL_AND_ALIEN_IDS,
    ],
    notes:
      'Ultimate umbrella collection (+10,000 flat + 25% Base Fame). Verified in Dec 2026 client XML: requires 61 dungeons and does NOT require the 4 Neo Alien dungeons.',
  },
];

export const FAME_COLLECTION_BY_ID: Record<string, FameDungeonCollection> =
  Object.fromEntries(FAME_DUNGEON_COLLECTIONS.map((c) => [c.id, c]));

// ============================================================================
// 2. STAT MAXING BONUSES (8/8 = +1,000 Flat Fame + +25.0% Base Fame)
// ============================================================================

export const STAT_MAXING_BONUSES: StatMaxingBonus[] = [
  { stat: 'ATT', name: 'Max Attack', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'DEF', name: 'Max Defense', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'SPD', name: 'Max Speed', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'DEX', name: 'Max Dexterity', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'VIT', name: 'Max Vitality', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'WIS', name: 'Max Wisdom', flatFame: 100, percentBaseFame: 2.5 },
  { stat: 'LIFE', name: 'Max Life', flatFame: 200, percentBaseFame: 5.0 },
  { stat: 'MANA', name: 'Max Mana', flatFame: 200, percentBaseFame: 5.0 },
];

const STAT_MAXING_BY_CODE: Record<BaseStatPot, StatMaxingBonus> =
  Object.fromEntries(
    STAT_MAXING_BONUSES.map((b) => [b.stat, b]),
  ) as Record<BaseStatPot, StatMaxingBonus>;

// ============================================================================
// 3. ALL 77 TRACKED DUNGEON COMPLETION LADDERS (Dec 2026 Live Client XML)
//    Tiers: Scout (1×), Explorer (10×), Adventurer (20×), Conqueror (40×),
//           Master (100×, repeatable every +20 clears up to 20×)
// ============================================================================

const RAW_DUNGEON_LADDER_GROUPS: ReadonlyArray<{
  tiers: readonly [number, number, number, number, number];
  dungeonIds: readonly string[];
}> = [
  {
    tiers: [2, 5, 10, 20, 60],
    dungeonIds: ['pirate-cave', 'forest-maze'],
  },
  {
    tiers: [4, 8, 15, 30, 80],
    dungeonIds: ['forbidden-jungle', 'the-hive'],
  },
  {
    tiers: [5, 10, 20, 40, 100],
    dungeonIds: [
      'spider-den',
      'rainbow-road',
      'santa-workshop',
      'beachzone',
      'hidden-interregnum',
      'queen-bunny-chamber',
    ],
  },
  {
    tiers: [25, 50, 100, 200, 500],
    dungeonIds: ['snake-pit', 'sprite-world'],
  },
  {
    tiers: [35, 70, 140, 280, 700],
    dungeonIds: ['magic-woods', 'undead-lair'],
  },
  {
    tiers: [40, 80, 150, 300, 800],
    dungeonIds: [
      'ancient-ruins',
      'abyss-of-demons',
      'toxic-sewers',
      'puppet-masters-theatre',
      'manor-of-the-immortals',
    ],
  },
  {
    tiers: [50, 100, 200, 400, 1000],
    dungeonIds: ['cursed-library', 'mad-lab'],
  },
  {
    tiers: [60, 120, 250, 500, 1200],
    dungeonIds: [
      'haunted-cemetery',
      'cave-of-a-thousand-treasures',
      'candyland-hunting-grounds',
    ],
  },
  {
    tiers: [100, 200, 400, 800, 2000],
    dungeonIds: [
      'deadwater-docks',
      'woodland-labyrinth',
      'the-crawling-depths',
      'davy-jones-locker',
      'sulfurous-wetlands',
      'oryxs-castle',
      'lair-of-shaitan',
      'puppet-masters-encore',
      'cnidarian-reef',
      'the-machine',
    ],
  },
  {
    tiers: [125, 250, 500, 1000, 2500],
    dungeonIds: [
      'ice-citadel',
      'secluded-thicket',
      'high-tech-terror',
      'oryxs-chamber',
      'malogia',
      'untaris',
      'forax',
      'katalund',
    ],
  },
  {
    tiers: [150, 300, 600, 1200, 3000],
    dungeonIds: [
      'parasite-chambers',
      'mountain-temple',
      'the-third-dimension',
      'the-tavern',
      'belladonnas-garden',
      'mad-god-mayhem',
      'battle-for-the-nexus',
      'ice-tomb',
      'heroic-undead-lair',
      'infernal-abyss-of-demons',
      'stromwells-rift-i',
      'stromwells-rift-ii',
      'stromwells-rift-iii',
    ],
  },
  {
    tiers: [175, 350, 700, 1400, 3500],
    dungeonIds: ['lair-of-draconis', 'ocean-trench'],
  },
  {
    tiers: [200, 400, 800, 1600, 4000],
    dungeonIds: [
      'tomb-of-the-ancients',
      'the-nest',
      'plagued-nest',
      'wine-cellar',
      'neo-malogia',
      'neo-untaris',
      'neo-forax',
      'neo-katalund',
    ],
  },
  {
    tiers: [250, 500, 1000, 2000, 5000],
    dungeonIds: ['fungal-cavern'],
  },
  {
    tiers: [300, 600, 1200, 2400, 6000],
    dungeonIds: [
      'crystal-cavern',
      'lost-halls',
      'moonlight-village',
      'spectral-penitentiary',
      'primordial-cavern',
    ],
  },
  {
    tiers: [350, 700, 1500, 3000, 7000],
    dungeonIds: ['cultist-hideout'],
  },
  {
    tiers: [400, 800, 1600, 3200, 8000],
    dungeonIds: [
      'the-void',
      'kogbold-steamworks',
      'advanced-kogbold-steamworks',
    ],
  },
  {
    tiers: [500, 1000, 2000, 4000, 10000],
    dungeonIds: ['the-shatters', 'oryxs-sanctuary'],
  },
];

// Auto-compute dungeonId -> collectionIds membership from FAME_DUNGEON_COLLECTIONS
const COLLECTION_IDS_BY_DUNGEON: Record<string, string[]> = {};
for (const collection of FAME_DUNGEON_COLLECTIONS) {
  for (const dungeonId of collection.dungeonIds) {
    if (!COLLECTION_IDS_BY_DUNGEON[dungeonId]) {
      COLLECTION_IDS_BY_DUNGEON[dungeonId] = [];
    }
    if (!COLLECTION_IDS_BY_DUNGEON[dungeonId].includes(collection.id)) {
      COLLECTION_IDS_BY_DUNGEON[dungeonId].push(collection.id);
    }
  }
}

export const DUNGEON_FAME_LADDERS: DungeonFameLadder[] =
  RAW_DUNGEON_LADDER_GROUPS.flatMap((group) =>
    group.dungeonIds.map((dungeonId) => ({
      dungeonId,
      scout: group.tiers[0],
      explorer: group.tiers[1],
      adventurer: group.tiers[2],
      conqueror: group.tiers[3],
      master: group.tiers[4],
      collectionIds: COLLECTION_IDS_BY_DUNGEON[dungeonId] ?? [],
    })),
  );

export const DUNGEON_FAME_LADDER_BY_ID: Record<string, DungeonFameLadder> =
  Object.fromEntries(DUNGEON_FAME_LADDERS.map((l) => [l.dungeonId, l]));

// ============================================================================
// 4. CLASS QUEST STARS (1★–5★) & ACCOUNT STAR RANK COLORS (95 MAX STARS)
// ============================================================================

export const CLASS_STAR_THRESHOLDS: ClassStarThreshold[] = [
  { stars: 1, baseFame: 20, label: '1★' },
  { stars: 2, baseFame: 500, label: '2★' },
  { stars: 3, baseFame: 1500, label: '3★' },
  { stars: 4, baseFame: 5000, label: '4★' },
  { stars: 5, baseFame: 15000, label: '5★' },
];

export const STAR_RANK_COLORS: StarRankColor[] = [
  {
    name: 'Light Blue Star',
    minStars: 0,
    maxStars: 18,
    badgeClass: 'border-sky-400/50 bg-sky-500/15 text-sky-200',
  },
  {
    name: 'Dark Blue Star',
    minStars: 19,
    maxStars: 37,
    badgeClass: 'border-blue-500/55 bg-blue-600/20 text-blue-200',
  },
  {
    name: 'Red Star',
    minStars: 38,
    maxStars: 56,
    badgeClass: 'border-rose-500/55 bg-rose-600/20 text-rose-200',
  },
  {
    name: 'Orange Star',
    minStars: 57,
    maxStars: 75,
    badgeClass: 'border-orange-400/55 bg-orange-500/20 text-orange-200',
  },
  {
    name: 'Yellow Star',
    minStars: 76,
    maxStars: 94,
    badgeClass: 'border-yellow-400/60 bg-yellow-500/20 text-yellow-200',
  },
  {
    name: 'White Star',
    minStars: 95,
    maxStars: 95,
    badgeClass:
      'border-slate-200/75 bg-slate-100/20 text-white shadow-sm shadow-white/20',
  },
];

// ============================================================================
// 5. 3-TIER QUICK FAME SWEEPS ROADMAP
// ============================================================================

export const QUICK_FAME_SWEEPS: FameSweepTier[] = [
  {
    id: 'starter-10min',
    badge: 'Tier 1 · Starter Sprint',
    title: '10-Minute First Steps Sweep',
    timeEstimate: '~10 min',
    riskLevel: 'Zero Risk',
    summary:
      'Knock out all 5 Starter dungeons before leaving Rookie biomes — instant +100 flat + 2.5% Base Fame with zero endgame danger.',
    collectionIds: ['first-steps'],
    highlights: [
      'Hit Beach (Pirate Cave), Nature Ruins (Forest Maze, Forbidden Jungle, Spider Den), and Mid Plains (The Hive).',
      '3 of these 5 dungeons (Pirate Cave, Forbidden Jungle, Spider Den) double-dip straight into Tunnel Rat.',
      'Ideal baseline before retiring a freshly leveled 6/8–8/8 Pet Feed farmer.',
    ],
  },
  {
    id: 'high-roi-mid-sweep',
    badge: 'Tier 2 · High-ROI Meta',
    title: 'High-ROI Mid, Court & Epic Sweep',
    timeEstimate: '~45–75 min',
    riskLevel: 'Low–Mid Risk',
    summary:
      'The best Fame-per-minute multiplier stack in 2026: 5 crisp midgame collections totaling +10,100 set flat + 30% Base Fame without touching O3 or Shatters.',
    collectionIds: [
      'first-steps',
      'far-out',
      'epic-battles',
      'enemy-of-the-court',
      'tunnel-rat',
    ],
    highlights: [
      'All 5 Court portals drop directly in Adept/Veteran biomes — zero Janus waiting required.',
      'Secluded Thicket overlaps both Epic Battles (+7.5%) and Enemy of the Court (+7.5%).',
      'Catch a single Alien UFO wave in Abandoned City to grab Malogia, Untaris, Forax & Katalund for Far Out (+5%).',
    ],
  },
  {
    id: 'hero-standard-sweep',
    badge: 'Tier 3 · Full Standard Crown',
    title: 'Hero of the Nexus (All 49 Standard)',
    timeEstimate: 'Full Character Life',
    riskLevel: 'Endgame Risk',
    summary:
      'Complete all 49 permanent standard dungeons to trigger 9 overlapping collections at once: +26,100 collection flat + 70% Base Fame + 6,717 Scout flats.',
    collectionIds: [
      'first-steps',
      'epic-battles',
      'enemy-of-the-court',
      'king-of-the-mountains',
      'tunnel-rat',
      'explosive-journey',
      'conqueror-of-the-realm',
      'travel-of-the-decade',
      'hero-of-the-nexus',
    ],
    highlights: [
      'Unlocks 9 collections simultaneously — add 8/8 Stat Maxing (+25%) to hit +95% Base Fame (1.95×+) before any seasonal keys!',
      'Hardest gates: Oryx’s Sanctuary (O3), The Shatters, The Void, Spectral Penitentiary, and Kogbold Steamworks.',
      'Add the 12 classic seasonal/Alien clears later to claim the +10,000 flat + 25% Realm of the Mad God crown.',
    ],
  },
];

// ============================================================================
// 6. TOP 7 REALM REWORK BIOME OVERLAP ROUTES
// ============================================================================

export const FAME_BIOME_ROUTES: FameBiomeRoute[] = [
  {
    id: 'route-nature-ruins',
    biomeName: 'Nature Ruins',
    tier: 'Starter',
    headline: 'Fastest Rookie sweep — 4 dungeons in one Starter stop',
    collectionsHelped: [
      'First Steps',
      'Tunnel Rat',
      'King of the Mountains',
      'Travel of the Decade',
    ],
    keyDungeons: [
      'Forest Maze',
      'Forbidden Jungle',
      'Spider Den',
      'Magic Woods',
    ],
    note: 'Great Coil Snakes (Forbidden Jungle), Ent Ancients (Magic Woods), and frequent Spider Den / Forest Maze drops knock out 3/5 of First Steps plus early Tunnel Rat & King of the Mountains progress.',
  },
  {
    id: 'route-abandoned-city',
    biomeName: 'Abandoned City',
    tier: 'Adept',
    headline: '17-portal urban hub + standard Alien UFOs for Far Out',
    collectionsHelped: [
      'Far Out',
      'King of the Mountains',
      'Tunnel Rat',
      'Explosive Journey',
      'Enemy of the Court',
    ],
    keyDungeons: [
      'Snake Pit',
      'Mad Lab',
      'Abyss of Demons',
      'Candyland Hunting Grounds',
      'Cave of a Thousand Treasures',
      'Tomb of the Ancients',
      "Puppet Master's Encore",
    ],
    note: 'Highest single-biome collection density in the Realm: farm regular Alien UFO waves for all 4 Far Out wormholes while scooping Candyland (kill Cupcake!), Treasure Cave, Encore, Abyss, and Tomb.',
  },
  {
    id: 'route-dead-church',
    biomeName: 'Dead Church',
    tier: 'Adept',
    headline: 'Guaranteed Cemetery + UDL + Manor + Library + Davy Jones',
    collectionsHelped: [
      'Tunnel Rat',
      'King of the Mountains',
      'Explosive Journey',
      'Conqueror of the Realm',
    ],
    keyDungeons: [
      'Undead Lair',
      'Manor of the Immortals',
      'Cursed Library',
      'Haunted Cemetery',
      "Davy Jones' Locker",
      'Ancient Ruins',
    ],
    note: 'Run the 8-minute Lantern Holder loop for Haunted Cemetery while checking off Manor & UDL (Tunnel Rat), Cursed Library & Ancient Ruins (King of the Mountains), and Davy Jones’ Locker.',
  },
  {
    id: 'route-sprite-forest',
    biomeName: 'Sprite Forest',
    tier: 'Adept',
    headline: 'Nonstop Adept rainbow portals + 3D + Encore + Belladonna',
    collectionsHelped: [
      'King of the Mountains',
      'Enemy of the Court',
      'Conqueror of the Realm',
      'Travel of the Decade',
    ],
    keyDungeons: [
      'Sprite World',
      'Magic Woods',
      'Toxic Sewers',
      "Puppet Master's Theatre",
      'The Third Dimension',
      "Puppet Master's Encore",
    ],
    note: 'Fastest zone to wrap up Sprite World, Toxic Sewers, Magic Woods, and Puppet Theatre simultaneously while catching The Third Dimension and Court Encore portals.',
  },
  {
    id: 'route-haunted-hallows',
    biomeName: 'Haunted Hallows',
    tier: 'Adept',
    headline: 'Woodland Labyrinth + High Tech Terror + Mountain Temple',
    collectionsHelped: [
      'Epic Battles',
      'Enemy of the Court',
      'Explosive Journey',
      'Conqueror of the Realm',
      'Travel of the Decade',
    ],
    keyDungeons: [
      'Woodland Labyrinth',
      'High Tech Terror',
      'Mountain Temple',
      'Haunted Cemetery',
      'Mad Lab',
      'Cursed Library',
    ],
    note: 'Prime bridge from Adept into Epic/Court sets: grabs Woodland Labyrinth (Epic Battles + Explosive Journey), High Tech Terror (Enemy of the Court + Travel), and Mountain Temple (Conqueror + Travel).',
  },
  {
    id: 'route-carboniferous',
    biomeName: 'Carboniferous',
    tier: 'Veteran',
    headline: 'Thicket + Crawling Depths + Wetlands + Fungal + Shatters',
    collectionsHelped: [
      'Epic Battles',
      'Enemy of the Court',
      'King of the Mountains',
      'Conqueror of the Realm',
      'Travel of the Decade',
    ],
    keyDungeons: [
      'Secluded Thicket',
      'The Crawling Depths',
      'Sulfurous Wetlands',
      'Fungal Cavern',
      'Spectral Penitentiary',
      'The Shatters',
    ],
    note: 'Single best Veteran overlap route: Secluded Thicket double-dips Epic Battles & Enemy of the Court, while Sulfurous Wetlands & Spectral Penitentiary finish the hardest slots in King of the Mountains.',
  },
  {
    id: 'route-runic-tundra',
    biomeName: 'Runic Tundra',
    tier: 'Veteran',
    headline: 'Commander Calbrik (Farther Out) + Ice Citadel + Kogbold + Lost Halls',
    collectionsHelped: [
      'Farther Out',
      'Conqueror of the Realm',
      'Explosive Journey',
      'Travel of the Decade',
      'Hero of the Nexus',
    ],
    keyDungeons: [
      'Ice Citadel',
      'Kogbold Steamworks',
      'Lost Halls',
      'Fungal Cavern',
      'Ocean Trench',
      'Deadwater Docks',
      'Spectral Penitentiary',
    ],
    note: 'Endgame powerhouse: farm Commander Calbrik for all 4 Neo Alien wormholes (Farther Out + Season’s Beatins) while clearing Ice Citadel, Kogbold Steamworks, Lost Halls, and Fungal/Crystal chains.',
  },
];

// ============================================================================
// 7. 4 ESSENTIAL 2026 FAME RULES & MYTH-BUSTERS
// ============================================================================

export const FAME_PRO_TIPS: FameProTip[] = [
  {
    id: 'myth-well-equipped',
    tag: 'Myth Busted',
    accent: 'rose',
    title: 'Never Suicide With Gear Equipped (“Well Equipped” Is Gone!)',
    detail:
      'The legacy Well Equipped (+% Fame per gear slot) bonus was permanently removed in the Nov 2020 Fame Rework. Equipment Fame % on item tooltips no longer exists or grants death Fame — ALWAYS vault your UTs, STs, rings, and enchanted gear before retiring a character.',
  },
  {
    id: 'rule-completion-credit',
    tag: 'Critical Rule',
    accent: 'amber',
    title: 'Boss Kill + Soulbound Grants Credit (No Exit Portal Needed)',
    detail:
      'Dungeon completions credit the moment the boss dies while you are in the dungeon — you do not need to walk through the exit portal (you can safely Nexus after loot). Key quirks: Candyland requires killing Cupcake, Lost Halls credits MBC separately from Cultist/Void, and Santa Workshop requires clearing Room 3’s Suspiciously Large Present.',
  },
  {
    id: 'rule-class-stars-base-only',
    tag: 'Critical Rule',
    accent: 'cyan',
    title: 'Class Quest Stars (1★–5★) Count Live Base Fame ONLY',
    detail:
      'Unlocking 1★ (20), 2★ (500), 3★ (1,500), 4★ (5,000), and 5★ (15,000) triggers live while your character is alive based strictly on Base Fame. Collection multipliers, 8/8 maxing bonuses, and flat Death Fame NEVER count toward Class Stars or White Star (95★).',
  },
  {
    id: 'meta-2026-xp-scaling',
    tag: '2026 Meta',
    accent: 'emerald',
    title: 'Crucible & Seasonal +XP% Directly Boosts Base Fame (2,000 XP / Fame)',
    detail:
      'Post-Level 20 Base Fame accrues at a flat 2,000 XP per 1 Base Fame (with no old diminishing curve). Running Crucible, Seasonal XP boosters, and +XP% enchantment lines multiplies your live Base Fame rate — which in turn multiplies every +% Collection and 8/8 Death Fame bonus.',
  },
];

// ============================================================================
// 8. ALL 7 ACTION, EXPLORATION & CO-OP FAME CATEGORIES (Live Client XML)
//    Tier 5 in every category is repeatable (up to 20×)
// ============================================================================

export const ACTION_FAME_CATEGORIES: ActionFameCategory[] = [
  {
    id: 'cartography',
    name: 'Cartography',
    statLabel: 'Tiles Uncovered',
    tiers: [
      { rank: 'Traveller', threshold: 200_000, flatFame: 20 },
      { rank: 'Mapper', threshold: 1_000_000, flatFame: 100 },
      { rank: 'Explorer', threshold: 4_000_000, flatFame: 400 },
      { rank: 'Cartographer', threshold: 10_000_000, flatFame: 1_000 },
      {
        rank: 'Map Maker',
        threshold: 25_000_000,
        flatFame: 2_500,
        repeatable: true,
      },
    ],
    note: 'Total map tiles uncovered across realms and dungeons. Map Maker repeats up to 20×.',
  },
  {
    id: 'quest-completes',
    name: 'Quest Completes',
    statLabel: 'Quests Completed',
    tiers: [
      { rank: 'Pursuer of Deeds', threshold: 25, flatFame: 20 },
      { rank: 'Doer of Deeds', threshold: 100, flatFame: 200 },
      { rank: 'Performer of Deeds', threshold: 400, flatFame: 800 },
      { rank: 'Achiever of Deeds', threshold: 1_000, flatFame: 2_000 },
      {
        rank: 'Master of Deeds',
        threshold: 2_000,
        flatFame: 5_000,
        repeatable: true,
      },
    ],
    note: 'Highest flat-Fame action ladder (+8,020 through Tier 5). Master of Deeds repeats up to 20×.',
  },
  {
    id: 'combat-proficiency',
    name: 'Combat Proficiency',
    statLabel: 'Shots Hit',
    tiers: [
      { rank: 'Combat Novice', threshold: 8_000, flatFame: 20 },
      { rank: 'Combat Beginner', threshold: 40_000, flatFame: 100 },
      { rank: 'Combat Proficient', threshold: 200_000, flatFame: 400 },
      { rank: 'Combat Expert', threshold: 800_000, flatFame: 1_000 },
      {
        rank: 'Combat Veteran',
        threshold: 2_000_000,
        flatFame: 2_500,
        repeatable: true,
      },
    ],
    note: 'Counts player projectile hits on enemies (pet attacks and non-projectile AoE do not count). Combat Veteran repeats up to 20×.',
  },
  {
    id: 'party-level-ups',
    name: 'Party Level Ups',
    statLabel: 'Ally Level Ups',
    tiers: [
      { rank: 'Supporter', threshold: 25, flatFame: 20 },
      { rank: 'Collaborator', threshold: 50, flatFame: 50 },
      { rank: 'Team Player', threshold: 100, flatFame: 200 },
      { rank: 'Leader of Men', threshold: 400, flatFame: 400 },
      {
        rank: 'Builder of Armies',
        threshold: 1_000,
        flatFame: 1_000,
        repeatable: true,
      },
    ],
    note: 'Credits whenever nearby players level up from enemies you helped damage/kill. Builder of Armies repeats up to 20×.',
  },
  {
    id: 'potions',
    name: 'Potions',
    statLabel: 'Potions Drunk',
    tiers: [
      { rank: 'Potion Drinker', threshold: 25, flatFame: 20 },
      { rank: 'Potion Enthusiast', threshold: 100, flatFame: 50 },
      { rank: 'Potion Connoisseur', threshold: 400, flatFame: 200 },
      { rank: 'Potion Sage', threshold: 1_000, flatFame: 400 },
      {
        rank: 'Potion Fanatic',
        threshold: 2_000,
        flatFame: 1_000,
        repeatable: true,
      },
    ],
    note: 'Replaced legacy Thirsty — counts HP/MP, stat pots, and consumables drunk anywhere (bag, vault, or ground). Potion Fanatic repeats up to 20×.',
  },
  {
    id: 'ability',
    name: 'Ability',
    statLabel: 'Ability Uses',
    tiers: [
      { rank: 'Ability Neophyte', threshold: 100, flatFame: 20 },
      { rank: 'Ability Apprentice', threshold: 500, flatFame: 50 },
      { rank: 'Ability Ace', threshold: 2_500, flatFame: 200 },
      { rank: 'Ability Expert', threshold: 10_000, flatFame: 400 },
      {
        rank: 'Ability Specialist',
        threshold: 25_000,
        flatFame: 1_000,
        repeatable: true,
      },
    ],
    note: 'Replaced legacy Mundane — rewards active class ability usage. Ability Specialist repeats up to 20×.',
  },
  {
    id: 'teleport',
    name: 'Teleport',
    statLabel: 'Player Teleports',
    tiers: [
      { rank: 'Teleport Newcomer', threshold: 50, flatFame: 20 },
      { rank: 'Teleport Rookie', threshold: 200, flatFame: 50 },
      { rank: 'Teleport Alumni', threshold: 500, flatFame: 200 },
      { rank: 'Teleport Zealot', threshold: 1_000, flatFame: 400 },
      {
        rank: 'Teleport Fanatic',
        threshold: 2_500,
        flatFame: 1_000,
        repeatable: true,
      },
    ],
    note: 'Replaced legacy Boots on the Ground — counts player-to-player map teleports only (Trickster prisms do not count). Teleport Fanatic repeats up to 20×.',
  },
];

// ============================================================================
// 9. ENEMY KILL & 20 REALM REWORK BIOME KILL FAME LADDERS (Update 5.4.0.0+)
//    Ranks: Tier 1 (Foe) → Tier 2 (Adversary) → Tier 3 (Slayer) →
//           Tier 4 (Slaughterer) → Tier 5 (Nemesis, repeatable up to 20×)
// ============================================================================

export const ENEMY_KILL_FAME_ROWS: EnemyKillFameRow[] = [
  // Core (6)
  {
    category: 'Monster',
    group: 'Core',
    thresholds: [2_000, 5_000, 10_000, 50_000, 100_000],
    rewards: [20, 50, 200, 400, 1_000],
    details:
      'Any monster killed in the Realm or dungeons (Foe → Adversary → Slayer → Slaughterer → Nemesis, repeatable ×20).',
  },
  {
    category: 'God',
    group: 'Core',
    thresholds: [200, 1_000, 5_000, 10_000, 50_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Enemies tagged as God (Adept/Veteran realm gods, dungeon bosses, and endgame entities). 2,500 kills unlocks Slayer of Gods title.',
  },
  {
    category: 'Lesser God',
    group: 'Core',
    thresholds: [100, 500, 2_000, 5_000, 25_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Highlands elites, stronger realm sub-gods, and tougher dungeon mini-boss enemies tagged Lesser God.',
  },
  {
    category: 'Oryx',
    group: 'Core',
    thresholds: [1, 20, 100, 250, 500],
    rewards: [200, 500, 1_000, 3_000, 8_000],
    details:
      'Defeating Oryx 1, Oryx 2 (Wine Cellar), or Oryx 3 (Sanctuary) — instant +200 flat Fame on your very first Oryx kill (+12,700 through Tier 5).',
  },
  {
    category: 'Encounter',
    group: 'Core',
    thresholds: [5, 50, 200, 500, 2_000],
    rewards: [20, 200, 800, 2_000, 5_000],
    details:
      'Major Realm Encounter event bosses (Ghost Ship, Hermit, Cube God, Skull Shrine, Avatar, Lost Sentry, Calbrik, etc.).',
  },
  {
    category: 'Hero',
    group: 'Core',
    thresholds: [5, 100, 500, 1_250, 2_500],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Heroes of Oryx & realm-closing quest bosses (Red Demon, Cyclops God, Ent Ancient, Lich, Ghost King, Beacon Guardians, etc.).',
  },

  // Enemy Families (9)
  {
    category: 'All 9 Enemy Families (Each)',
    group: 'Enemy Families (9)',
    thresholds: [200, 1_000, 5_000, 10_000, 50_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Critter, Beast, Humanoid, Undead, Nature, Construct, Grotesque, Structure, and Cube — each of the 9 families tracks its own independent 5-tier ladder (+4,020 flat each through Tier 5).',
  },

  // Realm Rework Biomes (20) — Added in Update 5.4.0.0 (Season 18)
  {
    category: 'Rookie Biomes (8 Biomes · Each)',
    group: 'Realm Rework Biomes (20)',
    thresholds: [200, 1_000, 5_000, 10_000, 50_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Added in Update 5.4.0.0: Beach, Low Forest, Undead Forest, Mid Plains, Mid Desert, High Plains, High Forest, and High Desert — each tracks independently (+20 Foe, +100 Adversary, +400 Slayer, +1,000 Slaughterer, +2,500 Nemesis).',
  },
  {
    category: 'Adept Biomes (7 Biomes · Each)',
    group: 'Realm Rework Biomes (20)',
    thresholds: [200, 1_000, 5_000, 10_000, 50_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Added in Update 5.4.0.0: Abandoned City, Sprite Forest, Coral Reefs, Shipwreck Cove, Dead Church, Haunted Hallows, and Risen Hell — each tracks independently through 50k Nemesis.',
  },
  {
    category: 'Veteran Biomes (5 Biomes · Each)',
    group: 'Realm Rework Biomes (20)',
    thresholds: [200, 1_000, 5_000, 10_000, 50_000],
    rewards: [20, 100, 400, 1_000, 2_500],
    details:
      'Added in Update 5.4.0.0: Carboniferous, Floral Escape, Runic Tundra, Sanguine Forest, and Deep Sea Abyss — high enemy density makes Tier 1–2 (200 / 1,000 kills) quick passive death Fame while farming exalts.',
  },
];

// ============================================================================
// 10. REMOVED LEGACY FAME BONUSES (Retired in Nov 2020 Fame Rework)
// ============================================================================

export const REMOVED_LEGACY_BONUSES: RemovedLegacyBonus[] = [
  {
    name: 'Well Equipped',
    status: 'Removed Nov 2020 — gear gives 0% death Fame',
  },
  {
    name: 'Thirsty',
    status: 'Replaced by active Potions Drunk ladder',
  },
  {
    name: 'Mundane',
    status: 'Replaced by active Ability Uses ladder',
  },
  {
    name: 'Boots on the Ground',
    status: 'Replaced by active Player Teleports ladder',
  },
  {
    name: 'Pacifist',
    status: 'Removed — active combat & kills rewarded instead',
  },
  {
    name: 'Accurate / Sharpshooter / Sniper',
    status: 'Replaced by Combat Proficiency (Shots Hit)',
  },
  {
    name: 'Friend of the Cubes',
    status: 'Replaced by Cube enemy-family kill ladder',
  },
  {
    name: 'First Born',
    status: 'Removed — highest Fame character bonus retired',
  },
  {
    name: 'Legacy Builder',
    status: 'Removed — pre-rework historical bonus retired',
  },
];

// ============================================================================
// 11. EXACT LIVE SERVER DEATH FAME & CLASS STAR CALCULATORS
// ============================================================================

function sanitizeNonNegativeInt(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

/**
 * Exact live server per-bonus ceiling: Math.ceil((baseFame * percent) / 100).
 * Uses exact integer scaling (percent * 10 / 1000) to eliminate IEEE-754
 * floating-point drift on exact boundaries (e.g. 2.5%, 7.5%, 12.5%).
 */
function ceilPercentOfBase(baseFame: number, percentBaseFame: number): number {
  if (baseFame <= 0 || percentBaseFame <= 0) return 0;
  const scaledPercent = Math.round(percentBaseFame * 10);
  return Math.floor((baseFame * scaledPercent + 999) / 1000);
}

/**
 * Returns unlocked Class Quest Stars (0–5) from live Base Fame ONLY.
 */
export function getClassStarCount(baseFame: number): number {
  const safeBase = sanitizeNonNegativeInt(baseFame);
  let stars = 0;
  for (const row of CLASS_STAR_THRESHOLDS) {
    if (safeBase >= row.baseFame) {
      stars = row.stars;
    }
  }
  return stars;
}

/**
 * Exact single-collection payout at a given Base Fame:
 * flatFame + ceil(baseFame * percentBaseFame / 100).
 */
export function calculateCollectionPayout(
  baseFame: number,
  collection: FameDungeonCollection,
): number {
  const safeBase = sanitizeNonNegativeInt(baseFame);
  return (
    collection.flatFame +
    ceilPercentOfBase(safeBase, collection.percentBaseFame)
  );
}

/**
 * Exact RotMG live server Death Fame breakdown:
 * - Applies per-bonus ceiling independently to each selected collection and each maxed stat.
 * - Deduplicates unique dungeons across selected collections so 1× Scout flats are never double-counted.
 */
export function calculateDeathFame(input: DeathFameInput): DeathFameBreakdown {
  const baseFame = sanitizeNonNegativeInt(input.baseFame);
  const extraFlatFame = sanitizeNonNegativeInt(input.extraFlatFame);

  let collectionFlat = 0;
  let collectionPercent = 0;
  let collectionPercentFame = 0;

  const seenCollections = new Set<string>();
  const uniqueDungeonSet = new Set<string>();

  for (const colId of input.selectedCollectionIds) {
    if (seenCollections.has(colId)) continue;
    const collection = FAME_COLLECTION_BY_ID[colId];
    if (!collection) continue;

    seenCollections.add(colId);
    collectionFlat += collection.flatFame;
    collectionPercent += collection.percentBaseFame;
    collectionPercentFame += ceilPercentOfBase(
      baseFame,
      collection.percentBaseFame,
    );

    for (const dungeonId of collection.dungeonIds) {
      uniqueDungeonSet.add(dungeonId);
    }
  }

  let maxingFlat = 0;
  let maxingPercent = 0;
  let maxingPercentFame = 0;

  const seenStats = new Set<BaseStatPot>();
  for (const stat of input.maxedStats) {
    if (seenStats.has(stat)) continue;
    const bonus = STAT_MAXING_BY_CODE[stat];
    if (!bonus) continue;

    seenStats.add(stat);
    maxingFlat += bonus.flatFame;
    maxingPercent += bonus.percentBaseFame;
    maxingPercentFame += ceilPercentOfBase(baseFame, bonus.percentBaseFame);
  }

  const uniqueDungeonIds = Array.from(uniqueDungeonSet);
  let uniqueScoutFlat = 0;
  if (input.includeUniqueScoutFlats) {
    for (const dungeonId of uniqueDungeonIds) {
      uniqueScoutFlat += DUNGEON_FAME_LADDER_BY_ID[dungeonId]?.scout ?? 0;
    }
  }

  const totalPercent = collectionPercent + maxingPercent;
  const totalPercentFame = collectionPercentFame + maxingPercentFame;
  const totalFlatBonuses =
    collectionFlat + maxingFlat + uniqueScoutFlat + extraFlatFame;
  const totalBonusFame = totalPercentFame + totalFlatBonuses;
  const totalDeathFame = baseFame + totalBonusFame;
  const effectiveMultiplier = baseFame > 0 ? totalDeathFame / baseFame : 1;

  return {
    baseFame,
    collectionFlat,
    collectionPercent,
    collectionPercentFame,
    maxingFlat,
    maxingPercent,
    maxingPercentFame,
    uniqueDungeonIds,
    uniqueScoutFlat,
    extraFlatFame,
    totalPercent,
    totalPercentFame,
    totalFlatBonuses,
    totalBonusFame,
    totalDeathFame,
    effectiveMultiplier,
  };
}
