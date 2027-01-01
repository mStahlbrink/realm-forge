// Verified Dec 2026 RotMG Exalt Tarot Cards, Dungeon Artifacts & Enchantment Pool Rules
// Source: live client artifact pool/weight engine (build 63e7fcbcd03b4c0fbbae2a3cbc3100cb, Dec 15–16, 2026)
// Weight rules compound sequentially: each matching rule multiplies the running weight.
// Note: Premium Diamond Card was cancelled before live release; only 27 live roll artifacts are included.

export type ArtifactKind = 'Tarot Card' | 'Premium Card' | 'Dungeon Artifact';
export type DustColor = 'green' | 'red' | 'purple';

export interface ArtifactEntry {
  id: string;
  name: string;
  shortName: string;
  kind: ArtifactKind;
  sprite: string; // local /sprites/artifacts/...png
  dustCost: number;
  dustColor: DustColor;
  consumeChancePct: number; // 50
  dropSource: string;
  boostSummary: string;
  boostedLabels: string[]; // human-readable summary badges e.g. ['4.5× Attack', "15× Shaitan's Might"]
  namedAwakened?: string[];
}

export interface TarotBoostMatch {
  artifact: ArtifactEntry;
  multiplier: number;
  multiplierLabel: string; // e.g. "4.5×", "15×", "105×", "T3+ Only"
  reason: string; // concise explanation e.g. "4.5× Defense rolls" or "15× Katalonian × 7× DEX"
  tierFilterNote?: string; // e.g. "Removes T1–T2 (T3+ only)" or "Removes T1"
}

export type EnchantCategory =
  | 'Base Stat'
  | 'Tradeoff'
  | 'Relative %'
  | 'Unique'
  | 'Awakened'
  | 'Recovery'
  | 'Casting'
  | 'Weapon'
  | 'Durability'
  | 'Reward'
  | 'Multi-Stat';

export interface EnchantTarotInfo {
  query: string;
  displayName: string;
  category: EnchantCategory;
  effectDescription: string;
  tarotCards: TarotBoostMatch[]; // Major Arcana Tarot Cards (0, 1, or multiple if compound stat chip)
  bestArtifacts: TarotBoostMatch[]; // Top Dungeon Artifacts & Premium Cards sorted by highest effective multiplier (up to 4)
  noBaseTarotNote?: string; // Shown clearly when NO Major Arcana Tarot Card boosts this enchant
  rollingTip: string;
}

// ============================================================================
// 1. ARTIFACTS CATALOG (27 Live Non-Engraving Roll Artifacts)
//    10 Major Arcana Tarot Cards + 2 Live Premium Cards + 15 Dungeon Artifacts
// ============================================================================

const TAROT_DROP_SOURCE =
  'Tarot Card Packs (5 random cards from Realm encounters, setpieces & early dungeons) • Forge: 10× any Tarot → 5× chosen Tarot';

export const ARTIFACTS_CATALOG: ArtifactEntry[] = [
  // --- 10 Major Arcana Tarot Cards ---
  {
    id: 'the-devil',
    name: 'The Devil Tarot Card',
    shortName: 'The Devil',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-devil-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      "Boosts all Attack rolls (Flat, Relative, Tradeoff, Conversion & On-Proc) by 4.5× and Shaitan's Might to 15×.",
    boostedLabels: ['4.5× Attack', "15× Shaitan's Might (4.5×3.33)"],
    namedAwakened: ["Shaitan's Might"],
  },
  {
    id: 'the-sun',
    name: 'The Sun Tarot Card',
    shortName: 'The Sun',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-sun-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      "Boosts all Dexterity rolls (Flat, Relative, Tradeoff, Conversion & On-Proc) by 4.5× and Pirate's Expertise to 15×.",
    boostedLabels: ['4.5× Dexterity', "15× Pirate's Expertise (4.5×3.33)"],
    namedAwakened: ["Pirate's Expertise"],
  },
  {
    id: 'death',
    name: 'Death Tarot Card',
    shortName: 'Death',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/death-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      'Boosts all Defense rolls (Flat, Relative, Tradeoff, Conversion & On-Proc) by 4.5× and Sandstone Resilience to 15×.',
    boostedLabels: ['4.5× Defense', '15× Sandstone Resilience (4.5×3.33)'],
    namedAwakened: ['Sandstone Resilience'],
  },
  {
    id: 'the-tower',
    name: 'The Tower Tarot Card',
    shortName: 'The Tower',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-tower-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      'Boosts all Max HP / Life rolls (Flat, Relative, Tradeoff & Conversion — not Life Regen) by 4.5× and Vampiric Lifeforce to 15×.',
    boostedLabels: ['4.5× Max HP / Life', '15× Vampiric Lifeforce (4.5×3.33)'],
    namedAwakened: ['Vampiric Lifeforce'],
  },
  {
    id: 'the-moon',
    name: 'The Moon Tarot Card',
    shortName: 'The Moon',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-moon-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      'Boosts all Max MP / Mana rolls (Flat, Relative, Tradeoff & Arcane Battery — NOT Mana Regen) by 4.5× and Mermaid Magic to 15×.',
    boostedLabels: ['4.5× Max MP / Mana', '15× Mermaid Magic (4.5×3.33)'],
    namedAwakened: ['Mermaid Magic'],
  },
  {
    id: 'the-magician',
    name: 'The Magician Tarot Card',
    shortName: 'The Magician',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-magician-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      "Boosts all Wisdom rolls (Flat, Relative, Tradeoff, Conversion & On-Proc) by 4.5× and Avalon's Intellect to 15×.",
    boostedLabels: ['4.5× Wisdom', "15× Avalon's Intellect (4.5×3.33)"],
    namedAwakened: ["Avalon's Intellect"],
  },
  {
    id: 'the-chariot',
    name: 'The Chariot Tarot Card',
    shortName: 'The Chariot',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-chariot-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      "Boosts all Speed rolls (Flat, Relative, Tradeoff & Conversion) by 4.5× and Stheno's Swiftness to 15×.",
    boostedLabels: ['4.5× Speed', "15× Stheno's Swiftness (4.5×3.33)"],
    namedAwakened: ["Stheno's Swiftness"],
  },
  {
    id: 'the-world',
    name: 'The World Tarot Card',
    shortName: 'The World',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-world-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      'Boosts all Vitality rolls (Flat, Relative, Tradeoff, Conversion & On-Proc) by 4.5× and Crystalline Vigor to 15×.',
    boostedLabels: ['4.5× Vitality', '15× Crystalline Vigor (4.5×3.33)'],
    namedAwakened: ['Crystalline Vigor'],
  },
  {
    id: 'the-wheel-of-fortune',
    name: 'The Wheel of Fortune Tarot Card',
    shortName: 'Wheel of Fortune',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-wheel-of-fortune-tarot-card.png',
    dustCost: 30,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      'Boosts Loot, XP & Dust Reward enchants by 4.5× and Ring-exclusive Lucky Streak to 15×.',
    boostedLabels: ['4.5× Reward (Loot / XP / Dust)', '15× Lucky Streak (4.5×3.33)'],
    namedAwakened: ['Lucky Streak'],
  },
  {
    id: 'the-fool',
    name: 'The Fool Tarot Card',
    shortName: 'The Fool',
    kind: 'Tarot Card',
    sprite: 'sprites/artifacts/the-fool-tarot-card.png',
    dustCost: 25,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: TAROT_DROP_SOURCE,
    boostSummary:
      "Boosts Jester's Trick by 15× while suppressing all 8 base stat categories to 0.2×.",
    boostedLabels: ["15× Jester's Trick", '0.2× All 8 Base Stats'],
    namedAwakened: ["Jester's Trick"],
  },

  // --- 2 Live Premium Cards (Premium Diamond Card was cancelled before live release) ---
  {
    id: 'premium-gold-card',
    name: 'Premium Gold Card',
    shortName: 'Gold Card',
    kind: 'Premium Card',
    sprite: 'sprites/artifacts/premium-gold-card.png',
    dustCost: 0,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: 'Battle Pass, Seasonal Milestones & Mystery Chests',
    boostSummary:
      'Highest live Premium Card: removes Tier 1–2 enchants (T3+ only), boosts T3 by 4.25×, and boosts Unique & Awakened by 2.6× at 0 extra dust.',
    boostedLabels: [
      'T3+ Only (0× T1–T2)',
      '2.6× Unique & Awakened',
      '4.25× T3',
      '0 Dust Cost',
    ],
  },
  {
    id: 'premium-silver-card',
    name: 'Premium Silver Card',
    shortName: 'Silver Card',
    kind: 'Premium Card',
    sprite: 'sprites/artifacts/premium-silver-tarot-card.png',
    dustCost: 0,
    dustColor: 'green',
    consumeChancePct: 50,
    dropSource: 'Battle Pass, Seasonal Milestones & Mystery Chests',
    boostSummary:
      'Removes Tier 1 enchants (T2+ only), boosts T2 by 2.17×, and boosts Unique & Awakened by 1.8× at 0 extra dust.',
    boostedLabels: [
      'No T1 (0× T1)',
      '1.8× Unique & Awakened',
      '2.17× T2',
      '0 Dust Cost',
    ],
  },

  // --- 15 Dungeon Artifacts ---
  {
    id: 'precision-cog',
    name: 'Precision Cog',
    shortName: 'Precision Cog',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/precision-cog.png',
    dustCost: 35,
    dustColor: 'purple',
    consumeChancePct: 50,
    dropSource: 'Kogbold Steamworks & Advanced Kogbold Steamworks',
    boostSummary:
      'Removes T1, boosts Attack 9× and Tradeoffs 4.5× (40.5× ATT Tradeoffs!), plus 15× Kogbold/Conducting/EP/Cutlass Awakeneds.',
    boostedLabels: [
      '9× Attack',
      '4.5× Tradeoff (40.5× ATT Tradeoff)',
      'No T1 (2.17× T2)',
      '15× Kogbold Awakenings',
    ],
    namedAwakened: [
      'Kogbold Spirit',
      'Molecular Blade',
      'High Voltage',
      'Artificial Core',
    ],
  },
  {
    id: 'amber-honeycomb',
    name: 'Amber Honeycomb',
    shortName: 'Amber Honeycomb',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/amber-honeycomb.png',
    dustCost: 35,
    dustColor: 'purple',
    consumeChancePct: 50,
    dropSource: 'The Nest & Plagued Nest',
    boostSummary:
      'Removes T1, boosts Dexterity 9× and Summon 4.5× (67.5× Living Hive!), plus 15× Nest/Leaf Bow/Doku Awakeneds.',
    boostedLabels: [
      '9× Dexterity',
      '4.5× Summon',
      'No T1 (2.17× T2)',
      '15× Nest Awakenings',
    ],
    namedAwakened: [
      'Living Hive',
      'Buzzing Bullets',
      "Swarm Tree's Wrath",
      'Apitoxin',
    ],
  },
  {
    id: 'weird-fungus',
    name: 'Weird Fungus',
    shortName: 'Weird Fungus',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/weird-fungus.png',
    dustCost: 35,
    dustColor: 'purple',
    consumeChancePct: 50,
    dropSource: 'Primordial Cavern (Advanced Fungal Cavern, Season 32)',
    boostSummary:
      'Removes T1, boosts Vitality 9× and Relative % Bonuses 4.5× (40.5× Relative VIT!), plus 30× Season 32 Primordial Awakeneds.',
    boostedLabels: [
      '9× Vitality',
      '4.5× Relative % (40.5× Rel VIT)',
      'No T1 (2.17× T2)',
      '30× Primordial Awakenings',
    ],
    namedAwakened: [
      'Life Stream',
      'Endemic Adaptation',
      'Leech Spores',
      'Primal Propagation',
    ],
  },
  {
    id: 'ivory-heart',
    name: 'Ivory Heart',
    shortName: 'Ivory Heart',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/ivory-heart.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Lair of Draconis (Ivory Wyvern)',
    boostSummary:
      'Universal non-stat powerhouse: 7× Damage, Durability, Recovery (Mana/Life Regen) & Casting (Stat Mod / MP Cost), plus 15× Drake Warden & Draconic Gaze.',
    boostedLabels: [
      '7× Damage & Weapon Mods',
      '7× Recovery (Mana/Life Regen)',
      '7× Casting (Stat Mod / MP Cost)',
      '7× Durability (DR)',
      '15× Drake Warden & Draconic Gaze',
    ],
    namedAwakened: ['Drake Warden', 'Draconic Gaze'],
  },
  {
    id: 'ascension-ankh',
    name: 'Ascension Ankh',
    shortName: 'Ascension Ankh',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/ascension-ankh.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Tomb of the Ancients',
    boostSummary:
      "Boosts Life, Dexterity & Defense 7× and DualStat/Tradeoffs 3× (21× HP/DEX/DEF Tradeoffs!), plus 45× Ancient's Blessing & 315× Ancient Artifacts.",
    boostedLabels: [
      '7× HP / DEX / DEF',
      '3× DualStat & Tradeoffs (21× combined)',
      "45× Ancient's Blessing",
      '315× Ancient Artifacts',
    ],
    namedAwakened: ["Ancient's Blessing", 'Ancient Artifacts'],
  },
  {
    id: 'adamantine-ingot',
    name: 'Adamantine Ingot',
    shortName: 'Adamantine Ingot',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/adamantine-ingot.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Infernal Abyss of Demons',
    boostSummary:
      'Boosts Vitality & Attack 7×, Hellfire Edge 15×, and Infernal Anger 105× (15× × 7× ATT).',
    boostedLabels: [
      '7× Attack & Vitality',
      '15× Hellfire Edge',
      '105× Infernal Anger',
    ],
    namedAwakened: ['Hellfire Edge', 'Infernal Anger'],
  },
  {
    id: 'spectral-arrowhead',
    name: 'Spectral Arrowhead',
    shortName: 'Spectral Arrowhead',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/spectral-arrowhead.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Heroic Undead Lair',
    boostSummary:
      'Boosts Wisdom & Dexterity 7×, Soulful Mastery 15×, and Necrotic Knowledge 105× (15× × 7× WIS).',
    boostedLabels: [
      '7× Wisdom & Dexterity',
      '15× Soulful Mastery',
      '105× Necrotic Knowledge',
    ],
    namedAwakened: ['Soulful Mastery', 'Necrotic Knowledge'],
  },
  {
    id: 'fire-coral-branch',
    name: 'Fire Coral Branch',
    shortName: 'Fire Coral Branch',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/fire-coral-branch.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Ocean Trench (Thessal)',
    boostSummary:
      'Boosts Wisdom 7× and Max Mana 7× as separate rules (49× WIS+MP dual-stats!) plus 15× Coral Volley.',
    boostedLabels: [
      '7× Wisdom',
      '7× Max Mana (49× WIS+MP)',
      '15× Coral Volley',
    ],
    namedAwakened: ['Coral Volley'],
  },
  {
    id: 'nightmatter-core',
    name: 'Nightmatter Core',
    shortName: 'Nightmatter Core',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/nightmatter-core.png',
    dustCost: 25,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Nightmatter Rift & Agents of Oryx / Oryx Events',
    boostSummary:
      "Boosts Attack & Dexterity 7× and all four Agents of Oryx Awakeneds (Night's Strength/Wisdom/Tenacity/Soul) by 60×.",
    boostedLabels: [
      '7× Attack & Dexterity',
      "60× Night's Strength / Wisdom / Tenacity / Soul",
    ],
    namedAwakened: [
      "Night's Strength",
      "Night's Wisdom",
      "Night's Tenacity",
      "Night's Soul",
    ],
  },
  {
    id: 'katalund-technology',
    name: 'Katalund Technology',
    shortName: 'Katalund Tech',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/katalund-technology.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Katalund & Neo Katalund',
    boostSummary:
      'Boosts Dexterity & Defense 7×, unlocks/boosts Alien On-Shoot procs 5× (35× DEX/DEF; requires ≥1 Alien gear piece equipped to trigger), Stinger Shards 15×, and Katalonian Matrix Enhancement 105×.',
    boostedLabels: [
      '7× Dexterity & Defense',
      '5× Alien On-Shoot Procs',
      '105× Katalonian Matrix',
      '15× Stinger Shards',
    ],
    namedAwakened: ['Katalonian Matrix Enhancement', 'Stinger Shards'],
  },
  {
    id: 'untaris-technology',
    name: 'Untaris Technology',
    shortName: 'Untaris Tech',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/untaris-technology.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Untaris & Neo Untaris',
    boostSummary:
      'Boosts Wisdom, Max Mana & Magic procs 7×, unlocks/boosts Alien On-Shoot procs 5× (requires ≥1 Alien gear piece equipped), Untarian Matrix Enhancement 105×, and Bubbling Scourge 105×.',
    boostedLabels: [
      '7× Wisdom, Mana & Magic',
      '5× Alien On-Shoot Procs',
      '105× Untarian Matrix',
      '105× Bubbling Scourge',
    ],
    namedAwakened: ['Untarian Matrix Enhancement', 'Bubbling Scourge'],
  },
  {
    id: 'malogia-technology',
    name: 'Malogia Technology',
    shortName: 'Malogia Tech',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/malogia-technology.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Malogia & Neo Malogia',
    boostSummary:
      'Boosts Vitality & Attack 7×, unlocks/boosts Alien On-Shoot procs 5× (requires ≥1 Alien gear piece equipped), Solar Mastery 15×, and Malogian Matrix Enhancement 105×.',
    boostedLabels: [
      '7× Vitality & Attack',
      '5× Alien On-Shoot Procs',
      '105× Malogian Matrix',
      '15× Solar Mastery',
    ],
    namedAwakened: ['Malogian Matrix Enhancement', 'Solar Mastery'],
  },
  {
    id: 'forax-technology',
    name: 'Forax Technology',
    shortName: 'Forax Tech',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/forax-technology.png',
    dustCost: 30,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Forax & Neo Forax',
    boostSummary:
      'Boosts Speed, Max Life & Heal procs 7×, unlocks/boosts Alien On-Shoot procs 5× (requires ≥1 Alien gear piece equipped), Acid Guardian 105×, and Foraxian Matrix Enhancement 105×.',
    boostedLabels: [
      '7× Speed, Life & Heal',
      '5× Alien On-Shoot Procs',
      '105× Foraxian Matrix',
      '105× Acid Guardian',
    ],
    namedAwakened: ['Foraxian Matrix Enhancement', 'Acid Guardian'],
  },
  {
    id: 'freezing-core',
    name: 'Freezing Core',
    shortName: 'Freezing Core',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/freezing-core.png',
    dustCost: 25,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Ice Citadel (Esben)',
    boostSummary:
      'Removes SPD, DEX, Berserk & Weapon Fire Rate (0×!), boosts DEF/Damage Resistance/Armored 4×, Razor Shards/Snow Golems 45×, and Frost Barrier 180×.',
    boostedLabels: [
      '4× DEF / Damage Res / Armored',
      '0× SPD / DEX / Fire Rate',
      '180× Frost Barrier',
      '45× Razor Shards & Snow Golems',
    ],
    namedAwakened: ['Frost Barrier', 'Razor Shards', 'Snow Golems'],
  },
  {
    id: 'permafrost-snowflake',
    name: 'Permafrost Snowflake',
    shortName: 'Permafrost Snowflake',
    kind: 'Dungeon Artifact',
    sprite: 'sprites/artifacts/permafrost-snowflake.png',
    dustCost: 25,
    dustColor: 'red',
    consumeChancePct: 50,
    dropSource: 'Ice Citadel (Esben)',
    boostSummary:
      'Removes Max HP & Max MP (0×!), boosts VIT/WIS/Recovery/Energized/Healing 4×, and Ice Citadel Recovery Uniques by 180×.',
    boostedLabels: [
      '4× VIT / WIS / Recovery',
      '0× Max HP & Max MP',
      '180× Freezing Regen / Permafrost Magic / Eternal Rest.',
    ],
    namedAwakened: [
      'Freezing Regeneration',
      'Permafrost Magic',
      'Eternal Restoration',
    ],
  },
];

