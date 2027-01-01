// 2026 Realm Rework Overworld Map, Event Whites, Respawn Loops & Season 29 Calbrik Rules

export interface BiomeOverworldMeta {
  biomeName: string;
  tier: 'Starter' | 'Adept' | 'Veteran';
  overworldPots: string[]; // Direct overworld stat pot drops in 2025-2026 Realm Rework
  beaconColor: 'cyan' | 'blue' | 'indigo';
  shortNote: string;
  notableEvents: string[]; // Hero of Oryx / notable encounters in this biome
}

export interface RealmEventBoss {
  id: string;
  bossName: string;
  biomes: string[]; // exact biome names from REALM_BIOMES
  biomeTier: 'Adept' | 'Veteran';
  portalDropped?: string; // exact dungeon name in ALL_DUNGEONS if it drops a portal
  eventWhites: {
    itemName: string;
    slot: 'Weapon' | 'Ability' | 'Armor' | 'Ring';
    shortNote: string;
  }[];
  farmingNote: string;
}

export interface RespawnTimerPreset {
  id: string;
  mobName: string;
  biome: string;
  dungeonDropped: string;
  respawnSeconds: number; // 480 (8:00)
  dropRateNote: string;
  proTip: string;
}

export interface CalbrikMilestone {
  percent: string;
  title: string;
  detail: string;
  accent: 'cyan' | 'amber' | 'rose' | 'emerald';
}

