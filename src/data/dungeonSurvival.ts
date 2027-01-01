export interface DungeonSurvivalWarning {
  title: string;
  detail: string;
}

export interface DungeonSurvivalTableRow {
  label: string;
  value: string;
  accent?: 'cyan' | 'amber' | 'rose' | 'purple' | 'emerald';
}

export interface DungeonSurvivalGuide {
  dungeonId: string; // EXACT id in ALL_DUNGEONS
  threatLevel: 'Extreme' | 'High' | 'Veteran';
  lethalWarnings: DungeonSurvivalWarning[];
  keyStatuses: string[];
  consumablesAndSwapouts: string[];
  bossOrderOrMechanic: string;
  specialTable?: DungeonSurvivalTableRow[];
}

export const DUNGEON_SURVIVAL_BY_ID: Record<string, DungeonSurvivalGuide> = {
  // 1. Oryx's Sanctuary
  'oryxs-sanctuary': {
    dungeonId: 'oryxs-sanctuary',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: 'Celestial Phase (Pet Stasis + Rotating Gaps)',
        detail:
          'Arena-wide Pet Stasis shuts off pet heals while Oryx fires rotating shotgun waves and portals rain sweeping shots. Rotate smoothly with the safe gaps — never backpedal into stacked Oryx bursts.',
      },
      {
        title: 'Heavens & Exalted Chains (<50% HP)',
        detail:
          'Below 50% HP, falling Heavens beams inflict Sicken + Exposed across vertical/horizontal lanes while O3 chains Fate, Crumples, Cosmos, and Splendor. Read the next Heavens lane before dodging meteors or chases.',
      },
      {
        title: 'Miniboss Insta-Poppers',
        detail:
          'Respect each guardian’s signature killer: Dammah’s Knife Walls & Miasma sicken portals, Leucoryx’s Orb Counters, Beisa’s Red-Splat shotguns & circling Birds, and Gemsbok’s Sicken Bombs.',
      },
    ],
    keyStatuses: [
      'Pet Stasis',
      'Sicken',
      'Exposed',
      'Armor Break',
      'Quiet',
      'Bleeding',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Max HP Pots & Healing Ichors',
      'Snake Eye Ring (Speedy)',
      'Holy Water (Purify)',
      'High-HP / DEF Swap Ring',
      'Long-Range Weapon Swap',
    ],
    bossOrderOrMechanic:
      'Defeat 1 random Sanctuary Miniboss → Oryx the Exalted (LIFE Exalt). Post-rework Stagger mechanic: push consistent DPS during vulnerable phase windows to stagger O3 for free burst instead of feeding punish counters; below 50% HP, Exalted Heavens stay active until death.',
    specialTable: [
      {
        label: 'Chancellor Dammah',
        value: 'Knife Walls + Miasma Sicken portals — weave straight gaps & respect counters',
        accent: 'purple',
      },
      {
        label: 'Archbishop Leucoryx',
        value: 'Orb Counters (stop shooting on 3rd/4th orb) + rotating light/dark beams',
        accent: 'cyan',
      },
      {
        label: 'Chief Beisa',
        value: 'Red-Splat shotguns + circling Birds — kite wide & thin minions',
        accent: 'emerald',
      },
      {
        label: 'Treasurer Gemsbok',
        value: 'Sicken Bombs + Coin barrages & teleport pushes — exit bomb rings early',
        accent: 'amber',
      },
      {
        label: 'Post-Rework Stagger',
        value: 'Meet vulnerable-phase DPS checks to Stagger O3 for safe burst windows',
        accent: 'rose',
      },
    ],
  },

  // 2. The Shatters
  'the-shatters': {
    dungeonId: 'the-shatters',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: 'Patience (35s HM + Exposed)',
        detail:
          'Forgotten King floods the arena with slow bullet curtains while HM applies Exposed. Drag 2 Shades smoothly along the outer perimeter and micro-dodge clean gaps — never cut across center into another player’s Shade.',
      },
      {
        title: 'Bridge Sentinel Jumps & Blobombs',
        detail:
          'Sentinel’s leap slams deal lethal burst alongside exploding Blobombs (plus homing swords in Hard Mode). Read jump telegraphs early, keep wide corner clearance, and pop Blobombs away from the group.',
      },
      {
        title: 'Archmage Fire/Ice Finale & HM Balance',
        detail:
          'Fire/Ice Birds and Finale barrages overlap across half the room. In Hard Mode Balance phase, STOP shooting when called so you do not tip the equilibrium into an arena-wide wipe.',
      },
    ],
    keyStatuses: [
      'Exposed',
      'Sicken',
      'Pet Stasis',
      'Armor Break',
      'Bleeding',
      'Slowed',
      'Silenced',
    ],
    consumablesAndSwapouts: [
      'Healing Ichors & Max HP Pots',
      'Snake Eye Ring (Speedy)',
      'High-HP / DEF Swap Ring',
      'Long-Range Piercing Weapon',
      'Holy Water / Puri Support',
    ],
    bossOrderOrMechanic:
      'Bridge Sentinel → Twilight Archmage (ATT Exalt) → Forgotten King (MANA / LIFE Exalt). Trigger Hard Mode via the Void Phantasm / Accursed Idol sequence before Sentinel for upgraded boss phases and a guaranteed Chrysalis of Eternity drop on King!',
    specialTable: [
      {
        label: '1. Bridge Sentinel',
        value: 'Jump slams, Blobombs & HM homing swords — read jump telegraphs',
        accent: 'amber',
      },
      {
        label: '2. Twilight Archmage',
        value: 'Fire/Ice Finale & HM Balance (stop shooting on call) · ATT Exalt',
        accent: 'cyan',
      },
      {
        label: '3. Forgotten King',
        value: 'Patience (35s HM + Exposed; drag 2 Shades on perimeter) · MANA / LIFE Exalt',
        accent: 'rose',
      },
      {
        label: 'Hard Mode Trigger',
        value: 'Void Phantasm / Accursed Idol → Guaranteed Chrysalis of Eternity',
        accent: 'purple',
      },
    ],
  },

  // 3. Moonlight Village
  'moonlight-village': {
    dungeonId: 'moonlight-village',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: 'Perma-Sicken Lantern Phases',
        detail:
          'Nearly every dance enforces continuous Sicken while asking you to follow the moving Lantern for flame progress. If your HP gets low, step OFF the Lantern immediately to dodge safely — surviving always beats greed-tanking.',
      },
      {
        title: 'Dancer Finales',
        detail:
          'Each dancer ends with a signature bullet-hell finale: Kaguya’s Thunder Dome shockwaves, Miko’s dense overlapping petals, and Genji’s converging tidal streams. Commit to the safe rhythm lane instead of panicking diagonally.',
      },
      {
        title: 'Kitsune Umi / Trumi — Procession of Lively Spirits',
        detail:
          'Dropping to 0 Flames awakens Kitsune Umi (or True Umi), culminating in the perma-Sicken rhythmic bullet rain of Procession of Lively Spirits. Focus 100% on micro-dodging — HP pots cannot heal through Sicken.',
      },
    ],
    keyStatuses: ['Sicken', 'Pet Stasis', 'Slowed', 'Dazed', 'Silenced', 'Exposed'],
    consumablesAndSwapouts: [
      'Max HP / VIT Regen Ring (Heals Between Sick)',
      '50–65 SPD Sweet-Spot Swap',
      'High-HP Defensive Armor',
      'Max HP Effusions / Nildrops',
      'Pure Survival Set (No DPS Greed)',
    ],
    bossOrderOrMechanic:
      'All 3 Dancers perform in random order; the 3rd (Finale) Dancer locks in your Exaltation stat. Drop to 0 Flames to summon Kitsune Umi for Concentrated Soul Fire (upgrades Divine Spirit Staff → Vigor & Spirit Dagger → Mischief)!',
    specialTable: [
      {
        label: 'Blue · Sage Genji',
        value: 'LIFE Exaltation (Converging Tides Finale)',
        accent: 'cyan',
      },
      {
        label: 'Yellow · Drummer Kaguya',
        value: 'MANA Exaltation (Thunder Dome Finale)',
        accent: 'amber',
      },
      {
        label: 'Pink · Dancer Miko',
        value: 'ATT Exaltation (Overlapping Petals Finale)',
        accent: 'rose',
      },
      {
        label: '0-Flame · Kitsune Umi',
        value: 'Umi / Trumi (Mushroom / Happy Prince / Carosburg) → Soul Fire',
        accent: 'purple',
      },
    ],
  },

  // 4. Spectral Penitentiary
  'spectral-penitentiary': {
    dungeonId: 'spectral-penitentiary',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Murcian Roulette Phase',
        detail:
          'Watch closely for the red floor flash paired with its sharp audio cue signaling lethal tile detonations. Step onto safe tiles immediately — tanking a Roulette pop easily one-shots squishes.',
      },
      {
        title: 'Conveyor Chase, EP Whip & Closing Border Walls',
        detail:
          'During Murcian’s chase, arena walls close inward while floor conveyors pull you into his EP-whip shotgun path. Always drag AGAINST the conveyors so you never get sucked onto Murcian or pinned against the border.',
      },
      {
        title: 'Wing Miniboss Traps',
        detail:
          'Respect Oculon’s lethal corner wall-pops and watch out for Green Eyeballs triggering a Sicken Counter if shot blindly during counter windows.',
      },
    ],
    keyStatuses: ['Sicken', 'Armor Break', 'Slowed', 'Bleeding', 'Weak', 'Confused'],
    consumablesAndSwapouts: [
      'HP Pots & Healing Ichors',
      'Snake Eye Ring (Conveyor Control)',
      'Piercing Weapon (Fast Wing Clears)',
      'Holy Water (Purify)',
      'High-DPS Burst Set (Hard Mode Speed-Clear)',
    ],
    bossOrderOrMechanic:
      'Clear 2 of the 4 prison wings → unlock Murcian (ATT Exalt). Speed-clear the wings rapidly to trigger Hard Mode ("you’re early") for enhanced phases and a 50% chance at DOUBLE ATT Exaltation + Vial of Soul Extract rolls!',
    specialTable: [
      {
        label: 'Standard Clear',
        value: 'Clear 2 of 4 Wings → Defeat Murcian → 1× ATT Exalt',
        accent: 'cyan',
      },
      {
        label: 'Hard Mode ("you’re early")',
        value: 'Speed-clear wings quickly → 50% chance at DOUBLE ATT Exalt!',
        accent: 'amber',
      },
    ],
  },

  // 5. Lost Halls
  'lost-halls': {
    dungeonId: 'lost-halls',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'MBC Survival Phase (Marble Keys)',
        detail:
          'Marble Colossus goes invulnerable while rotating Marble Keys and spraying dense radial waves. Rotate smoothly in the mid-ring and avoid hugging the outer walls where corner spikes and drive-bys trap you.',
      },
      {
        title: 'Pop Rocks & Color-Coded Drive-By Spirals',
        detail:
          'Pop Rocks explode with lethal Armor-Piercing insta-pop bursts — never step on flashing mines. Read MBC’s color-coded spiral telegraphs and vacate center lanes before drive-by passes.',
      },
      {
        title: 'Hall Ambushes (Spooky Boi & Crusades)',
        detail:
          'Spectral Sentry ("Spooky Boi") silently hunts players through corridors with confuse/paralyze shotguns, and uncalled Crusade rooms swarm fast. Back up into cleared rooms and call Crusades early.',
      },
    ],
    keyStatuses: [
      'Armor Break',
      'Paralyze',
      'Confused',
      'Bleeding',
      'Sicken',
      'Quiet',
      'Slowed',
    ],
    consumablesAndSwapouts: [
      'HP Pots & Healing Ichors',
      'Holy Water (Confuse / Paralyze)',
      'Piercing / AoE Clear Weapon',
      'Decoy / Slow Utility (Crusades)',
      'Vial of Pure Darkness (Chain into Void)',
    ],
    bossOrderOrMechanic:
      'Clear rooms to open Marble Defender → Marble Colossus (DEF Exalt). Pop a Vial of Pure Darkness after MBC to chain into The Void (MANA Exalt), or light 5 Flames + kill Agonized Titan earlier to branch into Cultist Hideout (SPD Exalt).',
  },

  // 6. The Void
  'the-void': {
    dungeonId: 'the-void',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: '"All Now Ends" & Split Knife-Walls',
        detail:
          'Void Entity’s intense shotgun rings and crisscrossing split knife-walls demand calm vertical micro-dodging on your platform. Never chase DPS sideways across intersecting knife lanes.',
      },
      {
        title: 'Void Shades ("Big Boys") — Always Clear Fragments!',
        detail:
          'Uncaught Void Fragments fuse into Void Shades ("Big Boys") that inflict Curse (1.5× damage taken) + Pet Stasis, turning minor shots into instant pops. Always prioritize clearing Void Fragments immediately!',
      },
      {
        title: 'Pure Evil Void-Lava & 8-Minute Hard DPS Timer',
        detail:
          'Creeping Pure Evil void-lava shrinks safe platforms over time while a strict 8-minute hard DPS timer wipes slow runs. Keep high uptime, rotate bridges cleanly, and burst down minion spawns fast.',
      },
    ],
    keyStatuses: [
      'Pet Stasis',
      'Curse',
      'Sicken',
      'Armor Break',
      'Quiet',
      'Bleeding',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Piercing / Multi-Target Swap (Fragments & Minions)',
      'High-DPS Main Weapon (8-Min Timer)',
      'Max HP Pots & Healing Ichors',
      'Holy Water (Purify)',
      'Buffing / Puri Group Utility',
    ],
    bossOrderOrMechanic:
      'Chains after Marble Colossus with a Vial of Pure Darkness (MANA Exalt). Always kill Void Fragments before they spawn Big Boys (Curse + Pet Stasis), respect creeping Pure Evil tiles, and beat the 8-minute hard DPS timer.',
  },

  // 7. Cultist Hideout
  'cultist-hideout': {
    dungeonId: 'cultist-hideout',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Cultist Teleport Shotguns',
        detail:
          'Lesser Cultists blink rapidly across the room and fire tight close-range shotguns upon arrival. Never sit stationary on teleport landing spots — stay moving laterally whenever a Cultist vanishes.',
      },
      {
        title: 'Malus Center Rings (<50% HP)',
        detail:
          'Below 50% HP, Malus saturates the center of the arena with heavy shotgun waves and debuff rings. Stay in the outer ring and circle cleanly instead of cutting through middle.',
      },
      {
        title: 'Sacrifice Final Phase Burst',
        detail:
          'After absorbing the lesser Cultists, Malus enters high-speed chase and dense radial bursts. Hold wide kiting spacing, avoid corner traps, and keep emergency HP pots ready.',
      },
    ],
    keyStatuses: ['Paralyze', 'Confused', 'Bleeding', 'Armor Break', 'Weak', 'Slowed'],
    consumablesAndSwapouts: [
      'HP Pots & Healing Ichors',
      'Long-Range / Piercing Weapon',
      'Holy Water (Paralyze / Confuse)',
      'Decoy / Slow Utility',
      'Speedy Swap for Safe Outer-Ring Kiting',
    ],
    bossOrderOrMechanic:
      'Chains from Lost Halls (ignite 5 Flames → defeat Agonized Titan). Eliminate the lesser Cultists while dodging teleport arrivals, then burn Malus from the outer ring (<50% HP) for a clean SPD Exalt + Vial of Pure Darkness.',
  },

  // 8. Kogbold Steamworks
  'kogbold-steamworks': {
    dungeonId: 'kogbold-steamworks',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Crushers & Conveyor Belts',
        detail:
          'Active Crushers deliver lethal slams while Conveyor Belts continuously pull your movement. Flow WITH the conveyor belts and track floor hazard rails before picking a dodge lane.',
      },
      {
        title: 'Minefield Phase',
        detail:
          'The floor fills with armed proximity mines alongside sweeping bullets — rotate together in a tight "ring-around-the-rosie" circle so mines detonate safely behind the group.',
      },
      {
        title: 'Shield Generators & Healing Pylons',
        detail:
          'Unchecked Shield Generators and Healing Pylons prolong lethal phases and regenerate the boss. Swap targets and burst them down immediately the moment they spawn.',
      },
    ],
    keyStatuses: ['Armor Break', 'Slowed', 'Bleeding', 'Paralyze', 'Weak', 'Sicken'],
    consumablesAndSwapouts: [
      'High-Burst / Piercing Swap (Generators & Pylons)',
      'HP Pots & Healing Ichors',
      'Snake Eye Ring (Conveyor Escape)',
      'Long-Range Weapon (Minefield)',
      'Defensive HP Ring',
    ],
    bossOrderOrMechanic:
      'Clear steamworks halls to reach the Factory Control Core (VIT Exalt). Immediately burst Shield Generators and Healing Pylons, move with conveyor flow around Crushers, and circle together through Minefield.',
  },

  // 9. Advanced Kogbold Steamworks
  'advanced-kogbold-steamworks': {
    dungeonId: 'advanced-kogbold-steamworks',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: '50% Healing Reduction (Mid-2025 Rework)',
        detail:
          'All incoming healing from pets, abilities, and consumables is cut in half across the entire dungeon. Avoidable chip hits rapidly snowball — dodge cleanly rather than tanking.',
      },
      {
        title: 'Tighter Crusher & Minefield Pacing',
        detail:
          'Faster conveyor shifts, tighter Crusher cycles, and denser mine overlaps punish any hesitation. Read belt arrows early and maintain disciplined group rotation during Minefield.',
      },
      {
        title: 'Reworked 2-Part DPS Finale',
        detail:
          'The old permanent-Sicken aura was removed in the rework — instead, you face a high-tempo 2-part DPS finale where you must sustain cleanly through 50%-reduced healing while melting intense burst phases.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Armor Break',
      'Bleeding',
      'Slowed',
      'Paralyze',
      'Exposed',
    ],
    consumablesAndSwapouts: [
      'Stacked HP Pots & Ichors (50% Reduced Value)',
      'High-Burst DPS Swap (2-Part Finale & Pylons)',
      'High-HP / DEF Swap Ring',
      'Snake Eye Ring (Conveyor Recovery)',
      'Priest / Paladin Sustain Comp',
    ],
    bossOrderOrMechanic:
      'Endgame VIT Exalt + Overclocking / Core farm under permanent 50% Healing Reduction. Instantly destroy Shield Generators & Healing Pylons, survive accelerated Crushers/Minefield, and sustain through the reworked 2-part DPS finale (old perma-sick aura removed!).',
  },

  // 10. The Nest
  'the-nest': {
    dungeonId: 'the-nest',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Red Phase Armor-Piercing Shotguns',
        detail:
          'Red Killer Bee Queen fires lethal Armor-Piercing shotguns alongside Armor Break + Confuse spreads. Stay at max weapon range during Red charges and never drift confused into her burst.',
      },
      {
        title: 'Invulnerable Rotating Stinger / Needle Phase',
        detail:
          'When Queen turns invulnerable and rains rotating stinger/needle waves, reset your camera rotation to 0° (North) so needle lanes stay crisp, predictable, and easy to sidestep.',
      },
      {
        title: 'Yellow Paralyze + Blue Quiet/Silence Chains',
        detail:
          'Yellow’s Paralyze pins you in place for lethal follow-up shotguns while Blue’s Quiet/Silence locks out emergency heals and shields. Stay mobile and respect honey slow tiles.',
      },
    ],
    keyStatuses: [
      'Armor Break',
      'Confused',
      'Paralyze',
      'Quiet',
      'Silenced',
      'Slowed',
    ],
    consumablesAndSwapouts: [
      'HP Pots & Healing Ichors',
      'Holy Water (Confuse / Paralyze)',
      'Piercing Weapon (Bee Swarm Clear)',
      'Long-Range Swap (Red AP Phase)',
      'Camera-Reset Hotkey Bound',
    ],
    bossOrderOrMechanic:
      'Clear tunnel bee swarms → Killer Bee Queen (DEX Exalt). Keep max distance during Red AP shotguns, reset camera rotation on the invulnerable rotating Stinger phase, and avoid Yellow Paralyze + Blue Quiet/Silence chains.',
  },

  // 11. Plagued Nest
  'plagued-nest': {
    dungeonId: 'plagued-nest',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: '50% Healing Reduction (Mid-2025 Rework)',
        detail:
          'Halved healing throughout the entire dungeon severely punishes swarm chip damage and missed dodges. Preserve consumables and avoid lazy face-tanking.',
      },
      {
        title: 'Durable Green Bees (Sicken + Unstable)',
        detail:
          'Tanky Green Bees fire volleys inflicting Sicken + Unstable, cutting off your already halved healing and scrambling aim. Focus Green Bees down promptly before they crowd safe lanes.',
      },
      {
        title: 'Reworked 3rd-Phase Beekeeper (60k HP) & Red AP Shotguns',
        detail:
          'The reworked interactive 3rd-phase Beekeeper (60k HP) pressures the arena right beside deadly Red Armor-Piercing Queen shotguns. Track both threats and burst Beekeeper cleanly without tunneling into Red.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Sicken',
      'Unstable',
      'Armor Break',
      'Paralyze',
      'Confused',
      'Quiet',
    ],
    consumablesAndSwapouts: [
      'Stacked HP Pots & Ichors (50% Healing)',
      'Piercing / High-DPS Swap (Green Bees & 60k Beekeeper)',
      'Holy Water (Unstable / Confuse / Paralyze)',
      'High-HP / DEF Swap Ring',
      'Long-Range Weapon (Red AP Shotguns)',
    ],
    bossOrderOrMechanic:
      'Advanced DEX Exaltation under 50% Healing Reduction. Thin durable Green Bees (Sicken + Unstable) on sight, keep range on Red AP shotguns, and cleanly burst the reworked interactive 3rd-phase Beekeeper (60k HP).',
  },

  // 12. Fungal Cavern
  'fungal-cavern': {
    dungeonId: 'fungal-cavern',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Crystal Worm Child & Split Train Spirals',
        detail:
          'When Crystal Worm Mother splits into Worm Child segments, overlapping train spirals can rapidly shred anyone caught inside the turning loop. Stay outside the train’s curve.',
      },
      {
        title: 'Speed Spikes & Wall Pinning',
        detail:
          'Sudden worm speed spikes easily pin players into cavern corners for an instant pop. Bring a Slow ability (Fulmi, Quiver, Trap) and never retreat into dead-end walls.',
      },
      {
        title: 'Pet Stasis & Sicken Chip Chains',
        detail:
          'Cavern mushrooms and crystal packs layer Pet Stasis and Sicken onto steady chip streams — clear dangerous spores and avoid dragging extra cave mobs into the boss arena.',
      },
    ],
    keyStatuses: [
      'Pet Stasis',
      'Sicken',
      'Armor Break',
      'Slowed',
      'Paralyze',
      'Bleeding',
    ],
    consumablesAndSwapouts: [
      'Slow Utility (Essential for Worm Speed Spikes)',
      'Piercing Weapon (Split Worm Trains)',
      'HP Pots & Healing Ichors',
      'Long-Range Weapon Swap',
      'Holy Water',
    ],
    bossOrderOrMechanic:
      'Mine 25 glowing crystals across the cavern → awaken Crystal Worm Mother (WIS Exalt) → guaranteed portal straight into Crystal Cavern (2nd WIS Exalt). Bring Slow to neutralize speed spikes and wall pins!',
  },

  // 13. Crystal Cavern
  'crystal-cavern': {
    dungeonId: 'crystal-cavern',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Entity Directional Fractal / Star Arrow',
        detail:
          'Crystal Entity telegraphs a directional Fractal/Star Arrow pointing into one quadrant before detonating a massive insta-pop burst. Evacuate the arrow’s quadrant immediately before the pop!',
      },
      {
        title: 'Crystallised Scorpion Flashing Split Explosions',
        detail:
          'Crystallised Scorpions flash brightly right before erupting into dense radial split shots — back off instantly the moment the flash cue starts.',
      },
      {
        title: 'Crystallised Fish (Stun-Immune) & <50% Armored Rage',
        detail:
          'Crystallised Fish ignore Stun and rush relentlessly; below 50% HP, Entity gains Armored rage phases. Bring an Armor-Piercing weapon swap (or Armor Break) to shred the <50% Armored window.',
      },
    ],
    keyStatuses: [
      'Armor Break',
      'Pet Stasis',
      'Sicken',
      'Slowed',
      'Paralyze',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Armor-Piercing Weapon Swap (<50% Armored Rage)',
      'Armor Break Utility',
      'Slow Utility (Stun-Immune Fish)',
      'Long-Range Weapon (Star Arrow & Scorpions)',
      'HP Pots & Healing Ichors',
    ],
    bossOrderOrMechanic:
      'Chains directly after Crystal Worm Mother in Fungal Cavern (2nd WIS Exalt). Clear Crystal Prisoner → Crystal Entity: evacuate Star Arrow quadrants, respect Scorpion flashes & Stun-immune Fish, and swap to Armor-Piercing below 50% HP.',
  },

  // 14. Primordial Cavern
  'primordial-cavern': {
    dungeonId: 'primordial-cavern',
    threatLevel: 'Extreme',
    lethalWarnings: [
      {
        title: 'Mid-Phase Purple Pet Stasis Needle Shotguns (~50%→30% HP)',
        detail:
          'While Father is active between ~50% and 30% Mother HP, dense purple Pet Stasis needle shotguns saturate the arena. Push Ancient Worm Mother down to 30% HP quickly to end this brutal phase!',
      },
      {
        title: 'Dual Worm Father + Mother Opener',
        detail:
          'Both Ancient Worm Father and Mother engage simultaneously at the start — always track both worms’ turn arcs so you never get sandwiched between overlapping trains.',
      },
      {
        title: 'Aggressive Giga Crystals & <30% Child Finale (50% Healing Reduction)',
        detail:
          'Permanent 50% Healing Reduction pairs with lethal Giga Crystal packs and an intense <30% Child Finale bullet storm. Protect your HP pot reserve and never greed melee range.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Pet Stasis',
      'Sicken',
      'Armor Break',
      'Slowed',
      'Bleeding',
    ],
    consumablesAndSwapouts: [
      'Stacked HP Pots & Ichors (50% Healing Reduction)',
      'High-Burst DPS Weapon (Push 50%→30% Fast)',
      'Slow Utility (Dual Worm Control)',
      'Piercing Swap (Worm Trains & Giga Crystals)',
      'High-HP Survivability Ring',
    ],
    bossOrderOrMechanic:
      'Season 32 standalone Advanced Fungal dungeon (does NOT chain into Crystal Cavern). 4 linear paths: rush 3 Giga Crystals (35% each) → Ancient Worm Mother (WIS Exalt + 50% chance for a 2nd WIS Exalt!). Push Mother past 30% fast during purple Pet Stasis needles.',
    specialTable: [
      {
        label: 'Fast Path Clear',
        value: '4 linear paths — rush 3 Giga Crystals (35% each) to open Boss',
        accent: 'emerald',
      },
      {
        label: '~50% → 30% Danger Window',
        value: 'Purple Pet Stasis needle shotguns while Father is up — burst Mother to 30%!',
        accent: 'rose',
      },
      {
        label: 'Exalt Bonus',
        value: 'Guaranteed WIS Exalt + 50% chance for a 2nd bonus WIS Exalt',
        accent: 'purple',
      },
    ],
  },

  // 15. Ice Citadel
  'ice-citadel': {
    dungeonId: 'ice-citadel',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: '100% Frostbite True DoT (-5% SPD / 10% Stack)',
        detail:
          'Frostbite strips -5% SPD per 10% Frostbite and inflicts continuous true Damage-over-Time at 100%. Cycle past the pillar torches / braziers regularly to shed Frostbite before hitting 100%!',
      },
      {
        title: 'Bird / Inner Circle Phase',
        detail:
          'Frost birds can clip tight around arena pillars during inner-circle phases — keep rotating smoothly around the ring instead of camping motionless beside a brazier.',
      },
      {
        title: 'Ramming Charge & Tentacle Spins under Blizzard',
        detail:
          'Heavy blizzard snow lowers visibility while boss chains fast ramming charges and spinning tentacle volleys. Watch charge lines early and warm up between dashes.',
      },
    ],
    keyStatuses: [
      'Frostbite',
      'Slowed',
      'Pet Stasis',
      'Paralyze',
      'Armor Break',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Piercing Swap (Flail / Spellblade for Finale Waves)',
      'Speedy Swap (Offsets -5% SPD per 10% Frostbite)',
      'HP Pots & Healing Ichors',
      'Long-Range Weapon (Safe Pillar Orbiting)',
      'Holy Water',
    ],
    bossOrderOrMechanic:
      'Most approachable SPD Exaltation in 2026. Monitor Frostbite stacks and orbit past pillar torches/braziers without standing still during Bird phase; swap to a piercing weapon for finale waves.',
    specialTable: [
      {
        label: 'Frostbite Scaling',
        value: '-5% SPD per 10% Frostbite → continuous true DoT at 100%',
        accent: 'cyan',
      },
      {
        label: 'Warm-Up Rule',
        value: 'Pass pillar torches / braziers while moving — never park still on Birds',
        accent: 'amber',
      },
    ],
  },

  // 16. Neo Malogia
  'neo-malogia': {
    dungeonId: 'neo-malogia',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Limited Healing Attrition',
        detail:
          'Neo Wormholes enforce Limited Healing across the entire run — sloppy chip damage rapidly drains your sustain before the boss finale.',
      },
      {
        title: 'King Suesogian I Tight Green Core Tracking Spreads',
        detail:
          'Suesogian I fires tight, fast-tracking green core volleys that punish straight backpedaling. Cut sharply perpendicular to break shot tracking.',
      },
      {
        title: 'High-Burst Neo Finale',
        detail:
          'The finale ramps shot density and burst tempo simultaneously — hold clean max weapon range and push high DPS to lock in the timed VIT Exalt.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Bleeding',
      'Armor Break',
      'Weak',
      'Slowed',
    ],
    consumablesAndSwapouts: [
      'Max HP Pots & Healing Ichors',
      'High-DPS Burst Weapon (Timed VIT Exalt)',
      'Speedy Swap (Perpendicular Strafe)',
      'High-HP Survivability Ring',
      'Piercing Clear Swap',
    ],
    bossOrderOrMechanic:
      'Spawned by Commander Calbrik (66% Realm close, or 50% if bottom-half colored UFOs are cleared). Beat King Suesogian I inside the clear timer for a VIT Exaltation + Malogian Matrix drops.',
  },

  // 17. Neo Untaris
  'neo-untaris': {
    dungeonId: 'neo-untaris',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Tarul Expanded Piercing Projectile Hitboxes',
        detail:
          'Tarul fires oversized piercing shots with expanded hitboxes — DO NOT clump with teammates or a single volley shreds the entire stack at once.',
      },
      {
        title: 'Limited Healing Pressure',
        detail:
          'Restricted healing means grazing enlarged hitboxes puts you in lethal range immediately. Give every projectile wide clearance rather than threading razor margins.',
      },
      {
        title: 'Celestial Finale Sweeps',
        detail:
          'Dense sweeping celestial lanes compress safe movement in the finale — position early in open quadrants so you aren’t cornered against the wall.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Quiet',
      'Silenced',
      'Slowed',
      'Exposed',
    ],
    consumablesAndSwapouts: [
      'Long-Range Weapon (Extra Hitbox Margin)',
      'Max HP Pots & Healing Ichors',
      'High-DPS Set (Timed WIS Exalt)',
      'Speedy Swap Ring',
      'High-HP Defensive Armor',
    ],
    bossOrderOrMechanic:
      'Commander Calbrik portal (50%/66% rule). Spread away from teammates to avoid Tarul’s oversized piercing shots, survive the celestial finale, and beat the timer for a WIS Exaltation + Untarian Matrix drops.',
  },

  // 18. Neo Forax
  'neo-forax': {
    dungeonId: 'neo-forax',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Acidus Natural-Disaster Floor Hazards',
        detail:
          'Acidus blankets the room with sweeping natural-disaster floor hazards that rapidly melt anyone standing in pools while dodging streams. Always route two safe tiles ahead.',
      },
      {
        title: 'Heartbat Miniboss Ambush',
        detail:
          'The Heartbat miniboss hits hard and fast under Limited Healing — respect its lunging burst patterns instead of blindly rushing past to shave seconds.',
      },
      {
        title: 'Tight Clear Timer Under Limited Healing',
        detail:
          'Neo Forax pairs restricted sustain with a demanding clear timer — bring crisp DPS and keep clean floor positioning so you never waste time healing off avoidable acid ticks.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Sicken',
      'Armor Break',
      'Slowed',
      'Bleeding',
    ],
    consumablesAndSwapouts: [
      'High-DPS Rush Weapon (Tight Clear Timer)',
      'Speedy Swap (Floor Hazard Repositioning)',
      'Max HP Pots & Healing Ichors',
      'Piercing Clear Swap',
      'High-HP Ring',
    ],
    bossOrderOrMechanic:
      'Commander Calbrik portal (50%/66% rule). Clear the Heartbat miniboss cleanly, stay off Acidus’s natural-disaster floor hazards, and finish within the tight timer for a SPD Exaltation + Foraxian Matrix drops.',
  },

  // 19. Neo Katalund
  'neo-katalund': {
    dungeonId: 'neo-katalund',
    threatLevel: 'High',
    lethalWarnings: [
      {
        title: 'Heavy Bleeding (Shuts Off VIT Regen) + Limited Healing',
        detail:
          'Golden Sphinx Mk II applies heavy Bleeding that completely shuts off natural VIT regeneration on top of Neo’s Limited Healing — avoid chip hits and purify Bleed fast.',
      },
      {
        title: 'Mechanical Gas Layers',
        detail:
          'Layered toxic/mechanical gas zones shrink safe arena floor and punish lingering. Rotate proactively out of gas layers before boss waves trap you inside.',
      },
      {
        title: 'Helper-Summon Rings',
        detail:
          'Summoned helper rings create tight crossfire lanes — burst down helpers or weave cleanly around the ring before they pinch you into gas.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Bleeding',
      'Armor Break',
      'Paralyze',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Max HP Pots & Ichors (Bleed + Limited Heal)',
      'Piercing / Multi-Target Weapon (Helper Rings)',
      'Holy Water (Purify Heavy Bleed)',
      'High-DPS Burst Set (Timed DEX Exalt)',
      'High-HP / DEF Ring',
    ],
    bossOrderOrMechanic:
      'Commander Calbrik portal (50%/66% rule). Defeat Golden Sphinx Mk II within the clear timer while managing gas layers, heavy Bleeding, and helper-summon rings for a DEX Exaltation + Katalonian Matrix drops.',
  },

  // 20. Infernal Abyss of Demons
  'infernal-abyss-of-demons': {
    dungeonId: 'infernal-abyss-of-demons',
    threatLevel: 'Veteran',
    lethalWarnings: [
      {
        title: '50% Healing Reduction',
        detail:
          'All pet, tome, seal, and potion healing is halved inside Infernal Abyss — lava ticks and stray demon shots turn reckless rushing into quick deaths.',
      },
      {
        title: 'Elite Demon Room Swarms (+30–60% Damage)',
        detail:
          'Upgraded Abyss demon rooms hit 30–60% harder than standard Abyss. Pull room corners cleanly and melt packs with piercing weapons instead of diving straight into lava rooms.',
      },
      {
        title: 'Malphas Close-Range Shotguns, Spiral/Cross Walls & Armor Break',
        detail:
          'Archdemon Malphas punishes melee greed with point-blank shotguns, overlapping spiral/cross walls, and Armor Break. Respect White Demon spawns and back out cleanly when Armor Broken.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Armor Break',
      'Bleeding',
      'Slowed',
      'Weak',
    ],
    consumablesAndSwapouts: [
      'Piercing Weapon (Flail / Wand / Bow for Corner Pulls)',
      'High-DEF Armor (Mitigates Room Swarms)',
      'Extra HP Pots & Ichors (50% Healing)',
      'Holy Water (Clear Armor Break)',
      'Long-Range Swap (Malphas Cross Walls)',
    ],
    bossOrderOrMechanic:
      'Veteran Abyss (GVIT + GDEF + Awakened Demon Blade rolls). Pull every room carefully from corners under 50% Healing Reduction, clear Malphas’s White Demons, and respect spiral/cross walls + Armor Break.',
  },

  // 21. Heroic Undead Lair
  'heroic-undead-lair': {
    dungeonId: 'heroic-undead-lair',
    threatLevel: 'Veteran',
    lethalWarnings: [
      {
        title: '50% Healing Reduction',
        detail:
          'Halved healing turns hallway ghost swarms and slime rooms into lethal attrition — clear packs patiently instead of face-tanking through rooms.',
      },
      {
        title: 'Septavius Quiet + Confuse Combo',
        detail:
          'Septavius chains Quiet + Confuse, locking out ability heals while flipping your controls straight into his expanding ring bursts. Carry Holy Water for instant recovery!',
      },
      {
        title: 'Upgraded Ghost Ring Waves & Deadlier Catacomb Traps',
        detail:
          'Heroic expanding ghost waves hit significantly harder and denser, and upgraded catacomb traps (spikes/mummies/slimes) insta-pop rushers who sit on stacked bursts.',
      },
    ],
    keyStatuses: [
      '50% Healing Reduction',
      'Quiet',
      'Confused',
      'Armor Break',
      'Paralyze',
      'Bleeding',
    ],
    consumablesAndSwapouts: [
      'Holy Water (Essential for Quiet + Confuse!)',
      'Extra HP Pots & Ichors (50% Healing)',
      'Piercing / AoE Weapon (Catacomb Swarms)',
      'Long-Range Swap (Septavius Ghost Rings)',
      'High-HP Ring',
    ],
    bossOrderOrMechanic:
      'Veteran UDL (GWIS + Red Dust + elevated-rarity Doom Bow rolls). Respect catacomb traps under 50% Healing Reduction and keep Holy Water hot-keyed for Septavius’s Quiet + Confuse combos.',
  },

  // 22. Tomb of the Ancients
  'tomb-of-the-ancients': {
    dungeonId: 'tomb-of-the-ancients',
    threatLevel: 'Veteran',
    lethalWarnings: [
      {
        title: 'Nut Rage (Paralyze + Debuff Crescents)',
        detail:
          'Enraged Nut sprints erratically spraying Paralyze and heavy debuff crescents — getting paralyzed anywhere near Nut or Geb is an instant death sentence. Keep wide range!',
      },
      {
        title: 'Bes Stun + Boomerang Shotgun',
        detail:
          'Bes throws returning boomerang shotguns alongside Stun armor-breaking bursts. Never backpedal straight through the return path of his boomerangs or tank close while Stunned.',
      },
      {
        title: 'Geb Piercing Streams & Quicksand (-75% SPD)',
        detail:
          'Geb fires fast piercing streams while Quicksand slashes your movement by -75% SPD. Stay on solid stone outer lanes and never fight an enraged boss while slowed in sand.',
      },
    ],
    keyStatuses: [
      'Paralyze',
      'Stun',
      'Armor Break',
      'Confused',
      'Weak',
      'Slowed (-75% Quicksand)',
    ],
    consumablesAndSwapouts: [
      'Non-Piercing Weapon (Clean Tomb Discipline!)',
      'Holy Water (Paralyze / Confuse / Stun)',
      'HP Pots & Healing Ichors',
      'Speedy Swap (Counter Quicksand & Rage)',
      'Long-Range Weapon (Nut & Geb Rage)',
    ],
    bossOrderOrMechanic:
      'Clean Tomb: Bes → Nut → Geb — bring a NON-piercing weapon and STOP shooting whenever Nut hugs Geb so you don’t awaken Geb early! In Dirty public FFA runs, stay off Quicksand (-75% SPD) and kite wide on the outer stone ring.',
    specialTable: [
      {
        label: 'Clean Order',
        value: 'Bes → Nut → Geb · Use non-piercing weapon & stop when Nut hugs Geb',
        accent: 'emerald',
      },
      {
        label: 'Dirty Public FFA',
        value: 'Avoid Quicksand (-75% SPD), orbit outer stone ring, watch Nut/Geb rages',
        accent: 'rose',
      },
    ],
  },

  // 23. Lair of Draconis
  'lair-of-draconis': {
    dungeonId: 'lair-of-draconis',
    threatLevel: 'Veteran',
    lethalWarnings: [
      {
        title: 'Feargus (Black) Armor-Break & Darkness Clones',
        detail:
          'Black Dragon Feargus floods the arena with Armor Break volleys and Darkness clones that become brutal if scaled up. Always clear Black FIRST while scaling is lowest!',
      },
      {
        title: 'Pyyr (Red) Lava Pools & Limoz (Green) Sick/Poison Zones',
        detail:
          'Pyyr turns arena tiles into burning Lava Pools with heavy fire shotguns, while Limoz drops Sicken/Poison zones alongside swarming adds. Track safe tiles before pushing DPS.',
      },
      {
        title: 'Ivory Wyvern Rotating Statues & Pet Stasis Dragon Orbs',
        detail:
          'Ivory Wyvern activates rotating element statues and fires Pet Stasis Dragon Orbs alongside dense sweeping shots — respect Pet Stasis downtime and weave smoothly between statue lanes.',
      },
    ],
    keyStatuses: [
      'Armor Break',
      'Pet Stasis',
      'Sicken',
      'Darkness',
      'Bleeding',
      'Slowed',
    ],
    consumablesAndSwapouts: [
      'HP Pots & Healing Ichors',
      'Holy Water (Armor Break / Darkness)',
      'Long-Range Weapon (Lava & Statue Lanes)',
      'Piercing Swap (Green Adds & Clones)',
      'High-DEF / HP Swap Ring',
    ],
    bossOrderOrMechanic:
      'Standard order: Black (Feargus) → Red (Pyyr) → Green (Limoz) → Blue (Nikao) → Ivory Wyvern. Each dragon killed scales up the remaining dragons AND raises their loot drop rates — always knock out Black first and save easier dragons for boosted loot!',
    specialTable: [
      {
        label: '1. Black · Feargus',
        value: 'Clear FIRST — Armor Break & Darkness clones before scaling kicks in',
        accent: 'purple',
      },
      {
        label: '2. Red · Pyyr',
        value: 'Lava floor pools + fire shotguns — watch tiles & kite wide',
        accent: 'rose',
      },
      {
        label: '3. Green · Limoz',
        value: 'Sicken / Poison floor zones + minion swarms — clear adds cleanly',
        accent: 'emerald',
      },
      {
        label: '4. Blue · Nikao',
        value: 'Fast sweeping patterns — safest late-scaled dragon for boosted loot',
        accent: 'cyan',
      },
      {
        label: '5. Ivory Wyvern',
        value: 'Rotating statues + Pet Stasis Dragon Orbs · LIFE & Celestial drops',
        accent: 'amber',
      },
    ],
  },
};

export function getDungeonSurvival(
  dungeonId: string,
): DungeonSurvivalGuide | undefined {
  return DUNGEON_SURVIVAL_BY_ID[dungeonId];
}
