import type { ClassGuide } from '../../types/rotmg';
import { BOW_CLASSES } from './bows';
import { SWORD_CLASSES } from './swords';
import { STAFF_CLASSES } from './staves';
import { WAND_CLASSES } from './wands';
import { DAGGER_AND_KATANA_CLASSES } from './daggersAndKatanas';

export const ALL_CLASSES: ClassGuide[] = [
  ...BOW_CLASSES,
  ...SWORD_CLASSES,
  ...STAFF_CLASSES,
  ...WAND_CLASSES,
  ...DAGGER_AND_KATANA_CLASSES,
];

export const CLASS_BY_ID: Record<string, ClassGuide> = Object.fromEntries(
  ALL_CLASSES.map((c) => [c.id, c]),
);

export interface DungeonLootEntry {
  dungeon: string;
  items: {
    classId: string;
    className: string;
    weaponType: ClassGuide['weaponType'];
    stageTitle: string;
    stageNumber: number;
    item: ClassGuide['stages'][number]['items'][number];
  }[];
}

/**
 * Canonical source-name aliases keyed by lowercase, apostrophe-normalized,
 * whitespace-collapsed strings so Loot Finder merges every variant of the
 * same dungeon, event, or biome into a single card whose title matches
 * `ALL_DUNGEONS` wherever it represents a real dungeon.
 */
const DUNGEON_SOURCE_ALIASES: Record<string, string> = {
  // Oryx's Sanctuary (O3)
  "oryx's sanctuary": "Oryx's Sanctuary",
  "oryx's sanctuary (o3)": "Oryx's Sanctuary",
  'oryx sanctuary (o3)': "Oryx's Sanctuary",
  'oryx sanctuary': "Oryx's Sanctuary",
  o3: "Oryx's Sanctuary",
  osanc: "Oryx's Sanctuary",

  // Oryx's Castle (Stone Guardians / Janus / O1)
  "oryx's castle": "Oryx's Castle",
  'oryx castle': "Oryx's Castle",
  "oryx's castle / chamber": "Oryx's Castle",
  'oryx castle / chamber': "Oryx's Castle",
  "oryx's castle / realm events": "Oryx's Castle",
  'oryx castle / realm events': "Oryx's Castle",

  // Wine Cellar (O2 & WC Tops)
  'wine cellar': 'Wine Cellar',
  'wine cellar (o2)': 'Wine Cellar',
  "oryx's castle / wine cellar": 'Wine Cellar',
  'oryx castle / wine cellar': 'Wine Cellar',
  'wine cellar & adept dungeons': 'Wine Cellar',
  'wine cellar & exalt dungeons': 'Wine Cellar',
  o2: 'Wine Cellar',

  // Advanced Kogbold Steamworks (distinct from base Kogbold Steamworks)
  'adv. kogbold steamworks': 'Advanced Kogbold Steamworks',
  'adv kogbold steamworks': 'Advanced Kogbold Steamworks',
  'advanced kogbold steamworks': 'Advanced Kogbold Steamworks',
  'adv. kogbold': 'Advanced Kogbold Steamworks',
  'advanced kogbold': 'Advanced Kogbold Steamworks',

  // Commander Calbrik & Neo Wormholes
  'commander calbrik / neo wormholes': 'Commander Calbrik & Neo Wormholes',
  'commander calbrik & neo wormholes': 'Commander Calbrik & Neo Wormholes',
  'commander calbrik & neo alien event': 'Commander Calbrik & Neo Wormholes',
  'commander calbrik / neo alien event': 'Commander Calbrik & Neo Wormholes',
  'neo alien wormholes': 'Commander Calbrik & Neo Wormholes',
  'neo wormholes (calbrik)': 'Commander Calbrik & Neo Wormholes',
  'neo wormholes / calbrik': 'Commander Calbrik & Neo Wormholes',
  'neo wormholes / commander calbrik': 'Commander Calbrik & Neo Wormholes',
  'neo wormholes': 'Commander Calbrik & Neo Wormholes',

  // Base Alien Wormhole (Malogia)
  'malogia (red alien)': 'Malogia',
  malogia: 'Malogia',

  // Leading "The " canonical dungeons
  'crawling depths': 'The Crawling Depths',
  'the crawling depths': 'The Crawling Depths',
  nest: 'The Nest',
  'the nest': 'The Nest',
  shatters: 'The Shatters',
  'the shatters': 'The Shatters',
  void: 'The Void',
  'the void': 'The Void',
  'third dimension': 'The Third Dimension',
  'the third dimension': 'The Third Dimension',
  hive: 'The Hive',
  'the hive': 'The Hive',
  machine: 'The Machine',
  'the machine': 'The Machine',
  tavern: 'The Tavern',
  'the tavern': 'The Tavern',
  'time chamber': 'The Time Chamber',
  'the time chamber': 'The Time Chamber',

  // Apostrophe / shorthand dungeon variants
  "davy jones' locker": "Davy Jones' Locker",
  "davy jones's locker": "Davy Jones' Locker",
  'davy jones locker': "Davy Jones' Locker",
  'davy jones': "Davy Jones' Locker",
  "puppet master's theatre": "Puppet Master's Theatre",
  'puppet master theatre': "Puppet Master's Theatre",
  'puppet theatre': "Puppet Master's Theatre",
  'puppet master': "Puppet Master's Theatre",
  "puppet master's encore": "Puppet Master's Encore",
  'puppet master encore': "Puppet Master's Encore",
  'puppet encore': "Puppet Master's Encore",
  'lair of shaitan': 'Lair of Shaitan',
  'shaitan (court of oryx)': 'Lair of Shaitan',
  shaitan: 'Lair of Shaitan',
  candyland: 'Candyland Hunting Grounds',
  'candyland hunting grounds': 'Candyland Hunting Grounds',
  "belladonna's garden": "Belladonna's Garden",
  belladonna: "Belladonna's Garden",

  // Agents of Oryx (Shards & Events)
  'agent of oryx': 'Agents of Oryx (Shards & Events)',
  'agent of oryx (shards)': 'Agents of Oryx (Shards & Events)',
  'agents of oryx': 'Agents of Oryx (Shards & Events)',
  'agents of oryx (shards)': 'Agents of Oryx (Shards & Events)',
  'agents of oryx (shards & events)': 'Agents of Oryx (Shards & Events)',

  // Starter / Adept Realm & generic loot-swap buckets
  'rookie biomes': 'Starter / Rookie Biomes',
  'realm (novice biomes)': 'Starter / Rookie Biomes',
  'realm (novice / adept biomes)': 'Starter / Rookie Biomes',
  'starter / realm': 'Starter / Rookie Biomes',
  'realm & low-tier dungeons': 'Starter / Rookie Biomes',
  'starter / rookie biomes': 'Starter / Rookie Biomes',
  'realm (adept biomes)': 'Adept Realm Biomes',
  'realm / haunted hallows': 'Adept Realm Biomes',
  'adept realm biomes': 'Adept Realm Biomes',
  'realm drops': 'Realm Drops',
  'any dungeon / loot swap': 'Realm / Any Dungeon',
  'realm / any dungeon': 'Realm / Any Dungeon',

  // Specific Realm Rework biome white-bag sources (uniform naming)
  'carboniferous biome': 'Carboniferous (Realm Biome)',
  'carboniferous (realm biome)': 'Carboniferous (Realm Biome)',
  'realm biome (dead church)': 'Dead Church (Realm Biome)',
  'dead church (realm biome)': 'Dead Church (Realm Biome)',
  'realm biome (runic tundra)': 'Runic Tundra (Realm Biome)',
  'runic tundra (realm biome)': 'Runic Tundra (Realm Biome)',
  'risen hell': 'Risen Hell (Realm Biome)',
  'risen hell (realm biome)': 'Risen Hell (Realm Biome)',
  'sanguine forest (realm biome)': 'Sanguine Forest (Realm Biome)',
};

