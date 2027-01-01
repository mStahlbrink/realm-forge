// Verified 2026 RotMG Exalt boss stat potion drop database for all 80 dungeons.
// Keys match every `id` in `ALL_DUNGEONS` (`src/data/dungeons.ts`).

import {
  getBaseStatPot,
  isGreaterStatPot,
  type BaseStatPot,
  type StatPotCode,
} from './statPotions';

export type PotionDropKind = 'guaranteed' | 'pool' | 'chance';

export interface BossPotionDrop {
  code: StatPotCode;
  kind: PotionDropKind;
  boss: string;
  optional?: boolean;
}

export interface DungeonBossPotions {
  drops: BossPotionDrop[];
  bossSummary: string;
  mysteryStatPot?: boolean;
  emptyNote?: string;
}

const REGULAR_RAINBOW: readonly StatPotCode[] = ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'];
const GREATER_RAINBOW: readonly StatPotCode[] = ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'];

function makeDrops(
  codes: readonly StatPotCode[],
  kind: PotionDropKind,
  boss: string,
  optional?: boolean,
): BossPotionDrop[] {
  return codes.map((code) =>
    optional ? { code, kind, boss, optional: true } : { code, kind, boss },
  );
}

const DEFAULT_EMPTY_BOSS_POTIONS: DungeonBossPotions = {
  drops: [],
  bossSummary: 'No boss stat potion drops',
  emptyNote: 'No stat potions',
};

