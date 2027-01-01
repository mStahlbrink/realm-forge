import type { StatPotCode } from './statPotions';

export type BiomeTier = 'Starter' | 'Adept' | 'Veteran';
export type SpawnTier = BiomeTier | 'Chain / Sub-Dungeon' | 'Realm-Wide' | 'Event / Key';
export type DungeonCategory =
  | 'Starter'
  | 'Adept'
  | 'Veteran'
  | 'Exaltation'
  | 'Oryx & Court'
  | 'Alien & Neo'
  | 'Event & Special';

export interface RealmBiome {
  id: string;
  name: string;
  tier: BiomeTier;
  accent: string;
  summary: string;
}

export interface DungeonSpawn {
  biome: string;
  biomeTier: SpawnTier;
  enemies: string[];
}

export interface DungeonEntry {
  id: string;
  name: string;
  sprite: string;
  difficulty: number | null;
  category: DungeonCategory;
  exaltStats?: string[];
  statPots?: StatPotCode[];
  spawns: DungeonSpawn[];
  farmingTip?: string;
  lootFinderQuery: string;
}

export const REALM_BIOMES: RealmBiome[] = [
  // Starter Biomes (9)
  {
    id: 'beach',
    name: 'Beach',
    tier: 'Starter',
    accent: 'amber',
    summary:
      'Level 1 spawn shoreline packed with pirates and beach jellies. Home to Pirate Cave portals and occasional Sandsman King Forest Maze drops.',
  },
  {
    id: 'low-forest',
    name: 'Low Forest',
    tier: 'Starter',
    accent: 'emerald',
    summary:
      'Gentle early-level woodland ideal for quick XP and Forest Maze portals from Forest Nymphs, Hobbit Mages, and Elf Wizards.',
  },
  {
    id: 'undead-forest',
    name: 'Undead Forest',
    tier: 'Starter',
    accent: 'teal',
    summary:
      'Low-tier graveyard woods populated by goblins and skeletons; drops early Pirate Cave and Forest Maze portals while leveling.',
  },
  {
    id: 'nature-ruins',
    name: 'Nature Ruins',
    tier: 'Starter',
    accent: 'lime',
    summary:
      'Overgrown starter ruins with Great Coil Snakes (Forbidden Jungle), Ent Ancients (Magic Woods), and Spider Den / Forest Maze spawns.',
  },
  {
    id: 'mid-plains',
    name: 'Mid Plains',
    tier: 'Starter',
    accent: 'lime',
    summary:
      'Mid-level grasslands where Wasp Queens drop The Hive and Orc Kings / Swarms reliably open Spider Den portals.',
  },
  {
    id: 'mid-desert',
    name: 'Mid Desert',
    tier: 'Starter',
    accent: 'amber',
    summary:
      'Sun-scorched dunes for mid-level XP and fast Spider Den portals from Desert Werewolves.',
  },
  {
    id: 'high-plains',
    name: 'High Plains',
    tier: 'Starter',
    accent: 'emerald',
    summary:
      'Upper starter highlands featuring Undead Dwarf Gods for safe early Snake Pit (SPD pot) portal farming.',
  },
  {
    id: 'high-forest',
    name: 'High Forest',
    tier: 'Starter',
    accent: 'teal',
    summary:
      'Dense upper woodlands offering safe Level 15–20 farming for both Snake Pit and Ancient Ruins portals.',
  },
  {
    id: 'high-desert',
    name: 'High Desert',
    tier: 'Starter',
    accent: 'orange',
    summary:
      'Harsh upper sands ruled by Minotaurs and Flayer Gods — the cleanest Starter biome for farming Ancient Ruins.',
  },

  // Adept Biomes (7)
  {
    id: 'abandoned-city',
    name: 'Abandoned City',
    tier: 'Adept',
    accent: 'amber',
    summary:
      'Classic Godlands-style urban hub hosting 17 dungeon portals — from Snake Pit, Mad Lab, and Abyss to Candyland, The Machine, Tomb, LoD, and The Keyper.',
  },
  {
    id: 'sprite-forest',
    name: 'Sprite Forest',
    tier: 'Adept',
    accent: 'cyan',
    summary:
      'Luminous sprite grove for nonstop Sprite World (DEX) and Magic Woods farming, plus Mad Lab, Toxic Sewers, Encore, and The Third Dimension.',
  },
  {
    id: 'coral-reefs',
    name: 'Coral Reefs',
    tier: 'Adept',
    accent: 'sky',
    summary:
      'Coastal reef biome home to Hermit God (Ocean Trench), Cnidarian Reef portals, Toxic Sewers, Cave of a Thousand Treasures, and Beach Bum.',
  },
  {
    id: 'shipwreck-cove',
    name: 'Shipwreck Cove',
    tier: 'Adept',
    accent: 'indigo',
    summary:
      'Haunted nautical graveyard featuring Ghost Ship (Davy Jones’ Locker), Bilgewater’s Galleon (Deadwater Docks), Eye of the Storm (Ice Citadel), and Beer God.',
  },
  {
    id: 'dead-church',
    name: 'Dead Church',
    tier: 'Adept',
    accent: 'purple',
    summary:
      'Essential Adept progression zone: 8-minute Lantern Holder (Haunted Cemetery), Death Knight (Heroic UDL), Cursed Library, Manor, UDL, and The Lich King.',
  },
  {
    id: 'haunted-hallows',
    name: 'Haunted Hallows',
    tier: 'Adept',
    accent: 'purple',
    summary:
      'Spooky autumn forest packed with Headless Horseman (Haunted Cemetery), UDL, Mad Lab, Woodland Labyrinth, Mountain Temple, and High Tech Terror.',
  },
  {
    id: 'risen-hell',
    name: 'Risen Hell',
    tier: 'Adept',
    accent: 'red',
    summary:
      'Volcanic demon wastes ideal for Abyss of Demons, Infernal Abyss of Demons (Infernal Ironsmith), Toxic Sewers, Parasite Chambers, and Lair of Shaitan.',
  },

  // Veteran Biomes (5)
  {
    id: 'carboniferous',
    name: 'Carboniferous',
    tier: 'Veteran',
    accent: 'emerald',
    summary:
      'Prehistoric swamp jungle housing Behemoth’s Egg (The Shatters), Fungal Cavern, Moonlight Village, Sulfurous Wetlands, Secluded Thicket, and Crawling Depths.',
  },
  {
    id: 'floral-escape',
    name: 'Floral Escape',
    tier: 'Veteran',
    accent: 'rose',
    summary:
      'Premier Veteran exalt farm: 8-minute Alluring Blossom (Moonlight Village), Killer Bee Nest (Nest / Plagued Nest), Kogbold Expedition Engine, and Infernal Abyss.',
  },
  {
    id: 'runic-tundra',
    name: 'Runic Tundra',
    tier: 'Veteran',
    accent: 'sky',
    summary:
      'Frozen Veteran powerhouse featuring Ice Citadel (SPD exalt), Kogbold / Adv. Kogbold (VIT), Fungal Cavern (WIS), Lost Sentry (Lost Halls), and Heroic UDL.',
  },
  {
    id: 'sanguine-forest',
    name: 'Sanguine Forest',
    tier: 'Veteran',
    accent: 'red',
    summary:
      'Blood-drenched endgame forest hosting Lost Halls (Bloodroot Heart / Lost Sentry), The Shatters (Avatar), Spectral Penitentiary (Skeletal Centipede), and Parasite Chambers.',
  },
  {
    id: 'deep-sea-abyss',
    name: 'Deep Sea Abyss',
    tier: 'Veteran',
    accent: 'indigo',
    summary:
      'Crushing ocean trench biome with Adult Baneserpent (Fungal Cavern), Ocean Trench, Deadwater Docks, High Tech Terror, The Third Dimension, and Davy Jones’ Locker.',
  },
];