export const BIOME_OVERWORLD_META: Record<string, BiomeOverworldMeta> = {
  // =========================================================================
  // STARTER / ROOKIE BIOMES (9) — South Shore → Midlands → Highlands
  // Share Rookie Beacon Adventurer's Scarf & T0–T8 starter progression drops
  // =========================================================================
  Beach: {
    biomeName: 'Beach',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'South shore Lv 1–5 spawn zone. Collect early T1–T5 starter gear, Pirate Rum, Rookie Beacon Adventurer’s Scarf, and instant Pirate Cave portals before heading inland.',
    notableEvents: ['Bandit Leader', 'Sandsman King', "Rookie Beacon (Adventurer's Scarf)"],
  },
  'Low Forest': {
    biomeName: 'Low Forest',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Gentle Lv 3–8 woodland directly north of the shore — fast starter XP, early abilities, Adventurer’s Scarf beacons, and steady Forest Maze portals.',
    notableEvents: ['Forest Nymph', 'Hobbit Mage', 'Elf Wizard'],
  },
  'Undead Forest': {
    biomeName: 'Undead Forest',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Early graveyard woods bridging South Shore into Midlands. Safe Lv 4–9 leveling with T3–T6 starter drops, Pirate Cave, and Forest Maze portals.',
    notableEvents: ['Goblin Mage', 'Undead Hobbit Mage', "Rookie Beacon (Adventurer's Scarf)"],
  },
  'Nature Ruins': {
    biomeName: 'Nature Ruins',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'High-value early Midlands ruins housing Great Coil Snakes (Forbidden Jungle), Ent Ancients (Magic Woods + Nature Sprites), and Spider Den spawns.',
    notableEvents: ['Ent Ancient', 'Great Coil Snake', 'Dwarf King'],
  },
  'Mid Plains': {
    biomeName: 'Mid Plains',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Core Midlands Lv 8–14 grasslands — hunt Wasp Queens for The Hive (early DEX pots) and Orc Kings / Swarms for Spider Den Healing Ichors.',
    notableEvents: ['Wasp Queen', 'Orc King', 'Cyclops God'],
  },
  'Mid Desert': {
    biomeName: 'Mid Desert',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Sun-scorched Midlands dunes ideal for Lv 10–15 XP, T6–T8 starter gear, Adventurer’s Scarf beacons, and quick Spider Den portals from Desert Werewolves.',
    notableEvents: ['Desert Werewolf', 'Oasis Giant', 'Phoenix Lord'],
  },
  'High Plains': {
    biomeName: 'High Plains',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Upper Highlands transition zone — farm Undead Dwarf Gods for safe Lv 15–20 XP, T8 starter upgrades, and reliable Snake Pit (SPD pot) portals.',
    notableEvents: ['Undead Dwarf God', 'Highlands Beacon', 'Red Demon'],
  },
  'High Forest': {
    biomeName: 'High Forest',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Dense upper Highlands woods bridging directly into Adept biomes — cleanest safe Lv 15–20 farm for Snake Pit (SPD) and Ancient Ruins (all 6 rainbow pots).',
    notableEvents: ['Dark Elf Queen', 'Lizard God', 'Ogre King'],
  },
  'High Desert': {
    biomeName: 'High Desert',
    tier: 'Starter',
    overworldPots: [],
    beaconColor: 'cyan',
    shortNote:
      'Harsh upper Highlands sands ruled by Minotaurs and Flayer Gods — premier Starter biome for Ancient Ruins plus occasional Grand Sphinx world spawns.',
    notableEvents: ['Grand Sphinx', 'Minotaur', 'Flayer God'],
  },

  // =========================================================================
  // ADEPT BIOMES (7) — Direct Rainbow Overworld Stat Pot Farms
  // =========================================================================
  'Coral Reefs': {
    biomeName: 'Coral Reefs',
    tier: 'Adept',
    overworldPots: ['WIS', 'VIT', 'SPD'],
    beaconColor: 'blue',
    shortNote:
      'Coastal Adept reef dropping direct WIS, VIT & SPD overworld pots. Home to Hermit God (Jugg + Ocean Trench), Cnidarian Reef, Toxic Sewers, and Beach Bum.',
    notableEvents: ['Hermit God', 'Enchanted Turtle', 'Silvery Narwhal', 'Beach Bum'],
  },
  'Shipwreck Cove': {
    biomeName: 'Shipwreck Cove',
    tier: 'Adept',
    overworldPots: ['ATT', 'DEF', 'VIT'],
    beaconColor: 'blue',
    shortNote:
      'Haunted nautical Adept zone dropping direct ATT, DEF & VIT pots. Farm Ghost Ship (Vile Trap + Davy Jones), Bilgewater’s Galleon (DDocks), and Eye of the Storm (Ice Citadel).',
    notableEvents: ['Ghost Ship', "Bilgewater's Galleon", 'Eye of the Storm', 'Beer God'],
  },
  'Sprite Forest': {
    biomeName: 'Sprite Forest',
    tier: 'Adept',
    overworldPots: ['SPD', 'DEX', 'VIT'],
    beaconColor: 'blue',
    shortNote:
      'Luminous Adept grove dropping direct SPD, DEX & VIT pots with nonstop Sprite World, Magic Woods (Divine Spirit Staff → Vigor), Mad Lab, and Cube God (Dirk of Cronus).',
    notableEvents: ['Cube God', 'Astral Rift', 'Daughter of Limon'],
  },
  'Abandoned City': {
    biomeName: 'Abandoned City',
    tier: 'Adept',
    overworldPots: ['ATT', 'DEF', 'SPD'],
    beaconColor: 'blue',
    shortNote:
      'Classic Godlands-style urban Adept hub dropping direct ATT, DEF & SPD pots. Hosts 17 portals, standard Alien UFOs (Calbrik chain), Grand Sphinx, Rock Dragon, Statues, and The Keyper.',
    notableEvents: [
      'Grand Sphinx',
      'Rock Dragon',
      'Jade & Garnet Statues',
      'Alien UFO',
      'The Keyper',
    ],
  },
  'Dead Church': {
    biomeName: 'Dead Church',
    tier: 'Adept',
    overworldPots: ['ATT', 'DEF', 'WIS'],
    beaconColor: 'blue',
    shortNote:
      'Essential Adept progression biome dropping direct ATT, DEF & WIS pots. Run the 8:00 Lantern Holder loop for Divine Haunted Cemetery bases plus Pentaract (Oreo) & Death Knight (HUDL).',
    notableEvents: ['Pentaract', 'Lantern Holder (8m)', 'Death Knight', 'The Lich King'],
  },
  'Haunted Hallows': {
    biomeName: 'Haunted Hallows',
    tier: 'Adept',
    overworldPots: ['DEX', 'VIT', 'WIS'],
    beaconColor: 'blue',
    shortNote:
      'Spooky autumn Adept forest dropping direct DEX, VIT & WIS pots. Alternate Haunted Cemetery farm via Headless Horseman alongside UDL, Mad Lab, WLab, and High Tech Terror.',
    notableEvents: ['Headless Horseman', 'Sigma Werewolf', 'Skull Knight'],
  },
  'Risen Hell': {
    biomeName: 'Risen Hell',
    tier: 'Adept',
    overworldPots: ['ATT', 'DEF', 'VIT'],
    beaconColor: 'blue',
    shortNote:
      'Volcanic demon wastes dropping direct ATT, DEF & VIT pots. Top Adept farm for Skull Shrine (Orb of Conflict), Abyss / Infernal Abyss (Infernal Ironsmith), Parasite, and Shaitan.',
    notableEvents: ['Skull Shrine', 'Infernal Ironsmith', 'Raging Ifrit'],
  },

  // =========================================================================
  // VETERAN BIOMES (5) — Direct MANA & LIFE Overworld Pot Farms + Exalts
  // =========================================================================
  'Deep Sea Abyss': {
    biomeName: 'Deep Sea Abyss',
    tier: 'Veteran',
    overworldPots: ['MANA'],
    beaconColor: 'indigo',
    shortNote:
      'Crushing Veteran ocean trench dropping direct overworld MANA pots alongside Adult Baneserpent (Fungal Cavern), Ocean Trench, DDocks, High Tech Terror, and roaming Spectral Jailers.',
    notableEvents: ['Spectral Jailer', 'Adult Baneserpent', 'Abyssal Kraken'],
  },
  Carboniferous: {
    biomeName: 'Carboniferous',
    tier: 'Veteran',
    overworldPots: ['MANA'],
    beaconColor: 'indigo',
    shortNote:
      'Prehistoric Veteran swamp dropping direct overworld MANA pots. Houses Crystal Worm Father (Pogmur + Fungal / Primordial Cavern), Behemoth’s Egg (Shatters), and Moonlight Village shrines.',
    notableEvents: ['Crystal Worm Father', "Behemoth's Egg", 'Ethereal Shrine', 'Spectral Jailer'],
  },
  'Runic Tundra': {
    biomeName: 'Runic Tundra',
    tier: 'Veteran',
    overworldPots: ['MANA'],
    beaconColor: 'indigo',
    shortNote:
      'Frozen Veteran powerhouse dropping direct overworld MANA pots. Spawns Commander Calbrik (12 Neo Wormholes), Lord of the Lost Lands (Ogmur + Ice Citadel), Lost Sentry, and Kogbold.',
    notableEvents: [
      'Commander Calbrik',
      'Lord of the Lost Lands',
      'Lost Sentry',
      'Crystal Worm Father',
      'Kogbold Expedition Engine',
      'Spectral Jailer',
    ],
  },
  'Sanguine Forest': {
    biomeName: 'Sanguine Forest',
    tier: 'Veteran',
    overworldPots: ['LIFE'],
    beaconColor: 'indigo',
    shortNote:
      'Blood-drenched endgame Veteran forest dropping direct overworld LIFE pots. Premier farm for Avatar (Tablet + Shatters), Lost Sentry (Bloody Cloak + Lost Halls), and Spectral Jailer.',
    notableEvents: [
      'Avatar of the Forgotten King',
      'Lost Sentry',
      'Spectral Jailer',
      'Bloodroot Heart',
    ],
  },
  'Floral Escape': {
    biomeName: 'Floral Escape',
    tier: 'Veteran',
    overworldPots: ['LIFE'],
    beaconColor: 'indigo',
    shortNote:
      'Premier Veteran exalt farm dropping direct overworld LIFE pots. Loop the 8:00 Alluring Blossom timer for Moonlight Village alongside Killer Bee Nest (Nest / Plagued Nest) and Kogbold.',
    notableEvents: [
      'Killer Bee Nest',
      'Alluring Blossom (8m)',
      'Kogbold Expedition Engine',
      'Spectral Jailer',
    ],
  },
};