export const ARTIFACT_BY_ID: Record<string, ArtifactEntry> = Object.fromEntries(
  ARTIFACTS_CATALOG.map((art) => [art.id, art]),
);

export const MAJOR_ARCANA_TAROTS: ArtifactEntry[] = ARTIFACTS_CATALOG.filter(
  (art) => art.kind === 'Tarot Card',
);

// ============================================================================
// 2. EXACT CLIENT WEIGHT RULES ENGINE
// ============================================================================

interface WeightRule {
  includeOr: string[];
  excludeOr?: string[];
  mult: number;
  reasonTag: string;
}

interface ArtifactRuleDef {
  tierFilterNote?: string;
  tierFilterFallbackLabel?: string; // e.g. 'T3+ Only' for Gold Card on T4 standard enchants
  tierFilterFallbackReason?: string;
  rules: WeightRule[];
}

const ARTIFACT_RULES: Record<string, ArtifactRuleDef> = {
  // Major Arcana Tarot Cards
  'the-devil': {
    rules: [
      { includeOr: ['ATTACK'], mult: 4.5, reasonTag: 'ATT' },
      { includeOr: ['#SHAITANS_MIGHT'], mult: 3.33, reasonTag: "Shaitan's Might" },
    ],
  },
  'the-sun': {
    rules: [
      { includeOr: ['DEXTERITY'], mult: 4.5, reasonTag: 'DEX' },
      { includeOr: ['#PIRATES_EXPERTISE'], mult: 3.33, reasonTag: "Pirate's Expertise" },
    ],
  },
  death: {
    rules: [
      { includeOr: ['DEFENSE'], mult: 4.5, reasonTag: 'DEF' },
      { includeOr: ['#SANDSTONE_RESILIENCE'], mult: 3.33, reasonTag: 'Sandstone Resilience' },
    ],
  },
  'the-tower': {
    rules: [
      { includeOr: ['LIFE'], mult: 4.5, reasonTag: 'Max HP' },
      { includeOr: ['#VAMPIRIC_LIFEFORCE'], mult: 3.33, reasonTag: 'Vampiric Lifeforce' },
    ],
  },
  'the-moon': {
    rules: [
      { includeOr: ['MANA'], mult: 4.5, reasonTag: 'Max MP' },
      { includeOr: ['#MERMAID_MAGIC'], mult: 3.33, reasonTag: 'Mermaid Magic' },
    ],
  },
  'the-magician': {
    rules: [
      { includeOr: ['WISDOM'], mult: 4.5, reasonTag: 'WIS' },
      { includeOr: ['#AVALONS_INTELLECT'], mult: 3.33, reasonTag: "Avalon's Intellect" },
    ],
  },
  'the-chariot': {
    rules: [
      { includeOr: ['SPEED'], mult: 4.5, reasonTag: 'SPD' },
      { includeOr: ['#STHENOS_SWIFTNESS'], mult: 3.33, reasonTag: "Stheno's Swiftness" },
    ],
  },
  'the-world': {
    rules: [
      { includeOr: ['VITALITY'], mult: 4.5, reasonTag: 'VIT' },
      { includeOr: ['#CRYSTALLINE_VIGOR'], mult: 3.33, reasonTag: 'Crystalline Vigor' },
    ],
  },
  'the-wheel-of-fortune': {
    rules: [
      { includeOr: ['REWARD'], mult: 4.5, reasonTag: 'Reward' },
      { includeOr: ['#LUCKY_STREAK'], mult: 3.33, reasonTag: 'Lucky Streak' },
    ],
  },
  'the-fool': {
    rules: [
      {
        includeOr: [
          'ATTACK',
          'DEXTERITY',
          'SPEED',
          'LIFE',
          'MANA',
          'DEFENSE',
          'WISDOM',
          'VITALITY',
        ],
        mult: 0.2,
        reasonTag: 'Suppresses base stats',
      },
      { includeOr: ['#JESTERS_TRICK'], mult: 15, reasonTag: "Jester's Trick" },
    ],
  },

  // Live Premium Cards
  'premium-gold-card': {
    tierFilterNote: 'Removes T1–T2 (T3+ only)',
    tierFilterFallbackLabel: 'T3+ Only',
    tierFilterFallbackReason:
      'Removes T1–T2 rolls at 0 extra dust (guarantees Tier 3+, Unique, or Awakened)',
    rules: [
      { includeOr: ['TIER1', 'TIER2'], mult: 0, reasonTag: 'Removes T1–T2' },
      { includeOr: ['TIER3'], mult: 4.25, reasonTag: 'T3' },
      { includeOr: ['UNIQUE', 'AWAKENED'], mult: 2.6, reasonTag: 'Unique/Awakened' },
    ],
  },
  'premium-silver-card': {
    tierFilterNote: 'Removes T1',
    rules: [
      { includeOr: ['TIER1'], mult: 0, reasonTag: 'Removes T1' },
      { includeOr: ['TIER2'], mult: 2.166, reasonTag: 'T2' },
      { includeOr: ['UNIQUE', 'AWAKENED'], mult: 1.8, reasonTag: 'Unique/Awakened' },
    ],
  },

  // Dungeon Artifacts
  'precision-cog': {
    tierFilterNote: 'Removes T1',
    rules: [
      { includeOr: ['TIER1'], mult: 0, reasonTag: 'Removes T1' },
      { includeOr: ['TIER2'], mult: 2.166, reasonTag: 'T2' },
      { includeOr: ['ATTACK'], mult: 9, reasonTag: 'ATT' },
      { includeOr: ['TRADEOFF'], mult: 4.5, reasonTag: 'Tradeoff' },
      { includeOr: ['#KOGBOLD_SPIRIT'], mult: 15, reasonTag: 'Kogbold Spirit' },
      { includeOr: ['#MOLECULAR_BLADE'], mult: 15, reasonTag: 'Molecular Blade' },
      { includeOr: ['#HIGH_VOLTAGE'], mult: 15, reasonTag: 'High Voltage' },
      { includeOr: ['#ARTIFICIAL_CORE'], mult: 15, reasonTag: 'Artificial Core' },
    ],
  },
  'amber-honeycomb': {
    tierFilterNote: 'Removes T1',
    rules: [
      { includeOr: ['TIER1'], mult: 0, reasonTag: 'Removes T1' },
      { includeOr: ['TIER2'], mult: 2.166, reasonTag: 'T2' },
      { includeOr: ['DEXTERITY'], mult: 9, reasonTag: 'DEX' },
      { includeOr: ['SUMMON'], mult: 4.5, reasonTag: 'Summon' },
      { includeOr: ['#LIVING_HIVE_BEEHEMOTH'], mult: 15, reasonTag: 'Living Hive' },
      { includeOr: ['#BUZZING_BULLETS_STINGER'], mult: 15, reasonTag: 'Buzzing Bullets' },
      { includeOr: ['#SWARM_TREE_WRATH'], mult: 15, reasonTag: "Swarm Tree's Wrath" },
      { includeOr: ['#APITOXIN'], mult: 15, reasonTag: 'Apitoxin' },
    ],
  },
  'weird-fungus': {
    tierFilterNote: 'Removes T1',
    rules: [
      { includeOr: ['TIER1'], mult: 0, reasonTag: 'Removes T1' },
      { includeOr: ['TIER2'], mult: 2.166, reasonTag: 'T2' },
      { includeOr: ['VITALITY'], mult: 9, reasonTag: 'VIT' },
      { includeOr: ['RELATIVEBONUS'], mult: 4.5, reasonTag: 'Relative %' },
      { includeOr: ['#LIFE_STREAM'], mult: 30, reasonTag: 'Life Stream' },
      { includeOr: ['#ENDEMIC_ADAPTATION'], mult: 30, reasonTag: 'Endemic Adaptation' },
      { includeOr: ['#LEECH_SPORES'], mult: 30, reasonTag: 'Leech Spores' },
      { includeOr: ['#PRIMAL_PROPAGATION'], mult: 30, reasonTag: 'Primal Propagation' },
      { includeOr: ['#PRIMORDIAL_AWAKENING'], mult: 30, reasonTag: 'Primordial Awakening' },
    ],
  },
  'ivory-heart': {
    rules: [
      {
        includeOr: ['DAMAGE', 'DURABILITY', 'RECOVERY', 'CASTING'],
        mult: 7,
        reasonTag: 'Damage/Durability/Recovery/Casting',
      },
      { includeOr: ['#DRAKE_WARDEN'], mult: 15, reasonTag: 'Drake Warden' },
      { includeOr: ['#AWAKENED_SNAKE_EYE_RING'], mult: 15, reasonTag: 'Draconic Gaze' },
    ],
  },
  'ascension-ankh': {
    rules: [
      { includeOr: ['LIFE', 'DEXTERITY', 'DEFENSE'], mult: 7, reasonTag: 'HP/DEX/DEF' },
      { includeOr: ['DUALSTAT'], mult: 3, reasonTag: 'DualStat' },
      { includeOr: ['#ANCIENTS_BLESSING'], mult: 15, reasonTag: "Ancient's Blessing" },
      { includeOr: ['#ANCIENT_ARTIFACTS'], mult: 15, reasonTag: 'Ancient Artifacts' },
    ],
  },
  'adamantine-ingot': {
    rules: [
      { includeOr: ['VITALITY', 'ATTACK'], mult: 7, reasonTag: 'VIT/ATT' },
      { includeOr: ['#AWAKENED_DEMON_BLADE'], mult: 15, reasonTag: 'Hellfire Edge' },
      { includeOr: ['#INFERNAL_ANGER'], mult: 15, reasonTag: 'Infernal Anger' },
    ],
  },
  'spectral-arrowhead': {
    rules: [
      { includeOr: ['WISDOM', 'DEXTERITY'], mult: 7, reasonTag: 'WIS/DEX' },
      { includeOr: ['#AWAKENED_DOOM_BOW'], mult: 15, reasonTag: 'Soulful Mastery' },
      { includeOr: ['#NECROTIC_KNOWLEDGE'], mult: 15, reasonTag: 'Necrotic Knowledge' },
    ],
  },
  'fire-coral-branch': {
    rules: [
      { includeOr: ['WISDOM'], mult: 7, reasonTag: 'WIS' },
      { includeOr: ['MANA'], mult: 7, reasonTag: 'Max MP' },
      { includeOr: ['#CORAL_VOLLEY'], mult: 15, reasonTag: 'Coral Volley' },
    ],
  },
  'nightmatter-core': {
    rules: [
      { includeOr: ['ATTACK', 'DEXTERITY'], mult: 7, reasonTag: 'ATT/DEX' },
      { includeOr: ['#NIGHTMATTER_SOUL'], mult: 60, reasonTag: "Night's Soul" },
      { includeOr: ['#NIGHTMATTER_WISDOM'], mult: 60, reasonTag: "Night's Wisdom" },
      { includeOr: ['#NIGHTMATTER_STRENGTH'], mult: 60, reasonTag: "Night's Strength" },
      { includeOr: ['#NIGHTMATTER_TENACITY'], mult: 60, reasonTag: "Night's Tenacity" },
    ],
  },
  'katalund-technology': {
    rules: [
      { includeOr: ['DEXTERITY', 'DEFENSE'], mult: 7, reasonTag: 'DEX/DEF' },
      { includeOr: ['ALIEN'], excludeOr: ['AWAKENED'], mult: 5, reasonTag: 'Alien' },
      { includeOr: ['#AWAKENED_WARLORD_WAND'], mult: 15, reasonTag: 'Stinger Shards' },
      { includeOr: ['#AWAKENED_MATRIX_YELLOW'], mult: 15, reasonTag: 'Katalonian' },
    ],
  },
  'untaris-technology': {
    rules: [
      { includeOr: ['WISDOM', 'MANA', 'MAGIC'], mult: 7, reasonTag: 'WIS/MP/Magic' },
      { includeOr: ['ALIEN'], excludeOr: ['AWAKENED'], mult: 5, reasonTag: 'Alien' },
      { includeOr: ['#AWAKENED_DUELING_DAGGERS'], mult: 15, reasonTag: 'Bubbling Scourge' },
      { includeOr: ['#AWAKENED_MATRIX_BLUE'], mult: 15, reasonTag: 'Untarian' },
    ],
  },
  'malogia-technology': {
    rules: [
      { includeOr: ['VITALITY', 'ATTACK'], mult: 7, reasonTag: 'VIT/ATT' },
      { includeOr: ['ALIEN'], excludeOr: ['AWAKENED'], mult: 5, reasonTag: 'Alien' },
      { includeOr: ['#AWAKENED_SUNS_JUDGEMENT'], mult: 15, reasonTag: 'Solar Mastery' },
      { includeOr: ['#AWAKENED_NEO_SUNS_JUDGEMENT'], mult: 15, reasonTag: 'Solar Mastery' },
      { includeOr: ['#AWAKENED_MATRIX_RED'], mult: 15, reasonTag: 'Malogian' },
    ],
  },
  'forax-technology': {
    rules: [
      { includeOr: ['SPEED', 'LIFE', 'HEAL'], mult: 7, reasonTag: 'SPD/HP/Heal' },
      { includeOr: ['ALIEN'], excludeOr: ['AWAKENED'], mult: 5, reasonTag: 'Alien' },
      { includeOr: ['#AWAKENED_ACIDIC_SLASHER'], mult: 15, reasonTag: 'Acid Guardian' },
      { includeOr: ['#AWAKENED_NEO_ACIDIC_SLASHER'], mult: 15, reasonTag: 'Acid Guardian' },
      { includeOr: ['#AWAKENED_MATRIX_GREEN'], mult: 15, reasonTag: 'Foraxian' },
    ],
  },
  'freezing-core': {
    tierFilterNote: 'Removes SPD, DEX, Berserk & Fire Rate',
    rules: [
      {
        includeOr: ['SPEED', 'DEXTERITY', 'BERSERK', 'WEAPONFIRERATE'],
        mult: 0,
        reasonTag: 'Removed',
      },
      {
        includeOr: ['DEFENSE', 'DAMAGERESISTANCE', 'ARMORED'],
        mult: 4,
        reasonTag: 'DEF/DR/Armored',
      },
      { includeOr: ['#RAZOR_SHARDS'], mult: 45, reasonTag: 'Razor Shards' },
      { includeOr: ['#FROST_BARRIER'], mult: 45, reasonTag: 'Frost Barrier' },
      { includeOr: ['#SNOW_GOLEMS'], mult: 45, reasonTag: 'Snow Golems' },
    ],
  },
  'permafrost-snowflake': {
    tierFilterNote: 'Removes Max HP & Max MP',
    rules: [
      { includeOr: ['LIFE', 'MANA'], mult: 0, reasonTag: 'Removed' },
      {
        includeOr: ['VITALITY', 'WISDOM', 'RECOVERY', 'ENERGIZED', 'HEALING'],
        mult: 4,
        reasonTag: 'VIT/WIS/Recovery',
      },
      { includeOr: ['#FREEZING_REGENERATION'], mult: 45, reasonTag: 'Freezing Regeneration' },
      { includeOr: ['#PERMAFROST_MAGIC'], mult: 45, reasonTag: 'Permafrost Magic' },
      { includeOr: ['#ETERNAL_RESTORATION'], mult: 45, reasonTag: 'Eternal Restoration' },
    ],
  },
};