export const ALL_DUNGEONS: DungeonEntry[] = [
  // =========================================================================
  // STARTER DUNGEONS (10)
  // =========================================================================
  {
    id: 'pirate-cave',
    name: 'Pirate Cave',
    sprite: 'sprites/dungeons/pirate-cave.png',
    difficulty: 1,
    category: 'Starter',
    statPots: [],
    spawns: [
      {
        biome: 'Beach',
        biomeTier: 'Starter',
        enemies: [
          'Pirate',
          'Piratess',
          'Little Green Jelly',
          'Little Blue Jelly',
          'Little Pink Jelly',
          'Giant Crab',
          'Bandit Leader & Beach pirates',
        ],
      },
      {
        biome: 'Undead Forest',
        biomeTier: 'Starter',
        enemies: ['Goblin Warrior'],
      },
    ],
    farmingTip:
      'Run along the Beach at Level 1–5 for instant portals, early T3–T5 starter gear, and Pirate Rum.',
    lootFinderQuery: 'Pirate Cave',
  },
  {
    id: 'forest-maze',
    name: 'Forest Maze',
    sprite: 'sprites/dungeons/forest-maze.png',
    difficulty: 1,
    category: 'Starter',
    statPots: [],
    spawns: [
      {
        biome: 'Low Forest',
        biomeTier: 'Starter',
        enemies: ['Forest Nymph', 'Elf Wizard', 'Hobbit Mage', 'Enraged Bunny'],
      },
      {
        biome: 'Undead Forest',
        biomeTier: 'Starter',
        enemies: ['Goblin Mage', 'Undead Hobbit Mage', 'Skeleton'],
      },
      {
        biome: 'Beach',
        biomeTier: 'Starter',
        enemies: ['Sandsman King'],
      },
      {
        biome: 'Nature Ruins',
        biomeTier: 'Starter',
        enemies: ['Dwarf King', 'Drake Baby'],
      },
    ],
    farmingTip:
      'Fast early-level dungeon in Low Forest for low-tier upgrades and quick starter pet food.',
    lootFinderQuery: 'Forest Maze',
  },
  {
    id: 'spider-den',
    name: 'Spider Den',
    sprite: 'sprites/dungeons/spider-den.png',
    difficulty: 1.5,
    category: 'Starter',
    statPots: [],
    spawns: [
      {
        biome: 'Mid Plains',
        biomeTier: 'Starter',
        enemies: ['Orc King', 'Shambling Sludge', 'Swarm'],
      },
      {
        biome: 'Nature Ruins',
        biomeTier: 'Starter',
        enemies: ['Werelion', 'Big Ladybug'],
      },
      {
        biome: 'Mid Desert',
        biomeTier: 'Starter',
        enemies: ['Desert Werewolf'],
      },
    ],
    farmingTip:
      'Stock up on Healing Ichors (+150 HP consumables) and farm Poison Fang Dagger / Spider’s Eye Ring on fresh seasonal characters.',
    lootFinderQuery: 'Spider Den',
  },
  {
    id: 'forbidden-jungle',
    name: 'Forbidden Jungle',
    sprite: 'sprites/dungeons/forbidden-jungle.png',
    difficulty: 1.5,
    category: 'Starter',
    statPots: [],
    spawns: [
      {
        biome: 'Nature Ruins',
        biomeTier: 'Starter',
        enemies: ['Great Coil Snake'],
      },
    ],
    farmingTip:
      'Great Coil Snakes in Nature Ruins drop guaranteed portals; strong early UT staff, robe, orb, and ring set for fresh casters.',
    lootFinderQuery: 'Forbidden Jungle',
  },
  {
    id: 'the-hive',
    name: 'The Hive',
    sprite: 'sprites/dungeons/the-hive.png',
    difficulty: 2,
    category: 'Starter',
    statPots: ['DEX'],
    spawns: [
      {
        biome: 'Mid Plains',
        biomeTier: 'Starter',
        enemies: ['Wasp Queen', 'Warrior Bee'],
      },
    ],
    farmingTip:
      'Hunt Wasp Queens in Mid Plains for an easy early Orb of Sweet Demise, Honey Scepter, or quick Green Dust.',
    lootFinderQuery: 'The Hive',
  },
  {
    id: 'snake-pit',
    name: 'Snake Pit',
    sprite: 'sprites/dungeons/snake-pit.gif',
    difficulty: 2.5,
    category: 'Starter',
    statPots: ['SPD'],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Insurgent Rebel Commander', 'Medusa'],
      },
      {
        biome: 'High Forest',
        biomeTier: 'Starter',
        enemies: ['Lizard God', 'Ogre King'],
      },
      {
        biome: 'High Plains',
        biomeTier: 'Starter',
        enemies: ['Undead Dwarf God'],
      },
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Zombie Cleric'],
      },
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Werewolf Berserker'],
      },
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Flying Seahorse'],
      },
    ],
    farmingTip:
      'Primary SPD maxing farm — always check side rooms for Treasure Rooms (extra SPD + Snakeskin gear + Snake Charmer Pungi).',
    lootFinderQuery: 'Snake Pit',
  },
  {
    id: 'sprite-world',
    name: 'Sprite World',
    sprite: 'sprites/dungeons/sprite-world.png',
    difficulty: 2.5,
    category: 'Starter',
    statPots: ['DEX', 'DEF'],
    spawns: [
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Celestial Sprite', 'Cosmic Sprite', 'Sprite Beast', 'Sprite Child'],
      },
    ],
    farmingTip:
      'Fastest DEX maxing farm in the game; Sprite Forest spawns portals nonstop. Must-farm for Planewalker Cloak and EP Staff.',
    lootFinderQuery: 'Sprite World',
  },
  {
    id: 'cave-of-a-thousand-treasures',
    name: 'Cave of a Thousand Treasures',
    sprite: 'sprites/dungeons/cave-of-a-thousand-treasures.png',
    difficulty: 2.5,
    category: 'Starter',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Sunken Soul'],
      },
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Silvery Narwhal'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Djinn'],
      },
    ],
    farmingTip:
      'Rare bonus treasure dungeon from Djinn / Silvery Narwhal / Sunken Soul — great quick burst of rainbow stat potions and forge fodder.',
    lootFinderQuery: 'Cave of a Thousand Treasures',
  },
  {
    id: 'ancient-ruins',
    name: 'Ancient Ruins',
    sprite: 'sprites/dungeons/ancient-ruins.png',
    difficulty: 3,
    category: 'Starter',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'High Forest',
        biomeTier: 'Starter',
        enemies: ['Dark Elf Queen', 'Hunter Centaur'],
      },
      {
        biome: 'High Desert',
        biomeTier: 'Starter',
        enemies: ['Minotaur', 'Flayer God'],
      },
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Ghastly Nun'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Drowned Sailor'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Sword in the Stone', 'Nameless Gladiator'],
      },
    ],
    farmingTip:
      'Top early-game PPE dungeon: drops all 6 rainbow pots, multiple T-rooms, and the Archer ST / Crystal Cavern-adjacent utility UTs.',
    lootFinderQuery: 'Ancient Ruins',
  },
  {
    id: 'magic-woods',
    name: 'Magic Woods',
    sprite: 'sprites/dungeons/magic-woods.png',
    difficulty: 3,
    category: 'Starter',
    statPots: ['SPD', 'DEX'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Pumpkin Brute'],
      },
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Evergreen Sprite'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Ocean Spirit'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Ent God'],
      },
      {
        biome: 'Nature Ruins',
        biomeTier: 'Starter',
        enemies: ['Ent Ancient'],
      },
    ],
    farmingTip:
      'Dual SPD + DEX farm; crucial for farming or Fairy-Ring-forging a Divine 4-slot Spirit Staff to upgrade into Divine Vigor with Kitsune Umi’s Soul Fire!',
    lootFinderQuery: 'Magic Woods',
  },

  // =========================================================================
  // ADEPT DUNGEONS (12)
  // =========================================================================
  {
    id: 'candyland-hunting-grounds',
    name: 'Candyland Hunting Grounds',
    sprite: 'sprites/dungeons/candyland-hunting-grounds.png',
    difficulty: 3.5,
    category: 'Adept',
    statPots: ['ATT', 'DEF', 'WIS'],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Candy Gnome'],
      },
    ],
    farmingTip:
      'Endless boss-chain dungeon dropped by Candy Gnomes in Abandoned City — great for Pixie-Enchanted Sword, Candy-Coated Armor, and Seal of the Enchanted Forest.',
    lootFinderQuery: 'Candyland',
  },
  {
    id: 'undead-lair',
    name: 'Undead Lair',
    sprite: 'sprites/dungeons/undead-lair.gif',
    difficulty: 3.5,
    category: 'Adept',
    statPots: ['WIS'],
    spawns: [
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Skeleton Worshipper'],
      },
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Skeleton of the Damned', 'Ghost God', 'Flesh Golem'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Undead Pirate'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Burning Bones'],
      },
    ],
    farmingTip:
      'Fastest WIS maxing farm and home to Doom Bow (which upgrades into Clockwork Repeater with a Kogbold Enhancement Core).',
    lootFinderQuery: 'Undead Lair',
  },
  {
    id: 'puppet-masters-theatre',
    name: "Puppet Master's Theatre",
    sprite: 'sprites/dungeons/puppet-master-s-theatre.png',
    difficulty: 4,
    category: 'Adept',
    statPots: ['ATT'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Wraith', 'Sinister Scarecrow'],
      },
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Corrupt Sprite'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Sea Hag'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Unsung Jester'],
      },
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Leviathan'],
      },
    ],
    farmingTip:
      'Reliable ATT pot farm with frequent Treasure Rooms; drops Harlequin Armor and Prism of Dancing Swords.',
    lootFinderQuery: 'Puppet Theatre',
  },
  {
    id: 'toxic-sewers',
    name: 'Toxic Sewers',
    sprite: 'sprites/dungeons/toxic-sewers.png',
    difficulty: 4,
    category: 'Adept',
    statPots: ['DEF'],
    spawns: [
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Noxious Sprite'],
      },
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Smelly Octopus'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Brimstone Wyvern', 'Eternal Tormentor'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Slime God'],
      },
    ],
    farmingTip:
      'Primary early DEF maxing dungeon; drops Void Blade (Kogbold-upgradeable to Socket Blade) and Murky Toxin for Assassin.',
    lootFinderQuery: 'Toxic Sewers',
  },
  {
    id: 'cursed-library',
    name: 'Cursed Library',
    sprite: 'sprites/dungeons/cursed-library.gif',
    difficulty: 4,
    category: 'Adept',
    statPots: ['WIS', 'VIT', 'ATT'],
    spawns: [
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Revenant', 'Shady Sect Leader'],
      },
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Creepy Beholder'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Harrowed Fiend'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Beholder'],
      },
    ],
    farmingTip:
      'Double boss (Archivist = WIS, Avalon = VIT); drops Corruption Cutter, Scholar’s Seal, and Tome of Pain.',
    lootFinderQuery: 'Cursed Library',
  },
  {
    id: 'mad-lab',
    name: 'Mad Lab',
    sprite: 'sprites/dungeons/mad-lab.gif',
    difficulty: 4,
    category: 'Adept',
    statPots: ['WIS', 'DEF', 'ATT'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Banshee'],
      },
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Hazardous Sprite', 'Artificial Sprite God'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Flying Brain'],
      },
    ],
    farmingTip:
      'Always clear the coils for 2nd boss (Horrific Creation = DEF + extra white rolls)! Must-farm for Robe of the Mad Scientist, Scepter of Fulmination, and Conducting Wand.',
    lootFinderQuery: 'Mad Lab',
  },
  {
    id: 'abyss-of-demons',
    name: 'Abyss of Demons',
    sprite: 'sprites/dungeons/abyss-of-demons.gif',
    difficulty: 4,
    category: 'Adept',
    statPots: ['VIT', 'DEF'],
    spawns: [
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Blazing Sprite'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Risen Hellhound', 'Red Demon'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['White Demon', 'Vagabond Satyr'],
      },
    ],
    farmingTip:
      'Core VIT + DEF farm in Risen Hell; bring a piercing Flail swapout to melt rooms safely and hunt Demon Blade + Treasure Rooms.',
    lootFinderQuery: 'Abyss of Demons',
  },
  {
    id: 'manor-of-the-immortals',
    name: 'Manor of the Immortals',
    sprite: 'sprites/dungeons/manor-of-the-immortals.png',
    difficulty: 4,
    category: 'Adept',
    statPots: ['ATT'],
    spawns: [
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Flying Vampire', 'Kage Kami'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Cerberus'],
      },
    ],
    farmingTip:
      'Clear bookshelves for hidden coffins (extra ATT + Holy Water); drops Tome of Purification, St. Abraham’s Wand, and Bone Dagger.',
    lootFinderQuery: 'Manor of the Immortals',
  },
  {
    id: 'haunted-cemetery',
    name: 'Haunted Cemetery',
    sprite: 'sprites/dungeons/haunted-cemetery.gif',
    difficulty: 4.5,
    category: 'Adept',
    statPots: ['SPD', 'DEF', 'ATT', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Headless Horseman'],
      },
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Lantern Holder'],
      },
    ],
    farmingTip:
      'Target farm the 8-minute Lantern Holder cycle in Dead Church (or Headless Horseman in Haunted Hallows). Mandatory 2026 farm for high-slot/Divine Amulet of Dispersion, Soul’s Guidance, and Resurrected Warrior’s Armor before Vial of Soul Extract Forge inheritance!',
    lootFinderQuery: 'Haunted Cemetery',
  },
  {
    id: 'the-machine',
    name: 'The Machine',
    sprite: 'sprites/dungeons/the-machine.png',
    difficulty: 4.5,
    category: 'Adept',
    statPots: [],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Rock Construct', 'Steel Construct', 'Wood Construct'],
      },
    ],
    farmingTip:
      'Drops from Construct trios in Abandoned City; primarily a fun vanity/meme white dungeon with quick boss waves.',
    lootFinderQuery: 'The Machine',
  },
  {
    id: 'davy-jones-locker',
    name: "Davy Jones' Locker",
    sprite: 'sprites/dungeons/davy-jones-locker.png',
    difficulty: 5,
    category: 'Adept',
    statPots: ['WIS', 'ATT', 'MANA'],
    spawns: [
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Abyssal Hydra'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Ghost Ship'],
      },
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Well of Souls'],
      },
    ],
    farmingTip:
      'Farm Ghost Ship in Shipwreck Cove or Well of Souls in Dead Church. Drops high-slot Spirit Dagger (upgrades into Mischief with Kitsune Umi’s Concentrated Soul Fire) and Spectral Cloth Armor.',
    lootFinderQuery: 'Davy Jones',
  },
  {
    id: 'ocean-trench',
    name: 'Ocean Trench',
    sprite: 'sprites/dungeons/ocean-trench.png',
    difficulty: 5,
    category: 'Adept',
    statPots: ['MANA'],
    spawns: [
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Hermit God'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Sea Dragon', 'Abyssal Squid'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Ice Giant'],
      },
    ],
    farmingTip:
      'Fast MANA maxing farm from Hermit God (Coral Reefs) or Deep Sea Abyss mobs. Watch oxygen vents and type "He lives and reigns and conquers the world" on Dying Thessal for bonus Coral Gifts.',
    lootFinderQuery: 'Ocean Trench',
  },

  // =========================================================================
  // VETERAN DUNGEONS (12)
  // =========================================================================
  {
    id: 'the-crawling-depths',
    name: 'The Crawling Depths',
    sprite: 'sprites/dungeons/the-crawling-depths.gif',
    difficulty: 5.5,
    category: 'Veteran',
    statPots: ['GDEF', 'GWIS', 'MANA', 'LIFE', 'DEF', 'WIS', 'SPD', 'VIT'],
    spawns: [
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Blood Hound'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Spore Spreader'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Sting Spider', 'Critter Brood'],
      },
    ],
    farmingTip:
      'Speedy MANA/GMANA farm across Veteran biomes; drops Doku No Ken, Arachnid Garland, and Red Dust.',
    lootFinderQuery: 'Crawling Depths',
  },
  {
    id: 'woodland-labyrinth',
    name: 'Woodland Labyrinth',
    sprite: 'sprites/dungeons/woodland-labyrinth.gif',
    difficulty: 5.5,
    category: 'Veteran',
    statPots: ['GVIT', 'GATT', 'LIFE', 'MANA'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Possessed Pumpkin'],
      },
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Bloodroot Treant'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Man-Eating Flytrap'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Great Owl'],
      },
    ],
    farmingTip:
      'Fast GVIT + ATT farm; clear the green troom walls for bonus loot and hunt Leaf Bow + Wakizashi of Eastern Winds.',
    lootFinderQuery: 'Woodland Labyrinth',
  },
  {
    id: 'deadwater-docks',
    name: 'Deadwater Docks',
    sprite: 'sprites/dungeons/deadwater-docks.gif',
    difficulty: 5.5,
    category: 'Veteran',
    statPots: ['GSPD', 'GDEX', 'LIFE', 'MANA', 'SPD', 'DEX'],
    spawns: [
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Snow Wolf'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Corsair Crab', 'Sunken Treasure'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ["Bilgewater's Galleon", 'Crab Sovereign'],
      },
    ],
    farmingTip:
      'Excellent GSPD + GDEX + Red Dust farm; hunt Bilgewater’s Galleon in Shipwreck Cove for both DDocks portals and Ogmur rolls, and clear Calamity Crab for bonus loot.',
    lootFinderQuery: 'Deadwater Docks',
  },
  {
    id: 'parasite-chambers',
    name: 'Parasite Chambers',
    sprite: 'sprites/dungeons/parasite-chambers.gif',
    difficulty: 5.5,
    category: 'Veteran',
    statPots: ['MANA'],
    spawns: [
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Blood Ooze', 'Scout Colony'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Abyssal Kraken'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Cold Soul'],
      },
    ],
    farmingTip:
      'Top mid-late UT farm: Scepter of Devastation (Sorcerer BiS), Recurring Terror Spell (Wizard), Tome of Pain/Hivemind-adjacent sustain, and Garment of the Beast.',
    lootFinderQuery: 'Parasite Chambers',
  },
  {
    id: 'the-tavern',
    name: 'The Tavern',
    sprite: 'sprites/dungeons/the-tavern.png',
    difficulty: 5.5,
    category: 'Veteran',
    statPots: ['GVIT', 'VIT', 'MANA'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Sigma Werewolf'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Beer God'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Beer God'],
      },
    ],
    farmingTip:
      'Multi-boss bar crawl dropped by Beer God (Shipwreck Cove / Runic Tundra) and Sigma Werewolf (Haunted Hallows); drops Greater rainbow pots and Tavern UTs.',
    lootFinderQuery: 'The Tavern',
  },
  {
    id: 'heroic-undead-lair',
    name: 'Heroic Undead Lair',
    sprite: 'sprites/dungeons/heroic-undead-lair.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['GWIS', 'WIS'],
    spawns: [
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['Death Knight'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Snow Troll'],
      },
    ],
    farmingTip:
      'Target farm Death Knight in Dead Church or Snow Troll in Runic Tundra for Greater WIS, Red Dust, and elevated-rarity UDL white drops.',
    lootFinderQuery: 'Heroic Undead Lair',
  },
  {
    id: 'infernal-abyss-of-demons',
    name: 'Infernal Abyss of Demons',
    sprite: 'sprites/dungeons/infernal-abyss-of-demons.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['GVIT', 'GDEF'],
    spawns: [
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Sunflower Sentinel'],
      },
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Infernal Ironsmith'],
      },
    ],
    farmingTip:
      'Farm Infernal Ironsmith (Risen Hell) or Sunflower Sentinel (Floral Escape). Healing is reduced by 50% inside — bring high DEF or range for Greater VIT/DEF and Awakened Demon Blade rolls.',
    lootFinderQuery: 'Infernal Abyss of Demons',
  },
  {
    id: 'sulfurous-wetlands',
    name: 'Sulfurous Wetlands',
    sprite: 'sprites/dungeons/sulfurous-wetlands.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: [
      'GATT',
      'GDEF',
      'GSPD',
      'GDEX',
      'GVIT',
      'GWIS',
      'ATT',
      'DEF',
      'SPD',
      'DEX',
      'VIT',
      'WIS',
      'MANA',
    ],
    spawns: [
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Bulbous Perforator'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Green Fingers', 'Elder Ent Ancient'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Grand Dragonfly'],
      },
    ],
    farmingTip:
      'Great non-exalt LIFE & GVIT farm with accessible bosses; drops high-value Toxic/Swamp UTs including Swarming Huntress & Poison/Mace swapouts.',
    lootFinderQuery: 'Sulfurous Wetlands',
  },
  {
    id: 'mountain-temple',
    name: 'Mountain Temple',
    sprite: 'sprites/dungeons/mountain-temple.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['GDEF', 'ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS', 'LIFE'],
    spawns: [
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Skull Knight'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Jade Statue', 'Garnet Statue'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Vegetarian Tiger'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Runic Golem'],
      },
    ],
    farmingTip:
      'Key Wand/Katana checkpoint: drops Wand of the Fallen, Kageboshi, and Orb of Aether; Jade & Garnet Statues in Abandoned City guarantee a portal.',
    lootFinderQuery: 'Mountain Temple',
  },
  {
    id: 'lair-of-draconis',
    name: 'Lair of Draconis',
    sprite: 'sprites/dungeons/lair-of-draconis.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS', 'GMANA'],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Rock Dragon'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Snapdragon'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Hunter Dragonfly'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Frost Dragon'],
      },
    ],
    farmingTip:
      'Five bosses (including Ivory Wyvern for LIFE + Leaf Dragon Hide / Fire Dragon Battle Armor / Celestial Blade); call Black first for quickest safe clear.',
    lootFinderQuery: 'Lair of Draconis',
  },
  {
    id: 'tomb-of-the-ancients',
    name: 'Tomb of the Ancients',
    sprite: 'sprites/dungeons/tomb-of-the-ancients.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['LIFE', 'GATT', 'GDEF', 'GSPD', 'ATT', 'DEF', 'SPD'],
    spawns: [
      {
        biome: 'Dead Church',
        biomeTier: 'Adept',
        enemies: ['The Lich King'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Legion General', 'Grand Sphinx'],
      },
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Ghoul'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Animate Sigillaria'],
      },
    ],
    farmingTip:
      'Classic 3-LIFE boss fight (Bes → Nut → Geb); drops Ring of the Pyramid, Ring of the Nile, and Tome of Holy Protection (Prot).',
    lootFinderQuery: 'Tomb of the Ancients',
  },
  {
    id: 'the-third-dimension',
    name: 'The Third Dimension',
    sprite: 'sprites/dungeons/the-third-dimension.png',
    difficulty: 6,
    category: 'Veteran',
    statPots: ['GATT', 'GWIS', 'LIFE', 'MANA', 'DEF', 'VIT', 'ATT', 'SPD', 'DEX', 'WIS'],
    spawns: [
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Astral Rift', 'Cube God', 'Towering Perfection'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Tundra Tribe Leader', 'Assembled Giant'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Abyssal Siren'],
      },
    ],
    farmingTip:
      'Farm Cube God / Astral Rift in Sprite Forest; drops Cloak of Cubic Enigma, Seal of Cubic Conundra, and Cubic Frame.',
    lootFinderQuery: 'Third Dimension',
  },

  // =========================================================================
  // EXALTATION DUNGEONS (15)
  // =========================================================================
  {
    id: 'ice-citadel',
    name: 'Ice Citadel',
    sprite: 'sprites/dungeons/ice-citadel.png',
    difficulty: 5,
    category: 'Exaltation',
    exaltStats: ['SPD'],
    statPots: ['GSPD', 'GMANA', 'GDEF', 'GWIS', 'LIFE'],
    spawns: [
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Lord of the Lost Lands', 'Monstrous Grizzly', 'Snow Yeti'],
      },
      {
        biome: 'Shipwreck Cove',
        biomeTier: 'Adept',
        enemies: ['Eye of the Storm'],
      },
    ],
    farmingTip:
      'Easiest entry SPD Exaltation in 2026! Target farm Monstrous Grizzly, Snow Yeti, and Lord of the Lost Lands in Runic Tundra; bring piercing swapouts (Flail/Spellblade) for finale waves and farm Esben’s Shamanic Skull & Staff of Esben.',
    lootFinderQuery: 'Ice Citadel',
  },
  {
    id: 'the-nest',
    name: 'The Nest',
    sprite: 'sprites/dungeons/the-nest.png',
    difficulty: 7,
    category: 'Exaltation',
    exaltStats: ['DEX'],
    statPots: ['GDEX', 'GLIFE', 'LIFE', 'DEF'],
    spawns: [
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Corrupted Bramblethorn', 'Killer Bee Nest'],
      },
    ],
    farmingTip:
      'Fastest entry DEX Exaltation — farm Killer Bee Nest & Corrupted Bramblethorn in Floral Escape. Drops Queen’s Stinger, Beekeeper’s Flamethrower, and Honeyed Mace.',
    lootFinderQuery: 'The Nest',
  },
  {
    id: 'cultist-hideout',
    name: 'Cultist Hideout',
    sprite: 'sprites/dungeons/cultist-hideout.png',
    difficulty: 7.5,
    category: 'Exaltation',
    exaltStats: ['SPD'],
    statPots: ['LIFE', 'MANA'],
    spawns: [
      {
        biome: 'Lost Halls',
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Agonized Titan'],
      },
    ],
    farmingTip:
      'Chains from inside Lost Halls (ignite all 5 flames and defeat Agonized Titan). Super safe SPD Exaltation that also drops Vial of Pure Darkness (to unlock The Void), Ritual Robe, Skull of Corrupted Souls, and Staff of Unholy Sacrifice.',
    lootFinderQuery: 'Cultist Hideout',
  },
  {
    id: 'fungal-cavern',
    name: 'Fungal Cavern',
    sprite: 'sprites/dungeons/fungal-cavern.png',
    difficulty: 7.5,
    category: 'Exaltation',
    exaltStats: ['WIS'],
    statPots: ['LIFE', 'GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Ancient Kaiju', 'Crystal Worm Father'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Sentient Monolith', 'Crystal Worm Father'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Adult Baneserpent'],
      },
    ],
    farmingTip:
      'Always chain Fungal → Crystal Cavern for 2x WIS Exaltations per run. Drops Fungal Breastplate, Tome of the Mushroom Tribes, and Cave Dweller Trap.',
    lootFinderQuery: 'Fungal Cavern',
  },
  {
    id: 'crystal-cavern',
    name: 'Crystal Cavern',
    sprite: 'sprites/dungeons/crystal-cavern.png',
    difficulty: 7.5,
    category: 'Exaltation',
    exaltStats: ['WIS'],
    statPots: ['LIFE', 'GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Fungal Cavern',
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Crystal Worm Mother'],
      },
    ],
    farmingTip:
      'Chains directly after defeating Crystal Worm Mother in Fungal Cavern. Grants WIS Exalt (changed from VIT → WIS when Kogbold took VIT) and drops Crystal Shield, Crystalline Sigil, and Cloak of Refraction.',
    lootFinderQuery: 'Crystal Cavern',
  },
  {
    id: 'spectral-penitentiary',
    name: 'Spectral Penitentiary',
    sprite: 'sprites/dungeons/spectral-penitentiary.png',
    difficulty: 8,
    category: 'Exaltation',
    exaltStats: ['ATT'],
    statPots: [
      'GDEF',
      'GMANA',
      'GATT',
      'GSPD',
      'GVIT',
      'GWIS',
      'ATT',
      'SPD',
      'VIT',
      'WIS',
      'MANA',
    ],
    spawns: [
      {
        biome: 'Any Veteran Biome',
        biomeTier: 'Veteran',
        enemies: ['Spectral Jailer (roams all 5 Veteran Biomes)'],
      },
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Skeletal Centipede'],
      },
    ],
    farmingTip:
      'Fastest ATT Exaltation in 2026! Spectral Jailer roams all 5 Veteran biomes (plus Skeletal Centipede in Sanguine Forest). Activate Hard Mode for a 50% chance at DOUBLE ATT Exalt, and farm Vials of Soul Extract to Forge-upgrade Divine Haunted Cemetery gear!',
    lootFinderQuery: 'Spectral Penitentiary',
  },
  {
    id: 'kogbold-steamworks',
    name: 'Kogbold Steamworks',
    sprite: 'sprites/dungeons/kogbold-steamworks.png',
    difficulty: 8,
    category: 'Exaltation',
    exaltStats: ['VIT'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Aerial Warship', 'Kogbold Expedition Engine'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Kogbold Expedition Engine'],
      },
    ],
    farmingTip:
      'Primary VIT Exaltation farm (Runic Tundra & Floral Escape). Drops Kogbold Enhancement Cores to upgrade Doom Bow, A.S.S., Void Blade, and Tezcacoatl’s Tail, plus Laser Pointer & Steam Pipe.',
    lootFinderQuery: 'Kogbold Steamworks',
  },
  {
    id: 'lost-halls',
    name: 'Lost Halls',
    sprite: 'sprites/dungeons/lost-halls.png',
    difficulty: 8,
    category: 'Exaltation',
    exaltStats: ['DEF'],
    statPots: ['ATT', 'DEF', 'LIFE', 'MANA', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Bloodroot Heart', 'Ravenous Rot', 'Lost Sentry'],
      },
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Lost Sentry'],
      },
    ],
    farmingTip:
      'Clear Sanguine Forest (Bloodroot Heart / Ravenous Rot / Lost Sentry) for reliable portals. Defeat Marble Colossus for DEF Exalt + Sword of the Colossus & Breastplate of New Life, then pop a Vial to chain straight into The Void (MANA) — or branch to Cultist Hideout (SPD).',
    lootFinderQuery: 'Lost Halls',
  },
  {
    id: 'plagued-nest',
    name: 'Plagued Nest',
    sprite: 'sprites/dungeons/plagued-nest.png',
    difficulty: 8.5,
    category: 'Exaltation',
    exaltStats: ['DEX'],
    statPots: ['GDEX', 'GLIFE', 'LIFE', 'DEF'],
    spawns: [
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Corrupted Bramblethorn', 'Killer Bee Nest'],
      },
    ],
    farmingTip:
      'Upgraded endgame variant of The Nest in Floral Escape — grants DEX Exaltation with heightened Purple Dust, Awakening artifacts, and higher-rarity Nest UT odds.',
    lootFinderQuery: 'Plagued Nest',
  },
  {
    id: 'primordial-cavern',
    name: 'Primordial Cavern',
    sprite: 'sprites/dungeons/primordial-cavern.png',
    difficulty: 8.5,
    category: 'Exaltation',
    exaltStats: ['WIS'],
    statPots: ['LIFE', 'GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Crystal Worm Father / Primordial Cavern Portal (Season 32)'],
      },
      {
        biome: 'Key / Event',
        biomeTier: 'Event / Key',
        enemies: ['Primordial Cavern Key'],
      },
    ],
    farmingTip:
      'Season 32 Advanced Fungal dungeon (standalone — does NOT chain into Crystal Cavern). Grants WIS Exalt (+50% chance for a 2nd bonus WIS Exalt!) and drops Weird Fungus + VIT-focused Awakened Ability Enchantments.',
    lootFinderQuery: 'Primordial Cavern',
  },
  {
    id: 'the-void',
    name: 'The Void',
    sprite: 'sprites/dungeons/the-void.png',
    difficulty: 8.5,
    category: 'Exaltation',
    exaltStats: ['MANA'],
    statPots: ['LIFE', 'MANA'],
    spawns: [
      {
        biome: 'Lost Halls',
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Marble Colossus'],
      },
    ],
    farmingTip:
      'Chains after Marble Colossus in Lost Halls using a Vial of Pure Darkness (from Cultist Hideout). Primary MANA Exaltation farm and source of Bow of the Void, Quiver of the Shadows, Omni, and Armor of Nil.',
    lootFinderQuery: 'The Void',
  },
  {
    id: 'moonlight-village',
    name: 'Moonlight Village',
    sprite: 'sprites/dungeons/moonlight-village.png',
    difficulty: 9,
    category: 'Exaltation',
    exaltStats: ['ATT', 'MANA', 'LIFE'],
    statPots: ['GLIFE', 'GVIT', 'GWIS', 'GATT', 'GDEF', 'GSPD', 'GDEX', 'GMANA'],
    spawns: [
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Ethereal Shrine', 'Colossal Mantis'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Alluring Blossom'],
      },
    ],
    farmingTip:
      'Target farm the ~8-minute Alluring Blossom cycle in Floral Escape (or Carboniferous shrines). Finale dancer sets your Exalt: Miko (Pink) = ATT, Kaguya (Yellow) = MANA, Genji (Blue) = LIFE. Trigger Kitsune Umi for Concentrated Soul Fire (upgrades Divine Spirit Staff → Vigor & Spirit Dagger → Mischief)!',
    lootFinderQuery: 'Moonlight Village',
  },
  {
    id: 'advanced-kogbold-steamworks',
    name: 'Advanced Kogbold Steamworks',
    sprite: 'sprites/dungeons/advanced-kogbold-steamworks.png',
    difficulty: 9,
    category: 'Exaltation',
    exaltStats: ['VIT'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Runic Tundra',
        biomeTier: 'Veteran',
        enemies: ['Aerial Warship', 'Kogbold Expedition Engine'],
      },
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Kogbold Expedition Engine'],
      },
    ],
    farmingTip:
      'High-intensity VIT Exaltation with boosted Kogbold Enhancement Core rates, Purple Dust, and Overclocking engravings — hunt Kogbold Expedition Engine in Runic Tundra or Floral Escape.',
    lootFinderQuery: 'Kogbold',
  },
  {
    id: 'oryxs-sanctuary',
    name: "Oryx's Sanctuary",
    sprite: 'sprites/dungeons/oryx-s-sanctuary.gif',
    difficulty: 9.5,
    category: 'Exaltation',
    exaltStats: ['LIFE'],
    statPots: ['GLIFE', 'GMANA'],
    spawns: [
      {
        biome: 'Wine Cellar',
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Oryx the Mad God 2'],
      },
    ],
    farmingTip:
      'End of the full Realm chain: Oryx’s Castle → Oryx’s Chamber → Wine Cellar (Incantation) → Oryx’s Sanctuary (Sword/Shield/Helmet Runes). Primary LIFE Exaltation, T14 weapons, T15 armors, and premier O3 whites — pairs cleanly with busy-realm Calbrik hunting!',
    lootFinderQuery: 'Oryx Sanctuary',
  },
  {
    id: 'the-shatters',
    name: 'The Shatters',
    sprite: 'sprites/dungeons/the-shatters.png',
    difficulty: 10,
    category: 'Exaltation',
    exaltStats: ['ATT', 'MANA', 'LIFE'],
    statPots: ['GATT', 'GDEF', 'GMANA', 'GWIS', 'GVIT', 'GLIFE'],
    spawns: [
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ["Behemoth's Egg"],
      },
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Avatar of the Forgotten King'],
      },
    ],
    farmingTip:
      'Hunt Avatar of the Forgotten King (Sanguine Forest) or Behemoth’s Egg (Carboniferous). Grants ATT Exalt on Twilight Archmage (2nd boss) and MANA/LIFE on Forgotten King (3rd boss), plus Gemstone, Warmonger, and Forgotten Crown.',
    lootFinderQuery: 'Shatters',
  },

  // =========================================================================
  // ORYX & COURT DUNGEONS (8)
  // =========================================================================
  {
    id: 'oryxs-castle',
    name: "Oryx's Castle",
    sprite: 'sprites/dungeons/oryx-s-castle.png',
    difficulty: 5,
    category: 'Oryx & Court',
    statPots: ['DEF', 'ATT', 'VIT'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Realm Closure (100% Realm Score)'],
      },
    ],
    farmingTip:
      'Triggered automatically when the Realm reaches 100% Realm Score. Stone Guardians drop DEF/ATT + Ancient Stone Sword (Kogbold-upgradeable to Atavistic Soul Sabre) and open Oryx’s Chamber.',
    lootFinderQuery: 'Oryx Castle',
  },
  {
    id: 'oryxs-chamber',
    name: "Oryx's Chamber",
    sprite: 'sprites/dungeons/oryx-s-chamber.png',
    difficulty: 5.5,
    category: 'Oryx & Court',
    statPots: ['ATT', 'DEF'],
    spawns: [
      {
        biome: "Oryx's Castle",
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Stone Guardians'],
      },
    ],
    farmingTip:
      'Opens right after Stone Guardians in Oryx’s Castle. Oryx 1 drops solid T11–T12 progression gear and unlocks the locked Wine Cellar portal.',
    lootFinderQuery: 'Oryx Chamber',
  },
  {
    id: 'wine-cellar',
    name: 'Wine Cellar',
    sprite: 'sprites/dungeons/wine-cellar.png',
    difficulty: 6,
    category: 'Oryx & Court',
    statPots: ['ATT', 'DEF', 'VIT', 'WIS'],
    spawns: [
      {
        biome: "Oryx's Chamber",
        biomeTier: 'Chain / Sub-Dungeon',
        enemies: ['Oryx the Mad God'],
      },
    ],
    farmingTip:
      'Unlocked with a Wine Cellar Incantation after O1. Oryx 2 drops WC tops (T12 weapons, T13 armors, T6 abilities, T5 rings) and leads into Oryx’s Sanctuary with the 3 Runes.',
    lootFinderQuery: 'Wine Cellar',
  },
  {
    id: 'puppet-masters-encore',
    name: "Puppet Master's Encore",
    sprite: 'sprites/dungeons/puppet-master-s-encore.png',
    difficulty: 5.5,
    category: 'Oryx & Court',
    statPots: ['ATT', 'DEF', 'MANA'],
    spawns: [
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Shadow Lurker', 'Organ Harvester'],
      },
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['Daughter of Limon'],
      },
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['Maze Minotaur'],
      },
    ],
    farmingTip:
      'Quick single-room boss rush; drops Thousand Shot Bow and Prism of Dire Instability.',
    lootFinderQuery: 'Puppet Encore',
  },
  {
    id: 'cnidarian-reef',
    name: 'Cnidarian Reef',
    sprite: 'sprites/dungeons/cnidarian-reef.png',
    difficulty: 5.5,
    category: 'Oryx & Court',
    statPots: ['GATT', 'GDEF', 'MANA'],
    spawns: [
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Enchanted Turtle', "World's Oyster", 'Man-eating Barnacle'],
      },
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Hadopelagic Jellyfish'],
      },
    ],
    farmingTip:
      'Fast MANA + WIS farm in Coral Reefs (also via Court of Oryx); must-farm for Cnidaria Rod (premier Sorcerer scepter swapout).',
    lootFinderQuery: 'Cnidarian Reef',
  },
  {
    id: 'lair-of-shaitan',
    name: 'Lair of Shaitan',
    sprite: 'sprites/dungeons/lair-of-shaitan.png',
    difficulty: 6,
    category: 'Oryx & Court',
    statPots: ['ATT', 'LIFE', 'VIT'],
    spawns: [
      {
        biome: 'Risen Hell',
        biomeTier: 'Adept',
        enemies: ['Raging Ifrit'],
      },
      {
        biome: 'Sanguine Forest',
        biomeTier: 'Veteran',
        enemies: ['Ravenous Harpy', 'Stygian Mirror'],
      },
    ],
    farmingTip:
      'Short arena boss fight in Risen Hell / Sanguine Forest; essential Necromancer farm for Skull of Endless Torment and Wakizashi of Crossing Fires (Samurai).',
    lootFinderQuery: 'Shaitan',
  },
  {
    id: 'secluded-thicket',
    name: 'Secluded Thicket',
    sprite: 'sprites/dungeons/secluded-thicket.png',
    difficulty: 6.5,
    category: 'Oryx & Court',
    statPots: ['ATT', 'DEF', 'MANA', 'LIFE'],
    spawns: [
      {
        biome: 'Floral Escape',
        biomeTier: 'Veteran',
        enemies: ['Rhinoceros'],
      },
      {
        biome: 'Carboniferous',
        biomeTier: 'Veteran',
        enemies: ['Scutosaurus'],
      },
    ],
    farmingTip:
      'Three-boss gauntlet dropping MANA & LIFE; key farm for Tezcacoatl’s Tail (Kogbold-upgradeable), Penetrating Blast Spell (Wizard BiS), and Tenne ST leather.',
    lootFinderQuery: 'Secluded Thicket',
  },
  {
    id: 'high-tech-terror',
    name: 'High Tech Terror',
    sprite: 'sprites/dungeons/high-tech-terror.png',
    difficulty: 6.5,
    category: 'Oryx & Court',
    statPots: ['GWIS', 'MANA', 'LIFE'],
    spawns: [
      {
        biome: 'Deep Sea Abyss',
        biomeTier: 'Veteran',
        enemies: ['Hadopelagic Submersible'],
      },
      {
        biome: 'Haunted Hallows',
        biomeTier: 'Adept',
        enemies: ['Artificial Slop'],
      },
    ],
    farmingTip:
      'Single-arena boss fight vs. F.E.R.A.L. — great farm for Enhanced Growth Worm Spell, C.O.N.T.R.O.L., and Cloak of the Mad God-adjacent tech UTs.',
    lootFinderQuery: 'High Tech Terror',
  },

  // =========================================================================
  // ALIEN & NEO WORMHOLES (8)
  // =========================================================================
  {
    id: 'malogia',
    name: 'Malogia',
    sprite: 'sprites/dungeons/malogia.png',
    difficulty: 5,
    category: 'Alien & Neo',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Alien UFO'],
      },
    ],
    farmingTip:
      'Red Alien Wormhole from Realm-Wide Alien UFOs; farm Red Alien Cores, base Protective Matrix armors, and Faster-RoF Alien weapons before progressing to Neo Malogia.',
    lootFinderQuery: 'Malogia',
  },
  {
    id: 'untaris',
    name: 'Untaris',
    sprite: 'sprites/dungeons/untaris.png',
    difficulty: 5,
    category: 'Alien & Neo',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Alien UFO'],
      },
    ],
    farmingTip:
      'Blue Alien Wormhole from Alien UFOs; drops Blue Alien Cores and base Alien gear for Loaded Core / Entropy Reactor crafting.',
    lootFinderQuery: 'Untaris',
  },
  {
    id: 'katalund',
    name: 'Katalund',
    sprite: 'sprites/dungeons/katalund.png',
    difficulty: 5,
    category: 'Alien & Neo',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Alien UFO'],
      },
    ],
    farmingTip:
      'Yellow Alien Wormhole from Alien UFOs; drops Yellow Alien Cores and Bleed-themed base Alien weapons.',
    lootFinderQuery: 'Katalund',
  },
  {
    id: 'forax',
    name: 'Forax',
    sprite: 'sprites/dungeons/forax.png',
    difficulty: 5,
    category: 'Alien & Neo',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Alien UFO'],
      },
    ],
    farmingTip:
      'Green Alien Wormhole from Alien UFOs; drops Green Alien Cores and high-damage base Alien weapons.',
    lootFinderQuery: 'Forax',
  },
  {
    id: 'neo-malogia',
    name: 'Neo Malogia',
    sprite: 'sprites/dungeons/neo-malogia.png',
    difficulty: 8,
    category: 'Alien & Neo',
    exaltStats: ['VIT'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Commander Calbrik'],
      },
    ],
    farmingTip:
      'Commander Calbrik spawns at 66% Realm close (or 50% if bottom-half colored UFOs are cleared; top-half colored UFOs mean Calbrik is already dead). Timed Neo Malogia clears grant VIT Exaltation + faster-RoF Neo weapons and Malogian Matrix materials.',
    lootFinderQuery: 'Neo Malogia',
  },
  {
    id: 'neo-untaris',
    name: 'Neo Untaris',
    sprite: 'sprites/dungeons/neo-untaris.png',
    difficulty: 8,
    category: 'Alien & Neo',
    exaltStats: ['WIS'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Commander Calbrik'],
      },
    ],
    farmingTip:
      'Calbrik 50%/66% rule (clear bottom-half colored UFOs for 50% spawn). Timed Neo Untaris clears grant WIS Exaltation + oversized-hitbox high-damage Neo weapons and Untarian Matrix materials.',
    lootFinderQuery: 'Neo Untaris',
  },
  {
    id: 'neo-katalund',
    name: 'Neo Katalund',
    sprite: 'sprites/dungeons/neo-katalund.png',
    difficulty: 8,
    category: 'Alien & Neo',
    exaltStats: ['DEX'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Commander Calbrik'],
      },
    ],
    farmingTip:
      'Calbrik 50%/66% rule (clear bottom-half colored UFOs for 50% spawn). Timed Neo Katalund clears grant DEX Exaltation + Bleed Neo weapons and Katalonian Matrix materials (+4 DEX, +33% DEX of bonus DEF).',
    lootFinderQuery: 'Neo Katalund',
  },
  {
    id: 'neo-forax',
    name: 'Neo Forax',
    sprite: 'sprites/dungeons/neo-forax.png',
    difficulty: 8,
    category: 'Alien & Neo',
    exaltStats: ['SPD'],
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Commander Calbrik'],
      },
    ],
    farmingTip:
      'Calbrik 50%/66% rule (clear bottom-half colored UFOs for 50% spawn). Timed Neo Forax clears grant SPD Exaltation + high-burst Neo weapons and Foraxian Matrix materials.',
    lootFinderQuery: 'Neo Forax',
  },

  // =========================================================================
  // EVENT & SPECIAL DUNGEONS (15)
  // =========================================================================
  {
    id: 'beachzone',
    name: 'Beachzone',
    sprite: 'sprites/dungeons/beachzone.png',
    difficulty: 1,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Coral Reefs',
        biomeTier: 'Adept',
        enemies: ['Beach Bum'],
      },
    ],
    farmingTip:
      'Ultra-rare vanity portal dropped by Beach Bum in Coral Reefs — stock up on novelty tropical drinks!',
    lootFinderQuery: 'Beachzone',
  },
  {
    id: 'santa-workshop',
    name: 'Santa Workshop',
    sprite: 'sprites/dungeons/santa-workshop.png',
    difficulty: 1,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Oryxmas Event Key',
        biomeTier: 'Event / Key',
        enemies: ['Santa Workshop Key'],
      },
    ],
    farmingTip:
      'Timed solo Oryxmas loot pinata — bring a fast AoE class (Sorcerer, Wizard, or Warrior with Flail) to smash every present room before the timer expires.',
    lootFinderQuery: 'Santa Workshop',
  },
  {
    id: 'rainbow-road',
    name: 'Rainbow Road',
    sprite: 'sprites/dungeons/rainbow-road.png',
    difficulty: null,
    category: 'Event & Special',
    statPots: ['SPD'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Leprechaun'],
      },
    ],
    farmingTip:
      'St. Patrick’s seasonal portal dropped by fleeing Leprechauns across the Realm; drops Rainbow Clovers and event vanity gear.',
    lootFinderQuery: 'Rainbow Road',
  },
  {
    id: 'battle-for-the-nexus',
    name: 'Battle for the Nexus',
    sprite: 'sprites/dungeons/battle-for-the-nexus.png',
    difficulty: 5,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Key',
        biomeTier: 'Event / Key',
        enemies: ['Battle for the Nexus Key'],
      },
    ],
    farmingTip:
      'Legacy key-only boss rush featuring classic RotMG bosses and vanity UT drops (Sunshine Shiv, KoalaPOW, Doctor Swordsworth).',
    lootFinderQuery: 'Battle for the Nexus',
  },
  {
    id: 'stromwells-rift-i',
    name: "Stromwell's Rift I",
    sprite: 'sprites/dungeons/stromwell-s-rift-i.png',
    difficulty: 5,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Event Realm Encounters'],
      },
    ],
    farmingTip:
      'Entry tier of the seasonal Stromwell’s Rift event gauntlet — approachable Difficulty-5 encounter for event tokens and Rift gear.',
    lootFinderQuery: 'Stromwell',
  },
  {
    id: 'belladonnas-garden',
    name: "Belladonna's Garden",
    sprite: 'sprites/dungeons/belladonna-s-garden.png',
    difficulty: 5.5,
    category: 'Event & Special',
    statPots: ['ATT', 'DEF', 'SPD', 'DEX', 'VIT', 'WIS'],
    spawns: [
      {
        biome: 'Sprite Forest',
        biomeTier: 'Adept',
        enemies: ['The Gardener'],
      },
    ],
    farmingTip:
      'Seasonal Valentine’s boss arena dropped by The Gardener in Sprite Forest; drops Heart-themed UTs and Belladonna marks.',
    lootFinderQuery: 'Belladonna',
  },
  {
    id: 'queen-bunny-chamber',
    name: 'Queen Bunny Chamber',
    sprite: 'sprites/dungeons/queen-bunny-chamber.png',
    difficulty: 5.5,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Relentless Springs',
        biomeTier: 'Event / Key',
        enemies: ['Biff the Buffed Bunny'],
      },
    ],
    farmingTip:
      'Easter event dungeon from Biff the Buffed Bunny; drops Incubation Mace (top-tier Summoner BiS!) and Easter event whites.',
    lootFinderQuery: 'Queen Bunny',
  },
  {
    id: 'mad-god-mayhem',
    name: 'Mad God Mayhem',
    sprite: 'sprites/dungeons/mad-god-mayhem.png',
    difficulty: 6,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Spirit of Oryx'],
      },
    ],
    farmingTip:
      'MotMG boss rush dropped by Spirit of Oryx; clears random Realm event bosses into Decaract for vanity/event UTs.',
    lootFinderQuery: 'Mad God Mayhem',
  },
  {
    id: 'ice-tomb',
    name: 'Ice Tomb',
    sprite: 'sprites/dungeons/ice-tomb.png',
    difficulty: 6,
    category: 'Event & Special',
    statPots: ['LIFE'],
    spawns: [
      {
        biome: 'Eternal Frost',
        biomeTier: 'Event / Key',
        enemies: ['Permafrost Lord'],
      },
    ],
    farmingTip:
      'Oryxmas frozen variant of Tomb of the Ancients from Permafrost Lord — rapid 3-boss LIFE farm plus Frostbite/Ice Crown reskins.',
    lootFinderQuery: 'Ice Tomb',
  },
  {
    id: 'trials-of-cronus',
    name: 'Trials of Cronus',
    sprite: 'sprites/dungeons/trials-of-cronus.png',
    difficulty: 6.5,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['The Keyper'],
      },
    ],
    farmingTip:
      'Spawned by The Keyper in Abandoned City during Keyper events — drops high-value event whites and Cronus-themed rewards.',
    lootFinderQuery: 'Trials of Cronus',
  },
  {
    id: 'hidden-interregnum',
    name: 'Hidden Interregnum',
    sprite: 'sprites/dungeons/hidden-interregnum.png',
    difficulty: null,
    category: 'Event & Special',
    statPots: ['GATT', 'GDEF', 'GSPD', 'GDEX', 'GVIT', 'GWIS'],
    spawns: [
      {
        biome: 'Tinkerer',
        biomeTier: 'Event / Key',
        enemies: ['Black Coins'],
      },
    ],
    farmingTip:
      'Accessed via Tinkerer Black Coins / event keys; multi-boss gauntlet culminating in The Wanderer with top event whites (Valor, Syndicate gear).',
    lootFinderQuery: 'Hidden Interregnum',
  },
  {
    id: 'the-time-chamber',
    name: 'The Time Chamber',
    sprite: 'sprites/dungeons/the-time-chamber.png',
    difficulty: null,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'Abandoned City',
        biomeTier: 'Adept',
        enemies: ['The Keyper'],
      },
    ],
    farmingTip:
      'MotMG 2026 event hub spawned by The Keyper in Abandoned City leading into timed sub-dungeons and Timekeeper seasonal rewards.',
    lootFinderQuery: 'Time Chamber',
  },
  {
    id: 'stromwells-rift-ii',
    name: "Stromwell's Rift II",
    sprite: 'sprites/dungeons/stromwell-s-rift-ii.png',
    difficulty: 7.5,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Various Sources'],
      },
    ],
    farmingTip:
      'Mid-endgame tier of Stromwell’s Rift (Difficulty 7.5) — elevated Rift rewards and stricter bullet-hell phases.',
    lootFinderQuery: 'Stromwell',
  },
  {
    id: 'white-snake-invasion-3',
    name: 'White Snake Invasion 3',
    sprite: 'sprites/dungeons/white-snake-invasion-3.png',
    difficulty: 8.5,
    category: 'Event & Special',
    statPots: ['GLIFE', 'GMANA'],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Previous White Snake Invasions'],
      },
    ],
    farmingTip:
      'Pinnacle Lunar New Year event tier chained from earlier White Snake Invasions — Difficulty 8.5 endgame encounter for Salve of Eden & Serpentine event loot.',
    lootFinderQuery: 'White Snake',
  },
  {
    id: 'stromwells-rift-iii',
    name: "Stromwell's Rift III",
    sprite: 'sprites/dungeons/stromwell-s-rift-iii.png',
    difficulty: 10,
    category: 'Event & Special',
    statPots: [],
    spawns: [
      {
        biome: 'The Realm',
        biomeTier: 'Realm-Wide',
        enemies: ['Various Sources'],
      },
    ],
    farmingTip:
      'Maximum Difficulty-10 pinnacle tier of Stromwell’s Rift — bring an 8/8 endgame set with defensive swapouts.',
    lootFinderQuery: 'Stromwell',
  },
];