export const DUNGEON_BOSS_POTIONS_BY_ID: Record<string, DungeonBossPotions> = {
  // =========================================================================
  // STARTER & ADEPT (#1-#22)
  // =========================================================================
  'pirate-cave': {
    drops: [],
    bossSummary: 'Dreadstump the Pirate King — no stat potions',
    emptyNote: 'Starter boss — no stat potions',
  },
  'forest-maze': {
    drops: [],
    bossSummary: 'Mama Megamoth — no stat potions',
    emptyNote: 'Starter boss — no stat potions',
  },
  'spider-den': {
    drops: [],
    bossSummary: 'Arachna the Spider Queen — no stat potions',
    emptyNote: 'Starter boss — no stat potions',
  },
  'forbidden-jungle': {
    drops: [],
    bossSummary: 'Mixcoatl the Masked God — no stat potions',
    emptyNote: 'Starter boss — no stat potions',
  },
  'the-hive': {
    drops: [{ code: 'DEX', kind: 'chance', boss: 'Queen Bee' }],
    bossSummary: 'Queen Bee (chance DEX)',
  },
  'snake-pit': {
    drops: [
      {
        code: 'SPD',
        kind: 'guaranteed',
        boss: 'Stheno the Snake Queen + Snakepit Guard T-Room',
      },
    ],
    bossSummary: 'Stheno (guaranteed SPD) · Snakepit Guard T-Room (SPD)',
  },
  'sprite-world': {
    drops: [
      { code: 'DEX', kind: 'guaranteed', boss: 'Limon the Sprite Goddess' },
      { code: 'DEF', kind: 'chance', boss: 'Limon the Sprite Goddess' },
    ],
    bossSummary: 'Limon (guaranteed DEX, chance DEF)',
  },
  'cave-of-a-thousand-treasures': {
    drops: makeDrops(REGULAR_RAINBOW, 'chance', 'Golden Oryx Effigy'),
    bossSummary: 'Golden Oryx Effigy (chance random rainbow pot)',
  },
  'ancient-ruins': {
    drops: makeDrops(REGULAR_RAINBOW, 'pool', 'Sandstone Titan + Genie T-Room'),
    bossSummary: 'Sandstone Titan & Genie T-Room (guaranteed 1 random rainbow pot)',
  },
  'magic-woods': {
    drops: makeDrops(['SPD', 'DEX'], 'guaranteed', 'Fountain Spirit'),
    bossSummary: 'Fountain Spirit (guaranteed SPD + DEX)',
  },
  'candyland-hunting-grounds': {
    drops: [
      {
        code: 'ATT',
        kind: 'pool',
        boss: 'Cupcake final boss + Desire Troll/Gigacorn/Creampuff',
      },
      {
        code: 'DEF',
        kind: 'pool',
        boss: 'Cupcake final boss + Swoll Fairy/Creampuff',
      },
      {
        code: 'WIS',
        kind: 'pool',
        boss: 'Cupcake final boss + Desire Troll/Gigacorn/Swoll Fairy',
      },
    ],
    bossSummary: 'Cupcake (guaranteed ATT/DEF/WIS) · Rotating bosses (chance ATT/DEF/WIS)',
  },
  'undead-lair': {
    drops: [
      {
        code: 'WIS',
        kind: 'guaranteed',
        boss: 'Septavius the Ghost God + Lair Spectral Skeleton T-Room',
      },
    ],
    bossSummary: 'Septavius & T-Room Skeleton (guaranteed WIS)',
  },
  'puppet-masters-theatre': {
    drops: [
      {
        code: 'ATT',
        kind: 'guaranteed',
        boss: 'The Puppet Master + Oryx Puppet T-Room',
      },
    ],
    bossSummary: 'The Puppet Master & Oryx Puppet T-Room (guaranteed ATT)',
  },
  'toxic-sewers': {
    drops: [
      {
        code: 'DEF',
        kind: 'guaranteed',
        boss: 'Gulpord the Slime God + Golden Rat miniboss + Master Rat T-Room',
      },
    ],
    bossSummary: 'Gulpord & Golden Rat (guaranteed DEF)',
  },
  'cursed-library': {
    drops: [
      {
        code: 'VIT',
        kind: 'guaranteed',
        boss: 'Avalon the Archivist + Corruption Phantom 2nd boss',
      },
      { code: 'WIS', kind: 'guaranteed', boss: 'Avalon the Archivist' },
      {
        code: 'ATT',
        kind: 'chance',
        boss: 'Corruption Phantom (optional 2nd boss)',
        optional: true,
      },
    ],
    bossSummary: 'Avalon (guaranteed WIS + VIT) · Corruption Phantom (VIT, chance ATT)',
  },
  'mad-lab': {
    drops: [
      {
        code: 'WIS',
        kind: 'guaranteed',
        boss: 'Dr. Terrible + Horrific Creation 2nd boss',
      },
      {
        code: 'DEF',
        kind: 'guaranteed',
        boss: 'Horrific Creation (optional 2nd boss)',
        optional: true,
      },
      { code: 'ATT', kind: 'chance', boss: 'Dr. Terrible' },
    ],
    bossSummary: 'Dr. Terrible (guaranteed WIS, chance ATT) · Horrific Creation (guaranteed DEF)',
  },
  'abyss-of-demons': {
    drops: [
      {
        code: 'VIT',
        kind: 'guaranteed',
        boss: 'Archdemon Malphas + Abyss Idol T-Room',
      },
      {
        code: 'DEF',
        kind: 'chance',
        boss: 'Archdemon Malphas (chance) · Abyss Idol T-Room (guaranteed)',
      },
    ],
    bossSummary: 'Malphas (guaranteed VIT, chance DEF) · Abyss Idol T-Room (guaranteed VIT + DEF)',
  },
  'manor-of-the-immortals': {
    drops: [
      {
        code: 'ATT',
        kind: 'guaranteed',
        boss: 'Lord Ruthven + Coffin T-Rooms',
      },
    ],
    bossSummary: 'Lord Ruthven (guaranteed ATT) · Coffin T-Rooms (chance ATT)',
  },
  'haunted-cemetery': {
    drops: [
      { code: 'SPD', kind: 'guaranteed', boss: 'All 3 Stage Bosses' },
      { code: 'ATT', kind: 'chance', boss: 'Grave Caretaker (Stage 2B)' },
      { code: 'DEF', kind: 'chance', boss: 'Ghost of Skuld (Final Boss)' },
      { code: 'DEX', kind: 'chance', boss: 'Pumpkin King (Stage 2A)' },
      { code: 'VIT', kind: 'chance', boss: 'Ghost Bride (Stage 1B)' },
      { code: 'WIS', kind: 'chance', boss: 'Troll Matriarch (Stage 1A)' },
    ],
    bossSummary: 'All 3 stages guarantee SPD + chance rainbow pot per boss (Skuld = DEF)',
  },
  'the-machine': {
    drops: [],
    mysteryStatPot: true,
    bossSummary: 'Null — chance Mystery Stat Pot only',
    emptyNote: 'Null drops chance Mystery Stat Pot (random SB stat)',
  },
  'davy-jones-locker': {
    drops: [
      {
        code: 'WIS',
        kind: 'guaranteed',
        boss: 'Davy Jones + Sunken Treasure T-Room',
      },
      {
        code: 'ATT',
        kind: 'chance',
        boss: 'Davy Jones + Sunken Treasure T-Room',
      },
      { code: 'MANA', kind: 'chance', boss: 'Davy Jones' },
    ],
    bossSummary: 'Davy Jones (guaranteed WIS, chance ATT & MANA) · T-Room (WIS/ATT)',
  },
  'ocean-trench': {
    drops: [
      {
        code: 'MANA',
        kind: 'guaranteed',
        boss: 'Thessal the Mermaid Goddess + Coral Gifts & Gigantic Clam T-Room',
      },
    ],
    bossSummary: 'Thessal (guaranteed MANA) · Coral Gifts & Clam T-Room (chance MANA)',
  },

  // =========================================================================
  // VETERAN (#23-#34)
  // =========================================================================
  'the-crawling-depths': {
    drops: [
      ...makeDrops(['GDEF', 'GWIS'], 'guaranteed', 'Son of Arachna'),
      ...makeDrops(['LIFE', 'MANA'], 'chance', 'Son of Arachna'),
      ...makeDrops(
        ['DEF', 'SPD', 'VIT', 'WIS'],
        'chance',
        'Boss Egg Sacs & Glowing Egg T-Room',
        true,
      ),
    ],
    bossSummary:
      'Son of Arachna (guaranteed G-DEF + G-WIS, chance LIFE & MANA) · Egg Sacs/T-Room (DEF/WIS/SPD/VIT)',
  },
  'woodland-labyrinth': {
    drops: [
      ...makeDrops(
        ['GATT', 'GVIT'],
        'guaranteed',
        'Murderous Megamoth + Swarm Tree T-Room',
      ),
      ...makeDrops(['LIFE', 'MANA'], 'chance', 'Murderous Megamoth'),
    ],
    bossSummary:
      'Megamoth & Swarm Tree (guaranteed G-VIT + G-ATT) · Megamoth (chance LIFE & MANA)',
  },
  'deadwater-docks': {
    drops: [
      ...makeDrops(
        ['GSPD', 'GDEX'],
        'guaranteed',
        'Jon Bilgewater + Calamity Crab + Silver/Gold T-Room',
      ),
      ...makeDrops(['LIFE', 'MANA'], 'chance', 'Jon Bilgewater'),
      ...makeDrops(
        ['SPD', 'DEX'],
        'chance',
        "Bronze Bilgewater's Booty T-Room",
        true,
      ),
    ],
    bossSummary:
      'Jon Bilgewater (guaranteed G-SPD + G-DEX, chance LIFE & MANA) · Crab & T-Room (G-SPD/G-DEX)',
  },
  'parasite-chambers': {
    drops: [
      {
        code: 'MANA',
        kind: 'guaranteed',
        boss: 'Nightmare Colony + Infested Chest T-Room',
      },
    ],
    bossSummary: 'Nightmare Colony & Infested Chest T-Room (guaranteed MANA)',
  },
  'the-tavern': {
    drops: makeDrops(['GVIT', 'VIT', 'MANA'], 'chance', 'Bradley the Barkeep'),
    bossSummary: 'Bradley the Barkeep (G-VIT, VIT, MANA)',
  },
  'heroic-undead-lair': {
    drops: [
      {
        code: 'GWIS',
        kind: 'guaranteed',
        boss: 'Septavius, Master of the Undead + Heroic T-Room',
      },
      {
        code: 'WIS',
        kind: 'chance',
        boss: 'Septavius, Master of the Undead + Heroic T-Room',
      },
    ],
    bossSummary: 'Septavius, Master of the Undead (guaranteed G-WIS + chance WIS)',
  },
  'infernal-abyss-of-demons': {
    drops: makeDrops(
      ['GDEF', 'GVIT'],
      'guaranteed',
      'Malphas, Gilded Forgemaster + Infernal Abyss Idol T-Room',
    ),
    bossSummary:
      'Malphas, Gilded Forgemaster & Infernal Idol T-Room (guaranteed G-VIT + G-DEF)',
  },
  'sulfurous-wetlands': {
    drops: [
      ...makeDrops(
        GREATER_RAINBOW,
        'pool',
        'Heart of the Wetlands + Warped Ent Ancient T-Room',
      ),
      ...makeDrops(
        REGULAR_RAINBOW,
        'pool',
        'Heart of the Wetlands + Warped Ent Ancient T-Room',
      ),
      {
        code: 'MANA',
        kind: 'chance',
        boss: 'Heart of the Wetlands + Warped Ent Ancient T-Room',
      },
    ],
    bossSummary:
      'Heart of the Wetlands & Warped Ent T-Room (1 random Greater + 1 random Regular Rainbow + chance MANA)',
  },
  'mountain-temple': {
    drops: [
      { code: 'GDEF', kind: 'guaranteed', boss: 'Daichi the Fallen' },
      ...makeDrops(
        REGULAR_RAINBOW,
        'pool',
        'Daichi the Fallen + Old Chest T-Room',
      ),
      { code: 'LIFE', kind: 'chance', boss: 'Daichi the Fallen' },
    ],
    bossSummary: 'Daichi the Fallen (guaranteed G-DEF + random Rainbow pot + chance LIFE)',
  },
  'lair-of-draconis': {
    drops: [
      { code: 'GATT', kind: 'guaranteed', boss: 'Feargus (Black Dragon)' },
      { code: 'GDEF', kind: 'guaranteed', boss: 'Ivory Wyvern' },
      { code: 'GSPD', kind: 'guaranteed', boss: 'Limoz (Green Dragon)' },
      { code: 'GDEX', kind: 'guaranteed', boss: 'Ivory Wyvern' },
      { code: 'GVIT', kind: 'guaranteed', boss: 'Pyyr (Red Dragon)' },
      { code: 'GWIS', kind: 'guaranteed', boss: 'Nikao (Blue Dragon)' },
      { code: 'GMANA', kind: 'chance', boss: 'Ivory Wyvern' },
    ],
    bossSummary:
      'Black=G-ATT · Green=G-SPD · Blue=G-WIS · Red=G-VIT · Ivory Wyvern=G-DEF + G-DEX (chance G-MANA)',
  },
  'tomb-of-the-ancients': {
    drops: [
      {
        code: 'LIFE',
        kind: 'guaranteed',
        boss: 'Bes, Nut & Geb (3× guaranteed LIFE) + Sarcophagi (chance)',
      },
      ...makeDrops(
        ['GATT', 'GDEF', 'GSPD', 'ATT', 'DEF', 'SPD'],
        'chance',
        'Treasure Sarcophagus T-Room',
        true,
      ),
    ],
    bossSummary:
      'Bes, Nut & Geb (3× guaranteed LIFE) · Treasure Sarcophagi (ATT/DEF/SPD & Greater)',
  },
  'the-third-dimension': {
    drops: [
      ...makeDrops(['GATT', 'GWIS'], 'guaranteed', 'Tesseract Goddess'),
      ...makeDrops(['DEF', 'VIT'], 'guaranteed', 'Shadow Cube Blaster (Boss 1)'),
      ...makeDrops(['LIFE', 'MANA'], 'guaranteed', 'Tesseract Goddess'),
      ...makeDrops(
        ['ATT', 'SPD', 'DEX', 'WIS'],
        'chance',
        'Masquarerader T-Room',
        true,
      ),
    ],
    bossSummary:
      'Cube Blaster (DEF + VIT) · Tesseract Goddess (G-ATT, G-WIS, LIFE, MANA) · Masquarerader T-Room (Rainbow)',
  },

  // =========================================================================
  // EXALTATION (#35-#49)
  // =========================================================================
  'ice-citadel': {
    drops: makeDrops(
      ['GDEF', 'GSPD', 'GWIS', 'GMANA', 'LIFE'],
      'chance',
      'Esben the Neurotic',
    ),
    bossSummary: 'Esben the Neurotic (G-SPD, G-MANA, G-DEF, G-WIS, LIFE)',
  },
  'the-nest': {
    drops: [
      ...makeDrops(['GDEX', 'GLIFE'], 'guaranteed', 'Killer Bee Queen'),
      ...makeDrops(['DEF', 'LIFE'], 'chance', 'The Beekeeper T-Room', true),
    ],
    bossSummary:
      'Killer Bee Queen (guaranteed G-DEX + G-LIFE) · Beekeeper T-Room (LIFE, DEF)',
  },
  'cultist-hideout': {
    drops: makeDrops(['LIFE', 'MANA'], 'chance', 'Malus'),
    bossSummary: 'Malus (regular LIFE & MANA)',
  },
  'fungal-cavern': {
    drops: [
      { code: 'LIFE', kind: 'guaranteed', boss: 'Crystal Worm Mother' },
      ...makeDrops(GREATER_RAINBOW, 'pool', 'Crystal Worm Mother'),
    ],
    bossSummary: 'Crystal Worm Mother (guaranteed LIFE + random Greater Rainbow pot)',
  },
  'crystal-cavern': {
    drops: [
      ...makeDrops(GREATER_RAINBOW, 'chance', 'Crystal Entity'),
      { code: 'LIFE', kind: 'chance', boss: 'Crystal Entity' },
    ],
    bossSummary: 'Crystal Entity (Greater Rainbow pots + regular LIFE)',
  },
  'spectral-penitentiary': {
    drops: [
      { code: 'GDEF', kind: 'chance', boss: 'Soulwarden Murcian' },
      {
        code: 'GMANA',
        kind: 'chance',
        boss: 'Soulwarden Murcian + Hard Mode Overseers',
      },
      { code: 'ATT', kind: 'chance', boss: 'Griefkeeper Zole (East Branch)' },
      { code: 'SPD', kind: 'chance', boss: 'Groundskeeper Gretch (South Branch)' },
      { code: 'VIT', kind: 'chance', boss: 'Doctor Lobotomik (West Branch)' },
      { code: 'WIS', kind: 'chance', boss: 'Overseer Oculon (North Branch)' },
      { code: 'MANA', kind: 'chance', boss: 'Branch Overseers (Normal Mode)' },
      {
        code: 'GATT',
        kind: 'chance',
        boss: 'Griefkeeper Zole (Hard Mode)',
        optional: true,
      },
      {
        code: 'GSPD',
        kind: 'chance',
        boss: 'Groundskeeper Gretch (Hard Mode)',
        optional: true,
      },
      {
        code: 'GVIT',
        kind: 'chance',
        boss: 'Doctor Lobotomik (Hard Mode)',
        optional: true,
      },
      {
        code: 'GWIS',
        kind: 'chance',
        boss: 'Overseer Oculon (Hard Mode)',
        optional: true,
      },
    ],
    bossSummary:
      'Murcian (G-DEF, G-MANA) · 4 Overseers (ATT/SPD/VIT/WIS + MANA; Greater in Hard Mode)',
  },
  'kogbold-steamworks': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'pool',
      'Factory Control Core + Kogbold Flying Machine',
    ),
    bossSummary:
      'Factory Control Core & Flying Machine (guaranteed random Greater Rainbow pots)',
  },
  'lost-halls': {
    drops: [
      ...makeDrops(['ATT', 'DEF'], 'guaranteed', 'Marble Colossus'),
      ...makeDrops(['LIFE', 'MANA'], 'chance', 'Marble Colossus'),
      ...makeDrops(
        ['SPD', 'DEX', 'VIT', 'WIS'],
        'chance',
        'Marble Defender + Agonized Titan T-Room',
        true,
      ),
    ],
    bossSummary:
      'Marble Colossus (guaranteed ATT + DEF, chance LIFE & MANA) · Defender & Titan (Rainbow)',
  },
  'plagued-nest': {
    drops: [
      ...makeDrops(
        ['GDEX', 'GLIFE'],
        'guaranteed',
        'Plagued Killer Bee Queen (+2 extra Greater)',
      ),
      ...makeDrops(['DEF', 'LIFE'], 'chance', 'The Beekeeper T-Room', true),
    ],
    bossSummary:
      'Plagued Killer Bee Queen (guaranteed G-DEX + G-LIFE, +2 bonus Greater) · Beekeeper (LIFE, DEF)',
  },
  'primordial-cavern': {
    drops: [
      { code: 'LIFE', kind: 'guaranteed', boss: 'Ancient Worm Mother' },
      ...makeDrops(
        GREATER_RAINBOW,
        'pool',
        'Ancient Worm Mother (+30% boosted drops)',
      ),
    ],
    bossSummary:
      'Ancient Worm Mother (guaranteed LIFE + boosted Greater Rainbow pool)',
  },
  'the-void': {
    drops: makeDrops(['LIFE', 'MANA'], 'guaranteed', 'Void Entity (G-4)'),
    bossSummary: 'Void Entity (guaranteed regular LIFE & MANA)',
  },
  'moonlight-village': {
    drops: [
      { code: 'GVIT', kind: 'pool', boss: 'Main Dancers + Kitsune Umi' },
      { code: 'GWIS', kind: 'pool', boss: 'Main Dancers + Kitsune Umi' },
      {
        code: 'GLIFE',
        kind: 'pool',
        boss: 'Main Dancers (Genji/Kaguya/Miko) + Kitsune Umi',
      },
      ...makeDrops(
        ['GATT', 'GDEF', 'GSPD', 'GDEX'],
        'chance',
        'Challenge Mode + Kitsune Umi (secret boss)',
        true,
      ),
      {
        code: 'GMANA',
        kind: 'chance',
        boss: 'Kitsune Umi (secret boss only)',
        optional: true,
      },
    ],
    bossSummary:
      'Dancers (G-LIFE/G-VIT/G-WIS pool) · Challenge Mode (all Greater except G-MANA) · Kitsune Umi (all 8 Greater)',
  },
  'advanced-kogbold-steamworks': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'pool',
      'Advanced Factory Control Core (+2 bonus Greater) + Flying Machine',
    ),
    bossSummary:
      'Advanced Factory Control Core & Flying Machine (Greater Rainbow pool, +2 bonus Greater)',
  },
  'oryxs-sanctuary': {
    drops: [
      {
        code: 'GLIFE',
        kind: 'guaranteed',
        boss: 'Oryx 3 (G for all) + Sanctuary Minibosses (Beisa/Dammah/Gemsbok/Leucoryx)',
      },
      {
        code: 'GMANA',
        kind: 'guaranteed',
        boss: 'Oryx 3 (G for all) + Sanctuary Minibosses',
      },
    ],
    bossSummary: 'All 4 Minibosses & Oryx 3 (guaranteed G-LIFE + G-MANA)',
  },
  'the-shatters': {
    drops: [
      { code: 'GATT', kind: 'guaranteed', boss: 'The Bridge Sentinel (Boss 1)' },
      { code: 'GDEF', kind: 'guaranteed', boss: 'The Bridge Sentinel (Boss 1)' },
      { code: 'GVIT', kind: 'guaranteed', boss: 'The Forgotten King (Boss 3)' },
      { code: 'GWIS', kind: 'guaranteed', boss: 'Twilight Archmage (Boss 2)' },
      { code: 'GLIFE', kind: 'guaranteed', boss: 'The Forgotten King (Boss 3)' },
      { code: 'GMANA', kind: 'guaranteed', boss: 'Twilight Archmage (Boss 2)' },
    ],
    bossSummary:
      'Sentinel (G-ATT, G-DEF) · Archmage (G-MANA, G-WIS) · Forgotten King (G-VIT, G-LIFE)',
  },

  // =========================================================================
  // ORYX & COURT, ALIEN & NEO, EVENT & SPECIAL (#50-#80)
  // =========================================================================
  'oryxs-castle': {
    drops: [
      { code: 'DEF', kind: 'chance', boss: 'Stone Guardians + Janus the Doorwarden' },
      ...makeDrops(
        ['ATT', 'VIT'],
        'chance',
        'Janus the Doorwarden (hidden boss)',
        true,
      ),
    ],
    bossSummary: 'Stone Guardians (DEF) · Hidden boss Janus (ATT, DEF, VIT)',
  },
  'oryxs-chamber': {
    drops: makeDrops(['ATT', 'DEF'], 'chance', 'Oryx the Mad God (O1)'),
    bossSummary: 'Oryx 1 (ATT, DEF)',
  },
  'wine-cellar': {
    drops: makeDrops(
      ['ATT', 'DEF', 'VIT', 'WIS'],
      'chance',
      'Oryx the Mad God 2 (O2)',
    ),
    bossSummary: 'Oryx 2 (ATT, DEF, VIT, WIS)',
  },
  'puppet-masters-encore': {
    drops: makeDrops(
      ['ATT', 'DEF', 'MANA'],
      'chance',
      'The Puppet Master (Encore)',
    ),
    bossSummary: 'Puppet Master Encore (ATT, DEF, MANA)',
  },
  'cnidarian-reef': {
    drops: makeDrops(['GATT', 'GDEF', 'MANA'], 'chance', 'Royal Cnidarian'),
    bossSummary: 'Royal Cnidarian (G-ATT, G-DEF, MANA)',
  },
  'lair-of-shaitan': {
    drops: [
      { code: 'ATT', kind: 'guaranteed', boss: 'Shaitan the Advisor (G for all)' },
      { code: 'LIFE', kind: 'guaranteed', boss: 'Shaitan the Advisor (G-1)' },
      { code: 'VIT', kind: 'chance', boss: 'Shaitan the Advisor' },
    ],
    bossSummary: 'Shaitan (guaranteed ATT & LIFE, chance VIT)',
  },
  'secluded-thicket': {
    drops: [
      { code: 'ATT', kind: 'chance', boss: 'Tezcacoatl (Boss 1)' },
      { code: 'DEF', kind: 'chance', boss: 'Tezcacoatl (Boss 1)' },
      { code: 'LIFE', kind: 'chance', boss: 'Xolotl (Final Boss)' },
      { code: 'MANA', kind: 'chance', boss: 'El Dorado (Boss 2)' },
    ],
    bossSummary: 'Tezcacoatl (ATT, DEF) · El Dorado (MANA) · Xolotl (LIFE)',
  },
  'high-tech-terror': {
    drops: makeDrops(['GWIS', 'LIFE', 'MANA'], 'chance', 'F.E.R.A.L.'),
    bossSummary: 'F.E.R.A.L. (G-WIS, MANA, LIFE)',
  },
  malogia: {
    drops: makeDrops(
      REGULAR_RAINBOW,
      'chance',
      'Malogia Wave Bosses & Satellite Core',
    ),
    bossSummary: 'Wave Bosses & Satellite Core (random Rainbow pots)',
  },
  untaris: {
    drops: makeDrops(
      REGULAR_RAINBOW,
      'chance',
      'Untaris Wave Bosses & Satellite Core',
    ),
    bossSummary: 'Wave Bosses & Satellite Core (random Rainbow pots)',
  },
  katalund: {
    drops: makeDrops(
      REGULAR_RAINBOW,
      'chance',
      'Katalund Wave Bosses & Satellite Core',
    ),
    bossSummary: 'Wave Bosses & Satellite Core (random Rainbow pots)',
  },
  forax: {
    drops: makeDrops(
      REGULAR_RAINBOW,
      'chance',
      'Forax Wave Bosses & Satellite Core',
    ),
    bossSummary: 'Wave Bosses & Satellite Core (random Rainbow pots)',
  },
  'neo-malogia': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'chance',
      'Neo Malogia Bosses & Satellite Core',
    ),
    bossSummary: 'Neo Malogia Bosses & Core (Greater Rainbow pots)',
  },
  'neo-untaris': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'chance',
      'Neo Untaris Bosses & Satellite Core',
    ),
    bossSummary: 'Neo Untaris Bosses & Core (Greater Rainbow pots)',
  },
  'neo-katalund': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'chance',
      'Neo Katalund Bosses & Satellite Core',
    ),
    bossSummary: 'Neo Katalund Bosses & Core (Greater Rainbow pots)',
  },
  'neo-forax': {
    drops: makeDrops(
      GREATER_RAINBOW,
      'chance',
      'Neo Forax Bosses & Satellite Core',
    ),
    bossSummary: 'Neo Forax Bosses & Core (Greater Rainbow pots)',
  },
  beachzone: {
    drops: [],
    bossSummary: 'Masked Party God — novelty beach drinks only',
    emptyNote: 'Event boss — beach drinks only, no stat pots',
  },
  'santa-workshop': {
    drops: [],
    mysteryStatPot: true,
    bossSummary: 'Holiday Presents — Mystery Stat Pot & candies only',
    emptyNote: 'Drops Mystery Stat Pot & holiday candies',
  },
  'rainbow-road': {
    drops: [{ code: 'SPD', kind: 'chance', boss: 'Pot of Gold (SB)' }],
    mysteryStatPot: true,
    bossSummary: 'Pot of Gold (chance SPD + Mystery Stat Pot)',
  },
  'battle-for-the-nexus': {
    drops: [],
    bossSummary: 'Deux Bosses — vanity White Bag weapons only',
    emptyNote: 'Event bosses — vanity weapons only, no stat pots',
  },
  'stromwells-rift-i': {
    drops: [],
    bossSummary:
      'Inspector Stromwell (Adept) — Agents of Oryx gear & currency only',
    emptyNote: 'Event boss — gear & shards only, no stat pots',
  },
  'belladonnas-garden': {
    drops: makeDrops(REGULAR_RAINBOW, 'chance', 'Belladonna'),
    bossSummary: 'Belladonna (chance random Rainbow pots)',
  },
  'queen-bunny-chamber': {
    drops: [],
    bossSummary: 'Queen Alien Bunny — Easter weapons & emotes only',
    emptyNote: 'Event boss — Easter gear only, no stat pots',
  },
  'mad-god-mayhem': {
    drops: [],
    bossSummary: 'Decaract & Bosses — no consumables or stat potions',
    emptyNote: 'Event bosses — gear only, no stat pots',
  },
  'ice-tomb': {
    drops: [{ code: 'LIFE', kind: 'chance', boss: 'Frimar, Polaris & Glacius' }],
    mysteryStatPot: true,
    bossSummary: 'Frimar, Polaris & Glacius (chance LIFE + Mystery Stat Pot)',
  },
  'trials-of-cronus': {
    drops: [],
    mysteryStatPot: true,
    bossSummary: 'Chambers 1–5 & Perfected Cube God — Mystery Stat Pot only',
    emptyNote: 'Bosses drop Mystery Stat Pot only',
  },
  'hidden-interregnum': {
    drops: makeDrops(GREATER_RAINBOW, 'pool', 'The Wanderer'),
    mysteryStatPot: true,
    bossSummary:
      'The Wanderer (guaranteed random Greater Rainbow + Mystery Stat Pot)',
  },
  'the-time-chamber': {
    drops: [],
    bossSummary: 'Legacy Portal Hub — no boss inside hub room',
    emptyNote: 'Portal hub — no direct hub boss',
  },
  'stromwells-rift-ii': {
    drops: [],
    bossSummary:
      'Inspector Stromwell (Veteran) — AoO/Legion gear & currency only',
    emptyNote: 'Event boss — gear & shards only, no stat pots',
  },
  'white-snake-invasion-3': {
    drops: makeDrops(['GLIFE', 'GMANA'], 'chance', 'The White Snake'),
    bossSummary: 'The White Snake (chance G-LIFE & G-MANA)',
  },
  'stromwells-rift-iii': {
    drops: [],
    bossSummary:
      'Inspector Stromwell (Expert) — endgame event gear & currency only',
    emptyNote: 'Event boss — gear & shards only, no stat pots',
  },
};