function snapMultiplier(raw: number): number {
  const nearestInt = Math.round(raw);
  if (Math.abs(raw - nearestInt) < 0.03) return nearestInt;
  const oneDec = Number(raw.toFixed(1));
  if (Math.abs(raw - oneDec) < 0.005) return oneDec;
  return Number(raw.toFixed(2));
}

function formatMultiplier(val: number): string {
  const snapped = snapMultiplier(val);
  return `${snapped}×`;
}

function specificReasonForOrRule(
  rule: WeightRule,
  labels: Set<string>,
): string {
  if (rule.includeOr.length === 1) return rule.reasonTag;
  const map: Record<string, string> = {
    ATTACK: 'ATT',
    DEXTERITY: 'DEX',
    DEFENSE: 'DEF',
    LIFE: 'HP',
    MANA: 'MP',
    WISDOM: 'WIS',
    VITALITY: 'VIT',
    SPEED: 'SPD',
    DAMAGE: 'Damage',
    DURABILITY: 'Durability',
    RECOVERY: 'Recovery',
    CASTING: 'Casting',
    DAMAGERESISTANCE: 'Damage Resistance',
    ARMORED: 'Armored',
    ENERGIZED: 'Energized',
    HEALING: 'Healing',
    MAGIC: 'Magic',
    HEAL: 'Heal',
    UNIQUE: 'Unique',
    AWAKENED: 'Awakened',
  };
  const matched = rule.includeOr
    .filter((l) => labels.has(l))
    .map((l) => map[l] ?? l);
  if (matched.length === 0) return rule.reasonTag;
  return matched.join('/');
}

interface EvaluatedArtifact {
  artifact: ArtifactEntry;
  multiplier: number;
  multiplierLabel: string;
  reason: string;
  tierFilterNote?: string;
  isDedicatedNamed: boolean;
  isTierFilterOnly: boolean;
}

function evaluateArtifactOnSpec(
  artifact: ArtifactEntry,
  labels: Set<string>,
): EvaluatedArtifact | null {
  const def = ARTIFACT_RULES[artifact.id];
  if (!def) return null;

  let mult = 1;
  let isDedicatedNamed = false;
  const parts: string[] = [];

  for (const rule of def.rules) {
    const matchesInclude = rule.includeOr.some((lbl) => labels.has(lbl));
    if (!matchesInclude) continue;
    if (rule.excludeOr && rule.excludeOr.some((lbl) => labels.has(lbl))) continue;
    if (rule.mult === 0) return null; // Pool excludes this enchant!
    mult *= rule.mult;
    if (rule.mult > 1) {
      const tag = specificReasonForOrRule(rule, labels);
      if (rule.includeOr.some((l) => l.startsWith('#'))) {
        isDedicatedNamed = true;
        parts.unshift(`${formatMultiplier(rule.mult)} ${tag}`);
      } else {
        parts.push(`${formatMultiplier(rule.mult)} ${tag}`);
      }
    }
  }

  const snapped = snapMultiplier(mult);
  if (snapped > 1) {
    const reason =
      parts.length > 1
        ? parts.join(' × ')
        : artifact.kind === 'Tarot Card'
          ? `${parts[0]} rolls`
          : parts[0];
    return {
      artifact,
      multiplier: snapped,
      multiplierLabel: formatMultiplier(snapped),
      reason,
      tierFilterNote: def.tierFilterNote,
      isDedicatedNamed,
      isTierFilterOnly: false,
    };
  }

  // Premium Gold Card still helps Tier 4 non-Unique/Awakened enchants by removing T1–T2 at 0 extra dust
  if (
    def.tierFilterFallbackLabel &&
    labels.has('TIER4') &&
    !labels.has('UNIQUE') &&
    !labels.has('AWAKENED')
  ) {
    return {
      artifact,
      multiplier: 1,
      multiplierLabel: def.tierFilterFallbackLabel,
      reason: def.tierFilterFallbackReason ?? 'Removes T1–T2 rolls (T3+ only)',
      tierFilterNote: def.tierFilterNote,
      isDedicatedNamed: false,
      isTierFilterOnly: true,
    };
  }

  return null;
}

// ============================================================================
// 3. COMPLETE NAMED ENCHANTMENT DATABASE (ALL AWAKENED + UNIQUE CLIENT ENCHANTS)
// ============================================================================

interface EnchantSpec {
  id: string;
  displayName: string;
  category: EnchantCategory;
  effectDescription: string;
  labels: string[];
  aliases: string[]; // lowercase match phrases
  noBaseTarotNote?: string;
  rollingTip?: string;
}

const LOCK_COST_REMINDER =
  'Roll Unique/Awakened FIRST at 1× dust (locking slots scales dust 1× → 2× → 4× → 8×).';

