// Verified Dec 16, 2026 RotMG Exalt Enchantment Roll Simulator Data & Probability Engine
// Source: live client enchantment pool, weights & artifact rules (build 63e7fcbcd03b4c0fbbae2a3cbc3100cb)
// Includes all 310 live rollable/Alien enchants (T4 / Unique / Awakened / Alien Procs),
// all 336 Tier 1–3 background pool weight buckets (zero double-counting),
// and all 27 live roll artifacts matching ARTIFACTS_CATALOG in ./tarotEnchants.ts 1-to-1.

export type SimSlot = 'Weapon' | 'Ability' | 'Armor' | 'Ring';
export type SimDustColor = 'green' | 'red' | 'purple';

export interface SimEnchantEntry {
  id: string; // stable slug/key
  name: string;
  desc: string;
  baseWeight: number;
  tier: 'TIER4' | 'UNIQUE' | 'AWAKENED' | 'OTHER';
  group: string;
  compat: string[]; // exact c tags from live client data (AND match)
  incompatItem: string[]; // exact ic tags (NOT-ANY match)
  incompatEnch: string[]; // exact ix tags (enchant-to-enchant conflict match)
  labels: string[]; // exact L tags
  namedKey?: string; // e.g. '#SHAITANS_MIGHT', '#AWAKENED_MATRIX_YELLOW' if matched by any artifact rule
}

export interface SimPoolBucket {
  compat: string[];
  incompatItem: string[];
  labels: string[]; // exact artifact/pool weight labels (includes ROLLABLE + TIER1/TIER2/TIER3)
  matchLabels: string[]; // exclusion labels carried by enchants in this bucket
  incompatEnch: string[]; // ix tags carried by enchants in this bucket
  tier: 'TIER1' | 'TIER2' | 'TIER3';
  weight: number;
  sampleName: string;
  sampleDesc: string;
}

export interface SimArtifactWeightRule {
  includeOr: string[];
  excludeOr: string[];
  mult: number;
}

export interface SimArtifactRule {
  id: string; // 1-to-1 match with ARTIFACTS_CATALOG[].id in ./tarotEnchants.ts
  name: string;
  shortName: string;
  dustCost: number;
  dustColor: SimDustColor;
  consumeProb: number; // 0.5 for all 27 live roll artifacts
  poolIncludeLabels: string[]; // ['ROLLABLE'] or ['ROLLABLE', 'ALIEN']
  rules: SimArtifactWeightRule[];
}

export interface SimAwakenedPreset {
  id: string;
  label: string;
  slot: SimSlot;
  extraTags: string[];
}

export interface SimConflict {
  severity: 'error' | 'warning';
  message: string;
  enchantIds: string[];
}

export interface SimLockStep {
  stepNumber: number; // 1..4
  lockedCountBefore: number; // 0..3
  lockMultiplier: number; // 1, 2, 4, 8
  targetEnchant: SimEnchantEntry;
  openSlots: number; // totalSlots - lockedCountBefore
  perSlotProb: number; // 0..1
  perRerollProb: number; // 0..1
  expectedRolls: number;
  expectedCardsConsumed: number; // expectedRolls * 0.5 (if artifact selected)
  itemDustPerRoll: number;
  artifactDustPerRoll: number;
  expectedItemDust: number;
  expectedArtifactDust: number;
}

export interface SimPlanResult {
  conflicts: SimConflict[];
  steps: SimLockStep[]; // ordered RAREST FIRST (optimal lock order!)
  totalExpectedRolls: number;
  totalExpectedItemDust: number;
  totalExpectedArtifactDust: number;
  totalExpectedCards: number;
  worstOrderItemDust: number; // worst/reverse order dust cost to show savings
  dustSavedByOptimalOrder: number;
  itemDustColor: SimDustColor;
  artifactDustColor: SimDustColor | null;
}

export interface SimArtifactRank {
  artifactId: string | null; // null = 'No Artifact'
  artifactName: string;
  perRerollProb: number;
  perSlotProb: number;
  expectedRolls: number;
  liftVsNone: number; // ratio vs No Artifact e.g. 4.02
  blocked: boolean;
}

export interface SimTestRollOutcome {
  slots: {
    enchant: { name: string; desc: string; tier: string };
    locked: boolean;
    isTargetHit: boolean;
  }[];
  artifactConsumed: boolean;
  itemDustSpent: number;
  artifactDustSpent: number;
}

export interface SimStepOddsResult {
  perSlotProb: number;
  perRerollProb: number;
  expectedRolls: number;
  targetWeight: number;
  totalPoolWeight: number;
  blocked: boolean;
}

// ============================================================================
// 1. DUST, LOCK SCALING & BASE SLOT TAGS
// ============================================================================

export const SIM_BASE_DUST_BY_SLOTS: Record<1 | 2 | 3 | 4, number> = {
  1: 50,
  2: 65,
  3: 80,
  4: 100,
};

export const SIM_LOCK_MULTIPLIERS = [1, 2, 4, 8] as const;

export const SIM_SLOT_BASE_TAGS: Record<SimSlot, readonly string[]> = {
  Weapon: ['EQUIPMENT', 'WEAPON', 'UT'],
  Ability: ['EQUIPMENT', 'ABILITY', 'STATMOD', 'UT'],
  Armor: ['EQUIPMENT', 'ARMOR', 'UT'],
  Ring: ['EQUIPMENT', 'RING', 'UT'],
};

export const SIM_ENCHANT_GROUPS = [
  'Awakened',
  'Unique',
  'Weapon / Casting / Recovery',
  'Flat Stat IV',
  'Relative % IV',
  'Tradeoff IV',
  'Dual Stat IV',
  'Conversion % IV',
  'Reward',
  'Proc / Utility',
] as const;

// ============================================================================
// 2. AWAKENED ITEM PRESETS
// ============================================================================

const RAW_PRESETS: readonly (readonly [string, string, SimSlot, readonly string[]])[] = [
  // Featured Meta Presets
  ['neo-protective-matrix', 'Neo Protective Matrix (Armor)', 'Armor', ['UT', 'MATRIX_ARMOR', 'ALIEN', 'NEO_ALIEN']],
  ['demon-blade', 'Demon Blade (Weapon)', 'Weapon', ['UT', 'DEMON_BLADE']],
  ['conducting-wand', 'Conducting Wand (Weapon)', 'Weapon', ['UT', 'CONDUCTING']],
  ['staff-of-extreme-prejudice', 'Staff of Extreme Prejudice (Weapon)', 'Weapon', ['UT', 'EP']],
  ['doku-no-ken', 'Doku No Ken (Weapon)', 'Weapon', ['UT', 'DOKU']],
  ['overclocking-amulet', 'Overclocking Amulet (Ring)', 'Ring', ['UT', 'OVERCLOCKING']],
  ['snake-eye-ring', 'Snake Eye Ring (Ring)', 'Ring', ['UT', 'SNAKE_EYE_RING']],
  ['lair-of-draconis-armor', 'Lair of Draconis Armor (Armor)', 'Armor', ['UT', 'LOD']],
  ['coral-bow', 'Coral Bow (Weapon)', 'Weapon', ['UT', 'CBOW']],
  ['doom-bow', 'Doom Bow (Weapon)', 'Weapon', ['UT', 'DOOM_BOW']],
  ['primordial-cavern-abilities', 'Primordial Cavern Abilities (Ability)', 'Ability', ['UT', 'SANDSTONESEAL', 'TOMEOFTHEMUSHROOMTRIBES', 'BOTTLEDMEDUSOZOAN']],
  // Additional Weapons
  ['leaf-bow', 'Leaf Bow (Weapon)', 'Weapon', ['UT', 'LEAFBOW']],
  ['pirate-kings-cutlass', "Pirate King's Cutlass (Weapon)", 'Weapon', ['UT', 'CUTLASS']],
  ['queens-stinger', "Queen's Stinger (Weapon)", 'Weapon', ['UT', 'STINGER']],
  ['aoo-weapon', 'Agents of Oryx Weapon (Weapon)', 'Weapon', ['UT', 'AOO']],
  ['suns-judgement', "Sun's Judgement (Weapon)", 'Weapon', ['UT', 'ALIEN', 'SUNS_JUDGEMENT']],
  ['neo-suns-judgement', "Neo Sun's Judgement (Weapon)", 'Weapon', ['UT', 'NEO_ALIEN', 'NEO_SUNS_JUDGEMENT']],
  ['dueling-daggers', 'Dueling Daggers / Neo (Weapon)', 'Weapon', ['UT', 'ALIEN', 'DUELING_DAGGERS']],
  ['acidic-slasher', 'Acidic Slasher (Weapon)', 'Weapon', ['UT', 'ALIEN', 'ACIDIC_SLASHER']],
  ['neo-acidic-slasher', 'Neo Acidic Slasher (Weapon)', 'Weapon', ['UT', 'NEO_ALIEN', 'NEO_ACIDIC_SLASHER']],
  ['warlord-wand', 'Warlord Wand / Neo (Weapon)', 'Weapon', ['UT', 'ALIEN', 'WARLORD_WAND']],
  ['ancient-stone-sword', 'Ancient Stone Sword (Weapon)', 'Weapon', ['UT', 'ANCIENT_STONE_SWORD']],
  ['corruption-cutter', 'Corruption Cutter (Weapon)', 'Weapon', ['UT', 'CORRUPTION_CUTTER']],
  ['void-blade', 'Void Blade (Weapon)', 'Weapon', ['UT', 'VOIDBLADE']],
  ['crystal-sword', 'Crystal Sword (Weapon)', 'Weapon', ['UT', 'CSWORD']],
  ['crystal-wand', 'Crystal Wand (Weapon)', 'Weapon', ['UT', 'CWAND']],
  ['staff-of-crystal-serpent', 'Staff of the Crystal Serpent (Weapon)', 'Weapon', ['UT', 'STAFF_OF_THE_CRYSTAL_SERPENT']],
  ['the-right-hook', 'The Right Hook (Weapon)', 'Weapon', ['UT', 'RIGHTHOOK']],
  ['arcane-rapier', 'Arcane Rapier (Weapon)', 'Weapon', ['UT', 'ARAPIER']],
  ['cursed-library-wand', 'Wand of the Fallen / Library Wand (Weapon)', 'Weapon', ['UT', 'LIBWAND']],
  ['htt-staff', 'E.D.E.N. / HTT Staff (Weapon)', 'Weapon', ['UT', 'HTTSTAFF']],
  ['bone-dagger', 'Bone Dagger (Weapon)', 'Weapon', ['UT', 'BONEDAGGER']],
  ['bramble-bow', 'Bramble Bow (Weapon)', 'Weapon', ['UT', 'BRAMBLE_BOW']],
  ['poison-fang-dagger', 'Poison Fang Dagger (Weapon)', 'Weapon', ['UT', 'POISON_FANG_DAGGER']],
  // Additional Abilities
  ['sandstone-seal', 'Sandstone Seal (Ability)', 'Ability', ['UT', 'SANDSTONESEAL']],
  ['tome-of-mushroom-tribes', 'Tome of the Mushroom Tribes (Ability)', 'Ability', ['UT', 'TOMEOFTHEMUSHROOMTRIBES']],
  ['bottled-medusozoan', 'Bottled Medusozoan (Ability)', 'Ability', ['UT', 'BOTTLEDMEDUSOZOAN']],
  ['aoo-ability', 'Agents of Oryx Ability (Ability)', 'Ability', ['UT', 'AOO']],
  // Additional Armors
  ['fungal-breastplate', 'Fungal Breastplate (Armor)', 'Armor', ['UT', 'FUNGALBREASTPLATE']],
  ['berserkers-breastplate', "Berserker's Breastplate (Armor)", 'Armor', ['UT', 'BERSERKERBP']],
  ['beehemoth-armor', 'Beehemoth Armor (Armor)', 'Armor', ['UT', 'BEEHEMOTH']],
  ['snakeskin-armor', 'Snakeskin Armor (Armor)', 'Armor', ['UT', 'SNAKESKIN']],
  ['aoo-armor', 'Agents of Oryx Armor (Armor)', 'Armor', ['UT', 'AOO']],
  ['robe-of-the-tlatoani', 'Robe of the Tlatoani (Armor)', 'Armor', ['UT', 'ROBE_OF_THE_TLATOANI', 'SUMMONPOWERED']],
  ['tlatoanis-shroud', "Tlatoani's Shroud (Armor)", 'Armor', ['UT', 'TLATOANIS_SHROUD', 'SUMMONPOWERED']],
  ['summon-powered-robe', 'Summon-Powered Robe (Armor)', 'Armor', ['UT', 'SUMMONPOWERED']],
  // Additional Rings
  ['tomb-rings', 'Tomb Ring — Pyramid / Nile / Sphinx (Ring)', 'Ring', ['UT', 'TOMB']],
  ['ring-of-skeletal-specters', 'Ring of Skeletal Specters (Ring)', 'Ring', ['UT', 'SKELETALSPECTERS']],
  ['aoo-ring', 'Agents of Oryx Ring (Ring)', 'Ring', ['UT', 'AOO']],
  ['spiders-eye-ring', "Spider's Eye Ring (Ring)", 'Ring', ['UT', 'SPIDERS_EYE_RING']],
  ['crystal-bone-ring', 'Crystal Bone Ring (Ring)', 'Ring', ['UT', 'CRYSTAL_BONE_RING']],
  ['corsair-ring', 'Corsair Ring (Ring)', 'Ring', ['UT', 'CORSAIR_RING']],
];

export const SIM_AWAKENED_PRESETS: SimAwakenedPreset[] = RAW_PRESETS.map(
  ([id, label, slot, extraTags]) => ({ id, label, slot, extraTags: [...extraTags] }),
);

const PRESET_BY_ID: Record<string, SimAwakenedPreset> = Object.fromEntries(
  SIM_AWAKENED_PRESETS.map((p) => [p.id, p]),
);

// ============================================================================
// 3. LIVE ROLL ARTIFACTS (27 — 1-TO-1 WITH ARTIFACTS_CATALOG IN tarotEnchants.ts)
// ============================================================================

type CompactRuleTuple = readonly [readonly string[], readonly string[], number];
type CompactArtifactTuple = readonly [
  id: string,
  name: string,
  shortName: string,
  dustCost: number,
  dustColor: SimDustColor,
  poolIncludeLabels: readonly string[],
  rules: readonly CompactRuleTuple[],
];

const R_ROLL = ['ROLLABLE'] as const;
const R_ALIEN = ['ROLLABLE', 'ALIEN'] as const;

