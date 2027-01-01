export type PetRarity = 'Common' | 'Uncommon' | 'Rare' | 'Legendary' | 'Divine';

export interface PetRarityTier {
  rarity: PetRarity;
  maxLevel: number;
  abilitiesUnlocked: string;
  yardUpgradeFame: number | null; // null for starter Common
  yardUpgradeGold: number | null;
  fuseToNextFame: number | null; // null for Divine
  fuseToNextGold: number | null;
  fuseTargetLabel: string;
  feedFame: number;
  feedGold: number;
  recommendedMinFp: string;
  accent: 'slate' | 'emerald' | 'cyan' | 'purple' | 'amber';
}

export interface PetAbilityGuide {
  name: string;
  slotRole: 'Core (Slot 1–2)' | 'Best 3rd Slot' | 'Viable 3rd Slot' | 'Avoid';
  tier: 'S+' | 'S' | 'A' | 'B' | 'C';
  summary: string;
  pros: string;
  cons: string;
}

export interface PetEggFamily {
  family: string;
  rating: 'Best' | 'Good' | 'Mixed' | 'Avoid';
  healMhealOdds: string;
  starterNotes: string;
}

export interface PetFeedFarmItem {
  itemName: string;
  slot: 'Weapon' | 'Ability' | 'Armor' | 'Ring';
  tierKind: 'UT' | 'ST' | 'Forge';
  feedPower: number;
  dungeon: string;
  bestFor: string;
  note: string;
}

export interface PetFoodReference {
  name: string;
  feedPower: number;
  source: string;
  bestUse: string;
}

export interface PetAbilityStats {
  level: number;
  amount: number;
  oocCooldown: number;
  icCooldown: number;
  oocPerSec: number;
  icPerSec: number;
}

export interface ClassPetBenchmark {
  classId: string;
  className: string;
  abilityExample: string;
  mpPerSecNeeded: number; // sustained MP/s required for perma-buff or high-tempo spam
  goalLabel: string;
  naturalWisBaseline: number; // base 8/8 WIS
  enchantTip: string;
}

// ============================================================================
// EXACT VERIFIED LEVEL ANCHORS (Piecewise-linear interpolation 1..100)
// ============================================================================
const COOLDOWN_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [1, 10.0],
  [5, 7.39],
  [8, 6.62],
  [17, 5.01],
  [30, 3.82],
  [35, 3.48],
  [40, 3.24],
  [45, 2.97],
  [50, 2.66],
  [55, 2.41],
  [60, 2.22],
  [70, 1.96],
  [75, 1.83],
  [80, 1.61],
  [85, 1.42],
  [90, 1.42], // Verified live cooldown plateau Lv 85..90
  [95, 1.21],
  [100, 1.0],
];

const HEAL_HP_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [1, 10],
  [8, 10],
  [30, 14],
  [35, 16],
  [40, 18],
  [45, 20],
  [50, 23],
  [55, 26],
  [60, 30],
  [70, 40],
  [75, 46],
  [80, 53],
  [85, 60],
  [90, 69],
  [95, 79],
  [100, 90],
];

const MHEAL_MP_ANCHORS: ReadonlyArray<readonly [number, number]> = [
  [1, 1],
  [17, 1],
  [30, 3],
  [35, 4],
  [40, 5],
  [50, 8],
  [52, 9],
  [70, 17],
  [75, 20],
  [80, 24],
  [85, 28],
  [90, 33],
  [91, 34],
  [92, 35],
  [93, 36],
  [94, 38],
  [95, 39],
  [96, 40],
  [97, 41],
  [98, 42],
  [99, 44],
  [100, 45],
];

