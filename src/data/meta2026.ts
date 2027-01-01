export interface MetaSection {
  id: string;
  title: string;
  badge: string;
  accent: string;
  summary: string;
  bullets: { label: string; detail: string }[];
}

export const META_2026_SECTIONS: MetaSection[] = [
  {
    id: 'enchants',
    title: '2026 Enchantment & Divine 4-Slot System',
    badge: 'CORE SYSTEM',
    accent: 'amber',
    summary:
      'In modern RotMG Exalt, high-rarity drops (Legendary 3-slot & Divine 4-slot) often outperform unslotted rare whites. Every progression character maintains both a Main Combat Set and a dedicated Loot-Enchant Swap Set.',
    bullets: [
      {
        label: 'Rarity Tiers & Slots',
        detail:
          'Common (0 slots) → Uncommon (1) → Rare (2) → Legendary (3) → Divine (4 slots). Shiny drops guarantee Rare (2+ slots). Slot counts cannot be added after dropping.',
      },
      {
        label: 'Dust & Artifacts',
        detail:
          'Green Dust (early/Adept), Red Dust (mid/Veteran), Purple Dust (Exalt/Event whites). Locking desired slots doubles reroll cost; use Artifacts/Tarot Cards to heavily boost Awakened roll odds.',
      },
      {
        label: 'Tradeoff & Relative Stacking',
        detail:
          'Tradeoff IV mods (e.g., +ATT/-SPD or +DEF/-VIT) grant higher stat budgets than flat rolls and STACK alongside Flat IV and Bonus Relative (%) mods (which scale strictly off bonus gear/exalt stats).',
      },
      {
        label: 'Exclusivity Rules',
        detail:
          'Max 1 Awakened (or Neo Divergent) enchant and 1 Unique enchant per item. Weapon Damage Bonus and Fire Rate (Overwhelming Strikes vs Flurry of Blows) are mutually exclusive.',
      },
      {
        label: 'Loot-Enchant Swap Set (Sebchoof Mandatory)',
        detail:
          'Save cheap 3–4 slot Divine/Legendary drops across all 4 slots. Roll Loot Bonus IV on every piece + ring-exclusive Lucky Streak, then swap right before boss deaths and chests!',
      },
    ],
  },
  {
    id: 'forge-inheritance',
    title: 'Critical Forge Rarity-Inheritance Upgrades',
    badge: 'MUST KNOW',
    accent: 'purple',
    summary:
      'Specific Forge upgrade recipes preserve the EXACT rarity, slot count, and shininess of the base item—never waste a Vial of Soul Extract or Umi Flame on a 0-slot drop!',
    bullets: [
      {
        label: 'Amulet of Dispersion → Amulet of Restoration',
        detail:
          'Farm Haunted Cemetery (Haunted Hallows / Dead Church Lantern Bearers) until you drop or cheap-forge a Divine 4-slot Amulet of Dispersion, then upgrade with 1x Vial of Soul Extract (Spectral Penitentiary). Grants 2s Invulnerability + 120 HP heal + buffs when hit below 20% HP (CD resets on Nexus!).',
      },
      {
        label: "Soul's Guidance → Wand of Deliverance",
        detail:
          "Haunted Cemetery wand + Vial of Soul Extract (Spectral Penitentiary). Inherits rarity/slots—top piercing + Curse + pre-stacking flame wand for Priest, Sorcerer, Summoner, and Druid.",
      },
      {
        label: "Resurrected Warrior's Armor → Boundless Vessel",
        detail:
          'Haunted Cemetery heavy armor + Vial of Soul Extract. Inherits slots—becomes BiS MP-spam/Energized armor for Knight (Escutcheon) and Warrior (Vanguard Visage).',
      },
      {
        label: 'Spirit Staff → Vigor & Spirit Dagger → Mischief',
        detail:
          'Magic Woods Spirit Staff / Davy Jones Spirit Dagger + Concentrated Soul Fire (Kitsune Umi, Moonlight Village). Divine Magic Woods Fairy Ring forge trick guarantees a 4-slot Divine Spirit Staff → Divine Vigor!',
      },
      {
        label: 'Kogbold Enhancement Core Upgrades',
        detail:
          'Upgrades Doom Bow → Clockwork Repeater, Ancient Stone Sword → Atavistic Soul Sabre, Void Blade → Socket Blade, and Tezcacoatl Tail → Upgraded Tail (inherits minimum slot floor).',
      },
    ],
  },
  {
    id: 'neo-alien',
    title: 'Season 29: Commander Calbrik & Neo Alien Overdrive',
    badge: 'ENDGAME PATH',
    accent: 'cyan',
    summary:
      'Commander Calbrik and Difficulty-8 Neo Wormholes offer a self-contained, ultra-tanky endgame BiS ecosystem that pairs with Exaltation farming across DEX, SPD, WIS, and VIT.',
    bullets: [
      {
        label: 'Commander Calbrik Spawn Logic',
        detail:
          'Guaranteed at 66% realm close, or 50% if bottom-half colored UFOs are cleared (if colored UFOs appear in the top half, Calbrik is already dead in that realm). Drops Neo Essences (~1/20–1/25; need 11 total for full Neo BiS), Laser Rifle (Bow), and Miniature Alien Reactor.',
      },
      {
        label: '4 Neo Wormholes (Timed Exalt + Chests)',
        detail:
          'Neo Katalund (DEX Exalt — Bleed weapons), Neo Forax (SPD Exalt — high dmg/slower RoF), Neo Malogia (VIT Exalt — faster RoF), Neo Untaris (WIS Exalt — bigger hitbox + dmg). Farm 2 Alien Cores + 4 Essences per color.',
      },
      {
        label: 'Neo Protective Matrix Armors (All 3 Types)',
        detail:
          'Heavy, Fitted (Leather), and Magic (Robe) Matrix + 2 Neo Essences. Retains 2s Invulnerability safety proc under low HP and unlocks 4 Awakened Matrix Enhancements: Katalonian (+4 DEX, +33% DEX of bonus DEF), Foraxian (SPD of bonus DEF), Malogian (VIT of bonus DEF), Untarian (WIS of bonus DEF).',
      },
      {
        label: 'Alien Ring Checkpoints',
        detail:
          'Loaded Core (budget checkpoint: huge stats with 2 Alien pieces) → Neo Entropy Reactor (min 2 forge slots) → Neo Reality Reactor (guarantees ≥3 forge slots, ~+12 all stats, massive HP/MP + emergency procs).',
      },
    ],
  },
  {
    id: 'subweapons',
    title: '2026 Sub-Weapons Verdict (Post-Hitbox Update)',
    badge: 'WEAPON GUIDE',
    accent: 'emerald',
    summary:
      'Every weapon class has a tiered alternate subtype. Late-2026 enemy hitbox increases dramatically shifted which sub-weapons are must-keep vs. feed power.',
    bullets: [
      {
        label: 'Morning Stars (Wands) — S-TIER LATE GAME',
        detail:
          'Massively buffed by direct damage & hitbox changes (Sebchoof calls T14 Morning Star BiS all-round 0-DEF/O3/MV wand). Avoid low tiers early due to 5-pellet DEF penalty; keep high tiers!',
      },
      {
        label: 'Flails (Swords) — S-TIER SWAPOUT',
        detail:
          'T7+ tiered Flails (and UT Damnation / Fury Flail) give melees piercing AoE clearing and safer reach—mandatory swapout for Abyss rushing, Ice Citadel minions, and crowded rooms.',
      },
      {
        label: 'Spellblades (Staves) — A-TIER SWAPOUT',
        detail:
          'Starts at T12. Dual stacked shots with enemy-piercing & armor-piercing utility—must-keep swapout for clearing and high-DEF finale waves like Ice Citadel.',
      },
      {
        label: 'Dual Blades (Daggers) — A-TIER SWAPOUT',
        detail:
          'Starts at T12 (plus UT Fractal Blades). Shorter range twin shots that supercharge Rogue Lethal Strike procs and shred decoyed/stationary bosses.',
      },
      {
        label: 'Longbows (Bows) — AVOID (Sebchoof Late-2026 Verdict)',
        detail:
          'After the hitbox update gave standard Tiered Bows ~50% more effective true range, Sebchoof explicitly labels tiered Longbows "trash / feed power" (exception: UT Warmonger from Shatters is still great!).',
      },
      {
        label: 'Tachis (Katanas) — AVOID EARLY',
        detail:
          'Dual crossing X-pattern shots suffer from strict spacing and double-dipped enemy DEF mitigation; stick to standard Katanas until late-game T14 Godslayer experimentation.',
      },
    ],
  },
  {
    id: 'exalts',
    title: '2026 Standardized Stats & Exaltation Map',
    badge: 'EXALTATIONS',
    accent: 'rose',
    summary:
      'Base un-exalted Max HP is standardized by weapon archetype (Sword/Katana: 800 HP, Dagger/Bow: 750 HP, Staff/Wand: 700 HP), and Max MP is standardized into 300 / 350 / 400 tiers.',
    bullets: [
      {
        label: 'DEX & SPD (Easiest Entry Exalts)',
        detail:
          'DEX: The Nest / Plagued Nest or timed Neo Katalund. SPD: Cultist Hideout (Lost Halls), Ice Citadel, or timed Neo Forax.',
      },
      {
        label: 'WIS & VIT (Mid-Tier Exalts)',
        detail:
          'WIS: Fungal & Crystal Cavern (or Primordial Cavern / timed Neo Untaris). VIT: Kogbold Steamworks / Adv. Kogbold or timed Neo Malogia.',
      },
      {
        label: 'ATT (Much Faster in 2026!)',
        detail:
          'Spectral Penitentiary (Reapers/Spectral Jailers in Veteran biomes — Hard Mode adds 50% chance for DOUBLE ATT exalt!) OR Moonlight Village (Pink/Miko Finale) OR The Shatters (2nd Boss).',
      },
      {
        label: 'DEF, MANA & LIFE (Pinnacle Exalts)',
        detail:
          'DEF: Marble Colossus (Lost Halls). MANA: The Void (Lost Halls), Moonlight Village (Yellow/Kaguya), Shatters 3rd. LIFE: Oryx 3 (pairs cleanly with busy-realm Calbrik hunting!), Moonlight Village (Blue/Genji), Shatters 3rd.',
      },
    ],
  },
];