const RAW_ARTIFACTS: readonly CompactArtifactTuple[] = [
  // 10 Major Arcana Tarot Cards
  ['the-devil', 'The Devil Tarot Card', 'The Devil', 25, 'green', R_ROLL, [[['ATTACK'], [], 4.5], [['#SHAITANS_MIGHT'], [], 3.33]]],
  ['the-sun', 'The Sun Tarot Card', 'The Sun', 25, 'green', R_ROLL, [[['DEXTERITY'], [], 4.5], [['#PIRATES_EXPERTISE'], [], 3.33]]],
  ['death', 'Death Tarot Card', 'Death', 25, 'green', R_ROLL, [[['DEFENSE'], [], 4.5], [['#SANDSTONE_RESILIENCE'], [], 3.33]]],
  ['the-tower', 'The Tower Tarot Card', 'The Tower', 25, 'green', R_ROLL, [[['LIFE'], [], 4.5], [['#VAMPIRIC_LIFEFORCE'], [], 3.33]]],
  ['the-moon', 'The Moon Tarot Card', 'The Moon', 25, 'green', R_ROLL, [[['MANA'], [], 4.5], [['#MERMAID_MAGIC'], [], 3.33]]],
  ['the-magician', 'The Magician Tarot Card', 'The Magician', 25, 'green', R_ROLL, [[['WISDOM'], [], 4.5], [['#AVALONS_INTELLECT'], [], 3.33]]],
  ['the-chariot', 'The Chariot Tarot Card', 'The Chariot', 25, 'green', R_ROLL, [[['SPEED'], [], 4.5], [['#STHENOS_SWIFTNESS'], [], 3.33]]],
  ['the-world', 'The World Tarot Card', 'The World', 25, 'green', R_ROLL, [[['VITALITY'], [], 4.5], [['#CRYSTALLINE_VIGOR'], [], 3.33]]],
  ['the-wheel-of-fortune', 'The Wheel of Fortune Tarot Card', 'Wheel of Fortune', 30, 'green', R_ROLL, [[['REWARD'], [], 4.5], [['#LUCKY_STREAK'], [], 3.33]]],
  ['the-fool', 'The Fool Tarot Card', 'The Fool', 25, 'green', R_ROLL, [[['ATTACK', 'DEXTERITY', 'SPEED', 'LIFE', 'MANA', 'DEFENSE', 'WISDOM', 'VITALITY'], [], 0.2], [['#JESTERS_TRICK'], [], 15]]],
  // 2 Live Premium Cards (Premium Diamond Card cancelled before live release)
  ['premium-gold-card', 'Premium Gold Card', 'Gold Card', 0, 'green', R_ROLL, [[['TIER1', 'TIER2'], [], 0], [['TIER3'], [], 4.25], [['UNIQUE', 'AWAKENED'], [], 2.6]]],
  ['premium-silver-card', 'Premium Silver Card', 'Silver Card', 0, 'green', R_ROLL, [[['TIER1'], [], 0], [['TIER2'], [], 2.166], [['UNIQUE', 'AWAKENED'], [], 1.8]]],
  // 15 Dungeon Artifacts
  ['precision-cog', 'Precision Cog', 'Precision Cog', 35, 'purple', R_ROLL, [[['TIER1'], [], 0], [['TIER2'], [], 2.166], [['ATTACK'], [], 9], [['TRADEOFF'], [], 4.5], [['#KOGBOLD_SPIRIT'], [], 15], [['#MOLECULAR_BLADE'], [], 15], [['#HIGH_VOLTAGE'], [], 15], [['#ARTIFICIAL_CORE'], [], 15]]],
  ['amber-honeycomb', 'Amber Honeycomb', 'Amber Honeycomb', 35, 'purple', R_ROLL, [[['TIER1'], [], 0], [['TIER2'], [], 2.166], [['DEXTERITY'], [], 9], [['SUMMON'], [], 4.5], [['#LIVING_HIVE_BEEHEMOTH'], [], 15], [['#BUZZING_BULLETS_STINGER'], [], 15], [['#SWARM_TREE_WRATH'], [], 15], [['#APITOXIN'], [], 15]]],
  ['weird-fungus', 'Weird Fungus', 'Weird Fungus', 35, 'purple', R_ROLL, [[['TIER1'], [], 0], [['TIER2'], [], 2.166], [['VITALITY'], [], 9], [['RELATIVEBONUS'], [], 4.5], [['#LIFE_STREAM'], [], 30], [['#ENDEMIC_ADAPTATION'], [], 30], [['#LEECH_SPORES'], [], 30], [['#PRIMAL_PROPAGATION'], [], 30]]],
  ['ivory-heart', 'Ivory Heart', 'Ivory Heart', 30, 'red', R_ROLL, [[['DAMAGE', 'DURABILITY', 'RECOVERY', 'CASTING'], [], 7], [['#DRAKE_WARDEN'], [], 15], [['#AWAKENED_SNAKE_EYE_RING'], [], 15]]],
  ['ascension-ankh', 'Ascension Ankh', 'Ascension Ankh', 30, 'red', R_ROLL, [[['LIFE', 'DEXTERITY', 'DEFENSE'], [], 7], [['DUALSTAT'], [], 3], [['#ANCIENTS_BLESSING'], [], 15], [['#ANCIENT_ARTIFACTS'], [], 15]]],
  ['adamantine-ingot', 'Adamantine Ingot', 'Adamantine Ingot', 30, 'red', R_ROLL, [[['VITALITY', 'ATTACK'], [], 7], [['#AWAKENED_DEMON_BLADE'], [], 15], [['#INFERNAL_ANGER'], [], 15]]],
  ['spectral-arrowhead', 'Spectral Arrowhead', 'Spectral Arrowhead', 30, 'red', R_ROLL, [[['WISDOM', 'DEXTERITY'], [], 7], [['#AWAKENED_DOOM_BOW'], [], 15], [['#NECROTIC_KNOWLEDGE'], [], 15]]],
  ['fire-coral-branch', 'Fire Coral Branch', 'Fire Coral Branch', 30, 'red', R_ROLL, [[['WISDOM'], [], 7], [['MANA'], [], 7], [['#CORAL_VOLLEY'], [], 15]]],
  ['nightmatter-core', 'Nightmatter Core', 'Nightmatter Core', 25, 'red', R_ROLL, [[['ATTACK', 'DEXTERITY'], [], 7], [['#NIGHTMATTER_SOUL'], [], 60], [['#NIGHTMATTER_WISDOM'], [], 60], [['#NIGHTMATTER_STRENGTH'], [], 60], [['#NIGHTMATTER_TENACITY'], [], 60]]],
  ['katalund-technology', 'Katalund Technology', 'Katalund Tech', 30, 'red', R_ALIEN, [[['DEXTERITY', 'DEFENSE'], [], 7], [['ALIEN'], ['AWAKENED'], 5], [['#AWAKENED_WARLORD_WAND'], [], 15], [['#AWAKENED_MATRIX_YELLOW'], [], 15]]],
  ['untaris-technology', 'Untaris Technology', 'Untaris Tech', 30, 'red', R_ALIEN, [[['WISDOM', 'MANA', 'MAGIC'], [], 7], [['ALIEN'], ['AWAKENED'], 5], [['#AWAKENED_DUELING_DAGGERS'], [], 15], [['#AWAKENED_MATRIX_BLUE'], [], 15]]],
  ['malogia-technology', 'Malogia Technology', 'Malogia Tech', 30, 'red', R_ALIEN, [[['VITALITY', 'ATTACK'], [], 7], [['ALIEN'], ['AWAKENED'], 5], [['#AWAKENED_SUNS_JUDGEMENT'], [], 15], [['#AWAKENED_NEO_SUNS_JUDGEMENT'], [], 15], [['#AWAKENED_MATRIX_RED'], [], 15]]],
  ['forax-technology', 'Forax Technology', 'Forax Tech', 30, 'red', R_ALIEN, [[['SPEED', 'LIFE', 'HEAL'], [], 7], [['ALIEN'], ['AWAKENED'], 5], [['#AWAKENED_ACIDIC_SLASHER'], [], 15], [['#AWAKENED_NEO_ACIDIC_SLASHER'], [], 15], [['#AWAKENED_MATRIX_GREEN'], [], 15]]],
  ['freezing-core', 'Freezing Core', 'Freezing Core', 25, 'red', R_ROLL, [[['SPEED', 'DEXTERITY', 'BERSERK', 'WEAPONFIRERATE'], [], 0], [['DEFENSE', 'DAMAGERESISTANCE', 'ARMORED'], [], 4], [['#RAZOR_SHARDS'], [], 45], [['#FROST_BARRIER'], [], 45], [['#SNOW_GOLEMS'], [], 45]]],
  ['permafrost-snowflake', 'Permafrost Snowflake', 'Permafrost Snowflake', 25, 'red', R_ROLL, [[['LIFE', 'MANA'], [], 0], [['VITALITY', 'WISDOM', 'RECOVERY', 'ENERGIZED', 'HEALING'], [], 4], [['#FREEZING_REGENERATION'], [], 45], [['#PERMAFROST_MAGIC'], [], 45], [['#ETERNAL_RESTORATION'], [], 45]]],
];

export const SIM_ARTIFACTS: SimArtifactRule[] = RAW_ARTIFACTS.map(
  ([id, name, shortName, dustCost, dustColor, poolIncludeLabels, rules]) => ({
    id,
    name,
    shortName,
    dustCost,
    dustColor,
    consumeProb: 0.5,
    poolIncludeLabels: [...poolIncludeLabels],
    rules: rules.map(([includeOr, excludeOr, mult]) => ({
      includeOr: [...includeOr],
      excludeOr: [...excludeOr],
      mult,
    })),
  }),
);

export const SIM_ARTIFACT_BY_ID: Record<string, SimArtifactRule> = Object.fromEntries(
  SIM_ARTIFACTS.map((a) => [a.id, a]),
);

// ============================================================================
// 4. COMPLETE ROLLABLE ENCHANTS (310) & TIER 1–3 POOL BUCKETS (336)
// ============================================================================

interface StatDef {
  key: string;
  name: string;
  flat: number;
  dual: number;
  toPos: number;
  toNeg: number;
  rel: number;
  convFrom: number;
  convToHpMp: number;
  isBig: boolean;
}

const STAT_DEFS: readonly StatDef[] = [
  { key: 'ATTACK', name: 'Attack', flat: 3.8, dual: 1.9, toPos: 5, toNeg: 3.8, rel: 16, convFrom: 16, convToHpMp: 120, isBig: false },
  { key: 'DEFENSE', name: 'Defense', flat: 3.8, dual: 1.9, toPos: 5, toNeg: 3.8, rel: 12, convFrom: 12, convToHpMp: 100, isBig: false },
  { key: 'DEXTERITY', name: 'Dexterity', flat: 3.8, dual: 1.9, toPos: 5, toNeg: 3.8, rel: 16, convFrom: 16, convToHpMp: 120, isBig: false },
  { key: 'MANA', name: 'Mana', flat: 50, dual: 25, toPos: 65, toNeg: 50, rel: 12, convFrom: 1.5, convToHpMp: 12, isBig: true },
  { key: 'LIFE', name: 'Life', flat: 30, dual: 15, toPos: 40, toNeg: 30, rel: 12, convFrom: 1.5, convToHpMp: 12, isBig: true },
  { key: 'SPEED', name: 'Speed', flat: 5.8, dual: 2.9, toPos: 8, toNeg: 5.8, rel: 16, convFrom: 16, convToHpMp: 120, isBig: false },
  { key: 'VITALITY', name: 'Vitality', flat: 4.8, dual: 2.4, toPos: 6.6, toNeg: 4.8, rel: 16, convFrom: 16, convToHpMp: 100, isBig: false },
  { key: 'WISDOM', name: 'Wisdom', flat: 4.8, dual: 2.4, toPos: 6.6, toNeg: 4.8, rel: 16, convFrom: 16, convToHpMp: 100, isBig: false },
];

const PROC_STAT_DEFS = [
  { key: 'ATTACK', name: 'Attack', amt: 8, alienAmt: 10, neoAmt: 12 },
  { key: 'DEFENSE', name: 'Defense', amt: 10, alienAmt: 12, neoAmt: 14 },
  { key: 'DEXTERITY', name: 'Dexterity', amt: 8, alienAmt: 10, neoAmt: 12 },
  { key: 'VITALITY', name: 'Vitality', amt: 10, alienAmt: 12, neoAmt: 14 },
  { key: 'WISDOM', name: 'Wisdom', amt: 10, alienAmt: 12, neoAmt: 14 },
] as const;