const NAMED_ENCHANTS: EnchantSpec[] = [
  // --- 10 Major Arcana Unique Enchants ---
  {
    id: 'shaitans-might',
    displayName: "Shaitan's Might",
    category: 'Unique',
    effectDescription: 'Increases Attack by 5 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'ATTACK', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#SHAITANS_MIGHT'],
    aliases: ["shaitan's might", 'shaitans might'],
    rollingTip:
      `The Devil Tarot Card compounds 4.5× ATT × 3.33× Shaitan's Might = 15× (forge 10× any Tarot → 5× Devil); Precision Cog (9× ATT, no T1) is the top Dungeon Artifact. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'pirates-expertise',
    displayName: "Pirate's Expertise",
    category: 'Unique',
    effectDescription: 'Increases Dexterity by 5 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'DEXTERITY', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#PIRATES_EXPERTISE'],
    aliases: ["pirate's expertise", 'pirates expertise'],
    rollingTip:
      `The Sun Tarot Card compounds 4.5× DEX × 3.33× Pirate's Expertise = 15×; Amber Honeycomb (9× DEX, no T1) and Gold Card (2.6× Unique, T3+ only) also boost it. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'sandstone-resilience',
    displayName: 'Sandstone Resilience',
    category: 'Unique',
    effectDescription: 'Increases Defense by 5 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'DEFENSE', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#SANDSTONE_RESILIENCE'],
    aliases: ['sandstone resilience'],
    rollingTip:
      `Death Tarot Card compounds 4.5× DEF × 3.33× Sandstone Resilience = 15× — the single highest multiplier for this Unique. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'vampiric-lifeforce',
    displayName: 'Vampiric Lifeforce',
    category: 'Unique',
    effectDescription: 'Increases Maximum Life by 40 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'LIFE', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#VAMPIRIC_LIFEFORCE'],
    aliases: ['vampiric lifeforce'],
    rollingTip:
      `The Tower Tarot Card compounds 4.5× HP × 3.33× Vampiric Lifeforce = 15× — far ahead of 7× HP Dungeon Artifacts. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'mermaid-magic',
    displayName: 'Mermaid Magic',
    category: 'Unique',
    effectDescription: 'Increases Maximum Mana by 65 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'MANA', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#MERMAID_MAGIC'],
    aliases: ['mermaid magic'],
    rollingTip:
      `The Moon Tarot Card compounds 4.5× Max MP × 3.33× Mermaid Magic = 15×; Untaris Tech or Fire Coral Branch give 7×. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'avalons-intellect',
    displayName: "Avalon's Intellect",
    category: 'Unique',
    effectDescription: 'Increases Wisdom by 6.6 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'WISDOM', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#AVALONS_INTELLECT'],
    aliases: ["avalon's intellect", 'avalons intellect'],
    rollingTip:
      `The Magician Tarot Card compounds 4.5× WIS × 3.33× Avalon's Intellect = 15×. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'sthenos-swiftness',
    displayName: "Stheno's Swiftness",
    category: 'Unique',
    effectDescription: 'Increases Speed by 8 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'SPEED', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#STHENOS_SWIFTNESS'],
    aliases: ["stheno's swiftness", 'sthenos swiftness'],
    rollingTip:
      `The Chariot Tarot Card compounds 4.5× SPD × 3.33× Stheno's Swiftness = 15×. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'crystalline-vigor',
    displayName: 'Crystalline Vigor',
    category: 'Unique',
    effectDescription: 'Increases Vitality by 6.6 (Unique, any slot).',
    labels: ['STAT', 'SINGLESTAT', 'VITALITY', 'FLATBONUS', 'ROLLABLE', 'UNIQUE', '#CRYSTALLINE_VIGOR'],
    aliases: ['crystalline vigor'],
    rollingTip:
      `The World Tarot Card compounds 4.5× VIT × 3.33× Crystalline Vigor = 15×; Weird Fungus (9× VIT, no T1) is the top Dungeon Artifact. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'lucky-streak',
    displayName: 'Lucky Streak',
    category: 'Unique',
    effectDescription: 'Increases XP, Loot, and Dust received by 3% (Ring-exclusive Unique).',
    labels: ['REWARD', 'DUALREWARDBONUS', 'UNIQUE', 'ROLLABLE', '#LUCKY_STREAK'],
    aliases: ['lucky streak'],
    rollingTip:
      `Always roll Lucky Streak FIRST at 1× dust on your Loot Swap Ring using Wheel of Fortune (15× = 4.5× Reward × 3.33× Lucky Streak; forge 10× any Tarot → 5× Wheel), or Premium Gold Card (2.6× Unique, T3+ only).`,
  },
  {
    id: 'jesters-trick',
    displayName: "Jester's Trick",
    category: 'Unique',
    effectDescription: 'Increases Maximum Life & Mana by 10 and all other stats by 1 (Unique).',
    labels: ['STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE', '#JESTERS_TRICK'],
    aliases: ["jester's trick", 'jesters trick'],
    rollingTip:
      `The Fool Tarot Card is built for Jester's Trick: 15× weight while slashing all 8 base stat pools to 0.2×. ${LOCK_COST_REMINDER}`,
  },

  // --- Rollable Unique Weapon / Armor / Ability / Ice Citadel Enchants ---
  {
    id: 'flurry-of-blows',
    displayName: 'Flurry of Blows',
    category: 'Unique',
    effectDescription:
      'Increases weapon fire rate by 35%, decreases weapon damage by 20% (Unique weapon tradeoff).',
    labels: ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONFIRERATE', 'ROLLABLE', 'UNIQUE'],
    aliases: ['flurry of blows'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Unique weapon tradeoffs — use Ivory Heart (7× Damage), Precision Cog (4.5× Tradeoff), or Premium Gold Card (2.6× Unique, T3+ only)!',
    rollingTip:
      `Roll Flurry of Blows FIRST at 1× dust with Ivory Heart (7× Damage), Precision Cog (4.5× Tradeoff, no T1), or Premium Gold Card (2.6× Unique, T3+ only). Never use Freezing Core — it zeroes Fire Rate (0×)!`,
  },
  {
    id: 'overwhelming-strikes',
    displayName: 'Overwhelming Strikes',
    category: 'Unique',
    effectDescription:
      'Increases weapon damage by 35%, decreases weapon fire rate by 20% (Unique weapon tradeoff).',
    labels: ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONDAMAGE', 'ROLLABLE', 'UNIQUE'],
    aliases: ['overwhelming strikes'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Unique weapon tradeoffs — use Ivory Heart (7× Damage), Precision Cog (4.5× Tradeoff), or Premium Gold Card (2.6× Unique, T3+ only)!',
    rollingTip:
      `Roll Overwhelming Strikes FIRST at 1× dust with Ivory Heart (7× Damage), Precision Cog (4.5× Tradeoff, no T1), or Premium Gold Card (2.6× Unique, T3+ only). Mutually exclusive with Damage Bonus & Fire Rate.`,
  },
  {
    id: 'unholy-spirits',
    displayName: 'Unholy Spirits',
    category: 'Unique',
    effectDescription:
      '10% chance on shoot to summon an Unholy Spirit dealing 150 DPS for 5s (0.4s CD, Weapon Unique).',
    labels: ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONFIRERATE', 'SUMMON', 'ROLLABLE', 'UNIQUE'],
    aliases: ['unholy spirits'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Unholy Spirits — use Ivory Heart (7× Damage), Precision Cog (4.5× Tradeoff), or Amber Honeycomb (4.5× Summon)!',
    rollingTip:
      'Ivory Heart (7×) leads in raw multiplier, while Precision Cog (4.5×) and Amber Honeycomb (4.5×) also prune T1. Avoid Freezing Core (0× Fire Rate).',
  },
  {
    id: 'ascension-of-geb',
    displayName: 'Ascension of Geb',
    category: 'Unique',
    effectDescription: 'Gain +25 Max HP, +25 Max MP, and +3 ATT (Weapon Unique).',
    labels: ['WEAPON', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE'],
    aliases: ['ascension of geb'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Ascension of Geb (it carries DUALSTAT + UNIQUE, not ATTACK/LIFE/MANA labels). Use Ascension Ankh (3× DualStat) or Premium Gold Card (2.6× Unique)!',
    rollingTip:
      `Ascension Ankh (3× DualStat) and Premium Gold Card (2.6× Unique, T3+ only) are the top boosters. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'ascension-of-bes',
    displayName: 'Ascension of Bes',
    category: 'Unique',
    effectDescription: 'Gain +25 Max HP, +25 Max MP, and +3 DEF (Armor Unique).',
    labels: ['ARMOR', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE'],
    aliases: ['ascension of bes'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Ascension of Bes (it carries DUALSTAT + UNIQUE, not DEFENSE/LIFE/MANA labels). Use Ascension Ankh (3× DualStat) or Premium Gold Card (2.6× Unique)!',
  },
  {
    id: 'ascension-of-nut',
    displayName: 'Ascension of Nut',
    category: 'Unique',
    effectDescription: 'Gain +25 Max HP, +25 Max MP, and +3 WIS (Ability Unique).',
    labels: ['ABILITY', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE'],
    aliases: ['ascension of nut'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Ascension of Nut (it carries DUALSTAT + UNIQUE, not WISDOM/LIFE/MANA labels). Use Ascension Ankh (3× DualStat) or Premium Gold Card (2.6× Unique)!',
  },
  {
    id: 'augment-overload',
    displayName: 'Augment: Overload',
    category: 'Unique',
    effectDescription: 'Gain +8% weapon damage; lose −30 Max HP (Weapon Unique tradeoff).',
    labels: ['WEAPON', 'DAMAGE', 'WEAPONDAMAGE', 'TRADEOFF', 'STAT', 'SINGLESTAT', 'LIFE', 'UNIQUE', 'ROLLABLE'],
    aliases: ['augment: overload', 'augment overload'],
    rollingTip:
      'Ivory Heart (7× Damage), Ascension Ankh (7× LIFE), Forax Tech (7× LIFE), and Precision Cog (4.5× Tradeoff, no T1) all boost Augment: Overload.',
  },
  {
    id: 'augment-overdrive',
    displayName: 'Augment: Overdrive',
    category: 'Unique',
    effectDescription: 'Gain +8% weapon fire rate; lose −5 DEF (Weapon Unique tradeoff).',
    labels: ['WEAPON', 'DAMAGE', 'WEAPONFIRERATE', 'TRADEOFF', 'STAT', 'SINGLESTAT', 'DEFENSE', 'UNIQUE', 'ROLLABLE'],
    aliases: ['augment: overdrive', 'augment overdrive'],
    rollingTip:
      'Ivory Heart (7× Damage), Katalund Tech (7× DEF), Ascension Ankh (7× DEF), and Precision Cog (4.5× Tradeoff) boost it; Freezing Core zeroes it (0× Fire Rate).',
  },
  {
    id: 'arcane-battery',
    displayName: 'Arcane Battery',
    category: 'Unique',
    effectDescription: 'Gain +95 Max MP (Ability Unique).',
    labels: ['ABILITY', 'STAT', 'SINGLESTAT', 'MANA', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'],
    aliases: ['arcane battery'],
    rollingTip:
      'Use Untaris Tech (7× MP), Fire Coral Branch (7× MP), The Moon Tarot (4.5× MP), or Premium Gold Card (2.6× Unique, T3+ only).',
  },
  {
    id: 'candy-coated',
    displayName: 'Candy-Coated',
    category: 'Unique',
    effectDescription: 'Gain +10 DEF, lose −5 DEX (Armor Unique tradeoff — huge DEF budget for scaling builds).',
    labels: ['ARMOR', 'STAT', 'DUALSTAT', 'TRADEOFF', 'FLATBONUS', 'DEFENSE', 'ROLLABLE', 'UNIQUE'],
    aliases: ['candy-coated', 'candy coated'],
    rollingTip:
      `Ascension Ankh compounds 7× DEF × 3× DualStat = 21×! Katalund Tech (7× DEF), Precision Cog (4.5× Tradeoff, no T1), Death Tarot (4.5× DEF), and Gold Card (2.6× Unique) are strong backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'freezing-regeneration',
    displayName: 'Freezing Regeneration',
    category: 'Unique',
    effectDescription:
      '+6/s Life Regen (doubled OOC); when hit below 40% HP gain 85 HP/s Healing for 2s (20s CD, Armor Unique).',
    labels: ['ARMOR', 'RECOVERY', 'LIFEREGEN', 'FLATREGEN', 'ROLLABLE', 'HEALING', 'UNIQUE', '#FREEZING_REGENERATION'],
    aliases: ['freezing regeneration'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Freezing Regeneration — Permafrost Snowflake gives a massive 180× (45× named × 4× Recovery/Healing)!',
  },
  {
    id: 'permafrost-magic',
    displayName: 'Permafrost Magic',
    category: 'Unique',
    effectDescription:
      '+3/s Mana Regen (doubled OOC); on ability below 50% MP gain 75 MP/s Energized for 2s (20s CD, Ability Unique).',
    labels: ['ABILITY', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'ENERGIZED', 'UNIQUE', '#PERMAFROST_MAGIC'],
    aliases: ['permafrost magic'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Permafrost Magic — Permafrost Snowflake gives a massive 180× (45× named × 4× Recovery/Energized)!',
  },
  {
    id: 'eternal-restoration',
    displayName: 'Eternal Restoration',
    category: 'Unique',
    effectDescription: '+8/s Life Regen and +4/s Mana Regen (doubled OOC, Ring Unique).',
    labels: ['RING', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'LIFEREGEN', 'UNIQUE', '#ETERNAL_RESTORATION'],
    aliases: ['eternal restoration'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Eternal Restoration — Permafrost Snowflake gives 180× (45× named × 4× Recovery)!',
  },
  {
    id: 'frost-barrier',
    displayName: 'Frost Barrier',
    category: 'Unique',
    effectDescription:
      '−3% incoming damage; when hit below 80% HP gain Armored + 5 DEF for 4s (20s CD, Armor Unique).',
    labels: ['ARMOR', 'UNIQUE', 'ROLLABLE', 'ARMORED', 'DURABILITY', 'DAMAGERESISTANCE', '#FROST_BARRIER'],
    aliases: ['frost barrier'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Frost Barrier — Freezing Core gives 180× (45× named × 4× DR/Armored)!',
  },
  {
    id: 'razor-shards',
    displayName: 'Razor Shards',
    category: 'Unique',
    effectDescription:
      '+3% Weapon Damage; on shoot fire 2 piercing 35 AP ice shards (0.4s CD, Weapon Unique).',
    labels: ['WEAPON', 'WEAPONDAMAGE', 'BULLETCREATE', 'ROLLABLE', 'UNIQUE', '#RAZOR_SHARDS'],
    aliases: ['razor shards'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Razor Shards — use Freezing Core (45×) or Premium Gold Card (2.6× Unique, T3+ only)!',
  },
  {
    id: 'snow-golems',
    displayName: 'Snow Golems',
    category: 'Unique',
    effectDescription:
      '−6% MP Cost; on ability summon a controllable Snow Golem dealing 100–150 damage + Slow (Ability Unique).',
    labels: ['ABILITY', 'MPCOSTREDUCTION', 'SUMMON', 'UNIQUE', 'ROLLABLE', '#SNOW_GOLEMS'],
    aliases: ['snow golems'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Snow Golems — use Freezing Core (45×) or Amber Honeycomb (4.5× Summon)!',
  },

  // --- All Awakened Enchants (Live Dec 2026 Client) ---
  {
    id: 'katalonian-matrix-enhancement',
    displayName: 'Katalonian Matrix Enhancement',
    category: 'Awakened',
    effectDescription: '+4 DEX and gain DEX equal to 33% of bonus DEF (Neo Protective Matrix Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'DEXTERITY', 'ALIEN', 'NEO_ALIEN', '#AWAKENED_MATRIX_YELLOW'],
    aliases: ['katalonian matrix enhancement', 'katalonian matrix'],
    rollingTip:
      `Roll FIRST at 1× dust with Katalund Technology (105× = 15× Katalonian × 7× DEX)! Amber Honeycomb (9× DEX, no T1) and The Sun Tarot (4.5× DEX) are distant backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'untarian-matrix-enhancement',
    displayName: 'Untarian Matrix Enhancement',
    category: 'Awakened',
    effectDescription: '+6 WIS and gain WIS equal to 33% of bonus DEF (Neo Protective Matrix Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'WISDOM', 'ALIEN', 'NEO_ALIEN', '#AWAKENED_MATRIX_BLUE'],
    aliases: ['untarian matrix enhancement', 'untarian matrix'],
    rollingTip:
      `Roll FIRST at 1× dust with Untaris Technology for 105× (15× Untarian × 7× WIS). The Magician Tarot gives 4.5× WIS as a budget backup. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'malogian-matrix-enhancement',
    displayName: 'Malogian Matrix Enhancement',
    category: 'Awakened',
    effectDescription: '+6 VIT and gain VIT equal to 33% of bonus DEF (Neo Protective Matrix Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'VITALITY', 'ALIEN', 'NEO_ALIEN', '#AWAKENED_MATRIX_RED'],
    aliases: ['malogian matrix enhancement', 'malogian matrix'],
    rollingTip:
      `Malogia Technology hits 105× (15× Malogian × 7× VIT); Weird Fungus is a huge backup at 40.5× (9× VIT × 4.5× Relative, no T1)! ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'foraxian-matrix-enhancement',
    displayName: 'Foraxian Matrix Enhancement',
    category: 'Awakened',
    effectDescription: '+6 SPD and gain SPD equal to 33% of bonus DEF (Neo Protective Matrix Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'SPEED', 'ALIEN', 'NEO_ALIEN', '#AWAKENED_MATRIX_GREEN'],
    aliases: ['foraxian matrix enhancement', 'foraxian matrix'],
    rollingTip:
      `Roll FIRST at 1× dust with Forax Technology for 105× (15× Foraxian × 7× SPD); The Chariot Tarot (4.5× SPD) and Weird Fungus (4.5× Relative) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'hellfire-edge',
    displayName: 'Hellfire Edge',
    category: 'Awakened',
    effectDescription:
      '3 hellfire slashes fire in a tighter cone (105–125 dmg each) and gain DEX equal to 33% of bonus VIT (Demon Blade Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#AWAKENED_DEMON_BLADE'],
    aliases: ['hellfire edge'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Hellfire Edge — roll with Adamantine Ingot (15×) or Premium Gold Card (2.6× Awakened, T3+ only)!',
    rollingTip:
      `Farm Adamantine Ingot from Infernal Abyss of Demons (15×) and roll FIRST at 1× dust. Never use Freezing Core — it zeroes WEAPONFIRERATE enchants (0×)!`,
  },
  {
    id: 'infernal-anger',
    displayName: 'Infernal Anger',
    category: 'Awakened',
    effectDescription:
      '+6 ATT and 5% DR; shooting >70% HP self-inflicts Bleeding/Sick, shooting ≤70% HP grants +20% extra DR (25% total, Berserker’s Breastplate Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'ATTACK', 'SINGLESTAT', 'DURABILITY', 'DAMAGERESISTANCE', '#INFERNAL_ANGER'],
    aliases: ['infernal anger'],
    rollingTip:
      `Adamantine Ingot compounds 15× Infernal Anger × 7× ATT = 105×! Precision Cog (9× ATT), Ivory Heart (7× Durability), and The Devil Tarot (4.5× ATT) also help. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'high-voltage',
    displayName: 'High Voltage',
    category: 'Awakened',
    effectDescription:
      'Fires a WIS-scaling lightning blast every 1s (200 base + 5/WIS, +1 target per 30 WIS >50, plus shockblast, Conducting Wand Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#HIGH_VOLTAGE'],
    aliases: ['high voltage'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts High Voltage — roll with Precision Cog (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
    rollingTip:
      'Precision Cog (15×, no T1) is mandatory for High Voltage; roll FIRST at 1× dust. Avoid Freezing Core (0× Fire Rate).',
  },
  {
    id: 'artificial-core',
    displayName: 'Artificial Core',
    category: 'Awakened',
    effectDescription:
      'Fires 6 converging armor-piercing bullets at 65% fire rate dealing 50–70 damage each (Staff of Extreme Prejudice Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#ARTIFICIAL_CORE'],
    aliases: ['artificial core'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Artificial Core — roll with Precision Cog (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
    rollingTip:
      'Use Precision Cog (15×, no T1) from Kogbold Steamworks FIRST at 1× dust. Avoid Freezing Core (0× Fire Rate).',
  },
  {
    id: 'kogbold-spirit',
    displayName: 'Kogbold Spirit',
    category: 'Awakened',
    effectDescription:
      '−5 DEF; on shoot while above 90% HP gain +4 ATT and +4 DEX for 1s (0.8s CD, Overclocking Amulet Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'PROCATTACK', 'PROCDEXTERITY', 'OHSHOOTSTAT', '#KOGBOLD_SPIRIT'],
    aliases: ['kogbold spirit'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Kogbold Spirit (uses PROCATTACK/PROCDEXTERITY, not base ATTACK/DEXTERITY) — use Precision Cog (15×) or Premium Gold Card (2.6×)!',
  },
  {
    id: 'molecular-blade',
    displayName: 'Molecular Blade',
    category: 'Awakened',
    effectDescription:
      'Fires two armor-piercing shots: main 180–235 dmg at 100% RoF + side 30–55 dmg at 150% RoF (Pirate King’s Cutlass Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#MOLECULAR_BLADE'],
    aliases: ['molecular blade'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Molecular Blade — use Precision Cog (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'apitoxin',
    displayName: 'Apitoxin',
    category: 'Awakened',
    effectDescription:
      'Fires a WIS-scaling cursor poison every 1s (350 base + 20/WIS over 3s, growing radius, Doku No Ken Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#APITOXIN'],
    aliases: ['apitoxin'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Apitoxin — roll with Amber Honeycomb (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'swarm-trees-wrath',
    displayName: "Swarm Tree's Wrath",
    category: 'Awakened',
    effectDescription:
      'Adds twin side bursts of 25 armor-piercing insect projectiles alongside the main shot (Leaf Bow Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#SWARM_TREE_WRATH'],
    aliases: ["swarm tree's wrath", 'swarm trees wrath'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card boosts Swarm Tree's Wrath — roll with Amber Honeycomb (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!",
  },
  {
    id: 'buzzing-bullets',
    displayName: 'Buzzing Bullets',
    category: 'Awakened',
    effectDescription:
      'Adds a burst of 80 armor-piercing bee bullets alongside your attacks (Queen’s Stinger Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONRANGE', 'WEAPONFIRERATE', '#BUZZING_BULLETS_STINGER'],
    aliases: ['buzzing bullets'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Buzzing Bullets — use Amber Honeycomb (15× + removes T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'living-hive',
    displayName: 'Living Hive',
    category: 'Awakened',
    effectDescription:
      '+60 HP, +5 SPD, and releases attacking bees when hit for >40 damage (2s CD, Beehemoth Armor Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'SUMMON', '#LIVING_HIVE_BEEHEMOTH'],
    aliases: ['living hive'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Living Hive — Amber Honeycomb gives a huge 67.5× (15× Living Hive × 4.5× Summon, no T1)!',
  },
  {
    id: 'drake-warden',
    displayName: 'Drake Warden',
    category: 'Awakened',
    effectDescription:
      '+40 Max HP, +2 ATT, and summons a random Drake follower on ability use (30s CD, LoD Dragon Armors Awakened).',
    labels: ['STAT', 'DUALSTAT', 'FLATBONUS', 'AWAKENED', 'ROLLABLE', 'SUMMON', '#DRAKE_WARDEN'],
    aliases: ['drake warden'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Drake Warden — roll with Ivory Heart (15×) or Amber Honeycomb (4.5× Summon, no T1)!',
  },
  {
    id: 'draconic-gaze',
    displayName: 'Draconic Gaze',
    category: 'Awakened',
    effectDescription:
      '+50 Max MP and grants Damaging for 2s every 5s on ability use (Snake Eye Ring Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DAMAGING', 'SINGLESTAT', '#AWAKENED_SNAKE_EYE_RING'],
    aliases: ['draconic gaze'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Draconic Gaze — use Ivory Heart (15×) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'ancients-blessing',
    displayName: "Ancient's Blessing",
    category: 'Awakened',
    effectDescription:
      '+30 Max HP, +3 DEX, and +3 DEF (Tomb Rings Awakened: Pyramid / Nile / Sphinx).',
    labels: ['STAT', 'DUALSTAT', 'FLATBONUS', 'AWAKENED', 'ROLLABLE', '#ANCIENTS_BLESSING'],
    aliases: ["ancient's blessing", 'ancients blessing'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card boosts Ancient's Blessing — Ascension Ankh compounds 15× × 3× DualStat = 45×!",
  },
  {
    id: 'ancient-artifacts',
    displayName: 'Ancient Artifacts',
    category: 'Awakened',
    effectDescription:
      '+3 DEX, +3 DEF, +3 SPD and summons Pyramid (Weakens), Nile (20 HP/s), & Sphinx (275 DPS) artifacts (Snakeskin Armor Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'SUMMON', 'DUALSTAT', 'SPEED', 'DEXTERITY', 'DEFENSE', '#ANCIENT_ARTIFACTS'],
    aliases: ['ancient artifacts'],
    rollingTip:
      `Ascension Ankh compounds 15× Ancient Artifacts × 7× DEX/DEF × 3× DualStat = 315×!! Amber Honeycomb (40.5× = 9× DEX × 4.5× Summon) is a strong backup. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'soulful-mastery',
    displayName: 'Soulful Mastery',
    category: 'Awakened',
    effectDescription:
      '1111 base dmg soul arrows at 18% RoF with extended range; +33% ATT of bonus WIS & +33% WIS of bonus ATT (Doom Bow Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', '#AWAKENED_DOOM_BOW'],
    aliases: ['soulful mastery'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Soulful Mastery — roll with Spectral Arrowhead (15×) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'necrotic-knowledge',
    displayName: 'Necrotic Knowledge',
    category: 'Awakened',
    effectDescription:
      '−10% Ability MP Cost and +20% WIS of bonus WIS (Ring of Skeletal Specters Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WISDOM', 'SINGLESTAT', 'STAT', 'RELATIVEBONUS', 'CASTING', 'MPCOSTREDUCTION', '#NECROTIC_KNOWLEDGE'],
    aliases: ['necrotic knowledge'],
    rollingTip:
      `Spectral Arrowhead compounds 15× Necrotic Knowledge × 7× WIS = 105×! Ivory Heart (7× Casting), Untaris Tech (7× WIS), and The Magician Tarot (4.5× WIS) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'coral-volley',
    displayName: 'Coral Volley',
    category: 'Awakened',
    effectDescription:
      '+5 DEX and fires a varying extra volley of 10–20 armor-piercing arrows (Coral Bow Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'SINGLESTAT', 'DEXTERITY', '#CORAL_VOLLEY'],
    aliases: ['coral volley'],
    rollingTip:
      `Fire Coral Branch gives 15×; Amber Honeycomb (9× DEX, no T1) and The Sun Tarot (4.5× DEX) are solid alternatives. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'bubbling-scourge',
    displayName: 'Bubbling Scourge',
    category: 'Awakened',
    effectDescription:
      '+5 WIS, −60 HP; on enemy hit chance to summon WIS-scaling Bubblarions (50–70 + 3 per WIS >50, Dueling Daggers / Neo Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'TRADEOFF', 'DUALSTAT', 'SUMMON', 'WISDOM', 'LIFE', 'ALIEN', '#AWAKENED_DUELING_DAGGERS'],
    aliases: ['bubbling scourge'],
    rollingTip:
      `Untaris Technology compounds 15× Bubbling Scourge × 7× WIS = 105×! Ascension Ankh (21× = 7× HP × 3× DualStat) is the best backup. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'solar-mastery',
    displayName: 'Solar Mastery',
    category: 'Awakened',
    effectDescription:
      '1111 base dmg solar arrows with extended range; +33% ATT of bonus VIT & +33% VIT of bonus ATT (Sun’s Judgement / Neo Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', 'ALIEN', '#AWAKENED_SUNS_JUDGEMENT'],
    aliases: ['solar mastery'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Solar Mastery — roll with Malogia Technology (15×) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'acid-guardian',
    displayName: 'Acid Guardian',
    category: 'Awakened',
    effectDescription:
      'Heavy acid slashes (350–400 base / 650–700 Neo) with extended range, +5 SPD, and +33% ATT of bonus SPD (Acidic Slasher / Neo Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', 'SINGLESTAT', 'SPEED', 'ATTACK', 'CONVERSIONBONUS', 'ALIEN', '#AWAKENED_ACIDIC_SLASHER'],
    aliases: ['acid guardian', 'neo acidic awakening'],
    rollingTip:
      `Forax Technology compounds 15× Acid Guardian × 7× SPD = 105×! Precision Cog (9× ATT) and The Devil / The Chariot Tarots (4.5×) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'stinger-shards',
    displayName: 'Stinger Shards',
    category: 'Awakened',
    effectDescription:
      '20% on shoot to spawn a Nano Platinum Stinger (75–100 AP shots + explodes into 3× 100–200 AP shots, Warlord Wand Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', 'SUMMON', '#AWAKENED_WARLORD_WAND'],
    aliases: ['stinger shards'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Stinger Shards — use Katalund Technology (15×) or Amber Honeycomb (4.5× Summon)!',
  },
  {
    id: 'nights-strength',
    displayName: "Night's Strength",
    category: 'Awakened',
    effectDescription: '+4.5% Weapon Damage and +4.5% Fire Rate (Agents of Oryx Weapons Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', '#NIGHTMATTER_STRENGTH'],
    aliases: ["night's strength", 'nights strength'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card boosts Night's Strength — use Nightmatter Core (60×) or Premium Gold Card (2.6× Awakened, T3+ only)!",
  },
  {
    id: 'nights-wisdom',
    displayName: "Night's Wisdom",
    category: 'Awakened',
    effectDescription: '−10% Ability MP Cost, +3 WIS, and +3 DEF (Agents of Oryx Abilities Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'CASTING', 'MPCOSTREDUCTION', 'FLATBONUS', 'DUALSTAT', 'WISDOM', 'DEFENSE', '#NIGHTMATTER_WISDOM'],
    aliases: ["night's wisdom", 'nights wisdom'],
    rollingTip:
      `Nightmatter Core gives a massive 60×! Ascension Ankh (21× = 7× DEF × 3× DualStat), Ivory Heart (7× Casting), and Magician/Death Tarots (4.5×) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'nights-tenacity',
    displayName: "Night's Tenacity",
    category: 'Awakened',
    effectDescription: '−5% incoming damage and +20 Max HP (Agents of Oryx Armors Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DURABILITY', 'DAMAGERESISTANCE', 'SINGLESTAT', 'LIFE', 'FLATBONUS', '#NIGHTMATTER_TENACITY'],
    aliases: ["night's tenacity", 'nights tenacity'],
    rollingTip:
      `Nightmatter Core gives 60×; Ivory Heart (7× Durability), Ascension Ankh (7× HP), and The Tower Tarot (4.5× HP) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'nights-soul',
    displayName: "Night's Soul",
    category: 'Awakened',
    effectDescription: '+20 HP & MP, +2 to all other stats, and +2% Loot/Dust/XP (Agents of Oryx Rings Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'FLATBONUS', 'DUALREWARDBONUS', '#NIGHTMATTER_SOUL'],
    aliases: ["night's soul", 'nights soul'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card boosts Night's Soul — use Nightmatter Core (60×) or Ascension Ankh (3× DualStat)!",
  },
  {
    id: 'life-stream',
    displayName: 'Life Stream',
    category: 'Awakened',
    effectDescription:
      '+70% MP cost; on ability fires 8 VIT-scaling AP shots (35 + 4/VIT >50) and heals 8 HP on hit while VIT-boosted (Sandstone Seal Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'CASTING', 'AWAKENEDABILITY', '#LIFE_STREAM'],
    aliases: ['life stream'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Life Stream — roll with Weird Fungus from Primordial Cavern (30× + removes T1) or Ivory Heart (7× Casting)!',
  },
  {
    id: 'endemic-adaptation',
    displayName: 'Endemic Adaptation',
    category: 'Awakened',
    effectDescription:
      '+40 HP; each unique debuff grants stacking +10 VIT & VIT-scaling 20 HP/s Healing for 10s (Fungal Breastplate Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'SINGLESTAT', 'ONHITSTAT', 'PROCVITALITY', 'STAT', 'LIFE', '#ENDEMIC_ADAPTATION'],
    aliases: ['endemic adaptation'],
    rollingTip:
      `Weird Fungus (Primordial Cavern) gives 30× (+ removes T1); Ascension Ankh (7× HP), Forax Tech (7× HP), and The Tower Tarot (4.5× HP) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'leech-spores',
    displayName: 'Leech Spores',
    category: 'Awakened',
    effectDescription:
      '+20% MP cost; Healing Mushrooms heal 50 HP/s and emit VIT-scaling AP spores with 15% life steal (Tome of the Mushroom Tribes Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'CASTING', 'STAT', 'AWAKENEDABILITY', '#LEECH_SPORES'],
    aliases: ['leech spores'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Leech Spores — roll with Weird Fungus from Primordial Cavern (30× + removes T1) or Ivory Heart (7× Casting)!',
  },
  {
    id: 'primal-propagation',
    displayName: 'Primal Propagation',
    category: 'Awakened',
    effectDescription:
      '+30% MP cost; Cnidarians emit growing VIT-scaling bursts and pop into 12×250 bullets + Healing when stepped on (Bottled Medusozoan Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'CASTING', 'AWAKENEDABILITY', '#PRIMAL_PROPAGATION'],
    aliases: ['primal propagation'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Primal Propagation — roll with Weird Fungus from Primordial Cavern (30× + removes T1) or Ivory Heart (7× Casting)!',
  },
  {
    id: 'primordial-cavern-awakenings',
    displayName: 'Season 32 Primordial Cavern Awakenings',
    category: 'Awakened',
    effectDescription:
      'Primordial Cavern (Advanced Fungal Cavern) Season 32 Ability & Tome Awakenings (Life Stream, Leech Spores, Primal Propagation & Endemic Adaptation).',
    labels: ['AWAKENED', 'ROLLABLE', 'CASTING', 'AWAKENEDABILITY', '#PRIMORDIAL_AWAKENING'],
    aliases: [
      'primordial cavern ability awakenings',
      'primordial cavern tome awakenings',
      'primordial cavern awakenings',
    ],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Primordial Cavern Ability Awakenings — farm Weird Fungus in Primordial Cavern (30× + removes T1) or use Ivory Heart (7× Casting)!',
    rollingTip:
      `Weird Fungus (Primordial Cavern, 35 Purple Dust) boosts all Season 32 Primordial Awakenings by 30× while pruning T1. Ivory Heart (7× Casting) and Premium Gold Card (2.6× Awakened) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'bone-claws',
    displayName: 'Bone Claws',
    category: 'Awakened',
    effectDescription:
      'Fires two bleeding shots at 70% RoF dealing 70–105 damage + 30/s bleed for 3s (Bone Dagger Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'],
    aliases: ['bone claws'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Bone Claws — roll with Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
    rollingTip:
      `Bone Claws has no dedicated Dungeon Artifact or stat label. Roll FIRST at 1× dust with Premium Gold Card (2.6×) or Silver Card (1.8×). Never use Freezing Core (0× Fire Rate).`,
  },
  {
    id: 'crystal-shards',
    displayName: 'Crystal Shards',
    category: 'Awakened',
    effectDescription:
      '20% on shoot to spawn a crystal shard that explodes into 3× 300–400 AP shots (0.8s CD, Crystal Wand Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', 'SUMMON'],
    aliases: ['crystal shards'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Crystal Shards — use Amber Honeycomb (4.5× Summon, no T1) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'crystalline-channel',
    displayName: 'Crystalline Channel',
    category: 'Awakened',
    effectDescription:
      'Gain DEX equal to 66% of bonus WIS and WIS equal to 66% of bonus DEX (Staff of the Crystal Serpent Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'CONVERSIONBONUS'],
    aliases: ['crystalline channel'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Crystalline Channel — use Ascension Ankh (3× DualStat) or Premium Gold Card (2.6× Awakened, T3+ only)!',
  },
  {
    id: 'masked-gods-dance',
    displayName: "Masked God's Dance",
    category: 'Awakened',
    effectDescription: 'Gain +10 DEX (Robe of the Tlatoani / Mixcoatl Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'DEXTERITY'],
    aliases: ["masked god's dance", 'masked gods dance', "mixcoatl's dance", 'mixcoatls dance'],
    rollingTip:
      `No dedicated Dungeon Artifact exists for Masked God's Dance, so stack DEX boosters: Amber Honeycomb (9× DEX, no T1), Katalund Tech / Ascension Ankh (7× DEX), The Sun Tarot (4.5× DEX), or Gold Card (2.6× Awakened). ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'raijins-dance',
    displayName: "Raijin's Dance",
    category: 'Awakened',
    effectDescription:
      'On ability use, call lightning dealing 450 damage across 3 targets (Tlatoani’s Shroud Awakened).',
    labels: ['AWAKENED', 'ROLLABLE'],
    aliases: ["raijin's dance", 'raijins dance'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card or Dungeon Artifact boosts Raijin's Dance — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!",
  },
  {
    id: 'eye-of-the-spider',
    displayName: 'Eye of the Spider',
    category: 'Awakened',
    effectDescription:
      '+50 Max HP, +5 DEX; on ability fire a massive 800-damage web ball applying 8s Slowed every 16s (Spider’s Eye Ring Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'DAMAGE', 'BULLETCREATE', 'DUALSTAT'],
    aliases: ['eye of the spider'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Eye of the Spider — roll with Ivory Heart (7× Damage), Ascension Ankh (3× DualStat), or Premium Gold Card (2.6× Awakened)!',
  },
  {
    id: 'el-dorados-legacy',
    displayName: "El Dorado's Legacy",
    category: 'Awakened',
    effectDescription:
      'Empowers Crystal Bone Ring with enhanced MP-on-shoot recovery & stats (Crystal Bone Ring Awakened).',
    labels: ['AWAKENED', 'DUALSTAT', 'MAGIC', 'ROLLABLE'],
    aliases: ["el dorado's legacy", 'el dorados legacy'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card boosts El Dorado's Legacy — roll with Untaris Technology (7× Magic), Ascension Ankh (3× DualStat), or Premium Gold Card (2.6× Awakened)!",
  },
  {
    id: 'the-kings-treasure',
    displayName: "The King's Treasure",
    category: 'Awakened',
    effectDescription:
      '+80 Max HP; shooting below 25% HP grants +8 ATT & +8 DEF for 8s (Corsair Ring Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'ONSHOOTSTAT', 'PROCATTACK', 'PROCDEXTERITY'],
    aliases: ["the king's treasure", 'kings treasure'],
    noBaseTarotNote:
      "No Major Arcana Tarot Card or Dungeon Artifact boosts The King's Treasure — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!",
  },
  {
    id: 'thornswarm',
    displayName: 'Thornswarm',
    category: 'Awakened',
    effectDescription:
      'Fires 3 rapid armor-piercing thorns (30–45 dmg) at 170% rate of fire (Bramble Bow Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'],
    aliases: ['thornswarm'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Thornswarm — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
  },
  {
    id: 'venom-coating',
    displayName: 'Venom Coating',
    category: 'Awakened',
    effectDescription:
      'Envenomed shots inflict 4s of Bleeding (Poison Fang Dagger Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'],
    aliases: ['venom coating'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Venom Coating — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
  },
  {
    id: 'fractured-blade',
    displayName: 'Fractured Blade',
    category: 'Awakened',
    effectDescription:
      'Main shot gains piercing and splits into 2 additional 30–45 AP shots at 3 tiles (Crystal Sword Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'],
    aliases: ['fractured blade'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Fractured Blade — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
  },
  {
    id: 'bar-brawler',
    displayName: 'Bar Brawler',
    category: 'Awakened',
    effectDescription:
      '+15% ATT of bonus VIT; fires escalating combo punches culminating in a 975–1350 dmg finisher (The Right Hook Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'CONVERSIONBONUS', 'SINGLESTAT', 'VITALITY', 'ATTACK'],
    aliases: ['bar brawler'],
    rollingTip:
      `Precision Cog (9× ATT, no T1) and Weird Fungus (9× VIT, no T1) lead; Devil/World Tarots (4.5×) and Gold Card (2.6×) are backups. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'spellsword-mastery',
    displayName: 'Spellsword Mastery',
    category: 'Awakened',
    effectDescription:
      '+5 WIS, +10% DEX of bonus WIS, and Rapier Lunge triggers every 3 shots instead of 5 (Arcane Rapier Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'DUALSTAT', 'CONVERSIONBONUS', 'WISDOM', 'DEXTERITY'],
    aliases: ['spellsword mastery'],
    rollingTip:
      `Ascension Ankh compounds 7× DEX × 3× DualStat = 21×! Amber Honeycomb (9× DEX, no T1) and Sun/Magician Tarots (4.5×) also boost it. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'cursebearer',
    displayName: 'Cursebearer',
    category: 'Awakened',
    effectDescription:
      'Always curses on ability use; while cursed gain +10 DEF, +10 WIS, 20 HP/s Healing on shoot & +5% weapon damage (Library Wand Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'ONSHOOTSTAT', 'PROCDEFENSE', 'PROCWISDOM'],
    aliases: ['cursebearer'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Cursebearer — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
  },
  {
    id: 'consuming-void',
    displayName: 'Consuming Void',
    category: 'Awakened',
    effectDescription:
      'Fires a massive piercing 700–800 dmg slow orb at 15% RoF plus two 50–60 dmg side shots (Void Blade Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE'],
    aliases: ['consuming void'],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Consuming Void — use Premium Gold Card (2.6× Awakened, T3+ only) or Silver Card (1.8×)!',
  },
  {
    id: 'nova',
    displayName: 'N.O.V.A.',
    category: 'Awakened',
    effectDescription:
      '+5 WIS; on enemy hit unleashes 10 WIS-scaling AP energy bolts (40 + 0.5/WIS >50, 1s CD, HTT Staff Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'SINGLESTAT', 'WISDOM', 'BULLETCREATE'],
    aliases: ['n.o.v.a.', 'n.o.v.a'],
    rollingTip:
      `Untaris Tech, Spectral Arrowhead, and Fire Coral Branch each give 7× WIS; The Magician Tarot gives 4.5× WIS. ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'stone-guardian',
    displayName: 'Stone Guardian',
    category: 'Awakened',
    effectDescription:
      '350–400 dmg stone slashes at 66% RoF with longer range, +5 DEF, and +25% ATT of bonus DEF (Ancient Stone Sword Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE', 'SINGLESTAT', 'DEFENSE', 'ATTACK', 'CONVERSIONBONUS'],
    aliases: ['stone guardian'],
    rollingTip:
      `Precision Cog gives 9× ATT (no T1); Adamantine Ingot, Malogia Tech, Katalund Tech, and Ascension Ankh give 7×. Avoid Freezing Core (0× Fire Rate). ${LOCK_COST_REMINDER}`,
  },
  {
    id: 'corrupting-scourge',
    displayName: 'Corrupting Scourge',
    category: 'Awakened',
    effectDescription:
      '+5 VIT, −60 HP; 5% on hit to summon VIT-scaling cursing Corruption Phantom Wisps (Corruption Cutter Awakened).',
    labels: ['AWAKENED', 'ROLLABLE', 'TRADEOFF', 'DUALSTAT', 'SUMMON', 'VITALITY', 'LIFE'],
    aliases: ['corrupting scourge'],
    rollingTip:
      `Ascension Ankh compounds 7× HP × 3× DualStat = 21×! Weird Fungus (9× VIT, no T1) and Adamantine/Malogia/Forax (7×) are strong backups. ${LOCK_COST_REMINDER}`,
  },
];

// ============================================================================
// 4. STANDARD STAT & MECHANIC SPEC BUILDERS
// ============================================================================

type BaseStatKey = 'ATT' | 'DEX' | 'DEF' | 'HP' | 'MP' | 'WIS' | 'VIT' | 'SPD';

interface StatMeta {
  key: BaseStatKey;
  label: string; // Client engine label
  fullName: string;
  shortName: string;
  flatIVDesc: string;
  relativeIVDesc: string;
  tradeoffIVDesc: string;
  onProcIVDesc: string;
}

const STAT_META: Record<BaseStatKey, StatMeta> = {
  ATT: {
    key: 'ATT',
    label: 'ATTACK',
    fullName: 'Attack',
    shortName: 'ATT',
    flatIVDesc: 'Increases Attack by 3.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Attack by 16% of Bonus Attack (T4 Relative %).',
    tradeoffIVDesc: 'Increases Attack by 5 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Chance on Shoot / Ability / Hit to gain +8 Attack temporarily (T4 Proc).',
  },
  DEX: {
    key: 'DEX',
    label: 'DEXTERITY',
    fullName: 'Dexterity',
    shortName: 'DEX',
    flatIVDesc: 'Increases Dexterity by 3.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Dexterity by 16% of Bonus Dexterity (T4 Relative %).',
    tradeoffIVDesc: 'Increases Dexterity by 5 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Chance on Shoot / Ability / Hit to gain +8 Dexterity temporarily (T4 Proc).',
  },
  DEF: {
    key: 'DEF',
    label: 'DEFENSE',
    fullName: 'Defense',
    shortName: 'DEF',
    flatIVDesc: 'Increases Defense by 3.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Defense by 12% of Bonus Defense (T4 Relative %).',
    tradeoffIVDesc: 'Increases Defense by 5 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Chance on Shoot / Ability / Hit to gain +10 Defense temporarily (T4 Proc).',
  },
  HP: {
    key: 'HP',
    label: 'LIFE',
    fullName: 'Max HP',
    shortName: 'HP',
    flatIVDesc: 'Increases Maximum Life by 30 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Maximum Life by 12% of Bonus Life (T4 Relative %).',
    tradeoffIVDesc: 'Increases Maximum Life by 40 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Boosts Maximum Life (T4).',
  },
  MP: {
    key: 'MP',
    label: 'MANA',
    fullName: 'Max MP',
    shortName: 'MP',
    flatIVDesc: 'Increases Maximum Mana by 50 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Maximum Mana by 12% of Bonus Mana (T4 Relative %).',
    tradeoffIVDesc: 'Increases Maximum Mana by 65 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Boosts Maximum Mana (T4).',
  },
  WIS: {
    key: 'WIS',
    label: 'WISDOM',
    fullName: 'Wisdom',
    shortName: 'WIS',
    flatIVDesc: 'Increases Wisdom by 4.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Wisdom by 16% of Bonus Wisdom (T4 Relative %).',
    tradeoffIVDesc: 'Increases Wisdom by 6.6 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Chance on Shoot / Ability / Hit to gain +10 Wisdom temporarily (T4 Proc).',
  },
  VIT: {
    key: 'VIT',
    label: 'VITALITY',
    fullName: 'Vitality',
    shortName: 'VIT',
    flatIVDesc: 'Increases Vitality by 4.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Vitality by 16% of Bonus Vitality (T4 Relative %).',
    tradeoffIVDesc: 'Increases Vitality by 6.6 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Chance on Shoot / Ability / Hit to gain +10 Vitality temporarily (T4 Proc).',
  },
  SPD: {
    key: 'SPD',
    label: 'SPEED',
    fullName: 'Speed',
    shortName: 'SPD',
    flatIVDesc: 'Increases Speed by 5.8 (T4 Flat Stat).',
    relativeIVDesc: 'Increases Speed by 16% of Bonus Speed (T4 Relative %).',
    tradeoffIVDesc: 'Increases Speed by 8 while reducing a dump stat (T4 Tradeoff).',
    onProcIVDesc: 'Boosts Speed (T4).',
  },
};

function makeStatSpec(
  stat: BaseStatKey,
  mode: 'flat' | 'relative' | 'tradeoff' | 'proc',
  extraAlien = false,
): EnchantSpec {
  const meta = STAT_META[stat];
  if (mode === 'relative') {
    return {
      id: `rel-${stat.toLowerCase()}`,
      displayName: `Relative ${stat === 'HP' ? 'Max HP' : stat === 'MP' ? 'Max MP' : stat} (%)`,
      category: 'Relative %',
      effectDescription: meta.relativeIVDesc,
      labels: ['STAT', 'SINGLESTAT', meta.label, 'RELATIVEBONUS', 'ROLLABLE', 'TIER4'],
      aliases: [],
      rollingTip:
        stat === 'VIT'
          ? 'Weird Fungus (Primordial Cavern) compounds 9× VIT × 4.5× Relative = 40.5× (plus removes T1) — the strongest non-Awakened multiplier in the game!'
          : `Weird Fungus boosts all Relative % rolls by 4.5× (no T1), stacking nicely alongside ${meta.shortName} Dungeon Artifacts and Tarot Cards (forge 10× any Tarot → 5× chosen).`,
    };
  }
  if (mode === 'tradeoff') {
    return {
      id: `tradeoff-${stat.toLowerCase()}`,
      displayName: `${stat} Tradeoff IV`,
      category: 'Tradeoff',
      effectDescription: meta.tradeoffIVDesc,
      labels: ['STAT', 'DUALSTAT', meta.label, 'TRADEOFF', 'ROLLABLE', 'TIER4'],
      aliases: [],
      rollingTip:
        stat === 'ATT'
          ? 'Precision Cog compounds 9× ATT × 4.5× Tradeoff = 40.5× (+ removes T1) — overwhelmingly the best artifact for ATT Tradeoffs!'
          : stat === 'DEX' || stat === 'DEF' || stat === 'HP'
            ? `Ascension Ankh compounds 7× ${stat} × 3× DualStat = 21×! Precision Cog (4.5× Tradeoff, no T1) is a strong backup.`
            : `Pair ${stat} Dungeon Artifacts (7×–9×) or Precision Cog (4.5× Tradeoff, no T1) — Tradeoffs stack alongside Flat IV and Relative % rolls!`,
    };
  }
  if (mode === 'proc') {
    const labels = ['PROC', 'STATBOOST', meta.label, 'ROLLABLE', 'TIER4'];
    if (extraAlien) labels.push('ALIEN');
    return {
      id: `proc-${stat.toLowerCase()}${extraAlien ? '-alien' : ''}`,
      displayName: `${extraAlien ? 'Alien ' : ''}On-Proc ${stat} Boost IV`,
      category: 'Base Stat',
      effectDescription: extraAlien
        ? `${meta.onProcIVDesc} Requires an Alien Tech artifact to roll on non-Alien gear and ≥1 Alien piece equipped to trigger.`
        : meta.onProcIVDesc,
      labels,
      aliases: [],
      rollingTip: extraAlien
        ? 'Use Alien Tech artifacts (Katalund / Untaris / Malogia / Forax) to unlock & boost Alien On-Shoot procs (up to 35×); ≥1 Alien gear piece must be equipped to trigger.'
        : undefined,
    };
  }
  return {
    id: `flat-${stat.toLowerCase()}`,
    displayName: `${stat === 'HP' ? 'Max HP' : stat === 'MP' ? 'Max MP' : stat} IV`,
    category: 'Base Stat',
    effectDescription: meta.flatIVDesc,
    labels: ['STAT', 'SINGLESTAT', meta.label, 'FLATBONUS', 'ROLLABLE', 'TIER4'],
    aliases: [],
  };
}

const STANDARD_MECHANIC_SPECS: Record<string, EnchantSpec> = {
  pctManaRegen: {
    id: 'pct-mana-regen',
    displayName: '% Mana Regen IV',
    category: 'Recovery',
    effectDescription:
      'Increases Mana Regeneration by 1.5% of max Mana/s (doubled out of combat; Ability/Ring).',
    labels: ['ARMOR', 'RECOVERY', 'MANAREGEN', 'PERCENTAGEREGEN', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Mana/Life Regen (The Moon boosts Max MP, not Mana Regen). Use Ivory Heart or Permafrost Snowflake!',
    rollingTip:
      'Roll with Ivory Heart (7× Recovery) or Permafrost Snowflake (4× Recovery + removes Max HP/MP), or Premium Gold Card (T3+ only, 0 dust).',
  },
  flatManaRegen: {
    id: 'flat-mana-regen',
    displayName: 'Mana Regen IV',
    category: 'Recovery',
    effectDescription:
      'Increases Mana Regeneration (+5/s flat or +1.5% max MP/s; doubled out of combat).',
    labels: ['ARMOR', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Mana/Life Regen (The Moon boosts Max MP, not Mana Regen). Use Ivory Heart or Permafrost Snowflake!',
    rollingTip:
      'Roll with Ivory Heart (7× Recovery) or Permafrost Snowflake (4× Recovery + removes Max HP/MP).',
  },
  lifeRegen: {
    id: 'life-regen',
    displayName: 'Life Regen IV',
    category: 'Recovery',
    effectDescription:
      'Increases Life Regeneration (+10/s flat or +1.25% max HP/s; doubled out of combat).',
    labels: ['ARMOR', 'RECOVERY', 'LIFEREGEN', 'FLATREGEN', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Mana/Life Regen (The Tower boosts Max HP, not Life Regen). Use Ivory Heart or Permafrost Snowflake!',
    rollingTip:
      'Roll with Ivory Heart (7× Recovery) or Permafrost Snowflake (4× Recovery + removes Max HP/MP).',
  },
  statModMult: {
    id: 'stat-mod-mult',
    displayName: 'Stat Mod Multiplier IV',
    category: 'Casting',
    effectDescription: 'Increases Stat Mod value for this ability by 15% (Ability-only).',
    labels: ['ABILITY', 'CASTING', 'STATMODMULT', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Casting enchants (Stat Mod / MP Cost) — use Ivory Heart (7× Casting) or Premium Gold Card (T3+ only)!',
    rollingTip:
      'Ivory Heart (7× Casting) is the sole Dungeon Artifact that boosts Stat Mod Multiplier. Mutually exclusive with MP Cost Reduction.',
  },
  mpCostReduction: {
    id: 'mp-cost-reduction',
    displayName: 'MP Cost Reduction IV',
    category: 'Casting',
    effectDescription: 'Reduces Ability MP Cost by 10% (Ability-only).',
    labels: ['ABILITY', 'CASTING', 'MPCOSTREDUCTION', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Casting enchants (Stat Mod / MP Cost) — use Ivory Heart (7× Casting) or Premium Gold Card (T3+ only)!',
    rollingTip:
      'Ivory Heart (7× Casting) is the sole Dungeon Artifact that boosts MP Cost Reduction. Mutually exclusive with Stat Mod Multiplier.',
  },
  damageBonus: {
    id: 'damage-bonus',
    displayName: 'Damage Bonus IV',
    category: 'Weapon',
    effectDescription: 'Increases Weapon Damage by 5% (Weapon-only).',
    labels: ['WEAPON', 'DAMAGE', 'WEAPONDAMAGE', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Weapon Damage or Fire Rate — use Ivory Heart (7× Damage) or Premium Gold Card (T3+ only)!',
    rollingTip:
      'Ivory Heart (7× Damage) is the only Dungeon Artifact boosting Damage Bonus IV. Pair with Gold Card if pruning T1–T2.',
  },
  fireRateBonus: {
    id: 'fire-rate-bonus',
    displayName: 'Fire Rate IV',
    category: 'Weapon',
    effectDescription: 'Increases Weapon Fire Rate by 5% (Weapon-only).',
    labels: ['WEAPON', 'DAMAGE', 'WEAPONFIRERATE', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Weapon Damage or Fire Rate — use Ivory Heart (7× Damage) or Premium Gold Card (T3+ only)!',
    rollingTip:
      'Ivory Heart (7× Damage) is the only Dungeon Artifact boosting Fire Rate IV. Never use Freezing Core — it removes Fire Rate (0×)!',
  },
  weaponRange: {
    id: 'weapon-range',
    displayName: 'Projectile Speed / Lifetime IV',
    category: 'Weapon',
    effectDescription:
      'Increases Projectile Speed or Lifetime by 10%, extending weapon range (Weapon-only).',
    labels: ['WEAPON', 'WEAPONRANGE', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card or Dungeon Artifact boosts Projectile Speed / Lifetime — use Premium Gold Card (T3+ only)!',
    rollingTip:
      'Use Premium Gold Card to prune T1–T2 rolls at 0 extra dust; no Dungeon Artifact multiplies range enchants.',
  },
  damageResistance: {
    id: 'damage-resistance',
    displayName: 'Damage Resistance IV',
    category: 'Durability',
    effectDescription: 'Reduces incoming damage by 5% (Armor-only).',
    labels: ['ARMOR', 'DURABILITY', 'DAMAGERESISTANCE', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Damage Resistance (Death boosts DEF, not % DR). Use Ivory Heart (7× Durability) or Freezing Core (4× DR)!',
    rollingTip:
      'Ivory Heart (7× Durability) leads, with Freezing Core (4× DR + removes SPD/DEX/Fire Rate) as a cheap Red Dust backup.',
  },
  lootBonus: {
    id: 'loot-bonus',
    displayName: 'Loot / Reward Bonus IV',
    category: 'Reward',
    effectDescription:
      'Increases Loot Drop (+2.5%), XP (+5%), or Dust (+5%) gain rate (any slot; dual-reward rolls on Rings).',
    labels: ['REWARD', 'REWARDBONUS', 'LOOT', 'ROLLABLE', 'TIER4'],
    aliases: [],
    rollingTip:
      'Use The Wheel of Fortune Tarot Card (4.5× Reward; forge 10× any Tarot → 5× Wheel) across all 4 swap pieces; Premium Gold Card prunes T1–T2.',
  },
  onProcHeal: {
    id: 'on-proc-heal',
    displayName: 'On-Proc Heal IV',
    category: 'Recovery',
    effectDescription: 'Chance on Shoot / Ability / Hit below 90% HP to restore 50 HP (15s CD).',
    labels: ['RECOVERY', 'PROC', 'HEAL', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Heal procs — use Ivory Heart (7× Recovery), Forax Tech (7× Heal), or Permafrost Snowflake (4×)!',
  },
  onProcMagic: {
    id: 'on-proc-magic',
    displayName: 'On-Proc Magic IV',
    category: 'Recovery',
    effectDescription: 'Chance on Shoot / Ability / Hit below 80% MP to restore 50 MP (15s CD).',
    labels: ['RECOVERY', 'PROC', 'MAGIC', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts Magic restore procs — use Ivory Heart (7× Recovery), Untaris Tech (7× Magic), or Permafrost Snowflake (4×)!',
  },
  onHitArmored: {
    id: 'on-hit-armored',
    displayName: 'On-Hit Armored IV',
    category: 'Durability',
    effectDescription: '35% chance on hit (≥20 dmg) to gain Armored for 7s (20s CD).',
    labels: ['ARMOR', 'RING', 'ONHIT', 'PROC', 'ARMORED', 'ROLLABLE', 'TIER4'],
    aliases: [],
    noBaseTarotNote:
      'No Major Arcana Tarot Card boosts On-Hit Armored — use Freezing Core (4× Armored + removes SPD/DEX/Fire Rate) or Premium Gold Card!',
  },
};

// ============================================================================
// 5. QUERY PARSER & RESOLVER
// ============================================================================

function normalizeText(raw: string): string {
  return raw
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .replace(/→/g, '->')
    .trim();
}

function parseStatToken(token: string): BaseStatKey | null {
  const up = token.trim().toUpperCase();
  if (up === 'ATT' || up === 'ATK' || up === 'ATTACK') return 'ATT';
  if (up === 'DEX' || up === 'DEXTERITY') return 'DEX';
  if (up === 'DEF' || up === 'DEFENSE') return 'DEF';
  if (up === 'HP' || up === 'LIFE' || up === 'MAX HP' || up === 'MAX LIFE') return 'HP';
  if (up === 'MP' || up === 'MANA' || up === 'MAX MP' || up === 'MAX MANA') return 'MP';
  if (up === 'WIS' || up === 'WISDOM') return 'WIS';
  if (up === 'VIT' || up === 'VITALITY') return 'VIT';
  if (up === 'SPD' || up === 'SPEED') return 'SPD';
  return null;
}

const ALL_MATRIX_SPECS: EnchantSpec[] = [
  NAMED_ENCHANTS.find((e) => e.id === 'katalonian-matrix-enhancement')!,
  NAMED_ENCHANTS.find((e) => e.id === 'untarian-matrix-enhancement')!,
  NAMED_ENCHANTS.find((e) => e.id === 'malogian-matrix-enhancement')!,
  NAMED_ENCHANTS.find((e) => e.id === 'foraxian-matrix-enhancement')!,
];

function stripFlavorForStandardParse(norm: string): string {
  let s = norm;

  // Preserve "(or <enchant> ...)" content for cases like "Fire Rate IV (or Damage Bonus IV on Enforcer...)"
  s = s.replace(/\(\s*or\s+([^)]+)\)/gi, (_, inner: string) => {
    const cleanedInner = inner
      .replace(/\bon\s+[^)]*$/i, '')
      .replace(/\bonce\s+[^)]*$/i, '')
      .trim();
    return ` + ${cleanedInner}`;
  });

  // Preserve "(%)" marker
  s = s.replace(/\(\s*%\s*\)/g, '%');

  // Remove remaining parenthetical commentary (build notes, item names, dump stats, base stat callouts)
  s = s.replace(/\([^)]*\)/g, ' ');

  // Normalize unary "+STAT" prefix (e.g. "Tradeoff +ATT", "Tradeoff +VIT") so splitting on "+" does not break it apart
  s = s.replace(/\b(tradeoff)\s+\+(ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA)\b/gi, '$1 $2');
  s = s.replace(/(^|[&,/(\s])\+(ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA)\b/gi, '$1$2');

  // Strip negative dump stats like "/-VIT", "/-ATT", "-SPD", "or -WIS"
  s = s.replace(/\/?\s*-\s*(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA)\b/gi, ' ');

  // Strip trailing flavor clauses: "on <ItemName>...", "for <Reason>...", "to patch..."
  // Keep "on-shoot", "on-hit", "on-ability" intact!
  s = s.replace(/\b(?:on(?!\s*-?\s*(?:shoot|hit|ability))|for|to\s+patch|to\s+hit)\b[\s\S]*$/i, ' ');

  return s.replace(/\s+/g, ' ').trim();
}

function resolveSpecsFromText(rawEnchantText: string): {
  specs: EnchantSpec[];
  displayName: string;
} {
  const norm = normalizeText(rawEnchantText);
  const lower = norm.toLowerCase();
  const specs: EnchantSpec[] = [];
  const seenIds = new Set<string>();

  const addSpec = (spec: EnchantSpec) => {
    if (!seenIds.has(spec.id)) {
      seenIds.add(spec.id);
      specs.push(spec);
    }
  };

  // --- Phase A: Detect Matrix Enhancements explicitly ---
  const hasMatrixEnhancementWord = /\bmatrix\s+enhancements?\b/i.test(norm);
  if (hasMatrixEnhancementWord) {
    let matchedColor = false;
    if (/\bkatalonian\b/i.test(norm)) {
      addSpec(ALL_MATRIX_SPECS[0]);
      matchedColor = true;
    }
    if (/\buntarian\b/i.test(norm)) {
      addSpec(ALL_MATRIX_SPECS[1]);
      matchedColor = true;
    }
    if (/\bmalogian\b/i.test(norm)) {
      addSpec(ALL_MATRIX_SPECS[2]);
      matchedColor = true;
    }
    if (/\bforaxian\b/i.test(norm)) {
      addSpec(ALL_MATRIX_SPECS[3]);
      matchedColor = true;
    }
    if (!matchedColor) {
      ALL_MATRIX_SPECS.forEach(addSpec);
    }
  }

  // --- Phase B: Detect all Named Awakened & Unique Enchants ---
  for (const spec of NAMED_ENCHANTS) {
    if (spec.id.endsWith('-matrix-enhancement')) {
      if (hasMatrixEnhancementWord) continue;
      const trimmedLower = lower.replace(/\([^)]*\)/g, '').trim();
      if (spec.aliases.some((al) => trimmedLower === al)) {
        addSpec(spec);
      }
      continue;
    }
    for (const alias of spec.aliases) {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'i');
      if (re.test(lower)) {
        addSpec(spec);
        break;
      }
    }
  }

  let standardSource = stripFlavorForStandardParse(norm);

  // Mask out matched named enchant names from standardSource so they aren't re-parsed
  for (const spec of specs) {
    for (const alias of spec.aliases) {
      const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      standardSource = standardSource.replace(new RegExp(escaped, 'gi'), ' ');
    }
    if (spec.id.endsWith('-matrix-enhancement')) {
      standardSource = standardSource.replace(
        /\b(?:katalonian|untarian|malogian|foraxian)?\s*matrix\s+enhancements?\b/gi,
        ' ',
      );
      standardSource = standardSource.replace(/\b(?:katalonian|untarian|malogian|foraxian)\b/gi, ' ');
    }
  }

  // --- Phase C: Parse standard clauses from remaining text ---
  const clauses = standardSource
    .split(/\+|&|,|>|\bOR\b|\bor\b|\s+\/\s+/g)
    .map((c) => c.trim())
    .filter((c) => c.length > 0);

  for (let clause of clauses) {
    // 1. Mana Regen (must check BEFORE generic MP/Mana!)
    if (/\b(?:mana|mp)\s+regen(?:eration)?\b/i.test(clause)) {
      if (/%|percentage/i.test(clause)) {
        addSpec(STANDARD_MECHANIC_SPECS.pctManaRegen);
      } else {
        addSpec(STANDARD_MECHANIC_SPECS.flatManaRegen);
      }
      clause = clause.replace(/(?:%|percentage|flat)?\s*(?:mana|mp)\s+regen(?:eration)?\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 2. Life / HP Regen (must check BEFORE generic HP/Life!)
    if (/\b(?:life|hp)\s+regen(?:eration)?\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.lifeRegen);
      clause = clause.replace(/(?:%|percentage|flat)?\s*(?:life|hp)\s+regen(?:eration)?\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 3. Casting: MP Cost Reduction & Stat Mod Multiplier (must check BEFORE generic MP!)
    if (/\bmp\s+cost\s+reduction\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.mpCostReduction);
      clause = clause.replace(/\bmp\s+cost\s+reduction\s*(?:IV|III|II|I)?/gi, ' ');
    }
    if (/\bstat\s*mod(?:\s+mult(?:iplier)?)?\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.statModMult);
      clause = clause.replace(/\bstat\s*mod(?:\s+mult(?:iplier)?)?\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 4. Durability: Damage Resistance / Damage Reduction
    if (/\bdamage\s+(?:resistance|reduction)\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.damageResistance);
      clause = clause.replace(/\bdamage\s+(?:resistance|reduction)\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 5. Weapon: Damage Bonus, Fire Rate, Projectile Range
    if (/\bdamage\s+bonus\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.damageBonus);
      clause = clause.replace(/\bdamage\s+bonus\s*(?:IV|III|II|I)?/gi, ' ');
    }
    if (/\bfire\s*rate(?:\s+bonus)?\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.fireRateBonus);
      clause = clause.replace(/\bfire\s*rate(?:\s+bonus)?\s*(?:IV|III|II|I)?/gi, ' ');
    }
    if (/\b(?:projectile\s+(?:speed|lifetime)|weapon\s+range)\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.weaponRange);
      clause = clause.replace(/\b(?:projectile\s+(?:speed|lifetime)|weapon\s+range)\s*(?:bonus)?\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 6. Rewards: Loot / XP / Dust
    if (/\b(?:loot|xp|dust)\s+(?:bonus|drop)\b|\bloot\s+enchants?\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.lootBonus);
      clause = clause.replace(/\b(?:xp|dust|loot)(?:\s+(?:xp|dust|loot))?\s+(?:bonus|drop|enchants?)\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 7. On-Proc Heal / Magic / Armored
    if (/\bon-?(?:shoot|hit|ability)\s+heal\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.onProcHeal);
      clause = clause.replace(/\bon-?(?:shoot|hit|ability)\s+heal\s*(?:IV|III|II|I)?/gi, ' ');
    }
    if (/\bon-?(?:shoot|hit|ability)\s+magic\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.onProcMagic);
      clause = clause.replace(/\bon-?(?:shoot|hit|ability)\s+magic\s*(?:IV|III|II|I)?/gi, ' ');
    }
    if (/\bon-?hit\s+armored\b/i.test(clause)) {
      addSpec(STANDARD_MECHANIC_SPECS.onHitArmored);
      clause = clause.replace(/\bon-?hit\s+armored\s*(?:IV|III|II|I)?/gi, ' ');
    }

    // 8. On-Proc Stat (e.g. "On-Shoot DEF", "On-Hit DEF", "Alien On-Shoot ATT")
    const procMatch = clause.match(
      /\b(alien\s+)?on-?(?:shoot|hit|ability)\s+(ATT|ATK|DEX|DEF|WIS|VIT|Attack|Dexterity|Defense|Wisdom|Vitality)\b/i,
    );
    if (procMatch) {
      const st = parseStatToken(procMatch[2]);
      if (st) addSpec(makeStatSpec(st, 'proc', Boolean(procMatch[1])));
      clause = clause.replace(procMatch[0], ' ');
    }

    // 9. Determine stat mode for remaining stat tokens in this clause
    const isRelative = /\brelative\b/i.test(clause);
    const isTradeoff = /\btradeoff\b/i.test(clause);

    const statRe =
      /\b(?:max\s+(?:hp|mp|life|mana)|ATT|ATK|ATTACK|DEX|DEXTERITY|DEF|DEFENSE|HP|LIFE|MP|MANA|WIS|WISDOM|VIT|VITALITY|SPD|SPEED)\b/gi;
    const foundStats: BaseStatKey[] = [];
    for (const m of clause.matchAll(statRe)) {
      const parsed = parseStatToken(m[0]);
      if (parsed && !foundStats.includes(parsed)) {
        foundStats.push(parsed);
      }
    }

    if (foundStats.length > 0) {
      const mode: 'flat' | 'relative' | 'tradeoff' = isTradeoff
        ? 'tradeoff'
        : isRelative
          ? 'relative'
          : 'flat';
      for (const st of foundStats) {
        addSpec(makeStatSpec(st, mode));
      }
    } else if (isTradeoff && specs.length === 0) {
      addSpec({
        id: 'generic-tradeoff',
        displayName: 'Stat Tradeoff IV',
        category: 'Tradeoff',
        effectDescription:
          'Increases one primary stat significantly while reducing a secondary stat (stacks with Flat & Relative %).',
        labels: ['STAT', 'DUALSTAT', 'TRADEOFF', 'ROLLABLE', 'TIER4'],
        aliases: [],
      });
    } else if (isRelative && specs.length === 0) {
      addSpec({
        id: 'generic-relative',
        displayName: 'Relative Stat Bonus (%)',
        category: 'Relative %',
        effectDescription:
          'Increases a stat by 12%–16% of your bonus gear & Exaltation stat.',
        labels: ['STAT', 'SINGLESTAT', 'RELATIVEBONUS', 'ROLLABLE', 'TIER4'],
        aliases: [],
      });
    }
  }

  const displayName =
    specs.length === 1
      ? specs[0].displayName
      : specs.length > 1
        ? specs.map((sp) => sp.displayName).slice(0, 3).join(' + ') +
          (specs.length > 3 ? ` (+${specs.length - 3})` : '')
        : norm;

  return { specs, displayName };
}

function buildMatchesForSpec(spec: EnchantSpec): {
  tarots: EvaluatedArtifact[];
  artifacts: EvaluatedArtifact[];
} {
  const labels = new Set(spec.labels);
  const tarots: EvaluatedArtifact[] = [];
  const artifacts: EvaluatedArtifact[] = [];

  for (const art of ARTIFACTS_CATALOG) {
    const res = evaluateArtifactOnSpec(art, labels);
    if (!res) continue;
    if (art.kind === 'Tarot Card') {
      tarots.push(res);
    } else {
      artifacts.push(res);
    }
  }

  tarots.sort((a, b) => b.multiplier - a.multiplier);

  artifacts.sort((a, b) => {
    if (a.isTierFilterOnly !== b.isTierFilterOnly) {
      return a.isTierFilterOnly ? 1 : -1;
    }
    if (a.isDedicatedNamed !== b.isDedicatedNamed) {
      return a.isDedicatedNamed ? -1 : 1;
    }
    if (b.multiplier !== a.multiplier) return b.multiplier - a.multiplier;
    const aPrunes = a.tierFilterNote ? 1 : 0;
    const bPrunes = b.tierFilterNote ? 1 : 0;
    if (bPrunes !== aPrunes) return bPrunes - aPrunes;
    return a.artifact.dustCost - b.artifact.dustCost;
  });

  // Ensure live Premium Gold Card (2.6× Unique/Awakened, T3+ only) is surfaced for Awakened/Unique enchants
  const isSpecial = labels.has('AWAKENED') || labels.has('UNIQUE');
  let selectedArtifacts = artifacts.slice(0, 4);
  if (isSpecial) {
    const gold = artifacts.find((a) => a.artifact.id === 'premium-gold-card');
    if (
      gold &&
      !selectedArtifacts.some((a) => a.artifact.id === 'premium-gold-card')
    ) {
      selectedArtifacts = [...selectedArtifacts.slice(0, 3), gold];
    }
  }

  return { tarots, artifacts: selectedArtifacts };
}

export function resolveEnchantTarot(rawEnchantText: string): EnchantTarotInfo {
  const { specs, displayName } = resolveSpecsFromText(rawEnchantText);

  if (specs.length === 0) {
    const gold = ARTIFACT_BY_ID['premium-gold-card'];
    return {
      query: rawEnchantText,
      displayName: normalizeText(rawEnchantText),
      category: 'Base Stat',
      effectDescription:
        'General enchantment roll — match the Tarot Card or Dungeon Artifact to the primary stat you want.',
      tarotCards: [],
      bestArtifacts: [
        {
          artifact: gold,
          multiplier: 1,
          multiplierLabel: 'T3+ Only',
          reason:
            'Removes T1–T2 rolls at 0 extra dust (guarantees Tier 3+, Unique, or Awakened)',
          tierFilterNote: 'Removes T1–T2 (T3+ only)',
        },
      ],
      noBaseTarotNote:
        'No specific Major Arcana Tarot Card matched — use a stat Tarot Card or Premium Gold Card (T3+ only).',
      rollingTip:
        'Use Major Arcana Tarot Cards (4.5×; forge 10× any Tarot → 5× chosen) for base stats, Ivory Heart (7×) for Weapon/Recovery/Casting/DR, or Premium Gold Card (T3+ only). Locking slots scales dust 1× → 2× → 4× → 8×.',
    };
  }

  // --- Single Enchant Spec ---
  if (specs.length === 1) {
    const spec = specs[0];
    const { tarots, artifacts } = buildMatchesForSpec(spec);

    const tarotCards: TarotBoostMatch[] = tarots.map((t) => ({
      artifact: t.artifact,
      multiplier: t.multiplier,
      multiplierLabel: t.multiplierLabel,
      reason: t.reason,
      tierFilterNote: t.tierFilterNote,
    }));

    const bestArtifacts: TarotBoostMatch[] = artifacts.map((a) => ({
      artifact: a.artifact,
      multiplier: a.multiplier,
      multiplierLabel: a.multiplierLabel,
      reason: a.reason,
      tierFilterNote: a.tierFilterNote,
    }));

    const topArt = bestArtifacts[0];
    const defaultTip =
      tarotCards.length > 0 && topArt
        ? `Top pick: ${topArt.artifact.shortName} (${topArt.multiplierLabel}), or budget-roll with ${tarotCards[0].artifact.shortName} (${tarotCards[0].multiplierLabel}, ${tarotCards[0].artifact.dustCost} Green Dust; forge 10× any Tarot → 5× chosen).`
        : topArt
          ? `Best roll odds: ${topArt.artifact.shortName} (${topArt.multiplierLabel} — ${topArt.artifact.dropSource}).`
          : 'Roll with Premium Gold Card to remove T1–T2 from the pool.';

    const noBaseTarotNote =
      tarotCards.length === 0
        ? spec.noBaseTarotNote ??
          `No Major Arcana Tarot Card directly boosts ${spec.displayName} — use ${topArt ? topArt.artifact.shortName : 'Premium Gold Card'}!`
        : undefined;

    return {
      query: rawEnchantText,
      displayName: spec.displayName,
      category: spec.category,
      effectDescription: spec.effectDescription,
      tarotCards,
      bestArtifacts,
      noBaseTarotNote,
      rollingTip: spec.rollingTip ?? defaultTip,
    };
  }

  // --- Compound / Multi-Enchant Resolution (Evaluate each spec independently, then merge!) ---
  interface MergedCandidate {
    artifact: ArtifactEntry;
    bestMult: number;
    bestLabel: string;
    tierFilterNote?: string;
    isDedicatedNamed: boolean;
    isTierFilterOnly: boolean;
    coveredSpecs: { specName: string; mult: number; multLabel: string; reason: string }[];
  }

  const tarotMap = new Map<string, MergedCandidate>();
  const artMap = new Map<string, MergedCandidate>();
  const unboostedByTarotSpecs: EnchantSpec[] = [];
  const topArtIdPerSpec = new Set<string>();

  for (const spec of specs) {
    const { tarots, artifacts } = buildMatchesForSpec(spec);
    if (tarots.length === 0) {
      unboostedByTarotSpecs.push(spec);
    }

    for (const t of tarots) {
      const existing = tarotMap.get(t.artifact.id);
      const entry = {
        specName: spec.displayName,
        mult: t.multiplier,
        multLabel: t.multiplierLabel,
        reason: t.reason,
      };
      if (!existing) {
        tarotMap.set(t.artifact.id, {
          artifact: t.artifact,
          bestMult: t.multiplier,
          bestLabel: t.multiplierLabel,
          tierFilterNote: t.tierFilterNote,
          isDedicatedNamed: t.isDedicatedNamed,
          isTierFilterOnly: false,
          coveredSpecs: [entry],
        });
      } else {
        existing.coveredSpecs.push(entry);
        if (t.multiplier > existing.bestMult) {
          existing.bestMult = t.multiplier;
          existing.bestLabel = t.multiplierLabel;
        }
        if (t.isDedicatedNamed) existing.isDedicatedNamed = true;
      }
    }

    if (artifacts[0] && !artifacts[0].isTierFilterOnly) {
      topArtIdPerSpec.add(artifacts[0].artifact.id);
    }

    const labels = new Set(spec.labels);
    for (const art of ARTIFACTS_CATALOG) {
      if (art.kind === 'Tarot Card') continue;
      const res = evaluateArtifactOnSpec(art, labels);
      if (!res) continue;
      const existing = artMap.get(art.id);
      const entry = {
        specName: spec.displayName,
        mult: res.multiplier,
        multLabel: res.multiplierLabel,
        reason: res.reason,
      };
      if (!existing) {
        artMap.set(art.id, {
          artifact: art,
          bestMult: res.multiplier,
          bestLabel: res.multiplierLabel,
          tierFilterNote: res.tierFilterNote,
          isDedicatedNamed: res.isDedicatedNamed,
          isTierFilterOnly: res.isTierFilterOnly,
          coveredSpecs: [entry],
        });
      } else {
        existing.coveredSpecs.push(entry);
        if (res.multiplier > existing.bestMult) {
          existing.bestMult = res.multiplier;
          existing.bestLabel = res.multiplierLabel;
        }
        if (res.isDedicatedNamed) existing.isDedicatedNamed = true;
        if (!res.isTierFilterOnly) existing.isTierFilterOnly = false;
      }
    }
  }

  const formatMergedReason = (c: MergedCandidate, isTarot: boolean): string => {
    const sorted = [...c.coveredSpecs].sort((a, b) => b.mult - a.mult);
    if (sorted.length === 1) {
      const only = sorted[0];
      if (isTarot && unboostedByTarotSpecs.length > 0) {
        return `${only.multLabel} ${only.specName} only (no Tarot for ${unboostedByTarotSpecs[0].displayName})`;
      }
      return `${only.reason} (${only.specName})`;
    }
    const allSameMult = sorted.every((x) => x.mult === sorted[0].mult);
    if (allSameMult) {
      const names = sorted.map((x) => x.specName).slice(0, 3).join(' & ');
      return `${sorted[0].multLabel} ${names}`;
    }
    const top = sorted[0];
    const rest = sorted.slice(1, 3).map((x) => `${x.multLabel} ${x.specName}`).join(', ');
    return `${top.reason} (${top.specName}); ${rest}`;
  };

  const tarotCards: TarotBoostMatch[] = [...tarotMap.values()]
    .sort((a, b) => {
      if (b.bestMult !== a.bestMult) return b.bestMult - a.bestMult;
      return b.coveredSpecs.length - a.coveredSpecs.length;
    })
    .map((c) => ({
      artifact: c.artifact,
      multiplier: c.bestMult,
      multiplierLabel: c.bestLabel,
      reason: formatMergedReason(c, true),
      tierFilterNote: c.tierFilterNote,
    }));

  const allArtCandidates = [...artMap.values()].sort((a, b) => {
    if (a.isTierFilterOnly !== b.isTierFilterOnly) {
      return a.isTierFilterOnly ? 1 : -1;
    }
    if (a.isDedicatedNamed !== b.isDedicatedNamed) {
      return a.isDedicatedNamed ? -1 : 1;
    }
    if (b.bestMult !== a.bestMult) return b.bestMult - a.bestMult;
    if (b.coveredSpecs.length !== a.coveredSpecs.length) {
      return b.coveredSpecs.length - a.coveredSpecs.length;
    }
    const aTop = topArtIdPerSpec.has(a.artifact.id) ? 1 : 0;
    const bTop = topArtIdPerSpec.has(b.artifact.id) ? 1 : 0;
    if (bTop !== aTop) return bTop - aTop;
    const aPrunes = a.tierFilterNote ? 1 : 0;
    const bPrunes = b.tierFilterNote ? 1 : 0;
    if (bPrunes !== aPrunes) return bPrunes - aPrunes;
    return a.artifact.dustCost - b.artifact.dustCost;
  });

  // Ensure every sub-enchant's #1 artifact is represented within top 4 when possible
  const chosen: MergedCandidate[] = [];
  const chosenIds = new Set<string>();

  for (const cand of allArtCandidates) {
    if (chosen.length >= 4) break;
    if (topArtIdPerSpec.has(cand.artifact.id) && !chosenIds.has(cand.artifact.id)) {
      chosen.push(cand);
      chosenIds.add(cand.artifact.id);
    }
  }
  for (const cand of allArtCandidates) {
    if (chosen.length >= 4) break;
    if (!chosenIds.has(cand.artifact.id)) {
      chosen.push(cand);
      chosenIds.add(cand.artifact.id);
    }
  }

  chosen.sort((a, b) => {
    if (a.isTierFilterOnly !== b.isTierFilterOnly) {
      return a.isTierFilterOnly ? 1 : -1;
    }
    if (b.bestMult !== a.bestMult) return b.bestMult - a.bestMult;
    return b.coveredSpecs.length - a.coveredSpecs.length;
  });

  const bestArtifacts: TarotBoostMatch[] = chosen.map((c) => ({
    artifact: c.artifact,
    multiplier: c.bestMult,
    multiplierLabel: c.bestLabel,
    reason: formatMergedReason(c, false),
    tierFilterNote: c.tierFilterNote,
  }));

  const allAwakened = specs.every((s) => s.category === 'Awakened');
  const allUnique = specs.every((s) => s.category === 'Unique');
  const allCasting = specs.every((s) => s.category === 'Casting');
  const allRecovery = specs.every((s) => s.category === 'Recovery');
  const allWeapon = specs.every((s) => s.category === 'Weapon');
  const allReward = specs.every(
    (s) => s.category === 'Reward' || s.id === 'lucky-streak',
  );
  const category: EnchantCategory = allAwakened
    ? 'Awakened'
    : allUnique
      ? 'Unique'
      : allCasting
        ? 'Casting'
        : allRecovery
          ? 'Recovery'
          : allWeapon
            ? 'Weapon'
            : allReward
              ? 'Reward'
              : 'Multi-Stat';

  let noBaseTarotNote: string | undefined;
  if (tarotCards.length === 0) {
    noBaseTarotNote =
      specs.find((s) => s.noBaseTarotNote)?.noBaseTarotNote ??
      `No Major Arcana Tarot Card boosts ${displayName} — use ${bestArtifacts[0]?.artifact.shortName ?? 'Premium Gold Card'}!`;
  } else if (unboostedByTarotSpecs.length > 0) {
    const missedNames = unboostedByTarotSpecs.map((s) => s.displayName).join(' / ');
    const tarotNames = tarotCards.map((t) => t.artifact.shortName).join(' & ');
    const verb = tarotCards.length === 1 ? 'only boosts' : 'only boost';
    const firstMissedTopArt =
      buildMatchesForSpec(unboostedByTarotSpecs[0]).artifacts[0]?.artifact.shortName ??
      'Ivory Heart';
    noBaseTarotNote = `${tarotNames} ${verb} the stat roll — no Major Arcana Tarot Card boosts ${missedNames} (use ${firstMissedTopArt} for that!).`;
  }

  const effectDescription = specs
    .slice(0, 3)
    .map((s) => `${s.displayName}: ${s.effectDescription.replace(/\.$/, '')}`)
    .join(' • ');

  const topArt = bestArtifacts[0];
  const rollingTip = topArt
    ? `Roll your rarest slot FIRST at 1× dust (locking scales dust 1× → 2× → 4× → 8×), then finish with ${topArt.artifact.shortName} (${topArt.multiplierLabel})${tarotCards.length > 0 ? ` or ${tarotCards[0].artifact.shortName} (${tarotCards[0].multiplierLabel})` : ''}.`
    : 'Roll your rarest slot FIRST at 1× dust (locking scales dust 1× → 2× → 4× → 8×), then finish remaining slots with targeted Tarot Cards or Premium Gold Card.';

  return {
    query: rawEnchantText,
    displayName,
    category,
    effectDescription,
    tarotCards,
    bestArtifacts,
    noBaseTarotNote,
    rollingTip,
  };
}

// ============================================================================
// 6. ENCHANTMENT MENTION EXTRACTOR FOR GEAR CARD TIPS
// ============================================================================

interface MentionMatch {
  index: number;
  label: string;
}

const STAT_DISPLAY_FLAT: Record<BaseStatKey, string> = {
  ATT: 'ATT IV',
  DEX: 'DEX IV',
  DEF: 'DEF IV',
  HP: 'Max HP IV',
  MP: 'Max MP IV',
  WIS: 'WIS IV',
  VIT: 'VIT IV',
  SPD: 'SPD IV',
};

const STAT_DISPLAY_REL: Record<BaseStatKey, string> = {
  ATT: 'Relative ATT (%)',
  DEX: 'Relative DEX (%)',
  DEF: 'Relative DEF (%)',
  HP: 'Relative Max HP',
  MP: 'Relative Max MP',
  WIS: 'Relative WIS (%)',
  VIT: 'Relative VIT (%)',
  SPD: 'Relative SPD (%)',
};

const STAT_DISPLAY_TRADEOFF: Record<BaseStatKey, string> = {
  ATT: 'ATT Tradeoff IV',
  DEX: 'DEX Tradeoff IV',
  DEF: 'DEF Tradeoff IV',
  HP: 'HP Tradeoff IV',
  MP: 'MP Tradeoff IV',
  WIS: 'WIS Tradeoff IV',
  VIT: 'VIT Tradeoff IV',
  SPD: 'SPD Tradeoff IV',
};

function maskRange(chars: string[], start: number, len: number): void {
  const end = Math.min(chars.length, start + len);
  for (let i = start; i < end; i++) {
    chars[i] = ' ';
  }
}

export function extractEnchantMentions(tipText: string): string[] {
  if (!tipText || !tipText.trim()) return [];
  const norm = normalizeText(tipText);
  const chars = [...norm];
  const matches: MentionMatch[] = [];
  const seenLabels = new Set<string>();

  const record = (index: number, label: string, start: number, len: number) => {
    maskRange(chars, start, len);
    if (!seenLabels.has(label)) {
      seenLabels.add(label);
      matches.push({ index, label });
    }
  };

  // Pre-mask flavor phrases that mention stats without recommending them as enchants
  const flavorMasks: RegExp[] = [
    /\/-\s*(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA)\b/gi,
    /\b\d+\s+base\s+(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)\b/gi,
    /\b\d+[-–]\d+\s+(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)\b/gi,
    /\b(?:directly\s+)?(?:into|->)\s+(?:Max\s+)?(?:HP|MP|ATT|DEX|DEF|WIS|VIT|SPD)\b/gi,
    /\bconvert(?:s|ing)?\s+(?:extra\s+)?(?:MP|DEF|VIT|WIS|HP)\s+(?:directly\s+)?(?:into|to|->)\s+(?:Bonus\s+)?(?:Max\s+)?(?:HP|MP|DEX|ATT|WIS|VIT|DEF)\b/gi,
    /\b(?:scales?|scaling)\s+(?:off\s+)?(?:\d+\s+)?(?:base\s+)?(?:WIS|DEF|VIT|DEX|ATT|HP|MP)\b/gi,
    /\b(?:patches?|patching)\s+\d+\s+(?:base\s+)?(?:ATT|DEX|DEF|SPD|WIS|VIT)\b/gi,
    /\b(?:hit|reach)\s+(?:the\s+)?\d+[\s-](?:WIS|DEF|VIT|HP|MP)\b/gi,
  ];
  for (const re of flavorMasks) {
    const working = chars.join('');
    for (const m of working.matchAll(re)) {
      if (m.index !== undefined) {
        maskRange(chars, m.index, m[0].length);
      }
    }
  }

  // 1. Compound Matrix Enhancements (including shorthand "Awakened Untarian (...) OR Malogian (...)")
  {
    const working = chars.join('');
    const matrixRe =
      /\b((?:(?:katalonian|untarian|malogian|foraxian)(?:\s*(?:\/|or|&)\s*)?)*)\s*matrix\s+enhancements?\b/gi;
    for (const m of working.matchAll(matrixRe)) {
      if (m.index === undefined) continue;
      const prefix = (m[1] ?? '').toLowerCase();
      const colors: [string, string][] = [
        ['katalonian', 'Katalonian Matrix Enhancement'],
        ['untarian', 'Untarian Matrix Enhancement'],
        ['malogian', 'Malogian Matrix Enhancement'],
        ['foraxian', 'Foraxian Matrix Enhancement'],
      ];
      let any = false;
      for (const [key, label] of colors) {
        const pos = prefix.indexOf(key);
        if (pos !== -1) {
          record(m.index + pos, label, m.index, m[0].length);
          any = true;
        }
      }
      if (!any) {
        record(m.index, 'Matrix Enhancements', m.index, m[0].length);
      }
    }

    // Shorthand like "Awakened Untarian (140-WIS Volcanic) OR Malogian (VIT-DPS)!"
    const workingAwkMatrix = chars.join('');
    if (/\bawakened\b/i.test(workingAwkMatrix)) {
      const colorMap: [RegExp, string][] = [
        [/\bkatalonian\b/gi, 'Katalonian Matrix Enhancement'],
        [/\buntarian\b/gi, 'Untarian Matrix Enhancement'],
        [/\bmalogian\b/gi, 'Malogian Matrix Enhancement'],
        [/\bforaxian\b/gi, 'Foraxian Matrix Enhancement'],
      ];
      for (const [re, label] of colorMap) {
        for (const m of workingAwkMatrix.matchAll(re)) {
          if (m.index !== undefined) {
            record(m.index, label, m.index, m[0].length);
          }
        }
      }
    }
  }

  // 2. Named Awakened & Unique Enchants (longest aliases first)
  const namedAliases: { alias: string; displayName: string }[] = [];
  for (const spec of NAMED_ENCHANTS) {
    if (spec.id.endsWith('-matrix-enhancement')) continue;
    for (const alias of spec.aliases) {
      namedAliases.push({ alias, displayName: spec.displayName });
    }
  }
  namedAliases.sort((a, b) => b.alias.length - a.alias.length);

  for (const item of namedAliases) {
    const working = chars.join('');
    const escaped = item.alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(?<![a-z0-9])${escaped}(?![a-z0-9])`, 'gi');
    for (const m of working.matchAll(re)) {
      if (m.index !== undefined) {
        record(m.index, item.displayName, m.index, m[0].length);
      }
    }
  }

  // 3. Multi-word Standard Enchants (must precede single-stat matching!)
  const phrasePatterns: { re: RegExp; label: string }[] = [
    { re: /(?:%|percentage)\s*(?:mana|mp)\s+regen(?:eration)?(?:\s+IV)?\b/gi, label: '% Mana Regen IV' },
    { re: /\b(?:flat\s+)?(?:mana|mp)\s+regen(?:eration)?(?:\s+IV)?\b/gi, label: 'Mana Regen IV' },
    { re: /(?:%|percentage|flat)?\s*(?:life|hp)\s+regen(?:eration)?(?:\s+IV)?\b/gi, label: 'Life Regen' },
    { re: /\bmp\s+cost\s+reduction(?:\s+IV)?\b/gi, label: 'MP Cost Reduction' },
    { re: /\bstat\s*mod(?:\s+mult(?:iplier)?)?(?:\s+IV)?\b/gi, label: 'Stat Mod Multiplier' },
    { re: /\bdamage\s+(?:resistance|reduction)(?:\s+IV)?\b/gi, label: 'Damage Resistance IV' },
    { re: /\bdamage\s+bonus(?:\s+IV)?\b/gi, label: 'Damage Bonus IV' },
    { re: /\bfire\s*rate(?:\s+bonus)?(?:\s+IV)?\b/gi, label: 'Fire Rate IV' },
    { re: /\b(?:loot|xp|dust)(?:\s+(?:loot|xp|dust))?\s+bonus(?:\s+IV)?\b/gi, label: 'Loot Bonus IV' },
    { re: /\bprojectile\s+(?:speed|lifetime)(?:\s+bonus)?(?:\s+IV)?\b/gi, label: 'Projectile Speed / Lifetime IV' },
    { re: /\bon-?(?:shoot|hit|ability)\s+def(?:ense)?(?:\s+boost)?(?:\s+IV)?\b/gi, label: 'On-Shoot DEF' },
    { re: /\bon-?(?:shoot|hit|ability)\s+att(?:ack)?(?:\s+boost)?(?:\s+IV)?\b/gi, label: 'On-Shoot ATT' },
    { re: /\bon-?(?:shoot|hit|ability)\s+dex(?:terity)?(?:\s+boost)?(?:\s+IV)?\b/gi, label: 'On-Shoot DEX' },
    { re: /\bon-?(?:shoot|hit|ability)\s+wis(?:dom)?(?:\s+boost)?(?:\s+IV)?\b/gi, label: 'On-Shoot WIS' },
    { re: /\bon-?(?:shoot|hit|ability)\s+vit(?:ality)?(?:\s+boost)?(?:\s+IV)?\b/gi, label: 'On-Shoot VIT' },
  ];

  for (const p of phrasePatterns) {
    const working = chars.join('');
    for (const m of working.matchAll(p.re)) {
      if (m.index !== undefined) {
        record(m.index, p.label, m.index, m[0].length);
      }
    }
  }

  // 4. Relative Stat Enchants (e.g. "Relative DEF (%)", "Bonus Relative ATT/DEX %", "Relative Max MP")
  {
    const working = chars.join('');
    const relRe =
      /\b(?:bonus\s+)?relative\s+((?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA)(?:\s*\/\s*(?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD|LIFE|MANA))*)(?:\s*(?:\(%\)|%))?/gi;
    for (const m of working.matchAll(relRe)) {
      if (m.index === undefined) continue;
      const parts = m[1].split('/').map((s) => s.trim());
      parts.forEach((p, idx) => {
        const st = parseStatToken(p);
        if (st) {
          record(m.index! + idx, STAT_DISPLAY_REL[st], m.index!, m[0].length);
        }
      });
    }
  }

  // 5. Stat Tradeoffs (both "<Stat> Tradeoff IV" and "Tradeoff +<Stat>")
  {
    const working = chars.join('');
    const tradeoffBeforeRe =
      /\b((?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)(?:\s*\/\s*(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD))*)\s+tradeoff(?:\s+IV)?\b/gi;
    for (const m of working.matchAll(tradeoffBeforeRe)) {
      if (m.index === undefined) continue;
      const parts = m[1].split('/').map((s) => s.trim());
      parts.forEach((p, idx) => {
        const st = parseStatToken(p);
        if (st) {
          record(m.index! + idx, STAT_DISPLAY_TRADEOFF[st], m.index!, m[0].length);
        }
      });
    }

    const working2 = chars.join('');
    const tradeoffAfterRe =
      /\btradeoff\s+\+?((?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)(?:\s*\/\s*\+?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD))*)(?:\s+IV)?\b/gi;
    for (const m of working2.matchAll(tradeoffAfterRe)) {
      if (m.index === undefined) continue;
      const parts = m[1].split('/').map((s) => s.replace(/^\+/, '').trim());
      parts.forEach((p, idx) => {
        const st = parseStatToken(p);
        if (st) {
          record(m.index! + idx, STAT_DISPLAY_TRADEOFF[st], m.index!, m[0].length);
        }
      });
    }
  }

  // 6. Flat Stat Enchants (explicit "ATT IV", "ATT/DEX IV", "Flat HP", "Max MP IV", "DEF mods", "MP enchants")
  {
    const working = chars.join('');
    const flatRe =
      /\b(?:flat\s+)?((?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)(?:\s*\/\s*(?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD))*)\s*(?:IV\b|mods?\b|enchants?\b|stat\s*sticks?\b)|\bflat\s+((?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD)(?:\s*\/\s*(?:max\s+)?(?:ATT|ATK|DEX|DEF|HP|MP|WIS|VIT|SPD))*)\b/gi;
    for (const m of working.matchAll(flatRe)) {
      if (m.index === undefined) continue;
      const group = m[1] || m[2];
      if (!group) continue;
      const parts = group.split('/').map((s) => s.trim());
      parts.forEach((p, idx) => {
        const st = parseStatToken(p);
        if (st) {
          record(m.index! + idx, STAT_DISPLAY_FLAT[st], m.index!, m[0].length);
        }
      });
    }
  }

  matches.sort((a, b) => a.index - b.index);
  return matches.map((m) => m.label).slice(0, 4);
}
