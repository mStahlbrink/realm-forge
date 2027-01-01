export type ClassTierRank = 'S' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface SeasonalClassMeta {
  classId: string;
  name: string;
  tier: ClassTierRank;
  seasonalPercent: number; // Est. % of seasonal players (sums to 100.0%)
  role: string;
  justification: string;
  reworkTag?: string;
  weaponDps0Def: number; // Exalt 7.1 Oct 2026 0-DEF best-weapon DPS reference
  gleffDec2026Tier: 'S' | 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
}

export const TIER_ORDER: readonly ClassTierRank[] = ['S', 'A', 'B', 'C', 'D', 'E'];

export const SEASONAL_META_2026: SeasonalClassMeta[] = [
  {
    classId: 'necromancer',
    name: 'Necromancer',
    tier: 'S',
    seasonalPercent: 7.0,
    role: 'Solo PPE Carry & Sustain Caster',
    justification:
      'Jan 2026 Raise Dead rework (lifesteal minions + Vampire Blast) plus statmod skulls (Esben, Maw of Malignance, Cult) make it the safest, highest-value seasonal solo and endgame carry.',
    reworkTag: "Jan '26 Rework",
    weaponDps0Def: 3859,
    gleffDec2026Tier: 'S',
  },
  {
    classId: 'sorcerer',
    name: 'Sorcerer',
    tier: 'S',
    seasonalPercent: 10.5,
    role: 'Realm & Biome Shiny Farmer',
    justification:
      'Unrivaled off-screen room clearing, Morning Star buffs, and MP-cost-reduction scepter spam (Devastation + Cnidian Rod + Fulmi) make it the #1 seasonal farming engine.',
    weaponDps0Def: 3418,
    gleffDec2026Tier: 'C',
  },
  {
    classId: 'paladin',
    name: 'Paladin',
    tier: 'S',
    seasonalPercent: 8.5,
    role: 'Group Buffer & Neo Alien Tank-DPS',
    justification:
      'Heavy-armor safety, self-healing, mandatory Damaging buffs, Doom’s Emblem DEX scaling, and #1 Neo Alien synergy keep it an irreplaceable seasonal PPE and raid anchor.',
    weaponDps0Def: 2878,
    gleffDec2026Tier: 'S',
  },
  {
    classId: 'wizard',
    name: 'Wizard',
    tier: 'S',
    seasonalPercent: 11.5,
    role: 'Long-Range Burst DPS Carry',
    justification:
      'Most-played seasonal class: cheap fresh-season gearing, safe 8.5+ tile staff range, top raw weapon DPS, and huge spellbomb burst (Penetrating Blast, Genesis, Parasite).',
    weaponDps0Def: 3917,
    gleffDec2026Tier: 'E',
  },
  {
    classId: 'warrior',
    name: 'Warrior',
    tier: 'A',
    seasonalPercent: 9.5,
    role: 'Melee Carry & Speed Rusher',
    justification:
      'Blistering mobility, Berserk group amplification, Awakened DBlade / Damnation DPS, and Juggernaut / Vanguard’s Visage scaling crush seasonal Crucibles and endgame raids.',
    weaponDps0Def: 3348,
    gleffDec2026Tier: 'A',
  },
  {
    classId: 'rogue',
    name: 'Rogue',
    tier: 'A',
    seasonalPercent: 3.5,
    role: 'Lethal Strike Burst & Rusher',
    justification:
      'Post-rework Lethal Strike scaling with Fractal Blades plus zero-CD Planewalker → Ghastly Drape / Bloody Surprises cloak-swap tech vaulted Rogue into elite seasonal burst DPS.',
    reworkTag: 'Lethal Strike',
    weaponDps0Def: 2736,
    gleffDec2026Tier: 'B',
  },
  {
    classId: 'bard',
    name: 'Bard',
    tier: 'A',
    seasonalPercent: 4.5,
    role: 'Multi-Buff Support & Safe Bow DPS',
    justification:
      'Inspired (+25% range) plus top swapouts (Snake Charmer Pungi, Concertina, Taiko Drums, Noble Mandolin, Wretched Rags tank tech) make Bard a premier seasonal group multiplier.',
    weaponDps0Def: 2794,
    gleffDec2026Tier: 'S',
  },
  {
    classId: 'samurai',
    name: 'Samurai',
    tier: 'A',
    seasonalPercent: 3.5,
    role: 'Heavy Bruiser & Exposed Debuffer',
    justification:
      'Heavy-armor durability, reliable Exposed (-20 DEF) raid shredding, Crossing Fires / Sentinel’s Sidearm burst, and VIT-scaling Tools of the Tarnished excel in seasonal Crucibles.',
    weaponDps0Def: 3121,
    gleffDec2026Tier: 'A',
  },
  {
    classId: 'mystic',
    name: 'Mystic',
    tier: 'A',
    seasonalPercent: 3.0,
    role: 'Hex Nuke Caster & Curse Support',
    justification:
      'Season 30’s 100-stack Hex detonation (Primal Arcana → Conflict) plus Spectral Pen Command Cornea + Wretched Rags (1,200+ HP tank-nuker) yield top-tier DPS and +25% Curse.',
    reworkTag: "Aug '26 Hex",
    weaponDps0Def: 3698,
    gleffDec2026Tier: 'D',
  },
  {
    classId: 'druid',
    name: 'Druid',
    tier: 'B',
    seasonalPercent: 5.5,
    role: 'Shapeshift Wand-Leather Bruiser',
    justification:
      'Season 27’s new Wand + Leather Sigil shapeshifter spikes hard with multi-sigil chaining (Swarmlord’s, Sharktooth, Crystalline), held back mainly by high mana hunger early on.',
    reworkTag: "NEW '26 Class",
    weaponDps0Def: 3256,
    gleffDec2026Tier: 'F',
  },
  {
    classId: 'ninja',
    name: 'Ninja',
    tier: 'B',
    seasonalPercent: 4.0,
    role: 'Fast Early-Season Rusher & Burst',
    justification:
      'Modernized WisMod shurikens, 800 standardized HP, and hold-to-Speedy let Ninja fly through early seasonal dungeons and burst bosses, offset by punishing 25-DEF melee-mid risk.',
    reworkTag: 'Modernized Stars',
    weaponDps0Def: 3580,
    gleffDec2026Tier: 'S',
  },
  {
    classId: 'archer',
    name: 'Archer',
    tier: 'B',
    seasonalPercent: 5.5,
    role: 'Versatile Ranged PPE & Crowd Control',
    justification:
      'Smooth zero-to-endgame curve (Ancient Ruins ST → Neo Alien + DEF-scaling Void Quiver) and reliable Paralyze/Slow utility, though Bard slightly edges it out in organized raids.',
    weaponDps0Def: 2666,
    gleffDec2026Tier: 'A',
  },
  {
    classId: 'summoner',
    name: 'Summoner',
    tier: 'B',
    seasonalPercent: 3.5,
    role: 'Safe Sustained Minion DPS',
    justification:
      'Season 28 Summon Power modernization enables ultra-safe sustained DPS while focusing purely on dodging, though peak seasonal output waits on Incubation Mace or Peacekeeper.',
    reworkTag: "May '26 Mod",
    weaponDps0Def: 3652,
    gleffDec2026Tier: 'A',
  },
  {
    classId: 'priest',
    name: 'Priest',
    tier: 'C',
    seasonalPercent: 5.0,
    role: 'Team Safety Net & Learning Healer',
    justification:
      'Update 6.1.0.0 (65 ATT, Tome Damage Nova, Quiet rework) boosted solo feel and kept Priest the safest learning healer, yet Necromancer and Paladin outpace its offensive carry power.',
    reworkTag: '6.1.0.0 Rework',
    weaponDps0Def: 3238,
    gleffDec2026Tier: 'A',
  },
  {
    classId: 'knight',
    name: 'Knight',
    tier: 'C',
    seasonalPercent: 8.0,
    role: 'High-DEF Tank & Stun / Armor Break',
    justification:
      'Huge 40 DEF and Stun keep it very popular with casual seasonal players, but slow 50 SPD and heavy reliance on Escutcheon/Ogmur/Gemstone leave fresh seasonal DPS behind Warrior & Paladin.',
    weaponDps0Def: 2511,
    gleffDec2026Tier: 'S',
  },
  {
    classId: 'trickster',
    name: 'Trickster',
    tier: 'C',
    seasonalPercent: 2.0,
    role: 'High-Skill Rusher & Decoy Control',
    justification:
      'Best dungeon rusher and boss-decoy controller in Lost Halls, O3, and Shatters, yet a steep skill floor and moderate raw solo DPS keep seasonal adoption niche.',
    weaponDps0Def: 3078,
    gleffDec2026Tier: 'C',
  },
  {
    classId: 'huntress',
    name: 'Huntress',
    tier: 'D',
    seasonalPercent: 2.5,
    role: 'Niche Bow & AoE Trap Utility',
    justification:
      'Modern bows plus Rain Maker / Ocular Entrapment keep her playable, but trap throw delays and awkward boss mobility leave her overshadowed by Archer and Bard across seasonal runs.',
    weaponDps0Def: 2761,
    gleffDec2026Tier: 'F',
  },
  {
    classId: 'kensei',
    name: 'Kensei',
    tier: 'D',
    seasonalPercent: 1.0,
    role: 'High-Risk Dash Specialist',
    justification:
      'Flashy burst ceiling with Irradiance Sheath, backwards Parasol tech, and VIT-build Tools of the Tarnished, but unforgiving dash-collision deaths make it brutal for seasonal permadeath.',
    weaponDps0Def: 3197,
    gleffDec2026Tier: 'E',
  },
  {
    classId: 'assassin',
    name: 'Assassin',
    tier: 'E',
    seasonalPercent: 1.5,
    role: 'Delayed AoE Poison DoT & Pogmur Support',
    justification:
      'Slow-ticking poison DoT gets outpaced by fast-phasing 2026 endgame bosses and speedy groups; outside Pogmur Armor Break or Murky/Polarity setups, Sorcerer, Necro & Rogue outclass it.',
    weaponDps0Def: 3078,
    gleffDec2026Tier: 'B',
  },
];

export const SEASONAL_META_NOTES = {
  sourceNote:
    'Seasonal share % are 2026 modeled estimates (summing to 100.0%) anchored to RealmEye Top-1000 alive-fame class distribution and adjusted for 2026 rework & Druid adoption — DECA and RealmEye do not expose a live public seasonal census API.',
  gleffVideoUrl: 'https://www.youtube.com/watch?v=FkYja51J_8Y',
  gleffVideoLabel: 'Gleff’s Dec 22, 2026 19-Class Tierlist',
};