export function getDungeonBossPotions(dungeonId: string): DungeonBossPotions {
  if (Object.prototype.hasOwnProperty.call(DUNGEON_BOSS_POTIONS_BY_ID, dungeonId)) {
    return DUNGEON_BOSS_POTIONS_BY_ID[dungeonId];
  }
  return DEFAULT_EMPTY_BOSS_POTIONS;
}

export function dungeonDropsBaseStat(
  dungeonId: string,
  baseStat: BaseStatPot,
  options?: { greaterOnly?: boolean },
): boolean {
  const greaterOnly = Boolean(options?.greaterOnly);
  const { drops } = getDungeonBossPotions(dungeonId);
  return drops.some(
    (drop) =>
      getBaseStatPot(drop.code) === baseStat &&
      (!greaterOnly || isGreaterStatPot(drop.code)),
  );
}

export function dungeonHasAnyGreaterPot(dungeonId: string): boolean {
  const { drops } = getDungeonBossPotions(dungeonId);
  return drops.some((drop) => isGreaterStatPot(drop.code));
}

function scoreSingleDrop(drop: BossPotionDrop): number {
  const greater = isGreaterStatPot(drop.code);
  const optional = Boolean(drop.optional);
  if (drop.kind === 'guaranteed') {
    return optional ? 75 + (greater ? 10 : 0) : 100 + (greater ? 15 : 0);
  }
  if (drop.kind === 'pool') {
    return optional ? 40 + (greater ? 8 : 0) : 55 + (greater ? 10 : 0);
  }
  return optional ? 18 + (greater ? 5 : 0) : 30 + (greater ? 8 : 0);
}

export function scoreDungeonPotionMatch(
  dungeonId: string,
  selectedPots: BaseStatPot[],
  greaterOnly: boolean,
): number {
  if (selectedPots.length === 0) {
    return 0;
  }

  const { drops } = getDungeonBossPotions(dungeonId);
  if (drops.length === 0) {
    return 0;
  }

  let total = 0;
  const uniqueSelected = new Set<BaseStatPot>(selectedPots);

  for (const stat of uniqueSelected) {
    let bestForStat = 0;
    for (const drop of drops) {
      if (getBaseStatPot(drop.code) !== stat) continue;
      if (greaterOnly && !isGreaterStatPot(drop.code)) continue;
      const dropScore = scoreSingleDrop(drop);
      if (dropScore > bestForStat) {
        bestForStat = dropScore;
      }
    }
    total += bestForStat;
  }

  if (total === 0) {
    return 0;
  }

  const distinctBaseStats = new Set<BaseStatPot>();
  for (const drop of drops) {
    const base = getBaseStatPot(drop.code);
    if (base) {
      distinctBaseStats.add(base);
    }
  }

  if (distinctBaseStats.size <= 2) {
    total += 12;
  } else if (distinctBaseStats.size <= 3) {
    total += 6;
  }

  return total;
}