/**
 * Normalizes a raw `item.dungeon` string into a clean canonical source name
 * matching `ALL_DUNGEONS` (wherever it refers to a dungeon) so Loot Finder
 * never splits the same source across duplicate cards.
 */
export function normalizeDungeonSource(raw: string): string {
  const cleaned = raw
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\s\u00a0]+/g, ' ')
    .trim();

  if (!cleaned) return '';

  const canonical = DUNGEON_SOURCE_ALIASES[cleaned.toLowerCase()];
  return canonical ?? cleaned;
}

export function buildDungeonIndex(): DungeonLootEntry[] {
  const map = new Map<string, DungeonLootEntry['items']>();

  for (const cls of ALL_CLASSES) {
    for (const stage of cls.stages) {
      for (const item of stage.items) {
        if (item.priority === 'AVOID') continue;
        const key = normalizeDungeonSource(item.dungeon);
        const existing = map.get(key) ?? [];
        existing.push({
          classId: cls.id,
          className: cls.name,
          weaponType: cls.weaponType,
          stageTitle: stage.shortTitle,
          stageNumber: stage.stageNumber,
          item,
        });
        map.set(key, existing);
      }
    }
  }

  return Array.from(map.entries())
    .map(([dungeon, items]) => ({ dungeon, items }))
    .sort((a, b) => b.items.length - a.items.length || a.dungeon.localeCompare(b.dungeon));
}