export const REALM_EVENT_WHITES: RealmEventBoss[] = [
  // =========================================================================
  // ADEPT HEROES OF ORYX & WORLD EVENTS (8)
  // =========================================================================
  {
    id: 'cube-god',
    bossName: 'Cube God',
    biomes: ['Sprite Forest'],
    biomeTier: 'Adept',
    portalDropped: 'The Third Dimension',
    eventWhites: [
      {
        itemName: 'Dirk of Cronus',
        slot: 'Weapon',
        shortNote:
          'Iconic high-damage UT dagger (CDirk) with huge single-shot burst and +WIS/+SPD stats.',
      },
    ],
    farmingNote:
      'Clears fast in Sprite Forest alongside nonstop Sprite World & Magic Woods portals. Always check the dropped The Third Dimension portal for Cloak of Cubic Enigma & Seal of Cubic Conundra.',
  },
  {
    id: 'skull-shrine',
    bossName: 'Skull Shrine',
    biomes: ['Risen Hell'],
    biomeTier: 'Adept',
    eventWhites: [
      {
        itemName: 'Orb of Conflict',
        slot: 'Ability',
        shortNote:
          'Season 30 reworked 100-stack Hex Detonator + Damaging orb (lost Speedy — pair with Snake Eye Ring!).',
      },
    ],
    farmingNote:
      'Spawns inside Risen Hell surrounded by flaming skulls — clear or circle the outer ring before burning the shrine while picking up direct ATT/DEF/VIT overworld pots.',
  },
  {
    id: 'pentaract',
    bossName: 'Pentaract',
    biomes: ['Dead Church'],
    biomeTier: 'Adept',
    eventWhites: [
      {
        itemName: 'Seal of Blasphemous Prayer',
        slot: 'Ability',
        shortNote:
          'Oreo — grants brief Invulnerability & Damaging to tank lethal endgame burst phases.',
      },
    ],
    farmingNote:
      'Destroy all 5 Pentaract towers rapidly in Dead Church so they cannot respawn — pairs cleanly with your 8-minute Lantern Holder Haunted Cemetery loop.',
  },
  {
    id: 'hermit-god',
    bossName: 'Hermit God',
    biomes: ['Coral Reefs'],
    biomeTier: 'Adept',
    portalDropped: 'Ocean Trench',
    eventWhites: [
      {
        itemName: 'Helm of the Juggernaut',
        slot: 'Ability',
        shortNote:
          'Jugg — grants Armored + Berserk, turning Warrior into an ultra-tanky melee juggernaut.',
      },
    ],
    farmingNote:
      'Clear all tentacles around the Coral Reefs pool to surface the Hermit God and guarantee an Ocean Trench portal for fast MANA pots and Coral Silk / Coral Venom Trap.',
  },
  {
    id: 'ghost-ship',
    bossName: 'Ghost Ship',
    biomes: ['Shipwreck Cove'],
    biomeTier: 'Adept',
    portalDropped: "Davy Jones' Locker",
    eventWhites: [
      {
        itemName: 'Trap of the Vile Spirit',
        slot: 'Ability',
        shortNote:
          'Armor-piercing burst trap for Huntress — shreds high-DEF bosses when stacked cleanly.',
      },
    ],
    farmingNote:
      'Hunt in Shipwreck Cove for both Vile Spirit and guaranteed Davy Jones’ Locker portals (farm high-slot Spirit Dagger here to Forge-upgrade into Mischief with Kitsune Umi’s Soul Fire!).',
  },
  {
    id: 'grand-sphinx',
    bossName: 'Grand Sphinx',
    biomes: ['High Desert', 'Abandoned City'],
    biomeTier: 'Adept',
    portalDropped: 'Tomb of the Ancients',
    eventWhites: [
      {
        itemName: 'Helm of the Juggernaut',
        slot: 'Ability',
        shortNote:
          'Shared Juggernaut drop source alongside Hermit God, paired with Tomb of the Ancients.',
      },
    ],
    farmingNote:
      'Spawns across Abandoned City and High Desert — dodge the blinking blind/paralyze waves, secure Jugg rolls, and hop into Tomb of the Ancients for 3x LIFE + Prot/Pyra.',
  },
  {
    id: 'rock-dragon',
    bossName: 'Rock Dragon',
    biomes: ['Abandoned City'],
    biomeTier: 'Adept',
    portalDropped: 'Lair of Draconis',
    eventWhites: [
      {
        itemName: 'Ray Katana',
        slot: 'Weapon',
        shortNote:
          'Safe long-range piercing katana swapout for Samurai, Ninja & Kensei during hazardous phases.',
      },
    ],
    farmingNote:
      'Burn the spinning body segments first in Abandoned City before collapsing on the eye. Guarantees Lair of Draconis (call Black first for the safest 5-dragon LIFE + armor run).',
  },
  {
    id: 'jade-garnet-statues',
    bossName: 'Jade & Garnet Statues',
    biomes: ['Abandoned City'],
    biomeTier: 'Adept',
    portalDropped: 'Mountain Temple',
    eventWhites: [
      {
        itemName: 'Kageboshi',
        slot: 'Ability',
        shortNote:
          'Piercing Ninja shuriken scaling with modernized WisMod to cleave lined-up mobs and bosses.',
      },
    ],
    farmingNote:
      'Respect the leaping charge telegraphs in Abandoned City — both statues drop loot bags and open Mountain Temple (Wand of the Fallen, Orb of Aether & extra Kageboshi rolls).',
  },

  // =========================================================================
  // VETERAN HEROES OF ORYX & ENDGAME WORLD EVENTS (7)
  // =========================================================================
  {
    id: 'lord-of-the-lost-lands',
    bossName: 'Lord of the Lost Lands',
    biomes: ['Runic Tundra'],
    biomeTier: 'Veteran',
    portalDropped: 'Ice Citadel',
    eventWhites: [
      {
        itemName: 'Shield of Ogmur',
        slot: 'Ability',
        shortNote:
          'Best-in-slot Armor Break shield — reduces target DEF to 0 for massive group DPS spikes.',
      },
    ],
    farmingNote:
      'Priority Veteran boss in Runic Tundra: drops Shield of Ogmur and opens Ice Citadel — the easiest entry SPD Exaltation in 2026!',
  },
  {
    id: 'avatar-of-the-forgotten-king',
    bossName: 'Avatar of the Forgotten King',
    biomes: ['Sanguine Forest'],
    biomeTier: 'Veteran',
    portalDropped: 'The Shatters',
    eventWhites: [
      {
        itemName: "Tablet of the King's Avatar",
        slot: 'Ability',
        shortNote:
          'Piercing Wizard spellbomb that tears through stacked targets and high-priority boss windows.',
      },
    ],
    farmingNote:
      'Anchor boss of Sanguine Forest (direct LIFE overworld pots). Clear eyes/pillars carefully for Tablet rolls and guaranteed The Shatters portals (ATT, MANA & LIFE exalts).',
  },
  {
    id: 'lost-sentry',
    bossName: 'Lost Sentry',
    biomes: ['Sanguine Forest', 'Runic Tundra'],
    biomeTier: 'Veteran',
    portalDropped: 'Lost Halls',
    eventWhites: [
      {
        itemName: 'Cloak of Bloody Surprises',
        slot: 'Ability',
        shortNote:
          'Damaging burst cloak — centerpiece of Rogue’s zero-CD Planewalker → Bloody Surprises Lethal Strike combo.',
      },
    ],
    farmingNote:
      'Watch for jumping crystal/spooky phases in Sanguine Forest & Runic Tundra. Opens Lost Halls for Cultist Hideout (SPD), Marble Colossus (DEF), and The Void (MANA).',
  },
  {
    id: 'killer-bee-nest',
    bossName: 'Killer Bee Nest',
    biomes: ['Floral Escape'],
    biomeTier: 'Veteran',
    portalDropped: 'The Nest',
    eventWhites: [
      {
        itemName: 'Quiver of Thunder',
        slot: 'Ability',
        shortNote:
          'Classic Realm Event Daze + explosive burst quiver (also hunt Elder Ent Ancients / Nature Sprites).',
      },
      {
        itemName: 'Beehemoth Quiver',
        slot: 'Ability',
        shortNote:
          'Signature Beehemoth chase quiver — prime target for the 4-slot Divine Nest Blueprint Forge trick.',
      },
    ],
    farmingNote:
      'Focus the yellow/red/blue Killer Beehemoths in Floral Escape (direct LIFE pots) for Beehemoth loot and guaranteed The Nest / Plagued Nest portals (fastest entry DEX Exaltation).',
  },
  {
    id: 'crystal-worm-father',
    bossName: 'Crystal Worm Father',
    biomes: ['Carboniferous', 'Runic Tundra'],
    biomeTier: 'Veteran',
    portalDropped: 'Fungal Cavern',
    eventWhites: [
      {
        itemName: "Crystallised Fang's Venom",
        slot: 'Ability',
        shortNote:
          'Pogmur — AoE Armor Break poison enabling huge raid boss damage amplification for Assassin.',
      },
    ],
    farmingNote:
      'Spawned across Carboniferous and Runic Tundra (direct MANA pots). Always chain Fungal Cavern → Crystal Cavern for 2x WIS Exalts per clear, or enter Season 32 Primordial Cavern when popped.',
  },
  {
    id: 'commander-calbrik',
    bossName: 'Commander Calbrik',
    biomes: ['Runic Tundra'],
    biomeTier: 'Veteran',
    portalDropped: 'Neo Katalund',
    eventWhites: [
      {
        itemName: 'Laser Rifle',
        slot: 'Weapon',
        shortNote:
          'Direct Calbrik UT bow firing automatic missiles — base weapon for the BiS Neo Laser Rifle.',
      },
      {
        itemName: 'Neo Laser Rifle',
        slot: 'Weapon',
        shortNote:
          'Neo Forge bow (≥2 slots) crafted with Calbrik Neo Essences; roll Flurry of Blows for extra missiles.',
      },
      {
        itemName: 'Neo Reality Reactor',
        slot: 'Ring',
        shortNote:
          'Capstone ≥3-slot Alien ring forged from 11 Calbrik Neo Essences + all 4 Neo Wormhole Cores.',
      },
    ],
    farmingNote:
      'Season 29 50%/66% rule: guaranteed at 66% Realm Score, or 50% if bottom-half colored UFOs are cleared! Defeating Calbrik in Runic Tundra opens 12 timed Neo Wormholes (Neo Katalund / Forax / Malogia / Untaris) for DEX, SPD, VIT & WIS Exalts.',
  },
  {
    id: 'spectral-jailer',
    bossName: 'Spectral Jailer',
    biomes: [
      'Sanguine Forest',
      'Carboniferous',
      'Floral Escape',
      'Runic Tundra',
      'Deep Sea Abyss',
    ],
    biomeTier: 'Veteran',
    portalDropped: 'Spectral Penitentiary',
    eventWhites: [
      {
        itemName: 'Amulet of Restoration',
        slot: 'Ring',
        shortNote:
          'Spectral Pen Vial Forge upgrade — 2s Invuln safety proc preserving Divine 4-slot Dispersion rarity.',
      },
      {
        itemName: 'Wretched Rags',
        slot: 'Armor',
        shortNote:
          'Spectral Pen chase robe — converts Max MP into 1200–1500+ HP on Mystic, Bard, and casters.',
      },
      {
        itemName: 'Cackling Straitjacket',
        slot: 'Armor',
        shortNote:
          'Spectral Pen chase leather — premier endgame bulk & offense armor from Doctor Lobotomik.',
      },
    ],
    farmingNote:
      'Roams all 5 Veteran Biomes with a dedicated minimap icon! Always hunt on sight for Spectral Penitentiary (fastest 2026 ATT Exalt — Hard Mode adds 50% double ATT Exalt + Vials of Soul Extract).',
  },
];

