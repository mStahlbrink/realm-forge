export type WeaponType = 'Sword' | 'Bow' | 'Staff' | 'Wand' | 'Dagger' | 'Katana';
export type ArmorType = 'Heavy' | 'Leather' | 'Robe';
export type EquipmentSlot = 'Weapon' | 'Ability' | 'Armor' | 'Ring' | 'Utility';
export type PriorityTag = 'MUST HAVE' | 'GREAT' | 'SWAPOUT' | 'BUDGET' | 'AVOID';
export type ItemTierKind = 'Tiered' | 'UT' | 'ST' | 'Forge' | 'Neo Alien' | 'Consumable';

export type StageId =
  | 'starter'
  | 'early'
  | 'early-mid'
  | 'mid'
  | 'late'
  | 'endgame';

export interface MaxStats {
  hp: number;
  mp: number;
  att: number;
  def: number;
  spd: number;
  dex: number;
  vit: number;
  wis: number;
}

export interface GearItem {
  id: string;
  name: string;
  slot: EquipmentSlot;
  tierKind: ItemTierKind;
  tierLabel?: string; // e.g. "T12", "UT", "ST", "FORGE", "NEO", "T0"
  priority: PriorityTag;
  dungeon: string; // Primary dungeon / event / forge recipe name (used by Dungeon Loot Finder!)
  biomeOrBoss: string; // Exact boss, Realm Rework biome, or spawn rule
  why: string; // Why it's good, synergy, or why to avoid
  enchantTip?: string; // Recommended enchant or Awakened enchant on this item
  isAwakenedNotable?: boolean;
  isForgeUpgrade?: boolean;
}

export interface ProgressionStage {
  id: StageId;
  stageNumber: number; // 1..6
  title: string; // e.g. "Fresh / Starter (Lv 1–20)"
  shortTitle: string; // e.g. "Starter"
  subtitle: string; // e.g. "T0→T7 Basics, Spider Den Ichors & Loot Swap Set"
  goalSummary: string;
  keyTip?: string; // Highlighted Sebchoof-style callout box (e.g. Sub-weapon verdict, Forge rarity inheritance, Calbrik spawn logic)
  items: GearItem[];
}

export interface EndgameBuildLoadout {
  id: string;
  name: string; // e.g. "Primary BiS (Neo Alien DEF-Scaling)" or "Non-Alien Pure DPS"
  badge: string; // e.g. "PRIMARY BiS" | "NON-ALIEN BiS" | "COMFORT / UTILITY"
  summary: string;
  weapon: { name: string; source: string; note: string };
  ability: { name: string; source: string; note: string };
  armor: { name: string; source: string; note: string };
  ring: { name: string; source: string; note: string };
}

export interface SlotEnchantGuide {
  slot: 'Weapon' | 'Ability' | 'Armor' | 'Ring';
  topPriority: string[];
  awakenedPicks?: string[];
  avoidOrNote?: string;
}

export interface ExaltRouteStep {
  stat: 'DEX' | 'SPD' | 'WIS' | 'VIT' | 'DEF' | 'ATT' | 'MANA' | 'LIFE';
  order: number;
  primaryDungeon: string;
  altDungeon?: string;
  reason: string;
}

export interface VideoReference {
  title: string;
  creator: string;
  url: string;
  date?: string;
  note?: string;
}

export interface ClassGuide {
  id: string; // lowercase slug e.g. 'archer', 'druid'
  name: string;
  weaponType: WeaponType;
  abilityType: string; // e.g. 'Quiver', 'Sigil', 'Helm'
  armorType: ArmorType;
  accentColor: string; // hex or tailwind-friendly color token
  difficulty: 'Beginner Friendly' | 'Intermediate' | 'High Skill Ceiling';
  playstyleTags: string[]; // e.g. ['Ranged DPS', 'Crowd Control', 'Solo Friendly']
  releaseNote?: string; // e.g. "NEW 2026 Class (Season 27)" or "Reworked 2026"
  summary: string;
  subWeaponVerdict: {
    subWeaponName: string; // e.g. "Longbows", "Flails", "Morning Stars"
    verdict: 'RECOMMENDED' | 'SITUATIONAL' | 'AVOID';
    explanation: string;
  };
  maxStats: MaxStats;
  videoReference?: VideoReference;
  stages: ProgressionStage[]; // Stages 1 to 5 (detailed upgrade steps) + Stage 6 summary items/swapouts
  endgameBuilds: EndgameBuildLoadout[];
  essentialSwapouts: {
    name: string;
    slot: EquipmentSlot;
    source: string;
    purpose: string;
  }[];
  enchantGuide: SlotEnchantGuide[];
  exaltRoute: ExaltRouteStep[];
  budgetCheckpoint: string;
}