// ===========================================================================
// Lookup Helpers
// ===========================================================================

function normalizeDungeonKey(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc`]/g, "'")
    .replace(/\badv(?:\.|\b)/g, 'advanced')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripLeadingThe(value: string): string {
  return value.replace(/^the\s+/, '');
}

function stripPossessive(value: string): string {
  return value.replace(/'s\b/g, '');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholePhrase(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(needle)}(?:$|[^a-z0-9])`);
  return pattern.test(haystack);
}

const DUNGEONS_BY_LENGTH_DESC: DungeonEntry[] = [...ALL_DUNGEONS].sort(
  (a, b) => b.name.length - a.name.length,
);

const DUNGEON_SHORTHAND_MAP: Record<string, string> = {
  o3: 'oryxs-sanctuary',
  osanc: 'oryxs-sanctuary',
  o2: 'wine-cellar',
  wc: 'wine-cellar',
  o1: 'oryxs-chamber',
  mbc: 'lost-halls',
  'marble colossus': 'lost-halls',
  lh: 'lost-halls',
  mv: 'moonlight-village',
  spen: 'spectral-penitentiary',
  udl: 'undead-lair',
  hudl: 'heroic-undead-lair',
  wlab: 'woodland-labyrinth',
  ddocks: 'deadwater-docks',
  cdepths: 'the-crawling-depths',
  ot: 'ocean-trench',
  lod: 'lair-of-draconis',
  htt: 'high-tech-terror',
  '3d': 'the-third-dimension',
  cland: 'candyland-hunting-grounds',
  cott: 'cave-of-a-thousand-treasures',
  cem: 'haunted-cemetery',
  sews: 'toxic-sewers',
  lib: 'cursed-library',
  pup: 'puppet-masters-theatre',
  encore: 'puppet-masters-encore',
  cult: 'cultist-hideout',
  fungal: 'fungal-cavern',
  kogbold: 'kogbold-steamworks',
};

