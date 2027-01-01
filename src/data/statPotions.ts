// Authentic RotMG Exalt Stat Potions manifest (8 Regular + 8 Greater)
// All sprite paths are subpath-safe relative URLs (no leading slash) for GitHub Pages compatibility.

export type BaseStatPot =
  | 'ATT'
  | 'DEF'
  | 'SPD'
  | 'DEX'
  | 'VIT'
  | 'WIS'
  | 'LIFE'
  | 'MANA';

export type GreaterStatPot =
  | 'GATT'
  | 'GDEF'
  | 'GSPD'
  | 'GDEX'
  | 'GVIT'
  | 'GWIS'
  | 'GLIFE'
  | 'GMANA';

export type StatPotCode = BaseStatPot | GreaterStatPot;

export const BASE_STAT_POT_ORDER: BaseStatPot[] = [
  'ATT',
  'DEF',
  'SPD',
  'DEX',
  'VIT',
  'WIS',
  'LIFE',
  'MANA',
];

export interface StatPotionMeta {
  code: StatPotCode;
  baseStat: BaseStatPot;
  isGreater: boolean;
  shortLabel: string;
  name: string;
  fullName: string;
  sprite: string;
  chipClass: string;
  buttonInactiveClass: string;
  buttonActiveClass: string;
}