export const RESPAWN_TIMER_PRESETS: RespawnTimerPreset[] = [
  {
    id: 'lantern-holder',
    mobName: 'Lantern Holder',
    biome: 'Dead Church',
    dungeonDropped: 'Haunted Cemetery',
    respawnSeconds: 480,
    dropRateNote:
      'Reliable Haunted Cemetery portal drop per Lantern Holder clear across Dead Church spawn spots.',
    proTip:
      'Sebchoof Dead Church Multi-Spot Loop: sweep every Lantern Holder spawn in Dead Church, kick off this 8:00 timer on kill, and cycle back until you land a Divine 4-slot Amulet of Dispersion, Soul’s Guidance, or Resurrected Warrior’s Armor before spending a Vial of Soul Extract!',
  },
  {
    id: 'alluring-blossom',
    mobName: 'Alluring Blossom',
    biome: 'Floral Escape',
    dungeonDropped: 'Moonlight Village',
    respawnSeconds: 480,
    dropRateNote:
      '~20% Moonlight Village portal drop rate per Alluring Blossom clear.',
    proTip:
      'Sebchoof Low-Pop Realm Loop: pick a quiet realm, sweep every Alluring Blossom spawn in Floral Escape, start the 8:00 timer, and clear nearby LIFE-pot mobs / Killer Bee Nests between cycles to chain Moonlight Village (ATT / MANA / LIFE exalts + Kitsune Umi Soul Fire!).',
  },
];