const DUNGEON_BY_ID: Record<string, DungeonEntry> = Object.fromEntries(
  ALL_DUNGEONS.map((d) => [d.id, d]),
);

/**
 * Fuzzy, case-insensitive dungeon lookup matching exact names, stripped "the ",
 * apostrophe variants, parenthetical labels, and safe substrings (ideal for
 * matching Loot Finder group headers to their portal sprites).
 */
export function findDungeonByName(name: string): DungeonEntry | undefined {
  const full = normalizeDungeonKey(name);
  if (!full) return undefined;

  const primary = full.split(/\s*(?:\/|&|\()\s*/)[0].trim();
  const candidates = primary && primary !== full ? [primary, full] : [full];

  for (const cand of candidates) {
    const candNoThe = stripLeadingThe(cand);
    const candNoPoss = stripPossessive(candNoThe);

    // 1. Exact match (with optional leading "the " or possessive "'s" stripped)
    for (const d of ALL_DUNGEONS) {
      const dNorm = normalizeDungeonKey(d.name);
      const dNoThe = stripLeadingThe(dNorm);
      const dNoPoss = stripPossessive(dNoThe);
      if (cand === dNorm || candNoThe === dNoThe || candNoPoss === dNoPoss) {
        return d;
      }
    }

    // 2. Shorthand exact match (e.g. "Marble Colossus", "O3", "UDL")
    if (DUNGEON_SHORTHAND_MAP[cand]) {
      return DUNGEON_BY_ID[DUNGEON_SHORTHAND_MAP[cand]];
    }

    // 3. Longest dungeon name contained as a whole phrase inside the candidate
    const candFullNoPoss = stripPossessive(cand);
    for (const d of DUNGEONS_BY_LENGTH_DESC) {
      const dNorm = normalizeDungeonKey(d.name);
      const dNoThe = stripLeadingThe(dNorm);
      const dNoPoss = stripPossessive(dNoThe);
      if (
        containsWholePhrase(cand, dNorm) ||
        containsWholePhrase(cand, dNoThe) ||
        containsWholePhrase(candFullNoPoss, dNoPoss)
      ) {
        return d;
      }
    }

    // 4. Candidate (length >= 5) contained as a whole phrase inside a dungeon name
    //    (e.g. "Davy Jones" -> "Davy Jones' Locker", "Shaitan" -> "Lair of Shaitan",
    //     "Adv. Kogbold" -> "Advanced Kogbold Steamworks")
    if (candNoThe.length >= 5) {
      for (const d of ALL_DUNGEONS) {
        const dNorm = normalizeDungeonKey(d.name);
        if (containsWholePhrase(dNorm, candNoThe)) {
          return d;
        }
      }
    }
  }

  // 5. Parenthetical shorthand fallback (e.g. "Oryx's Sanctuary (O3)", "Wine Cellar (O2)")
  if (containsWholePhrase(full, 'o3')) return DUNGEON_BY_ID['oryxs-sanctuary'];
  if (containsWholePhrase(full, 'o2')) return DUNGEON_BY_ID['wine-cellar'];

  return undefined;
}

const VETERAN_BIOME_NAMES = new Set(
  REALM_BIOMES.filter((b) => b.tier === 'Veteran').map((b) => b.name.toLowerCase()),
);

/**
 * Returns every dungeon that spawns in the given Realm Rework biome name.
 * Automatically includes dungeons with `'Any Veteran Biome'` (e.g. Spectral
 * Penitentiary) for all 5 Veteran biomes without duplicating entries.
 */
export function getDungeonsForBiome(biomeName: string): DungeonEntry[] {
  const target = biomeName.trim().toLowerCase();
  if (!target) return [];
  const isVeteran = VETERAN_BIOME_NAMES.has(target);

  return ALL_DUNGEONS.filter((dungeon) =>
    dungeon.spawns.some((spawn) => {
      const spawnLower = spawn.biome.toLowerCase();
      return spawnLower === target || (isVeteran && spawnLower === 'any veteran biome');
    }),
  );
}