function interpolateAnchor(
  anchors: ReadonlyArray<readonly [number, number]>,
  rawLevel: number,
): number {
  const lv = Math.max(1, Math.min(100, Math.round(rawLevel)));
  if (lv <= anchors[0][0]) return anchors[0][1];
  const last = anchors[anchors.length - 1];
  if (lv >= last[0]) return last[1];

  for (let i = 0; i < anchors.length - 1; i++) {
    const [x0, y0] = anchors[i];
    const [x1, y1] = anchors[i + 1];
    if (lv >= x0 && lv <= x1) {
      if (x1 === x0) return y0;
      const t = (lv - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return last[1];
}

export function getPetHealStats(level: number): PetAbilityStats {
  const lv = Math.max(1, Math.min(100, Math.round(level)));
  const amount = Math.round(interpolateAnchor(HEAL_HP_ANCHORS, lv));
  const oocCooldown = Number(interpolateAnchor(COOLDOWN_ANCHORS, lv).toFixed(2));
  const icCooldown = Number((oocCooldown + 2.0).toFixed(2));
  return {
    level: lv,
    amount,
    oocCooldown,
    icCooldown,
    oocPerSec: Number((amount / oocCooldown).toFixed(2)),
    icPerSec: Number((amount / icCooldown).toFixed(2)),
  };
}

export function getPetMhealStats(level: number): PetAbilityStats {
  const lv = Math.max(1, Math.min(100, Math.round(level)));
  const amount = Math.round(interpolateAnchor(MHEAL_MP_ANCHORS, lv));
  const oocCooldown = Number(interpolateAnchor(COOLDOWN_ANCHORS, lv).toFixed(2));
  const icCooldown = Number((oocCooldown + 2.0).toFixed(2));
  return {
    level: lv,
    amount,
    oocCooldown,
    icCooldown,
    oocPerSec: Number((amount / oocCooldown).toFixed(2)),
    icPerSec: Number((amount / icCooldown).toFixed(2)),
  };
}

export function getPetRarityForLevel(level: number): PetRarity {
  if (level <= 30) return 'Common';
  if (level <= 50) return 'Uncommon';
  if (level <= 70) return 'Rare';
  if (level <= 90) return 'Legendary';
  return 'Divine';
}

/**
 * Live Vital Combat In-Combat Duration:
 * IC_Duration = max(1.0, 7.0 - 0.04 * VIT - armorExaltTier * 0.2)
 */
export function getInCombatDuration(vit: number, armorExaltTier = 0): number {
  const safeVit = Math.max(0, vit);
  const safeTier = Math.max(0, Math.min(5, armorExaltTier));
  return Number(Math.max(1.0, 7.0 - 0.04 * safeVit - safeTier * 0.2).toFixed(2));
}

/**
 * Live Vital Combat Damage Threshold to trigger In-Combat (by total DEF):
 * 0–15 DEF: 1.00× | 16–35 DEF: 0.75× | 36–65 DEF: 0.50× | 66–125 DEF: 0.25× (caps at 60 dmg)
 */
export function getInCombatDamageThreshold(def: number): number {
  const d = Math.max(0, def);
  if (d <= 15) return Math.round(d);
  if (d <= 35) return Math.round(15 + (d - 15) * 0.75);
  if (d <= 65) return Math.round(30 + (d - 35) * 0.5);
  return Math.min(60, Math.round(45 + (d - 65) * 0.25));
}

/**
 * Natural player MP regen from WIS (0.5 + 0.12 * WIS In-Combat; doubled Out-of-Combat).
 */
export function getNaturalMpPerSec(wis: number, inCombat: boolean): number {
  const ic = 0.5 + 0.12 * Math.max(0, wis);
  return Number((inCombat ? ic : ic * 2).toFixed(2));
}

// ============================================================================
// RARITY ROADMAP, COSTS, ABILITIES, EGG FAMILIES & F2P FEED POWER FARMS
// ============================================================================
export const PET_RARITY_TIERS: PetRarityTier[] = [
  {
    rarity: 'Common',
    maxLevel: 30,
    abilitiesUnlocked: 'Slot 1 Only',
    yardUpgradeFame: null,
    yardUpgradeGold: null,
    fuseToNextFame: 525,
    fuseToNextGold: 100,
    fuseTargetLabel: 'Fuse → Uncommon (30+30 → cap 50)',
    feedFame: 15,
    feedGold: 5,
    recommendedMinFp: '200–350+ FP',
    accent: 'slate',
  },
  {
    rarity: 'Uncommon',
    maxLevel: 50,
    abilitiesUnlocked: 'Slots 1 & 2',
    yardUpgradeFame: 525,
    yardUpgradeGold: 150,
    fuseToNextFame: 1750,
    fuseToNextGold: 240,
    fuseTargetLabel: 'Fuse → Rare (50+50 → cap 70)',
    feedFame: 50,
    feedGold: 12,
    recommendedMinFp: '300–500+ FP',
    accent: 'emerald',
  },
  {
    rarity: 'Rare',
    maxLevel: 70,
    abilitiesUnlocked: 'Slots 1 & 2',
    yardUpgradeFame: 3500,
    yardUpgradeGold: 400,
    fuseToNextFame: 7000,
    fuseToNextGold: 600,
    fuseTargetLabel: 'Fuse → Legendary (70+70 → cap 90)',
    feedFame: 175,
    feedGold: 30,
    recommendedMinFp: '500–750+ FP',
    accent: 'cyan',
  },
  {
    rarity: 'Legendary',
    maxLevel: 90,
    abilitiesUnlocked: 'All 3 Slots',
    yardUpgradeFame: 43750,
    yardUpgradeGold: 1200,
    fuseToNextFame: 26250,
    fuseToNextGold: 1800,
    fuseTargetLabel: 'Fuse → Divine (90+90 → cap 100)',
    feedFame: 625,
    feedGold: 60,
    recommendedMinFp: '800–1,000+ FP',
    accent: 'purple',
  },
  {
    rarity: 'Divine',
    maxLevel: 100,
    abilitiesUnlocked: 'All 3 Slots',
    yardUpgradeFame: 87500,
    yardUpgradeGold: 2000,
    fuseToNextFame: null,
    fuseToNextGold: null,
    fuseTargetLabel: 'Max Tier (100 / 100 / 100)',
    feedFame: 1750,
    feedGold: 150,
    recommendedMinFp: '1,000–1,300+ FP',
    accent: 'amber',
  },
];

export const PET_ABILITY_GUIDES: PetAbilityGuide[] = [
  {
    name: 'Heal + Magic Heal (Slots 1 & 2)',
    slotRole: 'Core (Slot 1–2)',
    tier: 'S+',
    summary:
      'Mandatory foundation on EVERY endgame pet — either Heal / MHeal or MHeal / Heal. Never fuse or invest heavy Fame unless both sit in Slots 1 and 2.',
    pros: 'Heal first is safer for early progression; Magic Heal first accelerates ability-spam classes (Sorcerer, Wizard, Priest, Knight) earlier.',
    cons: 'No real downside — once you reach Legendary/Divine both abilities max to identical caps.',
  },
  {
    name: 'Electric (3rd Slot — #1 Meta)',
    slotRole: 'Best 3rd Slot',
    tier: 'S',
    summary:
      'Deals heavy close-range armor-piercing damage (up to ~1,500 DPS at Lv 100 on 0 DEF) and inflicts Paralyze on nearby enemies.',
    pros: 'Shreds rushable rooms, locks down rushing minions/events, and adds massive free melee/close-range DPS.',
    cons: 'Requires careful positioning in certain boss phases where unintended Paralyze can disrupt drags.',
  },
  {
    name: 'Decoy (3rd Slot — Safe Utility)',
    slotRole: 'Viable 3rd Slot',
    tier: 'A',
    summary:
      'Periodically drops a decoy drawing shots away from you — best alternative if you prefer zero risk of accidental Electric paralyze.',
    pros: 'Helpful safety distraction in mid-game dungeons and solo clearing without needing close range.',
    cons: 'Many endgame Exalt bosses ignore decoys; can redirect bullets toward cloaked Rogues.',
  },
  {
    name: 'Attack Close / Mid / Far',
    slotRole: 'Viable 3rd Slot',
    tier: 'B',
    summary:
      'Fires passive ranged chip projectiles at nearby enemies without applying any disruptive status effects.',
    pros: 'Zero risk of messing up boss drags or Tomb clean runs.',
    cons: 'Very low DPS compared to Electric, and pet damage NEVER counts toward Soulbound loot thresholds.',
  },
  {
    name: 'Savage / Rising Fury',
    slotRole: 'Avoid',
    tier: 'C',
    summary:
      'Savage makes your pet dive enemies (pulling it away from you); Rising Fury charges an AoE burst that resets whenever you move/dodge.',
    pros: 'Savage is only used on dedicated novelty Savage+Electric damage pets.',
    cons: 'Poor practical endgame value on a Heal/MHeal progression pet.',
  },
];

export const PET_EGG_FAMILIES: PetEggFamily[] = [
  {
    family: 'Humanoid',
    rating: 'Best',
    healMhealOdds: '100% Heal Slot 1 · ~1/6 Heal+MHeal',
    starterNotes:
      'Undisputed #1 egg to crack or trade for! Every Common Humanoid hatches as Baby with guaranteed Heal in Slot 1 — fastest path to Heal / MHeal / Electric.',
  },
  {
    family: 'Farm & Reptile',
    rating: 'Good',
    healMhealOdds: '~1/18 Heal+MHeal',
    starterNotes:
      'Strong budget egg drops across Realm Rework biomes; Farm includes Chick (Heal) and Duck (MHeal).',
  },
  {
    family: 'Penguin',
    rating: 'Good',
    healMhealOdds: '~1/24 Heal+MHeal',
    starterNotes:
      'Affordable and widely traded; Grass Penguin starts with Heal and Grape Penguin starts with Magic Heal.',
  },
  {
    family: 'Avian',
    rating: 'Mixed',
    healMhealOdds: '~1/30 Heal+MHeal',
    starterNotes:
      'Bluebird starts with Heal and Blue Parrot starts with Magic Heal, diluted across several starter skins.',
  },
  {
    family: 'Feline / Canine / Aquatic / Woodland',
    rating: 'Mixed',
    healMhealOdds: '~1/36 Heal+MHeal',
    starterNotes:
      'Still crack every drop for free! Yellow Cat / Brown Pup / Turtle start with Heal; White Cat / Muddy Tidechaser start with MHeal.',
  },
  {
    family: 'Automaton / Exotic / Insect / Spooky / ????',
    rating: 'Avoid',
    healMhealOdds: '0% Native Heal Slot 1',
    starterNotes:
      'Do not buy these eggs hunting Heal first (still hatch free drops for Pet Wardrobe skins or cheap fusion fodder once swapped!).',
  },
];

export const CLASS_PET_BENCHMARKS: ClassPetBenchmark[] = [
  {
    classId: 'paladin',
    className: 'Paladin',
    abilityExample: 'T7 Seal (105 MP / ~5s buff)',
    mpPerSecNeeded: 21,
    goalLabel: 'Perma-Damaging + Healing',
    naturalWisBaseline: 75,
    enchantTip: 'MP Cost Reduction IV & % Mana Regen IV cover In-Combat gaps even at Rare/Legendary.',
  },
  {
    classId: 'warrior',
    className: 'Warrior',
    abilityExample: 'T7 Helm (100 MP / 5.5s Berserk)',
    mpPerSecNeeded: 18.2,
    goalLabel: 'Perma-Berserk + Speedy',
    naturalWisBaseline: 50,
    enchantTip: 'Low base WIS (50) makes MHeal Lv 75–85+ or MP Cost Reduction IV huge for perma-Speedy.',
  },
  {
    classId: 'bard',
    className: 'Bard',
    abilityExample: 'T7 Lute (90 MP / ~5s Inspired)',
    mpPerSecNeeded: 18,
    goalLabel: 'Perma-Inspired (+25% Range)',
    naturalWisBaseline: 75,
    enchantTip: '75 base WIS + Rare/Legendary MHeal maintains 100% Inspired uptime smoothly.',
  },
  {
    classId: 'mystic',
    className: 'Mystic',
    abilityExample: 'T7 Orb / Conflict (90–100 MP / ~5s)',
    mpPerSecNeeded: 20,
    goalLabel: 'Perma-Curse & Berserk',
    naturalWisBaseline: 75,
    enchantTip: 'High 75 WIS lets a Lv 70–80 MHeal pet chain Curse & Berserk cleanly Out-of-Combat.',
  },
  {
    classId: 'knight',
    className: 'Knight',
    abilityExample: 'Escutcheon / T7 Shield (100–125 MP)',
    mpPerSecNeeded: 32,
    goalLabel: 'High-Tempo Stun / Escutcheon Spam',
    naturalWisBaseline: 50,
    enchantTip: 'Pair Legendary/Divine MHeal with Boundless Vessel + % Mana Regen IV + MP Cost Reduction IV.',
  },
  {
    classId: 'priest',
    className: 'Priest',
    abilityExample: 'T7 Tome / Puri (110–120 MP spam)',
    mpPerSecNeeded: 35,
    goalLabel: 'Emergency Group Heal Spam',
    naturalWisBaseline: 75,
    enchantTip: 'Stack % Mana Regen IV + MP Cost Reduction IV on Tome/Robe to heal nonstop even In-Combat.',
  },
  {
    classId: 'sorcerer',
    className: 'Sorcerer',
    abilityExample: 'Devastation / Fulmi (95–105 MP spam)',
    mpPerSecNeeded: 38,
    goalLabel: 'Nonstop Scepter Burst Spam',
    naturalWisBaseline: 75,
    enchantTip: 'Twilight Gemstone + % Mana Regen IV + MP Cost Reduction IV turns Lv 85–90 MHeal into nonstop spam.',
  },
];

export const F2P_FEED_POWER_FARMS: PetFeedFarmItem[] = [
  {
    itemName: 'Cloak of the Planewalker',
    slot: 'Ability',
    tierKind: 'Forge',
    feedPower: 750,
    dungeon: 'Sprite World',
    bestFor: 'Best F2P Rare–Legendary Converter',
    note: 'Forge loop: dismantle cheap early UTs + 1× Mark of Limon (only 60 Common Ore + 120 Forgefire) to mass-craft 750 FP Cloaks!',
  },
  {
    itemName: 'Candy-Coated Armor',
    slot: 'Armor',
    tierKind: 'UT',
    feedPower: 1000,
    dungeon: 'Candyland Hunting Grounds',
    bestFor: 'Best F2P Legendary–Divine Farm',
    note: '1,000 FP tradable heavy armor; infinitely farmable inside Candyland or repeatable via Forge Blueprint.',
  },
  {
    itemName: 'Tome of Purification',
    slot: 'Ability',
    tierKind: 'UT',
    feedPower: 950,
    dungeon: 'Manor of the Immortals',
    bestFor: 'Fast Adept Farm (Dead Church)',
    note: 'Quick clears in Dead Church (Kage Kami) with Coffin T-rooms dropping high-FP Manor UTs alongside St. Abraham’s Wand.',
  },
  {
    itemName: 'Conducting Wand',
    slot: 'Weapon',
    tierKind: 'UT',
    feedPower: 800,
    dungeon: 'Mad Lab',
    bestFor: 'Rare–Legendary Farm (Sprite Forest)',
    note: 'Fast 2-boss dungeon (Dr. Terrible + Horrific Creation) dropping 800+ FP UTs, Fulmi, Mad Lab Robe, and 500 FP Expo rings.',
  },
  {
    itemName: 'Coral Silk Armor',
    slot: 'Armor',
    tierKind: 'UT',
    feedPower: 700,
    dungeon: 'Ocean Trench',
    bestFor: 'Tradable Rare–Legendary Fodder',
    note: 'Super quick MANA dungeon in Coral Reefs / Deep Sea Abyss; spare Coral Silk drops feed cleanly or trade cheaply.',
  },
  {
    itemName: 'Staff of Extreme Prejudice',
    slot: 'Weapon',
    tierKind: 'UT',
    feedPower: 600,
    dungeon: 'Sprite World',
    bestFor: 'Common–Rare Farm',
    note: 'Drops alongside Cloak of the Planewalker while maxing DEX in Sprite Forest.',
  },
  {
    itemName: "St Abraham's Wand",
    slot: 'Weapon',
    tierKind: 'UT',
    feedPower: 500,
    dungeon: 'Manor of the Immortals',
    bestFor: 'Common–Rare Farm',
    note: 'Abundant Manor Coffin & Ruthven drop; great feed power for Uncommon/Rare pets (or dismantle into Planewalkers!).',
  },
  {
    itemName: 'Clockwork Repeater',
    slot: 'Weapon',
    tierKind: 'Forge',
    feedPower: 1400,
    dungeon: 'Kogbold Steamworks',
    bestFor: 'Endgame Divine Spare Feed',
    note: 'Spare Exaltation whites, O3/Fungal/Kogbold dupes, and T14–T15 tops provide 1,100–1,500 FP to push Lv 90→100 Divine efficiently.',
  },
];

export const FREE_PET_FOOD_TABLE: PetFoodReference[] = [
  { name: 'Power Pizza', feedPower: 800, source: 'Daily Login / Early Battle Pass', bestUse: 'Rare (50→70)' },
  { name: 'Chocolate Cream Sandwich Cookie', feedPower: 1300, source: 'Login Calendar / Missions', bestUse: 'Legendary (70→90)' },
  { name: 'Grapes of Wrath', feedPower: 1700, source: 'Seasonal Missions / Events', bestUse: 'Legendary–Divine' },
  { name: 'Superburger', feedPower: 2300, source: 'Battle Pass / Event Chests', bestUse: 'Divine (90→100)' },
  { name: 'Double Cheeseburger Deluxe', feedPower: 3500, source: 'End-of-Month Calendar / Pass', bestUse: 'Save for Divine!' },
  { name: 'Ambrosia', feedPower: 5000, source: 'Major Events / Calendar Finale', bestUse: 'Save strictly for Divine (1,750 Fame/feed)!' },
];