export const CALBRIK_SPAWN_MILESTONES: CalbrikMilestone[] = [
  {
    percent: '0%–50%',
    title: 'Clear Bottom-Half Alien UFOs',
    detail:
      'Standard UFOs spawn heavily in Abandoned City alongside bottom-half colored UFOs. Clearing the bottom-half colored UFOs early unlocks the fast 50% Realm Score Calbrik spawn.',
    accent: 'cyan',
  },
  {
    percent: '50%',
    title: 'Early Calbrik Trigger (UFOs Cleared)',
    detail:
      'If bottom-half colored UFOs were cleared, Commander Calbrik drops right at 50% Realm Score in Runic Tundra! Hunt in busy realms (40+ players) to chain Calbrik cleanly into Realm Close O3 LIFE runs.',
    accent: 'emerald',
  },
  {
    percent: '66%',
    title: 'Guaranteed Fallback Spawn',
    detail:
      'Even if bottom-half UFOs were skipped, Commander Calbrik is guaranteed to spawn at 66% Realm Score. Farm 11 Neo Essences (~1/20–1/25 drop rate), Laser Rifle, and Miniature Alien Reactor.',
    accent: 'amber',
  },
  {
    percent: 'TOP HALF',
    title: 'Colored UFO Check + 12 Neo Wormholes',
    detail:
      'Fast scout rule: colored UFOs in the TOP half of the realm mean Calbrik is already dead — hop realms immediately! Killing Calbrik opens 12 Neo Wormholes across Runic Tundra (Katalund / Forax / Malogia / Untaris).',
    accent: 'rose',
  },
];