function makeSlug(s: string): string {
  return s
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const IC_NOT_WPN = ['ABILITY', 'ARMOR', 'RING'] as const;
const IC_NOT_ARM = ['WEAPON', 'ABILITY', 'RING'] as const;
const IC_NOT_ABL = ['WEAPON', 'ARMOR', 'RING'] as const;
const IC_NOT_RNG = ['WEAPON', 'ABILITY', 'ARMOR'] as const;
const IX_AWK_WPN = ['AWAKENED', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'] as const;
const L_AWK_WPN = ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'WEAPONRANGE'] as const;

type CompactSpecialEnchant = readonly [
  name: string,
  desc: string,
  baseWeight: number,
  compat: readonly string[],
  incompatItem: readonly string[],
  incompatEnch: readonly string[],
  labels: readonly string[],
  namedKey?: string,
];

const SPECIAL_T4_MECHANICS: readonly (readonly [string, CompactSpecialEnchant])[] = [
  // Reward (6)
  ['Reward', ['Loot Bonus IV', 'Increases Loot Drop rate by 2.5%', 30000, ['EQUIPMENT'], [], ['REWARDBONUS'], ['REWARD', 'REWARDBONUS', 'LOOT', 'ROLLABLE', 'TIER4']]],
  ['Reward', ['XP Bonus IV', 'Increases XP gain rate by 5%', 30000, ['EQUIPMENT'], [], ['REWARDBONUS'], ['REWARD', 'REWARDBONUS', 'XP', 'ROLLABLE', 'TIER4']]],
  ['Reward', ['Dust Bonus IV', 'Increases Dust Drop rate by 5%', 30000, ['EQUIPMENT'], [], ['REWARDBONUS'], ['REWARD', 'REWARDBONUS', 'DUST', 'ROLLABLE', 'TIER4']]],
  ['Reward', ['XP Loot Bonus IV', 'Increases Loot Drop rate by 1.25% and Xp gain rate by 2.5%', 30000, ['RING'], [], ['DUALREWARDBONUS'], ['REWARD', 'DUALREWARDBONUS', 'XP', 'LOOT', 'ROLLABLE', 'TIER4']]],
  ['Reward', ['Dust Loot Bonus IV', 'Increases Loot Drop rate by 1.25% and Dust drop rate by 2.5%', 30000, ['RING'], [], ['DUALREWARDBONUS'], ['REWARD', 'DUALREWARDBONUS', 'DUST', 'LOOT', 'ROLLABLE', 'TIER4']]],
  ['Reward', ['XP Dust Bonus IV', 'Increases Dust Drop rate by 2.5% and Xp gain rate by 2.5%', 30000, ['RING'], [], ['DUALREWARDBONUS'], ['REWARD', 'DUALREWARDBONUS', 'XP', 'DUST', 'ROLLABLE', 'TIER4']]],
  // Weapon / Casting / Recovery / Durability (14)
  ['Weapon / Casting / Recovery', ['Damage Bonus IV', 'Increases Weapon Damage by 5%', 30000, ['WEAPON'], [], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], ['WEAPON', 'DAMAGE', 'WEAPONDAMAGE', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['FireRate Bonus IV', 'Increases Weapon Fire rate by 5%', 30000, ['WEAPON'], [], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], ['WEAPON', 'DAMAGE', 'WEAPONFIRERATE', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Damage -Fire rate Tradeoff IV', 'Increases Weapon Damage by 12.5% decreases Weapon Fire rate By 5%', 15000, ['WEAPON'], [], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], ['WEAPON', 'DAMAGE', 'WEAPONDAMAGE', 'ROLLABLE', 'TRADEOFF', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['FireRate -Damage Tradeoff IV', 'Increases Weapon Fire rate by 12.5% decreases Weapon Damage by 5%', 15000, ['WEAPON'], [], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], ['WEAPON', 'DAMAGE', 'WEAPONFIRERATE', 'ROLLABLE', 'TRADEOFF', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Projectile Lifetime Bonus IV', 'Increases Projectile Lifetime by 10%, increasing range', 15000, ['WEAPON'], [], ['WEAPONRANGE'], ['WEAPON', 'WEAPONRANGE', 'LIFETIME', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Projectile Speed Bonus IV', 'Increases Projectile Speed by 10%, increasing range', 15000, ['WEAPON'], [], ['WEAPONRANGE'], ['WEAPON', 'WEAPONRANGE', 'PROJSPEED', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Mp Cost Reduction IV', 'Reduces MP Cost by 10%', 30000, ['ABILITY'], [], ['MPCOSTREDUCTION', 'STATMODMULT'], ['ABILITY', 'CASTING', 'MPCOSTREDUCTION', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Stat Mod Multiplier IV', 'Increases Stat Mod value for this ability by 15%', 30000, ['ABILITY', 'STATMOD'], [], ['MPCOSTREDUCTION', 'STATMODMULT'], ['ABILITY', 'CASTING', 'STATMODMULT', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Summon Power -StatMod Mult Tradeoff IV', 'Increases Summon Power by 5 decreases Stat Mod value by 25%', 30000, ['SUMMONPOWERED'], [], ['STATMODMULT', 'MPCOSTREDUCTION'], ['STAT', 'DUALSTAT', 'STATMODMULT', 'SUMMONPOWER', 'MPCOSTREDUCTION', 'TRADEOFF', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Damage Resistance IV', 'Reduces incoming damage by 5%', 30000, ['ARMOR'], [], ['DAMAGERESISTANCE'], ['ARMOR', 'DURABILITY', 'DAMAGERESISTANCE', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Flat Mana Regeneration IV', 'Increases Mana Regeneration by 5/s. Bonus doubled while out of combat.', 30000, ['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['MANAREGEN'], ['ARMOR', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Percentage Mana Regeneration IV', 'Increases Mana Regeneration by 1.5% of max Mana/s (doubled OOC).', 30000, ['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['MANAREGEN'], ['ARMOR', 'RECOVERY', 'MANAREGEN', 'PERCENTAGEREGEN', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Flat Life Regeneration IV', 'Increases Life Regeneration by 10/s. Bonus doubled while out of combat.', 30000, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['LIFEREGEN'], ['ARMOR', 'RECOVERY', 'LIFEREGEN', 'FLATREGEN', 'ROLLABLE', 'TIER4']]],
  ['Weapon / Casting / Recovery', ['Percentage Life Regeneration IV', 'Increases Life Regeneration by 1.25% of max Life/s (doubled OOC).', 30000, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['LIFEREGEN'], ['ARMOR', 'RECOVERY', 'LIFEREGEN', 'PERCENTAGEREGEN', 'ROLLABLE', 'TIER4']]],
  // Non-stat Procs (12)
  ['Proc / Utility', ['OnShoot Heal IV', '3% Chance On Shoot (<90% HP) to Heal 50 HP (15s CD).', 7500, ['EQUIPMENT'], ['ARMOR', 'ABILITY'], ['HEAL'], ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', 'HEAL', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnShoot Magic IV', '3% Chance On Shoot (<80% MP) to restore 50 MP (15s CD).', 7500, ['EQUIPMENT'], ['ARMOR', 'ABILITY'], ['MAGIC'], ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', 'MAGIC', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnAbility Heal IV', '30% chance On Ability (<90% HP) to Heal 50 HP (15s CD).', 7500, ['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['HEAL'], ['ABILITY', 'RING', 'RECOVERY', 'ONABILITY', 'PROC', 'HEAL', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnAbility Magic IV', '30% chance On Ability (<80% MP) to restore 50 MP (15s CD).', 7500, ['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['MAGIC'], ['ABILITY', 'RING', 'RECOVERY', 'ONABILITY', 'PROC', 'MAGIC', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Heal IV', '50% chance On Hit (>=20 dmg, <90% HP) to Heal 50 HP (15s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['HEAL'], ['ARMOR', 'RECOVERY', 'RING', 'ONHIT', 'PROC', 'HEAL', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Magic IV', '50% chance On Hit (>=20 dmg, <80% MP) to restore 50 MP (15s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['MAGIC'], ['ARMOR', 'RECOVERY', 'RING', 'ONHIT', 'PROC', 'MAGIC', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Berserk IV', 'On Hit (>=20 dmg) 35% chance to gain Berserk for 7s (20s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['BERSERK'], ['ARMOR', 'RING', 'ONHIT', 'PROC', 'BERSERK', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Armored IV', 'On Hit (>=20 dmg) 35% chance to gain Armored for 7s (20s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['ARMORED'], ['ARMOR', 'RING', 'ONHIT', 'PROC', 'ARMORED', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Damaging IV', 'On Hit (>=20 dmg) 35% chance to gain Damaging for 7s (20s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['DAMAGING'], ['ARMOR', 'RING', 'ONHIT', 'PROC', 'DAMAGING', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Energized IV', 'On Hit (>=20 dmg) 35% chance to gain Energized for 7s (20s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['ENERGIZED'], ['ARMOR', 'RING', 'RECOVERY', 'ONHIT', 'PROC', 'ENERGIZED', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Healing IV', 'On Hit (>=20 dmg) 35% chance to gain Healing for 7s (20s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['HEALING'], ['ARMOR', 'RING', 'RECOVERY', 'ONHIT', 'PROC', 'HEALING', 'ROLLABLE', 'TIER4']]],
  ['Proc / Utility', ['OnHit Retaliation IV', '50% chance On Hit (>=20 dmg) to fire a 1400-dmg AP retaliation shot (3s CD).', 7500, ['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['BULLETCREATE'], ['ARMOR', 'DAMAGE', 'RING', 'ONHIT', 'PROC', 'BULLETCREATE', 'ROLLABLE', 'TIER4']]],
];

const UNIQUE_ENCHANTS: readonly CompactSpecialEnchant[] = [
  ["Shaitan's Might", 'Increases Attack by 5', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'ATTACK', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#SHAITANS_MIGHT'],
  ['Sandstone Resilience', 'Increases Defense by 5', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'DEFENSE', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#SANDSTONE_RESILIENCE'],
  ["Pirate's Expertise", 'Increases Dexterity by 5', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'DEXTERITY', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#PIRATES_EXPERTISE'],
  ["Stheno's Swiftness", 'Increases Speed by 8', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'SPEED', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#STHENOS_SWIFTNESS'],
  ['Crystalline Vigor', 'Increases Vitality by 6.6', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'VITALITY', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#CRYSTALLINE_VIGOR'],
  ["Avalon's Intellect", 'Increases Wisdom by 6.6', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'WISDOM', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#AVALONS_INTELLECT'],
  ['Vampiric Lifeforce', 'Increases Maximum Life by 40', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'LIFE', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#VAMPIRIC_LIFEFORCE'],
  ['Mermaid Magic', 'Increases Maximum Mana by 65', 2000, ['EQUIPMENT'], [], ['SINGLESTAT', 'UNIQUE'], ['STAT', 'SINGLESTAT', 'MANA', 'FLATBONUS', 'ROLLABLE', 'UNIQUE'], '#MERMAID_MAGIC'],
  ["Jester's Trick", 'Increases Maximum Life and Mana by 10 and all other stats by 1', 2000, ['EQUIPMENT'], [], ['DUALSTAT', 'UNIQUE'], ['STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE'], '#JESTERS_TRICK'],
  ['Flurry of Blows', 'Increases weapon fire rate by 35%, decreases weapon damage by 20%', 2000, ['WEAPON'], IC_NOT_WPN, ['WEAPONDAMAGE', 'WEAPONFIRERATE', 'UNIQUE'], ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONFIRERATE', 'ROLLABLE', 'UNIQUE']],
  ['Overwhelming Strikes', 'Increases weapon damage by 35%, decreases weapon fire rate by 20%', 2000, ['WEAPON'], IC_NOT_WPN, ['WEAPONDAMAGE', 'WEAPONFIRERATE', 'UNIQUE'], ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONDAMAGE', 'ROLLABLE', 'UNIQUE']],
  ['Lucky Streak', 'Increases XP, Loot, and Dust received by 3%', 2000, ['RING'], IC_NOT_RNG, ['UNIQUE', 'DUALREWARDBONUS'], ['REWARD', 'DUALREWARDBONUS', 'UNIQUE', 'ROLLABLE'], '#LUCKY_STREAK'],
  ['Unholy Spirits', '10% on shoot to spawn an Unholy Spirit dealing 150 DPS for 5s (0.4s CD)', 2000, ['WEAPON'], IC_NOT_WPN, ['WEAPONDAMAGE', 'WEAPONFIRERATE', 'SUMMON', 'UNIQUE'], ['WEAPON', 'DAMAGE', 'TRADEOFF', 'WEAPONFIRERATE', 'SUMMON', 'ROLLABLE', 'UNIQUE']],
  ['Ascension of Geb', 'Gain +25 Max HP, +25 Max MP, +3 ATT', 1500, ['WEAPON'], IC_NOT_WPN, ['DUALSTAT', 'UNIQUE'], ['WEAPON', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE']],
  ['Ascension of Bes', 'Gain +25 Max HP, +25 Max MP, +3 DEF', 1500, ['ARMOR'], IC_NOT_ARM, ['DUALSTAT', 'UNIQUE'], ['ARMOR', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE']],
  ['Ascension of Nut', 'Gain +25 Max HP, +25 Max MP, +3 WIS', 1500, ['ABILITY'], IC_NOT_ABL, ['DUALSTAT', 'UNIQUE'], ['ABILITY', 'STAT', 'DUALSTAT', 'FLATBONUS', 'UNIQUE', 'ROLLABLE']],
  ['Augment: Overload', 'Gain +8% weapon damage. Lose -30 Max HP.', 1500, ['WEAPON'], IC_NOT_WPN, ['WEAPONDAMAGE', 'WEAPONFIRERATE', 'SINGLESTAT', 'UNIQUE'], ['WEAPON', 'DAMAGE', 'WEAPONDAMAGE', 'TRADEOFF', 'STAT', 'SINGLESTAT', 'LIFE', 'UNIQUE', 'ROLLABLE']],
  ['Augment: Overdrive', 'Gain +8% weapon fire rate. Lose -5 DEF.', 1500, ['WEAPON'], IC_NOT_WPN, ['WEAPONDAMAGE', 'WEAPONFIRERATE', 'SINGLESTAT', 'UNIQUE'], ['WEAPON', 'DAMAGE', 'WEAPONFIRERATE', 'TRADEOFF', 'STAT', 'SINGLESTAT', 'DEFENSE', 'UNIQUE', 'ROLLABLE']],
  ['Arcane Battery', 'Gain +95 Max MP.', 1500, ['ABILITY'], IC_NOT_ABL, ['SINGLESTAT', 'UNIQUE'], ['ABILITY', 'STAT', 'SINGLESTAT', 'MANA', 'FLATBONUS', 'ROLLABLE', 'UNIQUE']],
  ['Candy-Coated', 'Gain +10 DEF. Lose -5 DEX.', 1500, ['ARMOR'], IC_NOT_ARM, ['DUALSTAT', 'UNIQUE'], ['ARMOR', 'STAT', 'DUALSTAT', 'TRADEOFF', 'FLATBONUS', 'DEFENSE', 'ROLLABLE', 'UNIQUE']],
  ['Freezing Regeneration', 'Life Regen +6/s (doubled OOC); hit <40% HP grants 85 HP/s Healing for 2s (20s CD).', 750, ['ARMOR'], IC_NOT_ARM, ['UNIQUE', 'LIFEREGEN', 'HEALING'], ['ARMOR', 'RECOVERY', 'LIFEREGEN', 'FLATREGEN', 'ROLLABLE', 'HEALING', 'UNIQUE'], '#FREEZING_REGENERATION'],
  ['Permafrost Magic', 'Mana Regen +3/s (doubled OOC); ability <50% MP grants 75 MP/s Energized for 2s (20s CD).', 750, ['ABILITY'], IC_NOT_ABL, ['UNIQUE', 'MANAREGEN', 'ENERGIZED'], ['ABILITY', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'ENERGIZED', 'UNIQUE'], '#PERMAFROST_MAGIC'],
  ['Eternal Restoration', 'Life Regen +8/s and Mana Regen +4/s (doubled OOC).', 750, ['RING'], IC_NOT_RNG, ['UNIQUE', 'MANAREGEN', 'LIFEREGEN'], ['RING', 'RECOVERY', 'MANAREGEN', 'FLATREGEN', 'ROLLABLE', 'LIFEREGEN', 'UNIQUE'], '#ETERNAL_RESTORATION'],
  ['Frost Barrier', '-3% incoming damage; hit <80% HP grants Armored + 5 DEF for 4s (20s CD).', 750, ['ARMOR'], IC_NOT_ARM, ['UNIQUE', 'DAMAGERESISTANCE', 'ARMORED'], ['ARMOR', 'UNIQUE', 'ROLLABLE', 'ARMORED', 'DURABILITY', 'DAMAGERESISTANCE'], '#FROST_BARRIER'],
  ['Razor Shards', '+3% Weapon Damage; on shoot fire 2 piercing 35 AP ice shards (0.4s CD).', 750, ['WEAPON'], IC_NOT_WPN, ['UNIQUE', 'BULLETCREATE', 'WEAPONDAMAGE'], ['WEAPON', 'WEAPONDAMAGE', 'BULLETCREATE', 'ROLLABLE', 'UNIQUE'], '#RAZOR_SHARDS'],
  ['Snow Golems', '-6% MP Cost; on ability summon a Snow Golem dealing 100–150 dmg + Slow (10s CD).', 750, ['ABILITY'], IC_NOT_ABL, ['UNIQUE', 'MPCOSTREDUCTION', 'STATMODMULT', 'SUMMON'], ['ABILITY', 'MPCOSTREDUCTION', 'SUMMON', 'UNIQUE', 'ROLLABLE'], '#SNOW_GOLEMS'],
];

const AWAKENED_ENCHANTS: readonly CompactSpecialEnchant[] = [
  ['Kogbold Spirit', '-5 DEF; on shoot >90% HP gain +4 ATT and +4 DEX for 1s (0.8s CD).', 7500, ['RING', 'UT', 'OVERCLOCKING'], IC_NOT_RNG, ['AWAKENED', 'ONSHOOTSTAT', 'PROCATTACK', 'PROCDEXTERITY'], ['AWAKENED', 'ROLLABLE', 'PROCATTACK', 'PROCDEXTERITY', 'OHSHOOTSTAT'], '#KOGBOLD_SPIRIT'],
  ['Buzzing Bullets', 'Adds a burst of 80-damage armor-piercing bee bullets alongside attacks.', 7500, ['WEAPON', 'UT', 'STINGER'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#BUZZING_BULLETS_STINGER'],
  ['Living Hive', '+60 HP, +5 SPD; releases attacking bees when hit for >40 damage (2s CD).', 7500, ['ARMOR', 'UT', 'BEEHEMOTH'], IC_NOT_ARM, ['AWAKENED', 'DUALSTAT'], ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'SUMMON'], '#LIVING_HIVE_BEEHEMOTH'],
  ["The King's Treasure", '+80 Max HP; shooting <25% HP grants +8 ATT and +8 DEF for 8s.', 7500, ['RING', 'UT', 'CORSAIR_RING'], IC_NOT_RNG, ['AWAKENED', 'ONSHOOTSTAT', 'PROCATTACK', 'PROCDEXTERITY'], ['AWAKENED', 'ROLLABLE', 'ONSHOOTSTAT', 'PROCATTACK', 'PROCDEXTERITY']],
  ["El Dorado's Legacy", 'Empowers Crystal Bone Ring with enhanced MP-on-shoot recovery & stats.', 7500, ['RING', 'UT', 'CRYSTAL_BONE_RING'], IC_NOT_RNG, ['AWAKENED', 'DUALSTAT'], ['AWAKENED', 'DUALSTAT', 'MAGIC', 'ROLLABLE']],
  ['Eye of the Spider', '+50 Max HP, +5 DEX; on ability fire an 800-dmg web ball with 8s Slowed (16s CD).', 7500, ['RING', 'UT', 'SPIDERS_EYE_RING'], IC_NOT_RNG, ['AWAKENED', 'DUALSTAT', 'BULLETCREATE'], ['AWAKENED', 'ROLLABLE', 'DAMAGE', 'BULLETCREATE', 'DUALSTAT']],
  ['Draconic Gaze', '+50 Max MP; on ability gain Damaging for 2s every 5s.', 7500, ['RING', 'UT', 'SNAKE_EYE_RING'], IC_NOT_RNG, ['AWAKENED', 'DAMAGING', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'DAMAGING', 'SINGLESTAT'], '#AWAKENED_SNAKE_EYE_RING'],
  ['Thornswarm', 'Fires 3 rapid armor-piercing thorns (30–45 dmg) at 170% rate of fire.', 7500, ['WEAPON', 'UT', 'BRAMBLE_BOW'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN],
  ['Venom Coating', 'Envenomed shots inflict 4s of Bleeding for 12 damage per second.', 7500, ['WEAPON', 'UT', 'POISON_FANG_DAGGER'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN],
  ['Crystalline Channel', 'Gain DEX equal to 66% of Bonus WIS and WIS equal to 66% of Bonus DEX.', 7500, ['WEAPON', 'UT', 'STAFF_OF_THE_CRYSTAL_SERPENT'], IC_NOT_WPN, ['AWAKENED', 'DUALSTAT'], ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'CONVERSIONBONUS']],
  ['Soulful Mastery', '1111 base dmg soul arrows at 18% RoF; +33% ATT of bonus WIS & +33% WIS of bonus ATT.', 7500, ['WEAPON', 'UT', 'DOOM_BOW'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#AWAKENED_DOOM_BOW'],
  ['Hellfire Edge', '3 tight-cone hellfire slashes (105–125 dmg); gain DEX from 33% of bonus VIT.', 7500, ['WEAPON', 'UT', 'DEMON_BLADE'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#AWAKENED_DEMON_BLADE'],
  ["Masked God's Dance", 'Gain +10 DEX.', 7500, ['ARMOR', 'UT', 'ROBE_OF_THE_TLATOANI'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'DEXTERITY']],
  ["Raijin's Dance", 'On ability use, call lightning dealing 450 damage across 3 targets.', 7500, ['ARMOR', 'UT', 'TLATOANIS_SHROUD'], IC_NOT_ARM, ['AWAKENED'], ['AWAKENED', 'ROLLABLE']],
  ['Drake Warden', '+40 Max HP, +2 ATT; on ability summon a random Drake follower (30s CD).', 7500, ['ARMOR', 'LOD'], IC_NOT_ARM, ['DUALSTAT', 'AWAKENED', 'SUMMON'], ['STAT', 'DUALSTAT', 'FLATBONUS', 'AWAKENED', 'ROLLABLE', 'SUMMON'], '#DRAKE_WARDEN'],
  ["Ancient's Blessing", '+30 Max HP, +3 DEX, +3 DEF.', 7500, ['RING', 'TOMB'], IC_NOT_RNG, ['DUALSTAT', 'AWAKENED'], ['STAT', 'DUALSTAT', 'FLATBONUS', 'AWAKENED', 'ROLLABLE'], '#ANCIENTS_BLESSING'],
  ['Artificial Core', 'Fires 6 converging armor-piercing bullets at 65% RoF dealing 50–70 damage each.', 7500, ['WEAPON', 'EP'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#ARTIFICIAL_CORE'],
  ["Swarm Tree's Wrath", 'Adds twin side bursts of 25 AP insect projectiles alongside the main shot.', 7500, ['WEAPON', 'LEAFBOW'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#SWARM_TREE_WRATH'],
  ['Molecular Blade', 'Fires two AP shots: main 180–235 dmg at 100% RoF + side 30–55 dmg at 150% RoF.', 7500, ['WEAPON', 'CUTLASS'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#MOLECULAR_BLADE'],
  ['High Voltage', 'WIS-scaling lightning blast every 1s (200 base + 5/WIS, +1 target per 30 WIS >50).', 7500, ['WEAPON', 'CONDUCTING'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#HIGH_VOLTAGE'],
  ['Apitoxin', 'WIS-scaling cursor poison every 1s (350 base + 20/WIS over 3s, growing radius).', 7500, ['WEAPON', 'DOKU'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN, '#APITOXIN'],
  ['Bone Claws', 'Fires two bleeding shots at 70% RoF dealing 70–105 dmg + 30/s bleed for 3s.', 7500, ['WEAPON', 'BONEDAGGER'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN],
  ['Fractured Blade', 'Main shot gains piercing and splits into two 30–45 AP shots 3 tiles away.', 7500, ['WEAPON', 'CSWORD'], IC_NOT_WPN, IX_AWK_WPN, L_AWK_WPN],
  ['Crystal Shards', '20% on shoot to spawn a crystal shard exploding into 3x 300–400 AP shots (0.8s CD).', 7500, ['WEAPON', 'CWAND'], IC_NOT_WPN, [...IX_AWK_WPN, 'SUMMON'], [...L_AWK_WPN, 'SUMMON']],
  ['Necrotic Knowledge', '-10% Ability MP Cost and +20% WIS of Bonus WIS.', 7500, ['RING', 'SKELETALSPECTERS'], IC_NOT_RNG, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'WISDOM', 'SINGLESTAT', 'STAT', 'RELATIVEBONUS', 'CASTING', 'MPCOSTREDUCTION'], '#NECROTIC_KNOWLEDGE'],
  ['Infernal Anger', '+6 ATT, 5% DR; shooting <=70% HP grants +20% extra DR (25% total).', 7500, ['ARMOR', 'BERSERKERBP'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT', 'DAMAGERESISTANCE'], ['AWAKENED', 'ROLLABLE', 'ATTACK', 'SINGLESTAT', 'DURABILITY', 'DAMAGERESISTANCE'], '#INFERNAL_ANGER'],
  ['Ancient Artifacts', '+3 DEX, +3 DEF, +3 SPD; summons Pyramid, Nile, and Sphinx artifacts.', 7500, ['ARMOR', 'SNAKESKIN'], IC_NOT_ARM, ['AWAKENED', 'SUMMON', 'DUALSTAT'], ['AWAKENED', 'ROLLABLE', 'SUMMON', 'DUALSTAT', 'SPEED', 'DEXTERITY', 'DEFENSE'], '#ANCIENT_ARTIFACTS'],
  ["Night's Strength", 'Gain +4.5% Weapon Damage and Fire Rate.', 7500, ['WEAPON', 'AOO'], IC_NOT_WPN, ['AWAKENED', 'WEAPONDAMAGE', 'WEAPONFIRERATE'], ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE'], '#NIGHTMATTER_STRENGTH'],
  ["Night's Wisdom", '-10% Ability MP Cost, +3 WIS, +3 DEF.', 7500, ['ABILITY', 'AOO'], IC_NOT_ABL, ['AWAKENED', 'DUALSTAT', 'MPCOSTREDUCTION', 'STATMODMULT'], ['AWAKENED', 'ROLLABLE', 'CASTING', 'MPCOSTREDUCTION', 'FLATBONUS', 'DUALSTAT', 'WISDOM', 'DEFENSE'], '#NIGHTMATTER_WISDOM'],
  ["Night's Tenacity", '-5% incoming damage, +20 Max HP.', 7500, ['ARMOR', 'AOO'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT', 'DAMAGERESISTANCE'], ['AWAKENED', 'ROLLABLE', 'DURABILITY', 'DAMAGERESISTANCE', 'SINGLESTAT', 'LIFE', 'FLATBONUS'], '#NIGHTMATTER_TENACITY'],
  ["Night's Soul", '+20 HP & MP, +2 all other stats, +2% Loot/Dust/XP.', 7500, ['RING', 'AOO'], IC_NOT_RNG, ['AWAKENED', 'DUALSTAT', 'DUALREWARDBONUS'], ['AWAKENED', 'ROLLABLE', 'DUALSTAT', 'FLATBONUS', 'DUALREWARDBONUS'], '#NIGHTMATTER_SOUL'],
  ['Bar Brawler', '+15% ATT of bonus VIT; escalating combo punches ending in a 975–1350 finisher.', 7500, ['WEAPON', 'RIGHTHOOK'], IC_NOT_WPN, [...IX_AWK_WPN, 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'CONVERSIONBONUS', 'SINGLESTAT', 'VITALITY', 'ATTACK']],
  ['Spellsword Mastery', '+5 WIS, +10% DEX of bonus WIS; Rapier Lunge triggers every 3 shots.', 7500, ['WEAPON', 'ARAPIER'], IC_NOT_WPN, [...IX_AWK_WPN, 'DUALSTAT'], ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'DUALSTAT', 'CONVERSIONBONUS', 'WISDOM', 'DEXTERITY']],
  ['Cursebearer', 'Curses on ability; while cursed gain +10 DEF/WIS, 20 HP/s Healing & +5% weapon dmg.', 7500, ['WEAPON', 'LIBWAND'], IC_NOT_WPN, [...IX_AWK_WPN, 'ONSHOOTSTAT', 'PROCDEFENSE', 'PROCWISDOM'], ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'ONSHOOTSTAT', 'PROCDEFENSE', 'PROCWISDOM']],
  ['Consuming Void', 'Fires a piercing 700–800 dmg orb at 15% RoF + two 40–60 dmg side shots.', 7500, ['WEAPON', 'VOIDBLADE'], IC_NOT_WPN, IX_AWK_WPN, ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE']],
  ['Coral Volley', '+5 DEX; fires a varying extra volley of 10–20 AP arrows.', 7500, ['WEAPON', 'CBOW'], IC_NOT_WPN, [...IX_AWK_WPN, 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'WEAPONDAMAGE', 'WEAPONFIRERATE', 'SINGLESTAT', 'DEXTERITY'], '#CORAL_VOLLEY'],
  ['N.O.V.A.', '+5 WIS; on hit fires 10 WIS-scaling AP bolts (40 + 0.5/WIS >50, 1s CD).', 7500, ['WEAPON', 'HTTSTAFF'], IC_NOT_WPN, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'SINGLESTAT', 'WISDOM', 'BULLETCREATE']],
  ['Solar Mastery', '1111 base dmg solar arrows at 18% RoF; +33% ATT of bonus VIT & +33% VIT of bonus ATT.', 7500, ['WEAPON', 'UT', 'SUNS_JUDGEMENT'], IC_NOT_WPN, IX_AWK_WPN, [...L_AWK_WPN, 'ALIEN'], '#AWAKENED_SUNS_JUDGEMENT'],
  ['Solar Mastery (Neo)', '1111 base dmg solar arrows at 22% RoF; +33% ATT of bonus VIT & +33% VIT of bonus ATT.', 7500, ['WEAPON', 'UT', 'NEO_SUNS_JUDGEMENT'], IC_NOT_WPN, IX_AWK_WPN, [...L_AWK_WPN, 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_NEO_SUNS_JUDGEMENT'],
  ['Bubbling Scourge', 'Summons WIS-scaling Bubblarions on hit (0.8s CD). +5 WIS, -60 HP.', 7500, ['WEAPON', 'UT', 'DUELING_DAGGERS'], IC_NOT_WPN, [...IX_AWK_WPN, 'DUALSTAT'], ['AWAKENED', 'ROLLABLE', 'TRADEOFF', 'DUALSTAT', 'SUMMON', 'WISDOM', 'LIFE', 'ALIEN'], '#AWAKENED_DUELING_DAGGERS'],
  ['Acid Guardian', '350–400 dmg acid slashes at 66% RoF, +5 SPD, +33% ATT of bonus SPD.', 7500, ['WEAPON', 'UT', 'ACIDIC_SLASHER'], IC_NOT_WPN, [...IX_AWK_WPN, 'SINGLESTAT'], [...L_AWK_WPN, 'SINGLESTAT', 'SPEED', 'ATTACK', 'CONVERSIONBONUS', 'ALIEN'], '#AWAKENED_ACIDIC_SLASHER'],
  ['Acid Guardian (Neo)', '650–700 dmg acid slashes at 44% RoF, +5 SPD, +33% ATT of bonus SPD.', 7500, ['WEAPON', 'UT', 'NEO_ACIDIC_SLASHER'], IC_NOT_WPN, [...IX_AWK_WPN, 'SINGLESTAT'], [...L_AWK_WPN, 'SINGLESTAT', 'SPEED', 'ATTACK', 'CONVERSIONBONUS', 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_NEO_ACIDIC_SLASHER'],
  ['Stinger Shards', '20% on shoot for Nano Platinum Stinger (75–100 AP + 3x 100–200 AP burst, 0.8s CD).', 7500, ['WEAPON', 'WARLORD_WAND'], IC_NOT_WPN, [...IX_AWK_WPN, 'SUMMON'], [...L_AWK_WPN, 'SUMMON'], '#AWAKENED_WARLORD_WAND'],
  ['Malogian Matrix Enhancement', '+6 VIT; gain VIT equal to 33% of bonus DEF.', 7500, ['ARMOR', 'UT', 'MATRIX_ARMOR'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'VITALITY', 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_MATRIX_RED'],
  ['Untarian Matrix Enhancement', '+6 WIS; gain WIS equal to 33% of bonus DEF.', 7500, ['ARMOR', 'UT', 'MATRIX_ARMOR'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'WISDOM', 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_MATRIX_BLUE'],
  ['Foraxian Matrix Enhancement', '+6 SPD; gain SPD equal to 33% of bonus DEF.', 7500, ['ARMOR', 'UT', 'MATRIX_ARMOR'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'SPEED', 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_MATRIX_GREEN'],
  ['Katalonian Matrix Enhancement', '+4 DEX; gain DEX equal to 33% of bonus DEF.', 7500, ['ARMOR', 'UT', 'MATRIX_ARMOR'], IC_NOT_ARM, ['AWAKENED', 'SINGLESTAT'], ['AWAKENED', 'ROLLABLE', 'STAT', 'SINGLESTAT', 'FLATBONUS', 'RELATIVEBONUS', 'DEXTERITY', 'ALIEN', 'NEO_ALIEN'], '#AWAKENED_MATRIX_YELLOW'],
  ['Stone Guardian', '350–400 dmg stone slashes at 66% RoF, +5 DEF, +25% ATT of bonus DEF.', 7500, ['WEAPON', 'UT', 'ANCIENT_STONE_SWORD'], IC_NOT_WPN, [...IX_AWK_WPN, 'SINGLESTAT'], [...L_AWK_WPN, 'SINGLESTAT', 'DEFENSE', 'ATTACK', 'CONVERSIONBONUS']],
  ['Corrupting Scourge', '5% on hit for cursing VIT-scaling Phantom Wisps (0.8s CD). +5 VIT, -60 HP.', 7500, ['WEAPON', 'UT', 'CORRUPTION_CUTTER'], IC_NOT_WPN, [...IX_AWK_WPN, 'DUALSTAT', 'SUMMON'], ['AWAKENED', 'ROLLABLE', 'TRADEOFF', 'DUALSTAT', 'SUMMON', 'VITALITY', 'LIFE']],
  ['Life Stream', '+70% MP cost; fires 8 VIT-scaling AP shots (35 + 4/VIT >50) + heals 8 HP on hit while VIT-boosted.', 3750, ['ABILITY', 'SANDSTONESEAL'], IC_NOT_ABL, ['AWAKENED', 'STATMODMULT', 'AWAKENEDABILITY'], ['AWAKENED', 'ROLLABLE', 'CASTING', 'AWAKENEDABILITY'], '#LIFE_STREAM'],
  ['Endemic Adaptation', '+40 HP; each unique debuff grants stacking +10 VIT & VIT-scaling 20 HP/s Healing for 10s (20s CD).', 3750, ['EQUIPMENT', 'ARMOR', 'FUNGALBREASTPLATE'], IC_NOT_ARM, ['AWAKENED', 'ONHITSTAT', 'SINGLESTAT', 'PROCVITALITY'], ['AWAKENED', 'ROLLABLE', 'SINGLESTAT', 'ONHITSTAT', 'PROCVITALITY', 'STAT', 'LIFE'], '#ENDEMIC_ADAPTATION'],
  ['Leech Spores', '+20% MP cost; Healing Mushrooms heal 50 HP/s and emit VIT-scaling AP spores with 15% life steal.', 3750, ['ABILITY', 'TOMEOFTHEMUSHROOMTRIBES'], IC_NOT_ABL, ['AWAKENED', 'STATMODMULT', 'AWAKENEDABILITY'], ['AWAKENED', 'ROLLABLE', 'CASTING', 'STAT', 'AWAKENEDABILITY'], '#LEECH_SPORES'],
  ['Primal Propagation', '+30% MP cost; Cnidarians emit VIT-scaling bursts and pop into 12x250 bullets + Healing.', 3750, ['ABILITY', 'BOTTLEDMEDUSOZOAN'], IC_NOT_ABL, ['AWAKENED', 'STATMODMULT', 'AWAKENEDABILITY'], ['AWAKENED', 'ROLLABLE', 'CASTING', 'AWAKENEDABILITY'], '#PRIMAL_PROPAGATION'],
];

function buildSimEnchants(): SimEnchantEntry[] {
  const list: SimEnchantEntry[] = [];

  // 1. Flat Stat IV (8) & Relative % IV (8)
  for (const s of STAT_DEFS) {
    const flatDesc =
      s.key === 'MANA'
        ? `Increases Maximum Mana By ${s.flat}`
        : s.key === 'LIFE'
          ? `Increases Maximum Life By ${s.flat}`
          : `Increases ${s.name} by ${s.flat}`;
    list.push({
      id: makeSlug(`${s.name} Bonus IV`),
      name: `${s.name} Bonus IV`,
      desc: flatDesc,
      baseWeight: 15000,
      tier: 'TIER4',
      group: 'Flat Stat IV',
      compat: ['EQUIPMENT'],
      incompatItem: [],
      incompatEnch: ['SINGLESTAT'],
      labels: ['STAT', 'SINGLESTAT', s.key, 'FLATBONUS', 'ROLLABLE', 'TIER4'],
    });
    const relTarget = s.key === 'MANA' ? 'Maximum Mana' : s.key === 'LIFE' ? 'Maximum Life' : s.name;
    list.push({
      id: makeSlug(`Relative ${s.name} Bonus IV`),
      name: `Relative ${s.name} Bonus IV`,
      desc: `Increases ${relTarget} by ${s.rel}% of Bonus ${s.name}`,
      baseWeight: 7500,
      tier: 'TIER4',
      group: 'Relative % IV',
      compat: ['EQUIPMENT'],
      incompatItem: [],
      incompatEnch: ['SINGLESTAT'],
      labels: ['STAT', 'SINGLESTAT', s.key, 'RELATIVEBONUS', 'ROLLABLE', 'TIER4'],
    });
  }

  // 2. Conversion % IV (56) & Tradeoff IV (56)
  for (const a of STAT_DEFS) {
    for (const b of STAT_DEFS) {
      if (a.key === b.key) continue;
      const pct = a.isBig ? b.convToHpMp : b.convFrom;
      list.push({
        id: makeSlug(`${b.name} to ${a.name} Bonus IV`),
        name: `${b.name} to ${a.name} Bonus IV`,
        desc: `Increases ${a.name} by ${pct}% of Bonus ${b.name}`,
        baseWeight: 1375,
        tier: 'TIER4',
        group: 'Conversion % IV',
        compat: ['EQUIPMENT'],
        incompatItem: [],
        incompatEnch: ['SINGLESTAT'],
        labels: ['STAT', 'SINGLESTAT', a.key, 'CONVERSIONBONUS', 'ROLLABLE', 'TIER4'],
      });
      list.push({
        id: makeSlug(`${a.name} minus ${b.name} Tradeoff IV`),
        name: `${a.name} -${b.name} Tradeoff IV`,
        desc: `Increases ${a.name} by ${a.toPos} decreases ${b.name} by ${b.toNeg}`,
        baseWeight: 1875,
        tier: 'TIER4',
        group: 'Tradeoff IV',
        compat: ['EQUIPMENT'],
        incompatItem: [],
        incompatEnch: ['DUALSTAT'],
        labels: ['STAT', 'DUALSTAT', a.key, b.key, 'TRADEOFF', 'ROLLABLE', 'TIER4'],
      });
    }
  }

  // 3. Dual Stat IV (28)
  for (let i = 0; i < STAT_DEFS.length; i++) {
    for (let j = i + 1; j < STAT_DEFS.length; j++) {
      const a = STAT_DEFS[i];
      const b = STAT_DEFS[j];
      list.push({
        id: makeSlug(`${a.name} and ${b.name} Bonus IV`),
        name: `${a.name} and ${b.name} Bonus IV`,
        desc: `Increases ${a.name} by ${a.dual} and ${b.name} by ${b.dual}`,
        baseWeight: 7500,
        tier: 'TIER4',
        group: 'Dual Stat IV',
        compat: ['EQUIPMENT'],
        incompatItem: [],
        incompatEnch: ['DUALSTAT'],
        labels: ['STAT', 'DUALSTAT', a.key, b.key, 'FLATBONUS', 'ROLLABLE', 'TIER4'],
      });
    }
  }

  // 4. Standard T4 Mechanics, Rewards & Non-Stat Procs (32)
  for (const [group, [name, desc, baseWeight, compat, incompatItem, incompatEnch, labels, namedKey]] of SPECIAL_T4_MECHANICS) {
    list.push({
      id: makeSlug(name),
      name,
      desc,
      baseWeight,
      tier: 'TIER4',
      group,
      compat: [...compat],
      incompatItem: [...incompatItem],
      incompatEnch: [...incompatEnch],
      labels: [...labels],
      ...(namedKey ? { namedKey } : {}),
    });
  }

  // 5. Stat Procs (15 standard + 20 Alien/Neo Alien stat procs)
  for (const ps of PROC_STAT_DEFS) {
    const procTag = `PROC${ps.key}`;
    list.push(
      {
        id: makeSlug(`OnShoot ${ps.name} Boost IV`),
        name: `OnShoot ${ps.name} Boost IV`,
        desc: `3% Chance On Shoot to gain +${ps.amt} ${ps.name} for 6s (15s CD).`,
        baseWeight: 7500,
        tier: 'TIER4',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT'],
        incompatItem: ['ARMOR', 'ABILITY'],
        incompatEnch: ['ONSHOOTSTAT', procTag],
        labels: ['WEAPON', 'RING', 'ONSHOOT', 'ONSHOOTSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ROLLABLE', 'TIER4'],
      },
      {
        id: makeSlug(`OnAbility ${ps.name} Boost IV`),
        name: `OnAbility ${ps.name} Boost IV`,
        desc: `30% Chance On Ability to gain +${ps.amt} ${ps.name} for 8s (15s CD).`,
        baseWeight: 15000,
        tier: 'TIER4',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT'],
        incompatItem: ['ARMOR', 'WEAPON'],
        incompatEnch: ['ONABILITYSTAT', procTag],
        labels: ['ABILITY', 'RING', 'ONABILITY', 'ONABILITYSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ROLLABLE', 'TIER4'],
      },
      {
        id: makeSlug(`OnHit ${ps.name} Boost IV`),
        name: `OnHit ${ps.name} Boost IV`,
        desc: `50% Chance On Hit (>=20 dmg) to gain +${ps.amt} ${ps.name} for 12s (15s CD).`,
        baseWeight: 15000,
        tier: 'TIER4',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT'],
        incompatItem: ['ABILITY', 'WEAPON'],
        incompatEnch: ['ONHITSTAT', procTag],
        labels: ['ARMOR', 'RING', 'ONHIT', 'ONHITSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ROLLABLE', 'TIER4'],
      },
      {
        id: makeSlug(`Alien OnShoot ${ps.name} Boost native`),
        name: `Alien OnShoot ${ps.name} Boost`,
        desc: `Requires >=1 Alien piece equipped: 5% On Shoot to gain +${ps.alienAmt} ${ps.name} for 7s (15s CD).`,
        baseWeight: 15000,
        tier: 'OTHER',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT', 'ALIEN'],
        incompatItem: ['ABILITY'],
        incompatEnch: ['ONSHOOTSTAT', procTag],
        labels: ['WEAPON', 'ARMOR', 'RING', 'ONSHOOT', 'ONSHOOTSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ROLLABLE', 'ALIEN'],
      },
      {
        id: makeSlug(`Alien OnShoot ${ps.name} Boost`),
        name: `Alien OnShoot ${ps.name} Boost`,
        desc: `Requires >=1 Alien piece equipped (unlocked by Alien Tech artifact): 5% On Shoot for +${ps.alienAmt} ${ps.name} (7s, 15s CD).`,
        baseWeight: 10000,
        tier: 'OTHER',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT'],
        incompatItem: ['ABILITY', 'ALIEN'],
        incompatEnch: ['ONSHOOTSTAT', procTag],
        labels: ['WEAPON', 'ARMOR', 'RING', 'ONSHOOT', 'ONSHOOTSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ALIEN'],
      },
      {
        id: makeSlug(`Neo Alien OnShoot ${ps.name} Boost native`),
        name: `Neo Alien OnShoot ${ps.name} Boost`,
        desc: `Requires >=1 Neo Alien piece equipped: 5% On Shoot to gain +${ps.neoAmt} ${ps.name} for 8s (15s CD).`,
        baseWeight: 10000,
        tier: 'OTHER',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT', 'NEO_ALIEN'],
        incompatItem: ['ABILITY'],
        incompatEnch: ['ONSHOOTSTAT', procTag],
        // Live Dec 2026 client XML uses 'Vitality' (lowercase typo) on Neo Alien native variant
        labels: ['WEAPON', 'ARMOR', 'RING', 'ONSHOOT', 'ONSHOOTSTAT', 'PROC', 'STATBOOST', ps.key === 'VITALITY' ? 'Vitality' : ps.key, procTag, 'ROLLABLE', 'ALIEN', 'NEO_ALIEN'],
      },
      {
        id: makeSlug(`Neo Alien OnShoot ${ps.name} Boost`),
        name: `Neo Alien OnShoot ${ps.name} Boost`,
        desc: `Requires >=1 Neo Alien piece equipped (unlocked by Alien Tech artifact): 5% On Shoot for +${ps.neoAmt} ${ps.name} (8s, 15s CD).`,
        baseWeight: 7500,
        tier: 'OTHER',
        group: 'Proc / Utility',
        compat: ['EQUIPMENT'],
        incompatItem: ['ABILITY', 'NEO_ALIEN'],
        incompatEnch: ['ONSHOOTSTAT', procTag],
        labels: ['WEAPON', 'ARMOR', 'RING', 'ONSHOOT', 'ONSHOOTSTAT', 'PROC', 'STATBOOST', ps.key, procTag, 'ALIEN', 'NEO_ALIEN'],
      },
    );
  }

  // Alien & Neo Alien OnShoot Heal/Magic (8)
  for (const [kind, aDesc, nDesc, tag] of [
    ['Heal', 'Requires >=1 Alien piece: 5% On Shoot (<90% HP) to restore 60 HP (15s CD).', 'Requires >=1 Neo Alien piece: 5% On Shoot (<90% HP) to restore 70 HP (15s CD).', 'HEAL'],
    ['Magic', 'Requires >=1 Alien piece: 5% On Shoot (<80% MP) to restore 60 MP (15s CD).', 'Requires >=1 Neo Alien piece: 5% On Shoot (<80% MP) to restore 70 MP (15s CD).', 'MAGIC'],
  ] as const) {
    list.push(
      { id: makeSlug(`Alien OnShoot ${kind} native`), name: `Alien OnShoot ${kind}`, desc: aDesc, baseWeight: 15000, tier: 'OTHER', group: 'Proc / Utility', compat: ['EQUIPMENT', 'ALIEN'], incompatItem: ['ARMOR', 'ABILITY'], incompatEnch: [tag], labels: ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', tag, 'ROLLABLE', 'ALIEN'] },
      { id: makeSlug(`Alien OnShoot ${kind}`), name: `Alien OnShoot ${kind}`, desc: aDesc, baseWeight: 10000, tier: 'OTHER', group: 'Proc / Utility', compat: ['EQUIPMENT'], incompatItem: ['ARMOR', 'ABILITY', 'ALIEN'], incompatEnch: [tag], labels: ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', tag, 'ALIEN'] },
      { id: makeSlug(`Neo Alien OnShoot ${kind} native`), name: `Neo Alien OnShoot ${kind}`, desc: nDesc, baseWeight: 10000, tier: 'OTHER', group: 'Proc / Utility', compat: ['EQUIPMENT', 'NEO_ALIEN'], incompatItem: ['ARMOR', 'ABILITY'], incompatEnch: [tag], labels: ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', tag, 'ROLLABLE', 'ALIEN', 'NEO_ALIEN'] },
      { id: makeSlug(`Neo Alien OnShoot ${kind}`), name: `Neo Alien OnShoot ${kind}`, desc: nDesc, baseWeight: 7500, tier: 'OTHER', group: 'Proc / Utility', compat: ['EQUIPMENT'], incompatItem: ['ARMOR', 'ABILITY', 'NEO_ALIEN'], incompatEnch: [tag], labels: ['WEAPON', 'RING', 'RECOVERY', 'ONSHOOT', 'PROC', tag, 'ALIEN', 'NEO_ALIEN'] },
    );
  }

  // 6. Rollable Uniques (26) & Awakeneds (53)
  for (const [name, desc, baseWeight, compat, incompatItem, incompatEnch, labels, namedKey] of UNIQUE_ENCHANTS) {
    list.push({ id: makeSlug(name), name, desc, baseWeight, tier: 'UNIQUE', group: 'Unique', compat: [...compat], incompatItem: [...incompatItem], incompatEnch: [...incompatEnch], labels: [...labels], ...(namedKey ? { namedKey } : {}) });
  }
  for (const [name, desc, baseWeight, compat, incompatItem, incompatEnch, labels, namedKey] of AWAKENED_ENCHANTS) {
    list.push({ id: makeSlug(name), name, desc, baseWeight, tier: 'AWAKENED', group: 'Awakened', compat: [...compat], incompatItem: [...incompatItem], incompatEnch: [...incompatEnch], labels: [...labels], ...(namedKey ? { namedKey } : {}) });
  }

  return list;
}

function buildSimPoolBuckets(): SimPoolBucket[] {
  const buckets: SimPoolBucket[] = [];
  const tiers = [
    { label: 'TIER1' as const, roman: 'I' },
    { label: 'TIER2' as const, roman: 'II' },
    { label: 'TIER3' as const, roman: 'III' },
  ];

  const addTiers = (
    compat: string[],
    incompatItem: string[],
    baseLabels: string[],
    matchLabels: string[],
    incompatEnch: string[],
    weights: readonly [number, number, number],
    sampleBase: string,
    sampleDesc: string,
  ) => {
    for (let i = 0; i < 3; i++) {
      buckets.push({
        compat,
        incompatItem,
        labels: [...baseLabels, 'ROLLABLE', tiers[i].label],
        matchLabels,
        incompatEnch,
        tier: tiers[i].label,
        weight: weights[i],
        sampleName: `${sampleBase} ${tiers[i].roman}`,
        sampleDesc,
      });
    }
  };

  for (const s of STAT_DEFS) {
    addTiers(['EQUIPMENT'], [], [s.key], ['SINGLESTAT'], ['SINGLESTAT'], [65625, 56250, 37500], `${s.name} Bonus`, `Lower-tier flat/conversion ${s.name} stat roll`);
    // Exact client T2 weight for Relative Bonus is 17000
    addTiers(['EQUIPMENT'], [], [s.key, 'RELATIVEBONUS'], ['SINGLESTAT'], ['SINGLESTAT'], [17500, 17000, 10000], `Relative ${s.name} Bonus`, `Lower-tier relative % ${s.name} roll`);
  }
  for (let i = 0; i < STAT_DEFS.length; i++) {
    for (let j = i + 1; j < STAT_DEFS.length; j++) {
      const a = STAT_DEFS[i];
      const b = STAT_DEFS[j];
      addTiers(['EQUIPMENT'], [], [a.key, b.key, 'DUALSTAT'], ['DUALSTAT'], ['DUALSTAT'], [17500, 15000, 10000], `${a.name} & ${b.name} Bonus`, 'Lower-tier dual-stat flat roll');
      addTiers(['EQUIPMENT'], [], [a.key, b.key, 'DUALSTAT', 'TRADEOFF'], ['DUALSTAT'], ['DUALSTAT'], [8750, 7500, 5000], `${a.name} / ${b.name} Tradeoff`, 'Lower-tier stat tradeoff roll');
    }
  }
  addTiers(['EQUIPMENT'], [], ['REWARD'], ['REWARDBONUS'], ['REWARDBONUS'], [210000, 180000, 120000], 'Loot / XP / Dust Bonus', 'Lower-tier reward rate bonus');
  addTiers(['WEAPON'], [], ['DAMAGE'], ['WEAPONDAMAGE'], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], [70000, 60000, 40000], 'Damage Bonus', 'Lower-tier weapon damage bonus');
  addTiers(['WEAPON'], [], ['DAMAGE', 'WEAPONFIRERATE'], ['WEAPONFIRERATE'], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], [70000, 60000, 40000], 'FireRate Bonus', 'Lower-tier weapon fire rate bonus');
  addTiers(['WEAPON'], [], ['DAMAGE', 'TRADEOFF'], ['WEAPONDAMAGE'], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], [35000, 30000, 20000], 'Damage -Fire rate Tradeoff', 'Lower-tier weapon damage tradeoff');
  addTiers(['WEAPON'], [], ['DAMAGE', 'TRADEOFF', 'WEAPONFIRERATE'], ['WEAPONFIRERATE'], ['WEAPONDAMAGE', 'WEAPONFIRERATE'], [35000, 30000, 20000], 'FireRate -Damage Tradeoff', 'Lower-tier weapon fire rate tradeoff');
  addTiers(['WEAPON'], [], [], ['WEAPONRANGE'], ['WEAPONRANGE'], [70000, 60000, 40000], 'Projectile Range Bonus', 'Lower-tier projectile speed/lifetime bonus');

  for (const ps of PROC_STAT_DEFS) {
    const procTag = `PROC${ps.key}`;
    addTiers(['EQUIPMENT'], ['ARMOR', 'ABILITY'], [ps.key], ['ONSHOOTSTAT', procTag], ['ONSHOOTSTAT', procTag], [17500, 15000, 10000], `OnShoot ${ps.name} Boost`, `Lower-tier on-shoot ${ps.name} proc`);
    addTiers(['EQUIPMENT'], ['ARMOR', 'WEAPON'], [ps.key], ['ONABILITYSTAT', procTag], ['ONABILITYSTAT', procTag], [35000, 30000, 20000], `OnAbility ${ps.name} Boost`, `Lower-tier on-ability ${ps.name} proc`);
    addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], [ps.key], ['ONHITSTAT', procTag], ['ONHITSTAT', procTag], [35000, 30000, 20000], `OnHit ${ps.name} Boost`, `Lower-tier on-hit ${ps.name} proc`);
  }
  addTiers(['EQUIPMENT'], ['ARMOR', 'ABILITY'], ['HEAL', 'RECOVERY'], ['HEAL'], ['HEAL'], [17500, 15000, 10000], 'OnShoot Heal', 'Lower-tier on-shoot heal proc');
  addTiers(['EQUIPMENT'], ['ARMOR', 'ABILITY'], ['MAGIC', 'RECOVERY'], ['MAGIC'], ['MAGIC'], [17500, 15000, 10000], 'OnShoot Magic', 'Lower-tier on-shoot magic proc');
  addTiers(['ABILITY'], [], ['CASTING'], ['MPCOSTREDUCTION'], ['MPCOSTREDUCTION', 'STATMODMULT'], [70000, 60000, 40000], 'Mp Cost Reduction', 'Lower-tier ability MP cost reduction');
  addTiers(['ABILITY', 'STATMOD'], [], ['CASTING'], ['STATMODMULT'], ['MPCOSTREDUCTION', 'STATMODMULT'], [70000, 60000, 40000], 'Stat Mod Multiplier', 'Lower-tier ability Stat Mod multiplier');
  addTiers(['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['RECOVERY'], ['MANAREGEN'], ['MANAREGEN'], [140000, 120000, 80000], 'Mana Regeneration', 'Lower-tier flat or % mana regen');
  addTiers(['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['HEAL', 'RECOVERY'], ['HEAL'], ['HEAL'], [17500, 15000, 10000], 'OnAbility Heal', 'Lower-tier on-ability heal proc');
  addTiers(['EQUIPMENT'], ['ARMOR', 'WEAPON'], ['MAGIC', 'RECOVERY'], ['MAGIC'], ['MAGIC'], [17500, 15000, 10000], 'OnAbility Magic', 'Lower-tier on-ability magic proc');
  addTiers(['SUMMONPOWERED'], [], ['DUALSTAT', 'TRADEOFF'], ['STATMODMULT', 'MPCOSTREDUCTION'], ['STATMODMULT', 'MPCOSTREDUCTION'], [60000, 50000, 40000], 'Summon Power -StatMod Mult Tradeoff', 'Lower-tier summon power tradeoff');
  addTiers(['ARMOR'], [], ['DAMAGERESISTANCE', 'DURABILITY'], ['DAMAGERESISTANCE'], ['DAMAGERESISTANCE'], [70000, 60000, 40000], 'Damage Resistance', 'Lower-tier armor damage resistance');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['RECOVERY'], ['LIFEREGEN'], ['LIFEREGEN'], [140000, 120000, 80000], 'Life Regeneration', 'Lower-tier flat or % life regen');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['HEAL', 'RECOVERY'], ['HEAL'], ['HEAL'], [17500, 15000, 10000], 'OnHit Heal', 'Lower-tier on-hit heal proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['MAGIC', 'RECOVERY'], ['MAGIC'], ['MAGIC'], [17500, 15000, 10000], 'OnHit Magic', 'Lower-tier on-hit magic proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['BERSERK'], ['BERSERK'], ['BERSERK'], [17500, 15000, 10000], 'OnHit Berserk', 'Lower-tier on-hit berserk proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['ARMORED'], ['ARMORED'], ['ARMORED'], [17500, 15000, 10000], 'OnHit Armored', 'Lower-tier on-hit armored proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], [], ['DAMAGING'], ['DAMAGING'], [17500, 15000, 10000], 'OnHit Damaging', 'Lower-tier on-hit damaging proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['ENERGIZED', 'RECOVERY'], ['ENERGIZED'], ['ENERGIZED'], [17500, 15000, 10000], 'OnHit Energized', 'Lower-tier on-hit energized proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['HEALING', 'RECOVERY'], ['HEALING'], ['HEALING'], [17500, 15000, 10000], 'OnHit Healing', 'Lower-tier on-hit healing proc');
  addTiers(['EQUIPMENT'], ['ABILITY', 'WEAPON'], ['DAMAGE'], ['BULLETCREATE'], ['BULLETCREATE'], [17500, 15000, 10000], 'OnHit Retaliation', 'Lower-tier on-hit retaliation proc');
  addTiers(['RING'], [], ['REWARD'], ['DUALREWARDBONUS'], ['DUALREWARDBONUS'], [210000, 180000, 120000], 'Dual Reward Bonus', 'Lower-tier ring dual reward bonus');

  return buckets;
}

export const SIM_ENCHANTS: SimEnchantEntry[] = buildSimEnchants();

export const SIM_ENCHANT_BY_ID: Record<string, SimEnchantEntry> = Object.fromEntries(
  SIM_ENCHANTS.map((e) => [e.id, e]),
);

export const SIM_POOL_BUCKETS: SimPoolBucket[] = buildSimPoolBuckets();

// ============================================================================
// 5. CORE ENGINE: TAGS, WEIGHTS, COMPATIBILITY & POOL RESOLUTION
// ============================================================================

export function getItemTags(
  slot: SimSlot,
  presetId?: string | null,
  extraTags?: readonly string[],
): Set<string> {
  const tags = new Set<string>(SIM_SLOT_BASE_TAGS[slot]);
  if (presetId) {
    const preset = PRESET_BY_ID[presetId];
    if (preset && preset.slot === slot) {
      for (const t of preset.extraTags) tags.add(t);
    }
  }
  if (extraTags) {
    for (const t of extraTags) tags.add(t);
  }
  return tags;
}

export function isItemCompatible(
  compat: readonly string[],
  incompatItem: readonly string[],
  itemTags: ReadonlySet<string>,
): boolean {
  for (let i = 0; i < compat.length; i++) {
    if (!itemTags.has(compat[i])) return false;
  }
  for (let i = 0; i < incompatItem.length; i++) {
    if (itemTags.has(incompatItem[i])) return false;
  }
  return true;
}

export function isPoolIncluded(
  labels: readonly string[],
  artifactId: string | null,
): boolean {
  const art = artifactId ? SIM_ARTIFACT_BY_ID[artifactId] : undefined;
  const inc = art ? art.poolIncludeLabels : ['ROLLABLE'];
  for (let i = 0; i < inc.length; i++) {
    if (labels.includes(inc[i])) return true;
  }
  return false;
}

export function getArtifactMultiplier(
  labels: readonly string[],
  namedKey: string | undefined,
  artifactId: string | null,
): number {
  if (!artifactId) return 1;
  const art = SIM_ARTIFACT_BY_ID[artifactId];
  if (!art) return 1;

  let mult = 1;
  for (let i = 0; i < art.rules.length; i++) {
    const rule = art.rules[i];
    let matchedInc = false;
    for (let j = 0; j < rule.includeOr.length; j++) {
      const tag = rule.includeOr[j];
      if (tag.startsWith('#')) {
        if (namedKey === tag) {
          matchedInc = true;
          break;
        }
      } else if (labels.includes(tag)) {
        matchedInc = true;
        break;
      }
    }
    if (!matchedInc) continue;

    if (rule.excludeOr.length > 0) {
      let excluded = false;
      for (let j = 0; j < rule.excludeOr.length; j++) {
        if (labels.includes(rule.excludeOr[j])) {
          excluded = true;
          break;
        }
      }
      if (excluded) continue;
    }

    mult *= rule.mult;
    if (mult === 0) return 0;
  }
  return mult;
}

export function applyArtifactWeight(
  baseWeight: number,
  labels: readonly string[],
  namedKey: string | undefined,
  artifactId: string | null,
): number {
  if (baseWeight <= 0) return 0;
  return baseWeight * getArtifactMultiplier(labels, namedKey, artifactId);
}

export function areEnchantsCompatible(a: SimEnchantEntry, b: SimEnchantEntry): boolean {
  if (a.id === b.id) return false;
  if (a.labels.includes('UNIQUE') && b.labels.includes('UNIQUE')) return false;
  if (a.labels.includes('AWAKENED') && b.labels.includes('AWAKENED')) return false;
  for (let i = 0; i < a.incompatEnch.length; i++) {
    if (b.labels.includes(a.incompatEnch[i])) return false;
  }
  for (let i = 0; i < b.incompatEnch.length; i++) {
    if (a.labels.includes(b.incompatEnch[i])) return false;
  }
  return true;
}

function isBucketCompatibleWithEnchant(
  bucket: SimPoolBucket,
  locked: SimEnchantEntry,
): boolean {
  for (let i = 0; i < locked.incompatEnch.length; i++) {
    if (bucket.matchLabels.includes(locked.incompatEnch[i])) return false;
  }
  for (let i = 0; i < bucket.incompatEnch.length; i++) {
    if (locked.labels.includes(bucket.incompatEnch[i])) return false;
  }
  return true;
}

const IX_REASON_LABEL: Record<string, string> = {
  SINGLESTAT: 'Single-Stat (max 1 Flat / Relative % / Conversion / Single-Stat Unique)',
  DUALSTAT: 'Dual-Stat / Tradeoff (max 1 per item)',
  UNIQUE: 'Unique (max 1 Unique per item)',
  AWAKENED: 'Awakened (max 1 Awakened per item)',
  WEAPONDAMAGE: 'Weapon Damage / Fire Rate (mutually exclusive)',
  WEAPONFIRERATE: 'Weapon Damage / Fire Rate (mutually exclusive)',
  WEAPONRANGE: 'Weapon Range (max 1 Projectile Speed or Lifetime)',
  MPCOSTREDUCTION: 'Ability Casting (MP Cost Reduction & Stat Mod Multiplier are mutually exclusive)',
  STATMODMULT: 'Ability Casting (MP Cost Reduction & Stat Mod Multiplier are mutually exclusive)',
  AWAKENEDABILITY: 'Awakened Ability modifier',
  MANAREGEN: 'Mana Regeneration (max 1 per item)',
  LIFEREGEN: 'Life Regeneration (max 1 per item)',
  DAMAGERESISTANCE: 'Damage Resistance (max 1 per item)',
  REWARDBONUS: 'Single Reward Bonus (max 1 Loot / XP / Dust)',
  DUALREWARDBONUS: 'Dual Reward Bonus (max 1 per Ring)',
  ONSHOOTSTAT: 'On-Shoot Stat Proc (max 1 per item)',
  ONABILITYSTAT: 'On-Ability Stat Proc (max 1 per item)',
  ONHITSTAT: 'On-Hit Stat Proc (max 1 per item)',
  SUMMON: 'Summon Proc (max 1 per item)',
  BULLETCREATE: 'Projectile Proc (max 1 per item)',
  HEAL: 'Heal Proc (max 1 per item)',
  MAGIC: 'Magic Restore Proc (max 1 per item)',
  BERSERK: 'Berserk Proc',
  ARMORED: 'Armored Proc',
  DAMAGING: 'Damaging Proc',
  ENERGIZED: 'Energized Proc',
  HEALING: 'Healing Proc',
};

export function getEnchantIncompatibilityReason(
  a: SimEnchantEntry,
  b: SimEnchantEntry,
): string | null {
  if (a.id === b.id) {
    return `Duplicate target: ${a.name} cannot be stacked twice on the same item.`;
  }
  const reasons = new Set<string>();
  if (a.labels.includes('UNIQUE') && b.labels.includes('UNIQUE')) {
    reasons.add(IX_REASON_LABEL.UNIQUE);
  }
  if (a.labels.includes('AWAKENED') && b.labels.includes('AWAKENED')) {
    reasons.add(IX_REASON_LABEL.AWAKENED);
  }
  for (const tag of a.incompatEnch) {
    if (b.labels.includes(tag)) {
      reasons.add(IX_REASON_LABEL[tag] ?? `shared exclusion tag ${tag}`);
    }
  }
  for (const tag of b.incompatEnch) {
    if (a.labels.includes(tag)) {
      reasons.add(IX_REASON_LABEL[tag] ?? `shared exclusion tag ${tag}`);
    }
  }
  if (reasons.size === 0) return null;
  return `${a.name} and ${b.name} are incompatible: ${[...reasons].join('; ')}.`;
}

export function getEligibleEnchants(
  slot: SimSlot,
  presetId?: string | null,
  options?: { artifactId?: string | null; includeArtifactUnlocked?: boolean },
): SimEnchantEntry[] {
  const itemTags = getItemTags(slot, presetId);
  const includeUnlocked = options?.includeArtifactUnlocked ?? true;
  const artId = options?.artifactId ?? null;
  const groupOrder = new Map<string, number>(
    SIM_ENCHANT_GROUPS.map((g, idx) => [g, idx]),
  );

  return SIM_ENCHANTS.filter((e) => {
    if (!isItemCompatible(e.compat, e.incompatItem, itemTags)) return false;
    if (!includeUnlocked && !isPoolIncluded(e.labels, artId)) return false;
    return true;
  }).sort((a, b) => {
    const ga = groupOrder.get(a.group) ?? 99;
    const gb = groupOrder.get(b.group) ?? 99;
    if (ga !== gb) return ga - gb;
    return a.name.localeCompare(b.name);
  });
}

// ============================================================================
// 6. VALIDATION, PROBABILITY MATH, OPTIMAL LOCK PLANNER & ARTIFACT RANKER
// ============================================================================

export function validateTargetBuild(params: {
  slot: SimSlot;
  presetId?: string | null;
  targetIds: readonly string[];
  artifactId?: string | null;
  totalSlots?: 1 | 2 | 3 | 4;
}): SimConflict[] {
  const { slot, presetId, targetIds, artifactId = null, totalSlots = 4 } = params;
  const conflicts: SimConflict[] = [];
  const itemTags = getItemTags(slot, presetId);

  if (targetIds.length > totalSlots) {
    conflicts.push({
      severity: 'error',
      message: `Selected ${targetIds.length} target enchants, but this item only has ${totalSlots} enchantment slot${totalSlots === 1 ? '' : 's'}.`,
      enchantIds: [...targetIds],
    });
  }

  const resolved: SimEnchantEntry[] = [];
  const seen = new Set<string>();

  for (const id of targetIds) {
    const e = SIM_ENCHANT_BY_ID[id];
    if (!e) {
      conflicts.push({ severity: 'error', message: `Unknown enchant ID "${id}".`, enchantIds: [id] });
      continue;
    }
    if (seen.has(id)) {
      conflicts.push({ severity: 'error', message: `Duplicate target: ${e.name} cannot be applied twice.`, enchantIds: [id] });
      continue;
    }
    seen.add(id);
    resolved.push(e);

    if (!isItemCompatible(e.compat, e.incompatItem, itemTags)) {
      conflicts.push({ severity: 'error', message: `${e.name} cannot roll on this ${slot}${presetId ? ' preset' : ''}.`, enchantIds: [id] });
      continue;
    }
    if (!isPoolIncluded(e.labels, artifactId)) {
      conflicts.push({ severity: 'error', message: `${e.name} requires Katalund, Untaris, Malogia, or Forax Technology to unlock on non-Alien gear.`, enchantIds: [id] });
      continue;
    }
    if (artifactId) {
      const art = SIM_ARTIFACT_BY_ID[artifactId];
      const mult = getArtifactMultiplier(e.labels, e.namedKey, artifactId);
      if (mult === 0 && art) {
        conflicts.push({ severity: 'error', message: `${art.name} blocks ${e.name} (0× weight in roll pool)! Switch artifacts before rolling.`, enchantIds: [id] });
      } else if (mult > 0 && mult < 1 && art) {
        conflicts.push({ severity: 'warning', message: `${art.name} suppresses ${e.name} to ${mult}× weight — consider using a stat-matching Tarot Card or Dungeon Artifact.`, enchantIds: [id] });
      }
    }
  }

  for (let i = 0; i < resolved.length; i++) {
    for (let j = i + 1; j < resolved.length; j++) {
      const reason = getEnchantIncompatibilityReason(resolved[i], resolved[j]);
      if (reason) {
        conflicts.push({ severity: 'error', message: reason, enchantIds: [resolved[i].id, resolved[j].id] });
      }
    }
  }

  return conflicts;
}

function computePoolTotals(
  itemTags: ReadonlySet<string>,
  lockedEnchants: readonly SimEnchantEntry[],
  artifactId: string | null,
  targetId: string,
): { targetWeight: number; totalPoolWeight: number } {
  let targetWeight = 0;
  let totalPoolWeight = 0;

  for (let i = 0; i < SIM_ENCHANTS.length; i++) {
    const e = SIM_ENCHANTS[i];
    if (!isItemCompatible(e.compat, e.incompatItem, itemTags)) continue;
    if (!isPoolIncluded(e.labels, artifactId)) continue;
    let compatible = true;
    for (let k = 0; k < lockedEnchants.length; k++) {
      if (!areEnchantsCompatible(e, lockedEnchants[k])) {
        compatible = false;
        break;
      }
    }
    if (!compatible) continue;
    const w = applyArtifactWeight(e.baseWeight, e.labels, e.namedKey, artifactId);
    if (w <= 0) continue;
    totalPoolWeight += w;
    if (e.id === targetId) targetWeight = w;
  }

  for (let i = 0; i < SIM_POOL_BUCKETS.length; i++) {
    const b = SIM_POOL_BUCKETS[i];
    if (!isItemCompatible(b.compat, b.incompatItem, itemTags)) continue;
    if (!isPoolIncluded(b.labels, artifactId)) continue;
    let compatible = true;
    for (let k = 0; k < lockedEnchants.length; k++) {
      if (!isBucketCompatibleWithEnchant(b, lockedEnchants[k])) {
        compatible = false;
        break;
      }
    }
    if (!compatible) continue;
    const w = applyArtifactWeight(b.weight, b.labels, undefined, artifactId);
    if (w > 0) totalPoolWeight += w;
  }

  return { targetWeight, totalPoolWeight };
}

export function calculateSingleStepOdds(params: {
  slot: SimSlot;
  presetId?: string | null;
  targetId: string;
  lockedIds?: readonly string[];
  totalSlots: 1 | 2 | 3 | 4;
  artifactId: string | null;
}): SimStepOddsResult {
  const { slot, presetId, targetId, lockedIds = [], totalSlots, artifactId } = params;
  const itemTags = getItemTags(slot, presetId);
  const lockedEnchants = lockedIds
    .map((id) => SIM_ENCHANT_BY_ID[id])
    .filter((e): e is SimEnchantEntry => Boolean(e));
  const openSlots = Math.max(0, totalSlots - lockedEnchants.length);

  if (openSlots <= 0) {
    return { perSlotProb: 0, perRerollProb: 0, expectedRolls: Infinity, targetWeight: 0, totalPoolWeight: 0, blocked: true };
  }

  const { targetWeight, totalPoolWeight } = computePoolTotals(itemTags, lockedEnchants, artifactId, targetId);
  if (targetWeight <= 0 || totalPoolWeight <= 0) {
    return { perSlotProb: 0, perRerollProb: 0, expectedRolls: Infinity, targetWeight: 0, totalPoolWeight, blocked: true };
  }

  const perSlotProb = Math.min(1, targetWeight / totalPoolWeight);
  const perRerollProb = Math.min(1, 1 - Math.pow(1 - perSlotProb, openSlots));
  const expectedRolls = perRerollProb > 0 ? 1 / perRerollProb : Infinity;

  return { perSlotProb, perRerollProb, expectedRolls, targetWeight, totalPoolWeight, blocked: false };
}

function getPermutations<T>(items: readonly T[]): T[][] {
  if (items.length <= 1) return [items.slice()];
  const result: T[][] = [];
  for (let i = 0; i < items.length; i++) {
    const rest = [...items.slice(0, i), ...items.slice(i + 1)];
    for (const perm of getPermutations(rest)) {
      result.push([items[i], ...perm]);
    }
  }
  return result;
}

function evaluateLockOrder(
  orderedTargets: readonly SimEnchantEntry[],
  itemTags: ReadonlySet<string>,
  totalSlots: 1 | 2 | 3 | 4,
  defaultArtifactId: string | null,
  artifactByTargetId?: Record<string, string | null>,
) {
  const baseDust = SIM_BASE_DUST_BY_SLOTS[totalSlots];
  const lockedSoFar: SimEnchantEntry[] = [];
  const steps: SimLockStep[] = [];
  let totalExpectedRolls = 0;
  let totalExpectedItemDust = 0;
  let totalExpectedArtifactDust = 0;
  let totalExpectedCards = 0;

  for (let idx = 0; idx < orderedTargets.length; idx++) {
    const target = orderedTargets[idx];
    const artId = artifactByTargetId && target.id in artifactByTargetId ? artifactByTargetId[target.id] : defaultArtifactId;
    const art = artId ? SIM_ARTIFACT_BY_ID[artId] : undefined;

    const lockedCountBefore = idx;
    const lockMultiplier = SIM_LOCK_MULTIPLIERS[Math.min(lockedCountBefore, 3)];
    const openSlots = Math.max(1, totalSlots - lockedCountBefore);
    const { targetWeight, totalPoolWeight } = computePoolTotals(itemTags, lockedSoFar, artId, target.id);

    const perSlotProb = targetWeight > 0 && totalPoolWeight > 0 ? Math.min(1, targetWeight / totalPoolWeight) : 0;
    const perRerollProb = perSlotProb > 0 ? Math.min(1, 1 - Math.pow(1 - perSlotProb, openSlots)) : 0;
    const expectedRolls = perRerollProb > 0 ? 1 / perRerollProb : Infinity;

    const itemDustPerRoll = baseDust * lockMultiplier;
    const artifactDustPerRoll = art ? art.dustCost : 0;
    const expectedItemDust = Number.isFinite(expectedRolls) ? expectedRolls * itemDustPerRoll : Infinity;
    const expectedArtifactDust = Number.isFinite(expectedRolls) ? expectedRolls * artifactDustPerRoll : Infinity;
    const expectedCardsConsumed = art && Number.isFinite(expectedRolls) ? expectedRolls * art.consumeProb : 0;

    steps.push({
      stepNumber: idx + 1,
      lockedCountBefore,
      lockMultiplier,
      targetEnchant: target,
      openSlots,
      perSlotProb,
      perRerollProb,
      expectedRolls,
      expectedCardsConsumed,
      itemDustPerRoll,
      artifactDustPerRoll,
      expectedItemDust,
      expectedArtifactDust,
    });

    totalExpectedRolls += expectedRolls;
    totalExpectedItemDust += expectedItemDust;
    totalExpectedArtifactDust += expectedArtifactDust;
    totalExpectedCards += expectedCardsConsumed;
    lockedSoFar.push(target);
  }

  return { steps, totalExpectedRolls, totalExpectedItemDust, totalExpectedArtifactDust, totalExpectedCards };
}

export function computeOptimalLockPlan(params: {
  slot: SimSlot;
  presetId?: string | null;
  targetIds: readonly string[];
  totalSlots: 1 | 2 | 3 | 4;
  artifactId: string | null;
  itemDustColor?: SimDustColor;
  artifactByTargetId?: Record<string, string | null>;
}): SimPlanResult {
  const { slot, presetId, targetIds, totalSlots, artifactId, itemDustColor = 'red', artifactByTargetId } = params;

  const conflicts = validateTargetBuild({
    slot,
    presetId,
    targetIds,
    artifactId: artifactByTargetId ? null : artifactId,
    totalSlots,
  });

  if (artifactByTargetId) {
    for (const id of targetIds) {
      const e = SIM_ENCHANT_BY_ID[id];
      const stepArtId = id in artifactByTargetId ? artifactByTargetId[id] : artifactId;
      if (!e) continue;
      if (!isPoolIncluded(e.labels, stepArtId)) {
        if (!conflicts.some((c) => c.enchantIds.includes(id) && c.message.includes('non-Alien'))) {
          conflicts.push({ severity: 'error', message: `${e.name} requires an Alien Technology artifact on non-Alien gear.`, enchantIds: [id] });
        }
      } else {
        for (let i = conflicts.length - 1; i >= 0; i--) {
          if (conflicts[i].enchantIds.length === 1 && conflicts[i].enchantIds[0] === id && conflicts[i].message.includes('non-Alien')) {
            conflicts.splice(i, 1);
          }
        }
      }
      if (stepArtId) {
        const art = SIM_ARTIFACT_BY_ID[stepArtId];
        const mult = getArtifactMultiplier(e.labels, e.namedKey, stepArtId);
        if (mult === 0 && art) {
          conflicts.push({ severity: 'error', message: `${art.name} blocks ${e.name} (0× weight in roll pool)!`, enchantIds: [id] });
        } else if (mult > 0 && mult < 1 && art) {
          conflicts.push({ severity: 'warning', message: `${art.name} suppresses ${e.name} to ${mult}× weight.`, enchantIds: [id] });
        }
      }
    }
  }

  const activeArt = artifactId ? SIM_ARTIFACT_BY_ID[artifactId] : undefined;
  const artifactDustColor: SimDustColor | null = activeArt && activeArt.dustCost > 0 ? activeArt.dustColor : null;
  const hasHardError = conflicts.some((c) => c.severity === 'error');
  const targets = targetIds.map((id) => SIM_ENCHANT_BY_ID[id]).filter((e): e is SimEnchantEntry => Boolean(e));

  if (hasHardError || targets.length === 0) {
    return {
      conflicts,
      steps: [],
      totalExpectedRolls: 0,
      totalExpectedItemDust: 0,
      totalExpectedArtifactDust: 0,
      totalExpectedCards: 0,
      worstOrderItemDust: 0,
      dustSavedByOptimalOrder: 0,
      itemDustColor,
      artifactDustColor,
    };
  }

  const itemTags = getItemTags(slot, presetId);
  const perms = getPermutations(targets);

  let bestEval = evaluateLockOrder(perms[0], itemTags, totalSlots, artifactId, artifactByTargetId);
  let worstItemDust = bestEval.totalExpectedItemDust;

  for (let i = 1; i < perms.length; i++) {
    const candidate = evaluateLockOrder(perms[i], itemTags, totalSlots, artifactId, artifactByTargetId);
    if (candidate.totalExpectedItemDust < bestEval.totalExpectedItemDust) bestEval = candidate;
    if (candidate.totalExpectedItemDust > worstItemDust) worstItemDust = candidate.totalExpectedItemDust;
  }

  let planArtifactDustColor = artifactDustColor;
  if (artifactByTargetId) {
    const firstDustStep = bestEval.steps.find((s) => s.artifactDustPerRoll > 0);
    if (firstDustStep) {
      const aId = artifactByTargetId[firstDustStep.targetEnchant.id] ?? artifactId;
      planArtifactDustColor = aId ? (SIM_ARTIFACT_BY_ID[aId]?.dustColor ?? null) : null;
    } else {
      planArtifactDustColor = null;
    }
  }

  return {
    conflicts,
    steps: bestEval.steps,
    totalExpectedRolls: bestEval.totalExpectedRolls,
    totalExpectedItemDust: bestEval.totalExpectedItemDust,
    totalExpectedArtifactDust: bestEval.totalExpectedArtifactDust,
    totalExpectedCards: bestEval.totalExpectedCards,
    worstOrderItemDust: worstItemDust,
    dustSavedByOptimalOrder: Math.max(0, worstItemDust - bestEval.totalExpectedItemDust),
    itemDustColor,
    artifactDustColor: planArtifactDustColor,
  };
}

export function findBestArtifactsForTarget(params: {
  slot: SimSlot;
  presetId?: string | null;
  targetId: string;
  lockedIds?: readonly string[];
  totalSlots: 1 | 2 | 3 | 4;
}): SimArtifactRank[] {
  const { slot, presetId, targetId, lockedIds = [], totalSlots } = params;
  const baseline = calculateSingleStepOdds({ slot, presetId, targetId, lockedIds, totalSlots, artifactId: null });

  const ranks: SimArtifactRank[] = [
    {
      artifactId: null,
      artifactName: 'No Artifact',
      perRerollProb: baseline.perRerollProb,
      perSlotProb: baseline.perSlotProb,
      expectedRolls: baseline.expectedRolls,
      liftVsNone: baseline.blocked ? 0 : 1,
      blocked: baseline.blocked,
    },
  ];

  for (const art of SIM_ARTIFACTS) {
    const res = calculateSingleStepOdds({ slot, presetId, targetId, lockedIds, totalSlots, artifactId: art.id });
    const liftVsNone = res.blocked
      ? 0
      : baseline.perRerollProb > 0
        ? res.perRerollProb / baseline.perRerollProb
        : res.perRerollProb > 0
          ? Infinity
          : 0;

    ranks.push({
      artifactId: art.id,
      artifactName: art.name,
      perRerollProb: res.perRerollProb,
      perSlotProb: res.perSlotProb,
      expectedRolls: res.expectedRolls,
      liftVsNone,
      blocked: res.blocked,
    });
  }

  ranks.sort((a, b) => {
    if (a.blocked !== b.blocked) return a.blocked ? 1 : -1;
    if (b.perRerollProb !== a.perRerollProb) return b.perRerollProb - a.perRerollProb;
    if (b.perSlotProb !== a.perSlotProb) return b.perSlotProb - a.perSlotProb;
    return a.artifactName.localeCompare(b.artifactName);
  });

  return ranks;
}

// ============================================================================
// 7. LIVE INTERACTIVE TEST REROLL SIMULATOR (EXACT MUTUAL-EXCLUSION SAMPLING)
// ============================================================================

interface RolledExclusionRecord {
  id?: string;
  labels: readonly string[];
  incompatEnch: readonly string[];
}

function isCandidateAllowed(
  candId: string | undefined,
  candMatchLabels: readonly string[],
  candIx: readonly string[],
  alreadyRolled: readonly RolledExclusionRecord[],
): boolean {
  const candUnique = candMatchLabels.includes('UNIQUE');
  const candAwakened = candMatchLabels.includes('AWAKENED');

  for (let i = 0; i < alreadyRolled.length; i++) {
    const prev = alreadyRolled[i];
    if (candId && prev.id && candId === prev.id) return false;
    if (candUnique && prev.labels.includes('UNIQUE')) return false;
    if (candAwakened && prev.labels.includes('AWAKENED')) return false;
    for (let j = 0; j < prev.incompatEnch.length; j++) {
      if (candMatchLabels.includes(prev.incompatEnch[j])) return false;
    }
    for (let j = 0; j < candIx.length; j++) {
      if (prev.labels.includes(candIx[j])) return false;
    }
  }
  return true;
}

export function simulateTestRoll(params: {
  slot: SimSlot;
  presetId?: string | null;
  lockedIds?: readonly string[];
  targetIds?: readonly string[];
  totalSlots: 1 | 2 | 3 | 4;
  artifactId: string | null;
  rng?: () => number;
}): SimTestRollOutcome {
  const { slot, presetId, lockedIds = [], targetIds = [], totalSlots, artifactId, rng = Math.random } = params;
  const itemTags = getItemTags(slot, presetId);
  const targetSet = new Set<string>(targetIds);
  const lockedEnchants = lockedIds
    .slice(0, totalSlots)
    .map((id) => SIM_ENCHANT_BY_ID[id])
    .filter((e): e is SimEnchantEntry => Boolean(e));

  const slots: SimTestRollOutcome['slots'] = lockedEnchants.map((e) => ({
    enchant: { name: e.name, desc: e.desc, tier: e.tier },
    locked: true,
    isTargetHit: targetSet.has(e.id),
  }));

  const rolledRecords: RolledExclusionRecord[] = lockedEnchants.map((e) => ({
    id: e.id,
    labels: e.labels,
    incompatEnch: e.incompatEnch,
  }));

  interface WeightedCandidate {
    id?: string;
    name: string;
    desc: string;
    tier: string;
    weight: number;
    matchLabels: readonly string[];
    incompatEnch: readonly string[];
  }

  const baseCandidates: WeightedCandidate[] = [];
  for (let i = 0; i < SIM_ENCHANTS.length; i++) {
    const e = SIM_ENCHANTS[i];
    if (!isItemCompatible(e.compat, e.incompatItem, itemTags)) continue;
    if (!isPoolIncluded(e.labels, artifactId)) continue;
    const w = applyArtifactWeight(e.baseWeight, e.labels, e.namedKey, artifactId);
    if (w <= 0) continue;
    baseCandidates.push({ id: e.id, name: e.name, desc: e.desc, tier: e.tier, weight: w, matchLabels: e.labels, incompatEnch: e.incompatEnch });
  }
  for (let i = 0; i < SIM_POOL_BUCKETS.length; i++) {
    const b = SIM_POOL_BUCKETS[i];
    if (!isItemCompatible(b.compat, b.incompatItem, itemTags)) continue;
    if (!isPoolIncluded(b.labels, artifactId)) continue;
    const w = applyArtifactWeight(b.weight, b.labels, undefined, artifactId);
    if (w <= 0) continue;
    baseCandidates.push({ name: b.sampleName, desc: b.sampleDesc, tier: b.tier, weight: w, matchLabels: b.matchLabels, incompatEnch: b.incompatEnch });
  }

  const openCount = Math.max(0, totalSlots - lockedEnchants.length);
  for (let s = 0; s < openCount; s++) {
    let totalW = 0;
    const active: WeightedCandidate[] = [];
    for (let i = 0; i < baseCandidates.length; i++) {
      const c = baseCandidates[i];
      if (!isCandidateAllowed(c.id, c.matchLabels, c.incompatEnch, rolledRecords)) continue;
      active.push(c);
      totalW += c.weight;
    }

    if (active.length === 0 || totalW <= 0) {
      slots.push({ enchant: { name: 'No Eligible Enchant', desc: 'Pool exhausted by active restrictions.', tier: 'OTHER' }, locked: false, isTargetHit: false });
      continue;
    }

    let roll = rng() * totalW;
    let picked = active[active.length - 1];
    for (let i = 0; i < active.length; i++) {
      roll -= active[i].weight;
      if (roll <= 0) {
        picked = active[i];
        break;
      }
    }

    slots.push({
      enchant: { name: picked.name, desc: picked.desc, tier: picked.tier },
      locked: false,
      isTargetHit: Boolean(picked.id && targetSet.has(picked.id)),
    });
    rolledRecords.push({ id: picked.id, labels: picked.matchLabels, incompatEnch: picked.incompatEnch });
  }

  const lockMult = SIM_LOCK_MULTIPLIERS[Math.min(lockedEnchants.length, 3)];
  const itemDustSpent = SIM_BASE_DUST_BY_SLOTS[totalSlots] * lockMult;
  const art = artifactId ? SIM_ARTIFACT_BY_ID[artifactId] : undefined;

  return {
    slots,
    artifactConsumed: art ? rng() < art.consumeProb : false,
    itemDustSpent,
    artifactDustSpent: art ? art.dustCost : 0,
  };
}