export const STAT_POTIONS_BY_CODE: Record<StatPotCode, StatPotionMeta> = {
  // =========================================================================
  // REGULAR STAT POTIONS (8)
  // =========================================================================
  ATT: {
    code: 'ATT',
    baseStat: 'ATT',
    isGreater: false,
    shortLabel: 'ATT',
    name: 'Attack',
    fullName: 'Potion of Attack',
    sprite: 'sprites/potions/att.png',
    chipClass: 'border-purple-400/40 bg-purple-500/12 text-purple-200',
    buttonInactiveClass:
      'border-purple-500/25 bg-purple-500/[0.06] text-purple-200/85 hover:border-purple-400/55 hover:bg-purple-500/15 hover:text-purple-100',
    buttonActiveClass:
      'border-purple-400/80 bg-purple-500/25 text-purple-50 shadow-sm shadow-purple-950/60 ring-1 ring-purple-400/40',
  },
  DEF: {
    code: 'DEF',
    baseStat: 'DEF',
    isGreater: false,
    shortLabel: 'DEF',
    name: 'Defense',
    fullName: 'Potion of Defense',
    sprite: 'sprites/potions/def.png',
    chipClass: 'border-slate-400/40 bg-slate-500/15 text-slate-200',
    buttonInactiveClass:
      'border-slate-500/30 bg-slate-500/[0.08] text-slate-200/85 hover:border-slate-400/60 hover:bg-slate-500/18 hover:text-slate-100',
    buttonActiveClass:
      'border-slate-300/80 bg-slate-500/28 text-slate-50 shadow-sm shadow-slate-950/70 ring-1 ring-slate-300/40',
  },
  SPD: {
    code: 'SPD',
    baseStat: 'SPD',
    isGreater: false,
    shortLabel: 'SPD',
    name: 'Speed',
    fullName: 'Potion of Speed',
    sprite: 'sprites/potions/spd.png',
    chipClass: 'border-emerald-400/40 bg-emerald-500/12 text-emerald-200',
    buttonInactiveClass:
      'border-emerald-500/25 bg-emerald-500/[0.06] text-emerald-200/85 hover:border-emerald-400/55 hover:bg-emerald-500/15 hover:text-emerald-100',
    buttonActiveClass:
      'border-emerald-400/80 bg-emerald-500/25 text-emerald-50 shadow-sm shadow-emerald-950/60 ring-1 ring-emerald-400/40',
  },
  DEX: {
    code: 'DEX',
    baseStat: 'DEX',
    isGreater: false,
    shortLabel: 'DEX',
    name: 'Dexterity',
    fullName: 'Potion of Dexterity',
    sprite: 'sprites/potions/dex.png',
    chipClass: 'border-orange-400/40 bg-orange-500/12 text-orange-200',
    buttonInactiveClass:
      'border-orange-500/25 bg-orange-500/[0.06] text-orange-200/85 hover:border-orange-400/55 hover:bg-orange-500/15 hover:text-orange-100',
    buttonActiveClass:
      'border-orange-400/80 bg-orange-500/25 text-orange-50 shadow-sm shadow-orange-950/60 ring-1 ring-orange-400/40',
  },
  VIT: {
    code: 'VIT',
    baseStat: 'VIT',
    isGreater: false,
    shortLabel: 'VIT',
    name: 'Vitality',
    fullName: 'Potion of Vitality',
    sprite: 'sprites/potions/vit.png',
    chipClass: 'border-red-400/45 bg-red-500/12 text-red-200',
    buttonInactiveClass:
      'border-red-500/25 bg-red-500/[0.06] text-red-200/85 hover:border-red-400/55 hover:bg-red-500/16 hover:text-red-100',
    buttonActiveClass:
      'border-red-400/80 bg-red-500/25 text-red-50 shadow-sm shadow-red-950/60 ring-1 ring-red-400/40',
  },
  WIS: {
    code: 'WIS',
    baseStat: 'WIS',
    isGreater: false,
    shortLabel: 'WIS',
    name: 'Wisdom',
    fullName: 'Potion of Wisdom',
    sprite: 'sprites/potions/wis.png',
    chipClass: 'border-blue-400/45 bg-blue-500/12 text-blue-200',
    buttonInactiveClass:
      'border-blue-500/25 bg-blue-500/[0.06] text-blue-200/85 hover:border-blue-400/55 hover:bg-blue-500/16 hover:text-blue-100',
    buttonActiveClass:
      'border-blue-400/80 bg-blue-500/25 text-blue-50 shadow-sm shadow-blue-950/60 ring-1 ring-blue-400/40',
  },
  LIFE: {
    code: 'LIFE',
    baseStat: 'LIFE',
    isGreater: false,
    shortLabel: 'LIFE',
    name: 'Life',
    fullName: 'Potion of Life',
    sprite: 'sprites/potions/life.png',
    chipClass: 'border-cyan-400/45 bg-cyan-500/12 text-cyan-200',
    buttonInactiveClass:
      'border-cyan-500/25 bg-cyan-500/[0.06] text-cyan-200/85 hover:border-cyan-400/55 hover:bg-cyan-500/15 hover:text-cyan-100',
    buttonActiveClass:
      'border-cyan-400/80 bg-cyan-500/25 text-cyan-50 shadow-sm shadow-cyan-950/60 ring-1 ring-cyan-400/40',
  },
  MANA: {
    code: 'MANA',
    baseStat: 'MANA',
    isGreater: false,
    shortLabel: 'MANA',
    name: 'Mana',
    fullName: 'Potion of Mana',
    sprite: 'sprites/potions/mana.png',
    chipClass: 'border-yellow-400/40 bg-yellow-500/12 text-yellow-200',
    buttonInactiveClass:
      'border-yellow-500/25 bg-yellow-500/[0.06] text-yellow-200/85 hover:border-yellow-400/55 hover:bg-yellow-500/15 hover:text-yellow-100',
    buttonActiveClass:
      'border-yellow-400/80 bg-yellow-500/25 text-yellow-50 shadow-sm shadow-yellow-950/60 ring-1 ring-yellow-400/40',
  },

  // =========================================================================
  // GREATER STAT POTIONS (8)
  // =========================================================================
  GATT: {
    code: 'GATT',
    baseStat: 'ATT',
    isGreater: true,
    shortLabel: 'G-ATT',
    name: 'Attack',
    fullName: 'Greater Potion of Attack',
    sprite: 'sprites/potions/gatt.png',
    chipClass:
      'border-purple-400/65 bg-purple-500/20 text-purple-100 ring-1 ring-purple-400/35 shadow-sm shadow-purple-950/50',
    buttonInactiveClass:
      'border-purple-400/40 bg-purple-500/10 text-purple-100/90 hover:border-purple-300/70 hover:bg-purple-500/20 hover:text-purple-50',
    buttonActiveClass:
      'border-purple-300/90 bg-purple-500/30 text-purple-50 shadow-sm shadow-purple-950/70 ring-1 ring-purple-300/55',
  },
  GDEF: {
    code: 'GDEF',
    baseStat: 'DEF',
    isGreater: true,
    shortLabel: 'G-DEF',
    name: 'Defense',
    fullName: 'Greater Potion of Defense',
    sprite: 'sprites/potions/gdef.png',
    chipClass:
      'border-slate-300/60 bg-slate-400/20 text-slate-100 ring-1 ring-slate-300/30 shadow-sm shadow-slate-950/60',
    buttonInactiveClass:
      'border-slate-400/40 bg-slate-500/12 text-slate-100/90 hover:border-slate-300/70 hover:bg-slate-500/22 hover:text-slate-50',
    buttonActiveClass:
      'border-slate-200/90 bg-slate-500/32 text-slate-50 shadow-sm shadow-slate-950/80 ring-1 ring-slate-200/50',
  },
  GSPD: {
    code: 'GSPD',
    baseStat: 'SPD',
    isGreater: true,
    shortLabel: 'G-SPD',
    name: 'Speed',
    fullName: 'Greater Potion of Speed',
    sprite: 'sprites/potions/gspd.png',
    chipClass:
      'border-emerald-400/65 bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/35 shadow-sm shadow-emerald-950/50',
    buttonInactiveClass:
      'border-emerald-400/40 bg-emerald-500/10 text-emerald-100/90 hover:border-emerald-300/70 hover:bg-emerald-500/20 hover:text-emerald-50',
    buttonActiveClass:
      'border-emerald-300/90 bg-emerald-500/30 text-emerald-50 shadow-sm shadow-emerald-950/70 ring-1 ring-emerald-300/55',
  },
  GDEX: {
    code: 'GDEX',
    baseStat: 'DEX',
    isGreater: true,
    shortLabel: 'G-DEX',
    name: 'Dexterity',
    fullName: 'Greater Potion of Dexterity',
    sprite: 'sprites/potions/gdex.png',
    chipClass:
      'border-orange-400/65 bg-orange-500/20 text-orange-100 ring-1 ring-orange-400/35 shadow-sm shadow-orange-950/50',
    buttonInactiveClass:
      'border-orange-400/40 bg-orange-500/10 text-orange-100/90 hover:border-orange-300/70 hover:bg-orange-500/20 hover:text-orange-50',
    buttonActiveClass:
      'border-orange-300/90 bg-orange-500/30 text-orange-50 shadow-sm shadow-orange-950/70 ring-1 ring-orange-300/55',
  },
  GVIT: {
    code: 'GVIT',
    baseStat: 'VIT',
    isGreater: true,
    shortLabel: 'G-VIT',
    name: 'Vitality',
    fullName: 'Greater Potion of Vitality',
    sprite: 'sprites/potions/gvit.png',
    chipClass:
      'border-red-400/70 bg-red-500/22 text-red-100 ring-1 ring-red-400/35 shadow-sm shadow-red-950/50',
    buttonInactiveClass:
      'border-red-400/40 bg-red-500/10 text-red-100/90 hover:border-red-300/70 hover:bg-red-500/20 hover:text-red-50',
    buttonActiveClass:
      'border-red-300/90 bg-red-500/30 text-red-50 shadow-sm shadow-red-950/70 ring-1 ring-red-300/55',
  },
  GWIS: {
    code: 'GWIS',
    baseStat: 'WIS',
    isGreater: true,
    shortLabel: 'G-WIS',
    name: 'Wisdom',
    fullName: 'Greater Potion of Wisdom',
    sprite: 'sprites/potions/gwis.png',
    chipClass:
      'border-blue-400/70 bg-blue-500/22 text-blue-100 ring-1 ring-blue-400/35 shadow-sm shadow-blue-950/50',
    buttonInactiveClass:
      'border-blue-400/40 bg-blue-500/10 text-blue-100/90 hover:border-blue-300/70 hover:bg-blue-500/20 hover:text-blue-50',
    buttonActiveClass:
      'border-blue-300/90 bg-blue-500/30 text-blue-50 shadow-sm shadow-blue-950/70 ring-1 ring-blue-300/55',
  },
  GLIFE: {
    code: 'GLIFE',
    baseStat: 'LIFE',
    isGreater: true,
    shortLabel: 'G-LIFE',
    name: 'Life',
    fullName: 'Greater Potion of Life',
    sprite: 'sprites/potions/glife.png',
    chipClass:
      'border-cyan-300/70 bg-cyan-500/22 text-cyan-50 ring-1 ring-cyan-300/40 shadow-sm shadow-cyan-950/50',
    buttonInactiveClass:
      'border-cyan-400/40 bg-cyan-500/10 text-cyan-100/90 hover:border-cyan-300/70 hover:bg-cyan-500/20 hover:text-cyan-50',
    buttonActiveClass:
      'border-cyan-300/90 bg-cyan-500/30 text-cyan-50 shadow-sm shadow-cyan-950/70 ring-1 ring-cyan-300/55',
  },
  GMANA: {
    code: 'GMANA',
    baseStat: 'MANA',
    isGreater: true,
    shortLabel: 'G-MANA',
    name: 'Mana',
    fullName: 'Greater Potion of Mana',
    sprite: 'sprites/potions/gmana.png',
    chipClass:
      'border-yellow-400/65 bg-yellow-500/20 text-yellow-100 ring-1 ring-yellow-400/35 shadow-sm shadow-yellow-950/50',
    buttonInactiveClass:
      'border-yellow-400/40 bg-yellow-500/10 text-yellow-100/90 hover:border-yellow-300/70 hover:bg-yellow-500/20 hover:text-yellow-50',
    buttonActiveClass:
      'border-yellow-300/90 bg-yellow-500/30 text-yellow-50 shadow-sm shadow-yellow-950/70 ring-1 ring-yellow-300/55',
  },
};

export const BASE_STAT_POTIONS: StatPotionMeta[] = BASE_STAT_POT_ORDER.map(
  (code) => STAT_POTIONS_BY_CODE[code],
);

function normalizeStatPotCode(code: string): string {
  return code.trim().toUpperCase().replace(/^G-/, 'G');
}

export function getStatPotionMeta(code: string): StatPotionMeta | null {
  const normalized = normalizeStatPotCode(code);
  if (Object.prototype.hasOwnProperty.call(STAT_POTIONS_BY_CODE, normalized)) {
    return STAT_POTIONS_BY_CODE[normalized as StatPotCode];
  }
  return null;
}

export function getBaseStatPot(code: string): BaseStatPot | null {
  return getStatPotionMeta(code)?.baseStat ?? null;
}

export function isGreaterStatPot(code: string): boolean {
  return getStatPotionMeta(code)?.isGreater ?? false;
}
