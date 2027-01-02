// Auto-generated verified Dec 2026 RotMG Exalt in-game item tooltips & stats

export interface ItemStatLine {
  stat: string;
  value: number;
  text: string;
}

export interface ItemShotProfile {
  damage: string;
  shots: number;
  rofPct: number;
  range: number;
  armorPiercing: boolean;
}

export interface ItemTooltipData {
  name: string;
  tier: string;
  subtype: string;
  gearTypeSummary: string;
  description: string;
  shots?: ItemShotProfile[];
  mpCost?: number;
  cooldown?: number;
  stats: ItemStatLine[];
  specials: string[];
  tags: string[];
  awakened?: string;
  setName?: string;
  feedPower?: number;
  forgefire?: number;
}

export const ITEM_TOOLTIPS: Record<string, ItemTooltipData> = {
  "abomination's wrath": {
    "name": "Abomination's Wrath",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Although destroyed, the beast's brute strength remains deeply embedded in this odd wand. Its rage possesses you, and lends you its force.",
    "shots": [
      {
        "damage": "300–335",
        "shots": 1,
        "rofPct": 55,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "5% Chance on Shoot to restore 30 MP",
      "100% Chance on Shoot while dazed to restore 30 MP"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "abyssal insignia": {
    "name": "Abyssal Insignia",
    "tier": "ST",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A mystifying sigil from an otherwordly domain. The power sealed within causes it to faintly pull at its surroundings, attempting to draw them into the void.",
    "mpCost": 140,
    "cooldown": 5,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Summon a void rift for 5 seconds",
      "Rift effect: Curses enemies and deals 150-200 damage within 4.5 sqrs every 0.4 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "accursed memory": {
    "name": "Accursed Memory",
    "tier": "ST",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "The death throes of a powerful demigod remain sealed within the crystalline exterior, but are briefly unleashed as the soul desperately attempts to cling onto life, pulling onto the life force of nearby souls only to strengthen its prison further.",
    "mpCost": 150,
    "stats": [],
    "specials": [
      "Ether Purge: Deal 1000 damage to enemies within 5 tiles.",
      "Soul Drain: Heal 75 hit points for each enemy hit.",
      "3+ Hits: Gain Armored for 6 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "acidic armor": {
    "name": "Acidic Armor",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A specially coated armor designed with the intent of nullifying illnesses. It is most beneficial when used in tandem with equipment of similar attributes.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "acidic slasher": {
    "name": "Acidic Slasher",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Steeped in the acid rainwater of Forax, the chemical coating has transformed this already mighty blade into a heavy-hitting weapon of war. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "350–400",
        "shots": 1,
        "rofPct": 60,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Alien Gear"
    ],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Acid Guardian",
    "feedPower": 750
  },
  "adamantine helm": {
    "name": "Adamantine Helm",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "A masterpiece of craftsmanship, this full helm was forged in the fires of the volcanic abyss infusing its metal with a regenerative ability.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "On Use: +20 VIT for 5s"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "adventurer's scarf": {
    "name": "Adventurer's Scarf",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A faithful and comfortable scarf that has witnessed countless journeys. Imbued with a protective enchantment, it allows its wearer to gracefully weave through perilous situations.",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Trusty Companion: On ability use, heal 75HP.",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "aegis armor": {
    "name": "Aegis Armor",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Onyx armor forged for use by Oryx's famed champions, giving them a sample of Oryx's furious strength. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 21,
        "text": "+21 DEF"
      }
    ],
    "specials": [
      "Mad God's Rage: Gain 5 attack and dexterity for 3 seconds when hit under 80% HP."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750,
    "forgefire": 100
  },
  "akuma's tear": {
    "name": "Akuma's Tear",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The first and last teardrop of the ominous fiery demon.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "amaterasu": {
    "name": "Amaterasu",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "A sacred blade forged by the ancient worshippers of the sun god. Though now corrupted under Oryx's rule, its unique craftsmanship still showcases its ability to focus a strike upon a single point.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Flawless Technique: 20% chance to not consume mana.",
      "Damage per shot: 325 base, +4 per WIS over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "amber encrusted helmet": {
    "name": "Amber Encrusted Helmet",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "Decorated with ancient amber, this helmet's idle solitude over many years have caused its abilities to dwindle.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 350,
    "forgefire": 60
  },
  "amulet of dispersion": {
    "name": "Amulet of Dispersion",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A historical amulet that has been passed down for generations. Although once cursed in the past, it still holds a hint of its ancient power.",
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      },
      {
        "stat": "SPD",
        "value": 2,
        "text": "+2 SPD"
      },
      {
        "stat": "DEX",
        "value": 2,
        "text": "+2 DEX"
      },
      {
        "stat": "VIT",
        "value": 2,
        "text": "+2 VIT"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [
      "Forgotten Power: On taking damage when below 20% HP, gain 120 HP.",
      "Cooldown: 1800 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "forgefire": 500
  },
  "amulet of drakefyre": {
    "name": "Amulet of Drakefyre",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Given to the initiates who survive the first challenge.",
    "stats": [
      {
        "stat": "HP",
        "value": 115,
        "text": "+115 HP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "amulet of restoration": {
    "name": "Amulet of Restoration",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A nearly restored version of a once historical amulet, with the previous gem resocketed into a new metallic frame. It seems to have regained more of its ancient power.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "VIT",
        "value": 3,
        "text": "+3 VIT"
      },
      {
        "stat": "WIS",
        "value": 3,
        "text": "+3 WIS"
      }
    ],
    "specials": [
      "Soul Concentration: On taking damage when below 20% HP gain Invulnerable for 2 seconds and heal 120 HP",
      "Last Stand: On shooting below 20% HP gain Healing, Berserk and Armored for 4 seconds",
      "Soul Concentration Cooldown: 1800 seconds",
      "Last Stand Cooldown: 30 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 500
  },
  "ancient stone sword": {
    "name": "Ancient Stone Sword",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A slow but powerful sword that is a relic of a long forgotten age.",
    "shots": [
      {
        "damage": "350–400",
        "shots": 1,
        "rofPct": 60,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Stone Guardian",
    "feedPower": 800,
    "forgefire": 700
  },
  "angel's fanfare": {
    "name": "Angel's Fanfare",
    "tier": "ST",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A resplendent trumpet used to signify the coming of the end times, prophesied to sound their most glorious note at the opening of the seventh seal.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "Harp: Increases your attack by 8 for 4 secs",
      "Wings: Increases your defense by 12 for 4 secs",
      "Halo: Within 4 sqrs Healing for 4 seconds",
      "Party Effect: Within 4 sqrs Inspired for 4 seconds."
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "anointed robe": {
    "name": "Anointed Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Knowing they are to serve a more aggressive purpose on the front lines, Oryx's chosen messengers utilize a plated robe, complete with a crimson cape.",
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "apiary armor": {
    "name": "Apiary Armor",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Lightweight, yet protective armor taken from the shed exoskeleton of a warrior bee.",
    "stats": [
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEF",
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "aquamarine amulet": {
    "name": "Aquamarine Amulet",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Though his magic was strong, my resolve was stronger. The spirit dissipated and all that remained was the treasure within.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "armor of nil": {
    "name": "Armor of Nil",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "This armor does not deflect projectiles like most materials known to man. It absorbs and engulfs them, sending them to a new plane of reality.",
    "stats": [
      {
        "stat": "DEF",
        "value": 30,
        "text": "+30 DEF"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      }
    ],
    "specials": [
      "Planar Absorption: When hit reduce incoming damage taken by 15% for 5 seconds.",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "atavistic soul sabre": {
    "name": "Atavistic Soul Sabre",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "An unbearably heavy sword said to harness the soul of a Kogboldian master craftsman.",
    "shots": [
      {
        "damage": "420–475",
        "shots": 1,
        "rofPct": 60,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1400,
    "forgefire": 500
  },
  "avarice": {
    "name": "Avarice",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The pride of Treasurer Gemsbok, this gilded knife has backstabbed countless traders in shady dealings.",
    "shots": [
      {
        "damage": "190–215",
        "shots": 1,
        "rofPct": 105,
        "range": 5.99,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "battalion banner": {
    "name": "Battalion Banner",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The battle standard of Beisa's forces, a sign of triumph for Oryx and calamity for those he faces.",
    "stats": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "On Ability Use: Summons a banner which deals 400-600 damage each second within 6 tiles and grants Damaging to players within 3 tiles.",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "beehemoth quiver": {
    "name": "Beehemoth Quiver",
    "tier": "UT",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "A quiver crafted from the remains of a yellow Beehemoth, filled with razor-sharp arrows fashioned from Killer Bee stingers.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Damage per shot: 360 base, +13 per DEX over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "bergenia bow": {
    "name": "Bergenia Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Decorated with the finest flora of the realm's toughest forests, this bow uses the sharp cymes of plant life as arrows against would-be vandalizers.",
    "shots": [
      {
        "damage": "160–195",
        "shots": 1,
        "rofPct": 100,
        "range": 8,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ]
  },
  "berserker's breastplate": {
    "name": "Berserker's Breastplate",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "This armor is donned by the Brutes of the Abyss, focusing narrowly on pure offensive power with little regard to the wellbeing of its wearer.",
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      }
    ],
    "specials": [
      "On Shoot Below 90% HP: Gain 3 ATT for 5 seconds, this bonus increases to 6 under 70% HP and 9 under 50% HP."
    ],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Infernal Anger",
    "forgefire": 500
  },
  "blacklight artifice": {
    "name": "Blacklight Artifice",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "An alluring entanglement forged with razor-like black iron. Oryx's most adept hunters use this device to severely wound their prey before executing them.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Trap: 1000 damage within 3.25 squares. Lasts 8 seconds.",
      "Trap: Increases damage by 20 per SPD over 36. Reduces radius by 0.25 every 10 SPD over 36.",
      "Deploys on yourself.",
      "Lasting Damage: Attacks enemies within 6 range dealing 225 damage every 0.4 seconds until the trap is triggered or expires."
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "blade of fates": {
    "name": "Blade of Fates",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "Her blade of choice was cursed to be unfit to harm the likes of gods. Through accursed soul binding, she found a means to adapt this curse into a terrifying weapon.",
    "shots": [
      {
        "damage": "350–500",
        "shots": 1,
        "rofPct": 12,
        "range": 19.8,
        "armorPiercing": false
      },
      {
        "damage": "180–245",
        "shots": 1,
        "rofPct": 72,
        "range": 18.6,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": -8,
        "text": "-8% SPD → SPD"
      }
    ],
    "specials": [
      "SPD, from total SPD: -0.08 per SPD"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "blade of the assailant": {
    "name": "Blade of the Assailant",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "Though Oryx is only known to deploy his assassin units in times of personal need, the deliberately cruel craftsmanship of their katanas is no less remarkable. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "130–180",
        "shots": 1,
        "rofPct": 125,
        "range": 5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "blast proof robes": {
    "name": "Blast Proof Robes",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "You are not a true Pyrotechnician until you can prove your robes can withstand several exploding experiments.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 2,
        "text": "+2 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "bloodbath blade": {
    "name": "Bloodbath Blade",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A malevolent katana infested with parasitic organisms. The ravenous symbiotes instills in its user a thirst for blood, which grows as it drinks from the life force of its wielder and their foes alike.",
    "shots": [
      {
        "damage": "155–175",
        "shots": 1,
        "rofPct": 140,
        "range": 9.8,
        "armorPiercing": false
      },
      {
        "damage": "60–80",
        "shots": 3,
        "rofPct": 25,
        "range": 3.75,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": -15,
        "text": "-15 VIT"
      }
    ],
    "specials": [
      "On Shoot: Sick on self when in combat. Gain an ATK boost the lower your HP is."
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "bloodletting leeches": {
    "name": "Bloodletting Leeches",
    "tier": "ST",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "A leech a day keeps the plague at bay.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Summons a leech that drains enemy health",
      "Leeches explodes with an AOE Heal",
      "Switch abilities to immediately detonate Leeches"
    ],
    "tags": [
      "Form: Leeching",
      "Tradeable"
    ],
    "forgefire": 900
  },
  "bloodshed ring": {
    "name": "Bloodshed Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A seemingly shattered ring that keeps itself together with an unknown magnetic force. It only stays together on the finger of a true killer.",
    "stats": [
      {
        "stat": "HP",
        "value": 110,
        "text": "+110 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "bloodstone ring": {
    "name": "Bloodstone Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "It is believed that Oryx siphons a drop of blood from each hero he slays for use in this intimidating crimson ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "bone dagger": {
    "name": "Bone Dagger",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A dagger made of razor-sharp bone.",
    "shots": [
      {
        "damage": "95–170",
        "shots": 1,
        "rofPct": 110,
        "range": 5.03,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Bone Claws",
    "feedPower": 300,
    "forgefire": 500
  },
  "book of geb": {
    "name": "Book of Geb",
    "tier": "ST",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "Within, the priests of the past have catalogued the story and knowledge of Geb.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [
      "Heal: 130 base, +0.935 per WIS over 75",
      "Healing amount: 65 base, +0.4675 per WIS over 75",
      "Radius: 7 base, +0.05 per WIS over 75",
      "Damage: 560 base, +6.8 per WIS over 75",
      "Speedy seconds: 6 base, +0.075 per WIS over 80"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ]
  },
  "bottled medusozoan": {
    "name": "Bottled Medusozoan",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "A youthful jellyfish taken from the reefs of the ocean realms, residing within a coralglass jar.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Effect: Tosses a friendly cnidarian",
      "Poison: 2500 damage over 3 seconds within 3.5-4.5 squares",
      "1.5 seconds to throw"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "boundless vessel": {
    "name": "Boundless Vessel",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Empowering the mystic gem embedded in this armor caused it to violently disintegrate its former shell. Fitted into a new plating, it now massively increases its wielder's capacity for magical energy.",
    "stats": [
      {
        "stat": "MP",
        "value": 300,
        "text": "+300 MP"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "specials": [
      "Soul Flare: On taking more than 40 damage gain Energized for 3 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 500
  },
  "bounty hunter's dagger": {
    "name": "Bounty Hunter's Dagger",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The Mad God knows the value of cloak and dagger operations, despite his personal inclination toward more overt tactics. Oryx's minions consider it a great honor to be gifted this dagger. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "75–135",
        "shots": 3,
        "rofPct": 65,
        "range": 5.32,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "bow of covert havens": {
    "name": "Bow of Covert Havens",
    "tier": "T12",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A diamondwire bow used by guardians of the unseen ethereal shrines.",
    "shots": [
      {
        "damage": "125–135",
        "shots": 1,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "25–35",
        "shots": 2,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing"
    ],
    "feedPower": 450
  },
  "bow of the void": {
    "name": "Bow of the Void",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Every shot that hits a target frees the soul of a forgotten hero. Every shot that misses is trapped for eternity.",
    "shots": [
      {
        "damage": "180–255",
        "shots": 1,
        "rofPct": 105,
        "range": 6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "brain cube": {
    "name": "Brain Cube",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "The oldest forms of automatic computing built by the Kogbolds were a far cry from the self improving artificial intelligence of the modern Core designs. Though its computation capabilities are lost to time, the matrix remains conveniently effective at distributing powerful surges of energy.",
    "mpCost": 135,
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "On Use: Produces 4 explosions at the aim point.",
      "Subsequent bursts deal decreasing damage over a wider area.",
      "Summon damage per shot: 340 base, +10 per DEX over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "brain of the golem": {
    "name": "Brain of the Golem",
    "tier": "ST",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A fragment of a brain from a lesser golem. Its strength indicates it came from a Golem of Anger.",
    "mpCost": 65,
    "stats": [],
    "specials": [
      "Explosion: Dazed for 2 seconds within 1.75 sqrs"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "breastplate of new life": {
    "name": "Breastplate of New Life",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "A fine sheet of marble charged with the same energy that powers the Marble Colossus. What it lacks in physical durability, it makes up for with a life-breathing aura.",
    "stats": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "brutal buckler": {
    "name": "Brutal Buckler",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "In contrast to Oryx's personal equipment, this lightweight shield is too small to stagger an opponent. It is instead covered in jagged metal to shred targets.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "specials": [
      "Full Strength: Shoots additional radial projectiles with a longer range when used above 80% HP.",
      "Damage per shot: 400 base, +3 per VIT over 55",
      "Damage per shot: 275 base, +3 per VIT over 55"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "bubblegum bucket": {
    "name": "Bubblegum Bucket",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "No one would dare question your dominance of the Hunting Grounds while wearing the remains of a decapitated gumball machine.",
    "mpCost": 85,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 10,
        "text": "+10 SPD"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 500
  },
  "buster katana": {
    "name": "Buster Katana",
    "tier": "T7",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A mighty weapon wielded by a hero from long ago.",
    "shots": [
      {
        "damage": "100–135",
        "shots": 1,
        "rofPct": 100,
        "range": 4.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "feedPower": 53
  },
  "cackling straitjacket": {
    "name": "Cackling Straitjacket",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A tightly-woven garment used to restrain the mentally insane in the Penitentiary's torture branch. The echoed laughs of its past users can be faintly heard while wearing it, and intensify as its wearer takes damage.",
    "stats": [
      {
        "stat": "ATT",
        "value": 20,
        "text": "+20 ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      },
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      }
    ],
    "specials": [
      "Generalized Insanity: On shoot, 1% chance to be inflicted with any of the following effects for 3s",
      "Generalized Insanity Effects",
      "+30 HP or MP",
      "+3 ATT,DEF,DEX,VIT,WIS",
      "Healing or Hexed on self"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "candy-coated armor": {
    "name": "Candy-Coated Armor",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Reinforced with magical hard candy from the candy forest. Sticky but strong.",
    "stats": [
      {
        "stat": "DEF",
        "value": 30,
        "text": "+30 DEF"
      },
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 1000,
    "forgefire": 500
  },
  "cave dweller trap": {
    "name": "Cave Dweller Trap",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A ceremonial trap used by the elite members of the Mushroom Tribes to ensnare those who trespass their sacred sanctum.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      }
    ],
    "specials": [
      "Trap: Spawn a Crystal Sentry for 5 seconds",
      "Crystal Sentry: Deals 450 damage to the closest target within 8 sqrs every 0.8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "celebrant flail": {
    "name": "Celebrant Flail",
    "tier": "T12",
    "subtype": "Flail",
    "gearTypeSummary": "Piercing boomerang melee chain subtype with extended clearing reach.",
    "description": "Granted only to heroes who have returned from missions of world saving renown. Those who receive it are cemented in legend.",
    "shots": [
      {
        "damage": "325–385",
        "shots": 1,
        "rofPct": 50,
        "range": 7.5,
        "armorPiercing": false
      },
      {
        "damage": "60–80",
        "shots": 2,
        "rofPct": 50,
        "range": 5.63,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Tradeable"
    ],
    "feedPower": 450
  },
  "celestial recurve": {
    "name": "Celestial Recurve",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A wondrous bow of heavenly origin, harnessing Daevic magic to bend and concentrate light into tangible projectiles. At the point where these beams intersect, a dazzling burst of celestial brilliance radiates.",
    "shots": [
      {
        "damage": "30–45",
        "shots": 4,
        "rofPct": 110,
        "range": 0.64,
        "armorPiercing": true
      },
      {
        "damage": "40–65",
        "shots": 2,
        "rofPct": 110,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "centaur's shielding": {
    "name": "Centaur's Shielding",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Specially weighted plates layered inside this armor channel greater force into every motion of the body for destructive blows.",
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [
      "On Shoot: Increases attack by 12 for 4.5 seconds if the user has the Healing status effect",
      "Cooldown: 6 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "ceremonial merlot": {
    "name": "Ceremonial Merlot",
    "tier": "ST",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "Those who wish to be hallowed among Oryx's legion are required to drink the wretched concoction within this chalice, a mix between the Mad God's poorly kept wine and his own sentient bile.",
    "mpCost": 130,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": -5,
        "text": "-5 DEF"
      }
    ],
    "specials": [
      "Sommelier's Gamble: 1% chance to become Drunk for 2 seconds after taking at least 50 damage.",
      "Heal: 120 base, +0.88 per WIS over 70",
      "Healing amount: 60 base, +0.44 per WIS over 70",
      "Radius: 6.8 base, +0.05 per WIS over 70"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "chain dagger": {
    "name": "Chain Dagger",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "Of all the tools found on Kogbold excavation bots, none is more versatile than the KI225 Chain Cutter. Useful for cutting through unwanted obstructions ranging anything from stone to flesh.",
    "shots": [
      {
        "damage": "110–130",
        "shots": 1,
        "rofPct": 80,
        "range": 5.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Rev Up: Gain +1 Dexterity while shooting, to a maximum of +10."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "champion's bastion": {
    "name": "Champion's Bastion",
    "tier": "ST",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "This almighty shield was specially designed to protect its owner from a bombardment of attacks in all directions. Although feared today, it once stood as a reminder of Oryx's glory in an era long forgotten.",
    "mpCost": 75,
    "stats": [],
    "specials": [
      "Damage per shot: 420 base, +8 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "chaotic scripture": {
    "name": "Chaotic Scripture",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "The sacred writings of Leucoryx and his disciples, compiled as a tribute to Oryx to lend false credence to the teachings of his twisted followers.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [
      "Heal: 90 base, +0.715 per ATT over 60",
      "Damage: 2500 base, +14.25 per ATT over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "chief's war horn": {
    "name": "Chief's War Horn",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "Chief Beisa personally made this decorated horn to produce a deep, booming sound, rallying troops and sending signals to coordinate unrelenting assaults.",
    "mpCost": 120,
    "cooldown": 5,
    "stats": [
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Deafening Blast: Apply Slowed for 4 seconds to enemies within 4 squares",
      "Blast Cooldown: 10 seconds",
      "On Use: Place down a banner for 5 seconds that applies Berserk to allies within 4 squares.",
      "Party Effect: Within 5 sqrs Inspired for 5 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 100
  },
  "chrysalis of eternity": {
    "name": "Chrysalis of Eternity",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "As the nameless monarch sat malcontent upon the throne, his ambitions and impiety became one, and with this came enlightenment. A legacy reduced to less than legend, utterly erased from the nescient minds of the land, with its only epitaph being the sorry remnant of his majesty's dearest. After all, what good are kings in a realm of gods?",
    "stats": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "chrysanthemum corsage": {
    "name": "Chrysanthemum Corsage",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Expertly carved from ancient trees and fitted together with their sap, this ring's flowers have absorbed magical energy over many years, storing it within its fruit.",
    "stats": [
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "cloak of bloody surprises": {
    "name": "Cloak of Bloody Surprises",
    "tier": "UT",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "Many Rogues have tried to use this to escape their asylum. All have failed.",
    "mpCost": 95,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Defense ignored, %: 35 base, +2 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "cloak of cubic enigma": {
    "name": "Cloak of Cubic Enigma",
    "tier": "UT",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "A bulky cloak ill-suited for stealth, but can provide the wearer with great offensive capabilities.",
    "mpCost": 100,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Shadow Burst: Leaves bursts of damage in your wake.",
      "Damage: 600",
      "Range: 4.5 tiles",
      "Burst Cooldown: 0.4 seconds",
      "After exiting sneak: Fire 2 additional projectiles dealing damage equal to your Lethal Strike damage for 2.4 seconds."
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "cloak of nightmares": {
    "name": "Cloak of Nightmares",
    "tier": "T7",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "A moonwoven cloak worn by slayer cults who spill the blood of emperors in their abhorrent mission to create a new order.",
    "mpCost": 100,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "After exiting sneak: Fire 2 additional projectiles dealing damage equal to your Lethal Strike damage for 2.4 seconds.",
      "Lethal Strike damage: 80 base, +3 per WIS over 34",
      "Defense ignored, %: 55 base, +0.5 per WIS over 34"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "cloak of refraction": {
    "name": "Cloak of Refraction",
    "tier": "UT",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "This heavy cloak cleverly conceals its user not by magic, but by channeling the light around them as camouflage. Tampering with this light briefly projects a false mirror image of oneself.",
    "mpCost": 90,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "SPD",
        "value": 10,
        "text": "+10 SPD"
      }
    ],
    "specials": [
      "Summon: 3 Mirror Images, the outer two orbit the center and fire shots inwards and outwards",
      "After exiting sneak: Fire 2 additional projectiles dealing damage equal to your Lethal Strike damage for 2.4 seconds.",
      "Lethal Strike damage: 40 base, +1 per WIS over 34",
      "Defense ignored, %: 30 base, +1 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "cloak of the darkened sun": {
    "name": "Cloak of the Darkened Sun",
    "tier": "UT",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "A firm cloak worn by Oryx's stealth agents to assist in quiet takedowns. It doubles as protection for any compromised situation.",
    "mpCost": 90,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "After exiting sneak: Fire 2 additional bleeding projectiles dealing damage equal to your Lethal Strike damage for 2.4 seconds.",
      "Strike Precautions: +100 Max HP for 4.5 seconds when used above 550 HP",
      "Stealth Guard: Restore 20 HP when hit while invisible above 550 HP",
      "Emergency Ration: Restore 80 HP when hit while invisible below 550 HP",
      "Cooldown: 4 seconds"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "cloak of the planewalker": {
    "name": "Cloak of the Planewalker",
    "tier": "UT",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "An enchanted cloak crafted by an ancient guild of timeshifter thieves.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "SPD",
        "value": 15,
        "text": "+15 SPD"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 750,
    "forgefire": 500
  },
  "clockwork repeater": {
    "name": "Clockwork Repeater",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A bow of unbelievable weight. It requires multiple Kogbold Workers to fire a single arrow.",
    "shots": [
      {
        "damage": "625–700",
        "shots": 1,
        "rofPct": 33,
        "range": 7.04,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1400,
    "forgefire": 500
  },
  "cnidaria rod": {
    "name": "Cnidaria Rod",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "An intricate scepter of unfathomable power containing the electric fluids of a jellyfish behemoth.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      },
      {
        "stat": "DEX",
        "value": 2,
        "text": "+2 DEX"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [
      "Lightning damage: 120 base, +10 per WIS over 50",
      "Lightning targets: 4 base, +0.2 per WIS over 50",
      "Shock damage: 50 base, +2 per WIS over 50",
      "Shock targets: 4 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "cold front": {
    "name": "Cold Front",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Her success in creating an unbreakable bow came at a terrible cost.",
    "shots": [
      {
        "damage": "80–90",
        "shots": 1,
        "rofPct": 30,
        "range": 8,
        "armorPiercing": false
      },
      {
        "damage": "80–90",
        "shots": 1,
        "rofPct": 50,
        "range": 8,
        "armorPiercing": false
      },
      {
        "damage": "80–90",
        "shots": 1,
        "rofPct": 90,
        "range": 8,
        "armorPiercing": false
      },
      {
        "damage": "80–90",
        "shots": 1,
        "rofPct": 60,
        "range": 8,
        "armorPiercing": false
      },
      {
        "damage": "80–90",
        "shots": 1,
        "rofPct": 20,
        "range": 8,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      }
    ],
    "specials": [
      "On Enemy Hit: 5% to boost dexterity by 2 for 6 seconds."
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "collector's monocle": {
    "name": "Collector's Monocle",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Treasurer Gemsbok had this monocle custom made to enhance his perception in stealth strikes.",
    "stats": [
      {
        "stat": "HP",
        "value": 140,
        "text": "+140 HP"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [
      "On Shoot: Boosts Dexterity by 12 for 5 seconds after the user shoots while Invisible.",
      "Cooldown: 1 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "colossus shield": {
    "name": "Colossus Shield",
    "tier": "T6",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "A superior shield forged in deep armories for the construct armies of the underworld.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      }
    ],
    "specials": [
      "Damage per shot: 330 base, +4.38 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling"
    ],
    "feedPower": 380
  },
  "comet of calamity": {
    "name": "Comet of Calamity",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "An irregular fragment of a fiery comet that once passed over Malogia. Intergalactic legends know it as the herald of the great alien lord Nizos. Sprite Credits: Trensient",
    "shots": [
      {
        "damage": "200–235",
        "shots": 2,
        "rofPct": 33,
        "range": 9,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Alien Gear"
    ],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 750
  },
  "command cornea": {
    "name": "Command Cornea",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "The incredibly thick cornea taken from the eye of Overseer Oculon. It bears an immense hunger for magical energy, and will devour its user's entire mana pool in the blink of an eye.",
    "mpCost": 200,
    "cooldown": 1,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume 25 Hex: Unleash an additional burst of poison on the enemy dealing 500 damage plus 1 for every mana over 300 within 3 squares. Increased by 150 damage and 1 tile radius every 25 stacks.",
      "Damage per hex stack: 5 base, +0.05 per MP over 300",
      "Radius: 5 base, +0.005 per MP over 300",
      "Poison damage: 1500 base, +5 per MP over 300",
      "Impact damage: 1000 base, +1.5 per MP over 300"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "conducting wand": {
    "name": "Conducting Wand",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "This wand is powerful at conducting magical energy into a devastating blast.",
    "shots": [
      {
        "damage": "100–175",
        "shots": 1,
        "rofPct": 125,
        "range": 8.01,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "High Voltage",
    "feedPower": 800,
    "forgefire": 500
  },
  "coral silk armor": {
    "name": "Coral Silk Armor",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Mermaid-made armor woven from unbreakable coral threads.",
    "stats": [
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 700,
    "forgefire": 500
  },
  "coral venom trap": {
    "name": "Coral Venom Trap",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A trap imbued with deadly venom from the coral of the Ocean Trench.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Trap damage: 425 base, +5 per SPD over 50",
      "Trap radius: 4 base, +0.0625 per SPD over 50",
      "Paralyzed seconds: 3 base, +0.1 per SPD over 50",
      "Bomb damage: 600 base, +13 per SPD over 50",
      "Bomb radius: 4 base, +0.03125 per SPD over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "corruption cutter": {
    "name": "Corruption Cutter",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A fragment of Lord Ruthven's curse manifest itself into this pulsating dagger. Its formless state allows it to cut in ways no other weapon could.",
    "shots": [
      {
        "damage": "85–100",
        "shots": 2,
        "rofPct": 120,
        "range": 5.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Corrupting Scourge",
    "feedPower": 850,
    "forgefire": 500
  },
  "crystal bone ring": {
    "name": "Crystal Bone Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ring made from a splinter of crystallized sacrificial bone.",
    "stats": [
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "On Shoot: 10% chance to regain 5 MP",
      "Cooldown: 0.4 Seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "awakened": "El Dorado's Legacy",
    "feedPower": 150,
    "forgefire": 60
  },
  "crystal mace": {
    "name": "Crystal Mace",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Small particles of energy visibly buzz around inside the glistening crystals of this mace.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Summons: Wandering steed, click or hold your Summon Control button to move it.",
      "Lifetime: 10 seconds",
      "Summon damage per shot: 60 base, +0.8 per WIS over 55"
    ],
    "tags": [
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "crystal shield": {
    "name": "Crystal Shield",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "An ornately decorated buckler made from an array of crystalline stone. It is too frail to swing around, but it can somehow grow and mantle its wielder in a heavy crystal armor that releases shards upon receiving trauma.",
    "mpCost": 0,
    "cooldown": 1,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": -10,
        "text": "-10 SPD"
      }
    ],
    "specials": [
      "While Armored",
      "On taking damage fire a shot in retaliation.",
      "On taking 30 or more damage heal 10 HP.",
      "Damage per shot: 300 base, +6 per DEF over 40"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 900
  },
  "crystal sword": {
    "name": "Crystal Sword",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A lightweight blade that seems to dance in your hands.",
    "shots": [
      {
        "damage": "195–225",
        "shots": 1,
        "rofPct": 100,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Fractured Blade",
    "feedPower": 600,
    "forgefire": 700
  },
  "crystalline kunai": {
    "name": "Crystalline Kunai",
    "tier": "ST",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "These kunai were chiseled as an experimental weapon by the mineral monsters lurking far beneath the realm's surface.",
    "mpCost": 0,
    "stats": [
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Heightened Senses: Retaliate with 3 kunais when hit.",
      "Kunai Cooldown: 4 seconds",
      "Damage per shot: 450 base, +11 per VIT over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "crystalline sigil": {
    "name": "Crystalline Sigil",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "An incredibly complex and durable crystalline structure appears on this pendant where a druid might expect the representation of an animal. Familiarising oneself with its forms is incredibly difficult but druids who succeed find themselves to be unbreakable walls against all forms of threat.",
    "mpCost": 105,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Fires two additional shots dealing 220-300 damage plus 1 for every def over 20",
      "Golem Form: When the meter is full switch the ability to take the form of the Crystal Golem for 8.5s. Gaining 30 Att, 45 Def, and improving the ability attack and healing. Reduces weapon range by 45%",
      "Healing amount: 20 base, +0.1 per DEF over 20",
      "Damage per shot: 700 base, +7 per DEF over 20",
      "Damage per shot: 260 base, +1.5 per DEF over 20",
      "[Golem Form] Healing amount: 20 base, +0.5 per DEF over 20"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Golem Form",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "crystallised fang's venom": {
    "name": "Crystallised Fang's Venom",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "Even in small amounts, this potent venom is capable of corroding the armor of its victims.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "On Use: Deals ~900 damage"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "crystallised mist": {
    "name": "Crystallised Mist",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This strange trinket creates a cloud of crystaline particles rendering anyone inside invisible.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [
      "On taking over 50 damage: Invisible for 8 seconds.",
      "Cooldown: 40 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "crystallised worm spellblade": {
    "name": "Crystallized Worm Spellblade",
    "tier": "UT",
    "subtype": "Spellblade",
    "gearTypeSummary": "Dual-shot staff subtype with enemy-piercing & armor-piercing utility.",
    "description": "The worms of the Crystal Caverns are capable of surviving indefinitely so long as their heads remain intact. The affixation of this particular worm's head onto a quarterstaff prevents it from regenerating the rest of its body and causes it to angrily lash out, biting anything brought near it.",
    "shots": [
      {
        "damage": "40",
        "shots": 2,
        "rofPct": 100,
        "range": 0,
        "armorPiercing": true
      },
      {
        "damage": "75–95",
        "shots": 2,
        "rofPct": 100,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "cursed spire spell": {
    "name": "Cursed Spire Spell",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "All but Chancellor Dammah's own mages shun this blasphemous spell, channeling the dark energies of the earth to construct an explosive spike.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Spell: 16 Shots on self",
      "Mayhem Aegis: 50% chance to boost defense by 15 for 6 seconds."
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "dalvar's battle axe": {
    "name": "Dalvar's Battle Axe",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Elite Viking warriors and guards were given these great battle axes to use in combat. The mighty Dalvar, strongest of all the Vikings, was known to cut through enemy defenses with this finely balanced weapon.",
    "shots": [
      {
        "damage": "205–225",
        "shots": 1,
        "rofPct": 120,
        "range": 33.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "damnation": {
    "name": "Damnation",
    "tier": "UT",
    "subtype": "Flail",
    "gearTypeSummary": "Piercing boomerang melee chain subtype with extended clearing reach.",
    "description": "An uncannily heavy iron ball and chain utilized by Murcian himself, burdened by the weight of countless souls that met their fate at the hands of the warden.",
    "shots": [
      {
        "damage": "1000–1200",
        "shots": 1,
        "rofPct": 20,
        "range": 7.5,
        "armorPiercing": false
      },
      {
        "damage": "210–230",
        "shots": 2,
        "rofPct": 20,
        "range": 5.63,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "HP",
        "value": -60,
        "text": "-60 HP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": -6,
        "text": "-6 SPD"
      }
    ],
    "specials": [
      "Heavy Conscience: On shooting above 99% HP, -50 VIT for 3s",
      "Point of No Return: On shooting under 66% HP, gain Armored and +10 ATT for 6s"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "daybreak chakram": {
    "name": "Daybreak Chakram",
    "tier": "ST",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "Circle of sunlight Empowers a fragile bloom And scours the world.",
    "mpCost": 0,
    "stats": [],
    "specials": [
      "Damage per shot: 500 base, +10 per DEF over 35"
    ],
    "tags": [
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "deathless crossbow": {
    "name": "Deathless Crossbow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Distinguished archers are permitted to take their prized bow with them to the afterlife. It conjures ethereal arrows when drawn, penetrating the very souls of living beings.",
    "shots": [
      {
        "damage": "180–235",
        "shots": 1,
        "rofPct": 100,
        "range": 4.82,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ]
  },
  "decoy prism": {
    "name": "Decoy Prism",
    "tier": "T0",
    "subtype": "Prisms",
    "gearTypeSummary": "Prisms equipment item.",
    "description": "A magical prism that creates a decoy.",
    "mpCost": 60,
    "stats": [],
    "specials": [],
    "tags": [],
    "feedPower": 4
  },
  "deliverance": {
    "name": "Deliverance",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A much more refined cane than its predecessor, imbued with unwilling spirits that lost their way towards the afterlife.",
    "shots": [
      {
        "damage": "115–165",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "On Shoot: 15% chance with a 0.6 second cooldown to release a Desperate Soul",
      "Lifetime: 10 seconds",
      "Soul Damage: 666",
      "Soul Release: Drifts away after 6 seconds, inflicting Curse on nearby enemies",
      "Explosion Radius: 1.5 tiles",
      "Curse Duration: 2 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "demon blade": {
    "name": "Demon Blade",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A swift and hungry blade that is never satisfied with just one kill.",
    "shots": [
      {
        "damage": "150–175",
        "shots": 2,
        "rofPct": 100,
        "range": 3.38,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Hellfire Edge",
    "feedPower": 700,
    "forgefire": 500
  },
  "demon lord's skull": {
    "name": "Demon Lord's Skull",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "The charred remains of an ancient demon ruler once killed by the Mad God. Oryx's wicked spellcasters have cursed it with the ability to resurrect and control demons.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "HP",
        "value": 65,
        "text": "+65 HP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      }
    ],
    "specials": [
      "Summon damage per shot: 565 base, +2 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "destruction sphere spell": {
    "name": "Destruction Sphere Spell",
    "tier": "T4",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "An immensely powerful spell created by the wizard lords of the underworld to harness dark energies.",
    "mpCost": 60,
    "stats": [
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Damage per shot: 105 base, +1.5 per WIS over 42",
      "Shots: 16 base, +0.0667 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 68
  },
  "diplomatic robe": {
    "name": "Diplomatic Robe",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The diplomacy of Chancellor Dammah goes as far as his limited patience. The true purpose of this robe is its deeply woven enchantment to bolster arcane powers.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 11,
        "text": "+11 DEF"
      }
    ],
    "specials": [
      "On Ability: Summon a portal which deals 125 damage and zaps enemies in a radius of 5 every 0.4 seconds",
      "Duration: 4 seconds",
      "Cooldown: 8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "dirk of cronus": {
    "name": "Dirk of Cronus",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "This legendary dagger was commissioned by a band of mad rogues to prove the worth of the Dirk.",
    "shots": [
      {
        "damage": "150–290",
        "shots": 1,
        "rofPct": 95,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 900
  },
  "divinity": {
    "name": "Divinity",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "The chosen blade of Oryx the Mad God, charged with an unrelenting energy to subdue all that lies before it.",
    "shots": [
      {
        "damage": "275–325",
        "shots": 1,
        "rofPct": 60,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Celestial Strength: Attack with Exalted Beams",
      "Exalted Beam: Deals 600-800 damage in a 2.25 square radius, scaling with your Attack and Status Effects",
      "Beam Range: Instantly strikes 4 tiles away in the direction of your attack",
      "Beam Cooldown: 1 second"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "doctor's overcoat": {
    "name": "Doctor's Overcoat",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The dark black hue hides the various bodily fluids that taint the material.",
    "stats": [
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [
      "Nice Leeches: Leeches will heal players throughout their lifetime"
    ],
    "tags": [
      "Tradeable"
    ]
  },
  "doku no ken": {
    "name": "Doku No Ken",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "Stuck in the maw of the Son of Arachna, this katana is coated in the creature's poisonous venom. In the hands of the right person, this is a truly deadly weapon.",
    "shots": [
      {
        "damage": "130–160",
        "shots": 1,
        "rofPct": 120,
        "range": 5.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Shoot: Release a poison burst",
      "Total Damage: 1000",
      "Radius: 6 tiles",
      "Duration: 6 seconds",
      "Cooldown: 3 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Apitoxin",
    "feedPower": 800,
    "forgefire": 500
  },
  "doom bow": {
    "name": "Doom Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "No mortal can fire this dreaded bow without resting in between shots. It requires tremendous skill to wield.",
    "shots": [
      {
        "damage": "500–600",
        "shots": 1,
        "rofPct": 33,
        "range": 7.04,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Soulful Mastery",
    "feedPower": 800,
    "forgefire": 500
  },
  "doom circle": {
    "name": "Doom Circle",
    "tier": "T6",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "An ancient weapon that spells destruction for all who oppose its master.",
    "mpCost": 0,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "VIT",
        "value": 9,
        "text": "+9 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 1400 base, +18 per WIS over 50",
      "Bonus DEX: 6 base, +0.105 per WIS over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling"
    ],
    "feedPower": 380
  },
  "doom's emblem": {
    "name": "Doom's Emblem",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "An accursed sigil that beckons to one's inner demons. Unholy paladins can unleash their dormant latent potential by forming a pact with an otherworldly force through a tribute of their own flesh and blood.",
    "mpCost": 90,
    "cooldown": 2,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Sacrifice: Consumes 100 HP on ability use.",
      "Hellfire",
      "Inflicts a poison within 4 squares dealing 750 damage over 3.6 seconds.",
      "Enemies under the effect of the poison receive 12% more damage from you, scaling with DEX.",
      "Damage boost is increased by 7% for every 10 DEX above 50."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "draconic insignia": {
    "name": "Draconic Insignia",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "This relic was once used by a secluded cult of dragon worshippers. A druid may tap into its arcane power to embrace the form of a dragon.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "Dragon Form: When the meter is full switch the ability to take the form of a Dragon for 8.5s. Gaining 40 Wis, 15 Def, Dragon Breath, and tripling fireball scaling. Reduces weapon range by 33%",
      "Damage per shot: 1250 base, +10 per WIS over 42",
      "[Dragon Form] Damage per shot: 1250 base, +36 per WIS over 42",
      "[Dragon Form] Damage per shot: 15 base, +1 per WIS over 100"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Dragon Form",
      "Tradeable"
    ],
    "forgefire": 700
  },
  "dusky catalyst": {
    "name": "Dusky Catalyst",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "An untempered casting wand brought forth to tap into distant powers, but an imbalance rendered it too unreliable for most to dare use.",
    "shots": [
      {
        "damage": "100–186",
        "shots": 1,
        "rofPct": 150,
        "range": 8,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      },
      {
        "stat": "MP",
        "value": 5,
        "text": "-5% Ability MP Cost"
      }
    ],
    "specials": [
      "Reduces the Magic casting cost of your Ability by 5%",
      "On Shoot: When in combat, reduces your wisdom by 10."
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "dynastic star": {
    "name": "Dynastic Star",
    "tier": "T7",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "A heraldic shuriken of the ancient royal family, revered for its astonishingly lethal edge after generations of use by a mighty eastern empire.",
    "mpCost": 0,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "VIT",
        "value": 12,
        "text": "+12 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 1600 base, +20 per WIS over 50",
      "Bonus DEX: 7 base, +0.11 per WIS over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "earthen ward": {
    "name": "Earthen Ward",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Strictly speaking, this is no wand at all, and rather blunt even for a channeling device. Yet its crude appearance belies a sophisticated tool of deterrence, a contrast very much in character for the spirits of the earth.",
    "shots": [
      {
        "damage": "125–145",
        "shots": 3,
        "rofPct": 100,
        "range": 18.54,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "edictum praetoris": {
    "name": "Edictum Praetoris",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "My staff led me to a strange arena, which seemed to have a dark aura about it.",
    "shots": [
      {
        "damage": "55–125",
        "shots": 3,
        "rofPct": 75,
        "range": 6.66,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "elder heartwood staff": {
    "name": "Elder Heartwood Staff",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Carved from the heartwood of an ancient tree and imbued with the whispering spirits of the forest, this staff channels centuries of wisdom.",
    "shots": [
      {
        "damage": "60–115",
        "shots": 2,
        "rofPct": 160,
        "range": 9.6,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "forgefire": 700
  },
  "elegant parasol": {
    "name": "Elegant Parasol",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "The ornate umbrella carried by the gracious Miko. It never goes out of fashion, regardless of the season.",
    "mpCost": 150,
    "cooldown": 4,
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "VIT",
        "value": 8,
        "text": "+8 VIT"
      }
    ],
    "specials": [
      "Max Dash Distance: 7.5 tiles",
      "Trail of Seasons: Call forth a line of diverging projectiles that paralyzes enemies",
      "Multiplier: 10/15/20/25/30 % to VIT",
      "Each stack lasts for 10 seconds",
      "Blossoming Power: Release an explosion at the end of each dash dealing 500 base damage, scaling with VIT."
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "elemental detonation spell": {
    "name": "Elemental Detonation Spell",
    "tier": "T6",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A horrifically dangerous spell, formulated in the elemental planes during the great astral wars.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "Damage per shot: 147.5 base, +2 per WIS over 42",
      "Shots: 16 base, +0.0667 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling"
    ],
    "feedPower": 380
  },
  "embellished quiver": {
    "name": "Embellished Quiver",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "After fending off men made of clay, I discovered a lamp that might fetch a considerable sum at the market.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "Effect: Fire 3 projectiles in a line with the closest inflicting Paralyzed and the middle inflicting Slowed",
      "With Aquamarine Amulet: Fire an additional two lines of projectiles",
      "Slow Duration: 2 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ]
  },
  "enchantment orb": {
    "name": "Enchantment Orb",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "The crystalline glass in this orb seals away an ancient flora said to rejuvenate the spirit and unleash one's force of will against those who threaten the wild.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume 50 Hex on an enemy: Grant Berserk to self and allies within 6 tiles for 5 seconds.",
      "Every 25 Hex Consumed: Gain a 4/7/10/12 Dex buff for 5 seconds depending on the amount of stacks consumed.",
      "Hex damage: 400 base, +5 per DEX over 50",
      "Damage per hex stack: 10 base, +0.15 per DEX over 50",
      "Radius: 2 base, +0.1 per DEX over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 550,
    "forgefire": 500
  },
  "enforcer": {
    "name": "Enforcer",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "Chief Beisa designed and forged this sawtoothed blade himself to be granted admission as a gladiator. Its shattering strikes are amplified by his own slashing techniques.",
    "shots": [
      {
        "damage": "105–145",
        "shots": 2,
        "rofPct": 100,
        "range": 5.33,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "esben's wedding ring": {
    "name": "Esben's Wedding Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A memento of a life long gone. You can still feel the warmth from years past through the frigid ice that has taken over.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": -5,
        "text": "-5 DEF"
      }
    ],
    "specials": [
      "On shooting while Berserk: Gain the Damaging buff for 1 second."
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "ethereal happi": {
    "name": "Ethereal Happi",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A festival coat woven from thin, spiritual threads. It allows the user to skirt the spirit realm in search of their destination.",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "SPD",
        "value": 15,
        "text": "+15 SPD"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10% SPD → DEX"
      }
    ],
    "specials": [
      "Focus: When shooting, reduce SPD by 25.",
      "On Ability Use: Summon a Friendly Spirit which curses enemies and zaps them for 150 damage/sec.",
      "The spirit synergizes in the presence of different spirits.",
      "Upgrade Levels",
      "1: Curses within 3 squares.",
      "2: Curses and deals 100 damage/sec within 3 squares."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "etherite dagger": {
    "name": "Etherite Dagger",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "Made of a strange metal not known to the living. Its connection to the spirit plane causes a high pitched shriek as it slashes.",
    "shots": [
      {
        "damage": "95–195",
        "shots": 1,
        "rofPct": 125,
        "range": 3.84,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "evolutionary records": {
    "name": "Evolutionary Records",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "An ancient volume recording ancestral lineages dating as far back as the Primal Era. Infused with the essence of druidic magic, it grants the power to delve into nature's eternal transformation, morphing its caster into formidable creatures.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      }
    ],
    "specials": [
      "Evolution: Turn into a powerful crustacean for 6 seconds.",
      "Transformation Perks: Gain two additional projectiles on shoot which deal 80-110 damage.",
      "[Sea Evolution] Heal: 90 base, +0.715 per VIT over 35",
      "[Sea Evolution] Healing amount: 45 base, +0.3575 per VIT over 35",
      "[Land Evolution] Heal: 90 base, +0.715 per DEF over 35",
      "[Land Evolution] Healing amount: 45 base, +0.3575 per DEF over 35"
    ],
    "tags": [
      "Form: Land Evolution, Sky Evolution",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "exalted god's horn": {
    "name": "Exalted God's Horn",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A horn claimed from Oryx's iconic helmet. To hold this in one's hand is a monumental insult to the Mad God's ego.",
    "stats": [
      {
        "stat": "HP",
        "value": 140,
        "text": "+140 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Mad God's Hubris: Gain +10 dexterity while attacking if your health is above 90% Max HP"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "experimental cannon": {
    "name": "Experimental Cannon",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "This firearm was created as an experiment by welding two double-barrelled cannons together. One of the barrels fell off when it was first fired, but the other three work fine.",
    "shots": [
      {
        "damage": "95–115",
        "shots": 3,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 2,
        "text": "+2 SPD"
      }
    ],
    "specials": [
      "Spare Barrel: When worn, Gun Turrets will fire 2 projectiles, and every 3rd shot will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "experimental ring": {
    "name": "Experimental Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An early prototype ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 500,
    "forgefire": 500
  },
  "fairy plate": {
    "name": "Fairy Plate",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "This colorful platemail is enchanted with special protections, a gift from the kind fairies that dwell in the Realm.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "fairy ring": {
    "name": "Fairy Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The magical drop of resin fixed atop this ring is a precious keepsake of the Fey. Those who possess it are protected by an old pact formed by the keepers of the forest.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Fey Assistance: 3% chance to spawn a fairy while shooting below 80% HP",
      "Life Fairy: Heals you for 15HP/s for 8s",
      "Cooldown: 8 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 200,
    "forgefire": 60
  },
  "fiery katana": {
    "name": "Fiery Katana",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A light powerful blade, capable of burning even the toughest opponents.",
    "shots": [
      {
        "damage": "105–205",
        "shots": 2,
        "rofPct": 140,
        "range": 5.33,
        "armorPiercing": false
      },
      {
        "damage": "115–170",
        "shots": 1,
        "rofPct": 100,
        "range": 5.33,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "fire dragon battle armor": {
    "name": "Fire Dragon Battle Armor",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Battle armor made from Fire Dragon scales, one of the strongest substances this world has ever seen.",
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 17,
        "text": "+17 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Ability Use: Deals a burst of 500 damage to enemies within 5 sqrs and poison them for 1000 damage over 5 seconds.",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Drake Warden",
    "feedPower": 700,
    "forgefire": 700
  },
  "fitted protective matrix": {
    "name": "Fitted Protective Matrix",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Standard issue armor for Commander Calbrik's fleet. It stores energy to power a defensive shield when its wearer needs it most. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      }
    ],
    "specials": [
      "Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750
  },
  "flowering kimono": {
    "name": "Flowering Kimono",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A beautiful set of ornate ceremonial robes, filled with the energy of benevolent spirits from long ago.",
    "stats": [
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "WIS",
        "value": 12,
        "text": "+12 WIS"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6% WIS → ATT"
      }
    ],
    "specials": [
      "On Ability Use: Summon a Friendly Spirit which heals allies and zaps enemies for 150 damage/sec.",
      "The spirit synergizes in the presence of different spirits.",
      "Upgrade Levels",
      "1: Healing buff within 3 squares.",
      "2: Healing buff and heals 10 HP/sec within 3 squares.",
      "3: Healing buff and heals 20 HP/sec within 3 squares."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "fortitude": {
    "name": "Fortitude",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "The wand is able to conjure mighty encircling defenses. Given enough time, it is capable of instantly establishing fortifications.",
    "shots": [
      {
        "damage": "600–700",
        "shots": 1,
        "rofPct": 33,
        "range": 3,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Ability: Releases 3 rings of lingering bullets, each dealing 300-600 damage.",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "fractal blades": {
    "name": "Fractal Blades",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "An impossibly intricate pattern belies these blades, carved from a self-perfecting crystalline deity.",
    "shots": [
      {
        "damage": "75–105",
        "shots": 2,
        "rofPct": 90,
        "range": 4.8,
        "armorPiercing": false
      },
      {
        "damage": "55–75",
        "shots": 4,
        "rofPct": 90,
        "range": 1,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 970,
    "forgefire": 900
  },
  "fractured hannya": {
    "name": "Fractured Hannya",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An ancient relic of the Oni Clan, bursting with an energy like none other.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "ATT",
        "value": 25,
        "text": "+25% ATT → ATT"
      },
      {
        "stat": "DEX",
        "value": -15,
        "text": "-15% ATT → DEX"
      }
    ],
    "specials": [
      "Syndicate Gear",
      "ATT, from total ATT: +0.25 per ATT",
      "DEX, from total ATT: -0.15 per ATT"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "fungal breastplate": {
    "name": "Fungal Breastplate",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The fungus covering this armor has eaten away all the metal. While offering little protection, its restorative powers make this armor unique.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "VIT",
        "value": 30,
        "text": "+30 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 900
  },
  "fury flail": {
    "name": "Fury Flail",
    "tier": "ST",
    "subtype": "Flail",
    "gearTypeSummary": "Piercing boomerang melee chain subtype with extended clearing reach.",
    "description": "Unleash destruction with this brutal flail. Its massive anvil end shatters armor and crushes foes. Its craftsmanship whispers of an untamed, cataclysmic force.",
    "shots": [
      {
        "damage": "300–345",
        "shots": 1,
        "rofPct": 60,
        "range": 23,
        "armorPiercing": false
      },
      {
        "damage": "55",
        "shots": 2,
        "rofPct": 60,
        "range": 15,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "gambler's fate": {
    "name": "Gambler's Fate",
    "tier": "UT",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A coin pilfered from the endless vault of Gemsbok's hoarded wealth. Only the most daring would stake their lives on the equal odds of a coin flip.",
    "mpCost": 90,
    "cooldown": 2,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "On Ability Use: Summons a Gold Coin that acts as a decoy. Each second it has a 50% chance to become silver or continue to exist.",
      "Silver Coin: Acts as a decoy. Each second it has a 50% chance to disappear or continue to exist."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "garment of the beast": {
    "name": "Garment of the Beast",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A rigid hide, chemically engineered by Dr. Terrible and reinforced with rough scales. Though torn apart during battle, it remains powerful.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "gearhawk morning star": {
    "name": "Gearhawk Morning Star",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A precision-engineered morning star mimicking a raptor’s strike.",
    "shots": [
      {
        "damage": "80–110",
        "shots": 2,
        "rofPct": 20,
        "range": 8.9,
        "armorPiercing": false
      },
      {
        "damage": "80–110",
        "shots": 2,
        "rofPct": 55,
        "range": 8.9,
        "armorPiercing": false
      },
      {
        "damage": "80–110",
        "shots": 1,
        "rofPct": 110,
        "range": 8.9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "geb's ring of wisdom": {
    "name": "Geb's Ring of Wisdom",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "It is said that the ring attunes its wearer to the earth and its life force.",
    "stats": [
      {
        "stat": "HP",
        "value": 25,
        "text": "+25 HP"
      },
      {
        "stat": "MP",
        "value": 25,
        "text": "+25 MP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ]
  },
  "genesis spell": {
    "name": "Genesis Spell",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "Dammah's powers of summoning portals stem from this profane spell. Most may use it to call attacks from primitive dimensions of untapped energy, but Oryx's greatest thaumaturges can create stable gateways to the realm and beyond.",
    "mpCost": 120,
    "cooldown": 4,
    "stats": [],
    "specials": [
      "On Ability Use: Summons 4 portals which zap enemies and deal 350 damage in a radius of 6 every 0.4 seconds",
      "Duration: 4 seconds"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "ghastly drape": {
    "name": "Ghastly Drape",
    "tier": "ST",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "Woven from the skin of a ghast, Skuld's ability to freely shift between the mortal and spiritual plane is linked to this cloak's unusual fabric.",
    "mpCost": 85,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "WIS",
        "value": 3,
        "text": "+3 WIS"
      }
    ],
    "specials": [
      "While Lethal Strike is active: Releases a Ghastly Nova.",
      "With Full Set: Ghastly Nova Paralyzes enemies for 2.5 seconds and fires more often.",
      "Lethal Strike damage: 30 base, +4 per WIS over 34",
      "Defense ignored, %: 30 base, +0.5 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "ghostly prism": {
    "name": "Ghostly Prism",
    "tier": "UT",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A cursed piece of Davy Jones' treasure. Using it leaves behind a deadly spirit bomb.",
    "mpCost": 65,
    "stats": [],
    "specials": [
      "Summons a Spirit Prism Bomb",
      "Duration: 2.4 seconds",
      "Damage: 320 - 480",
      "Explosions: 6"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 1000,
    "forgefire": 500
  },
  "gjallarhorn": {
    "name": "Gjallarhorn",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ceremonial horn gifted to the Vikings from their ancient gods. Blowing it is said to temporarily bestow to the owner the power of Odin, known by some northern clans as Zimmer.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      }
    ],
    "specials": [
      "On Shoot: Armored for 5 seconds if below 50% health",
      "Cooldown: 15 seconds",
      "With Dalvar's Battle Axe: Berserk for 5 seconds on ability use",
      "Cooldown: 7 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "gladiator guard": {
    "name": "Gladiator Guard",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Although refurbished, this breastplate is the very same Oryx received as a gift from the royal family in celebration of his gladiatorial prowess.",
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "golden quiver": {
    "name": "Golden Quiver",
    "tier": "T5",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "A quiver that shines with gold and pulses with the power of elvish archer spirits.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Damage per shot: 265 base, +3.31 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling"
    ],
    "feedPower": 139
  },
  "golden shield": {
    "name": "Golden Shield",
    "tier": "T4",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "An ornate but strong shield plated with gold.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [
      "Damage per shot: 255 base, +3.25 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 68
  },
  "golden sword": {
    "name": "Golden Sword",
    "tier": "T7",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A sharp sword plated with gold, clearly intended for the use of a great lord.",
    "shots": [
      {
        "damage": "150–180",
        "shots": 1,
        "rofPct": 100,
        "range": 3.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 53
  },
  "golem garments": {
    "name": "Golem Garments",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Formed of the tissue surrounding a golem core.",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "VIT",
        "value": 7,
        "text": "+7 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "grandmaster mace": {
    "name": "Grandmaster Mace",
    "tier": "T7",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "A supremely dominant mace of faultless design, capable of manifesting entire armies in the astral wars.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      }
    ],
    "specials": [
      "Summons: Wandering panther, click or hold your Summon Control button to move it.",
      "Summon damage per shot: 290 base, +5.2 per WIS over 55"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "hallowed hide": {
    "name": "Hallowed Hide",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "The hide of a false creature given sentience by profane life-twisting magic, forever cursed as an affront to the laws of mortal life.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      }
    ],
    "specials": [
      "With Ruthven's Rosary: Restore 100 HP when hit below 50% max HP",
      "Cooldown: 15 Seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "harlequin armor": {
    "name": "Harlequin Armor",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A festive piece of armor, complete with bells. Try not to get too crazy.",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [
      "On shoot: Gain +10 WIS while firing if your health is above 85%"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 700,
    "forgefire": 500
  },
  "hawkmaster sigil": {
    "name": "Hawkmaster Sigil",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "Similar to the falconers in the ranks of Chief Beisa, the agents of oryx employed hawks to do their bidding. Their speed and hunting acumen allow them to be incredible inspiration for druids among the agent’s ranks.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      }
    ],
    "specials": [
      "Fires one shot",
      "Transformation: When the meter is full switch the ability to take the form of the Eagle for 8s. Gaining 35 Dex, 30 Spd, and improving the ability attack and eagle talons. Reduces weapon range by 33%",
      "Eagle Talons: On shoot fire an additional projectile dealing 40-60 damage plus 1 damage per dex over 50 every. Cooldown 0.4 seconds.",
      "Damage per shot: 650 base, +3 per DEX over 50",
      "Damage per shot: 50 base, +1 per DEX over 50",
      "[Eagle Form] Damage per shot: 650 base, +3 per DEX over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Eagle Form",
      "Tradeable"
    ],
    "forgefire": 100
  },
  "headless ted": {
    "name": "Headless Ted",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The teddy's head is down the well with the others.",
    "stats": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "On shoot while Bleeding: gain a 20 HP/s Healing buff for 1 second."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 500
  },
  "healing ichor": {
    "name": "Healing Ichor",
    "tier": "UT",
    "subtype": "Consumable",
    "gearTypeSummary": "Stackable healing potion farmed from Spider Den — heals 50% more than standard HP potions.",
    "description": "A strange crimson fluid secreted by arachnid queens. Restores a huge burst of vitality instantly.",
    "stats": [
      {
        "stat": "HP",
        "value": 150,
        "text": "+150 Instant HP Heal"
      }
    ],
    "specials": [
      "Restores 150 HP immediately on use (50% stronger than normal 100 HP potions).",
      "Can be stacked in your quick-use consumable slots & carried in inventory."
    ],
    "tags": [
      "Consumable",
      "Spider Den"
    ],
    "feedPower": 30
  },
  "heavy protective matrix": {
    "name": "Heavy Protective Matrix",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Standard issue armor for Commander Calbrik's fleet. It stores energy to power a defensive shield when its wearer needs it most. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "DEF",
        "value": 21,
        "text": "+21 DEF"
      }
    ],
    "specials": [
      "Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750
  },
  "helm of exalted might": {
    "name": "Helm of Exalted Might",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "A helm forged in the deepest depths of Oryx's realm. Those who wear it are said to feel a dark power coursing through their veins.",
    "mpCost": 95,
    "cooldown": 6.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "specials": [
      "Battle Cry: Deals a burst of 1000 damage to enemies within 5 sqrs on use."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 100
  },
  "helm of the juggernaut": {
    "name": "Helm of the Juggernaut",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "This helm was forged of metal that fell from the sky. It is strangely light and emits a faint hum.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Berserk seconds: 2.5 base, +0.1 per WIS over 30",
      "Radius: 4.5 base, +0.1 per WIS over 30",
      "Armored seconds: 2.5 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1250,
    "forgefire": 900
  },
  "helm of the swift bunny": {
    "name": "Helm of the Swift Bunny",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "Made from the remains of a violent bunny, whoever wears this helm is given the magical ability to hop as fast as a bunny!",
    "mpCost": 85,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 10,
        "text": "+10 SPD"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 500
  },
  "helm of the tribune": {
    "name": "Helm of the Tribune",
    "tier": "T7",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "An ashen helm of regal grandeur, whose wearers have upraised the greatest legions and inspired total domination.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      }
    ],
    "specials": [
      "Berserk seconds: 4.5 base, +0.1 per WIS over 30",
      "Radius: 4.5 base, +0.1 per WIS over 30",
      "Speedy seconds: 4 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "henchman's claymore": {
    "name": "Henchman's Claymore",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A brutally heavy sword designed to make those at the other end of its blade know their place. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "75",
        "shots": 3,
        "rofPct": 110,
        "range": 3.8,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "hirejou tenne": {
    "name": "Hirejou Tenne",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Scarf held to the breeze Commanding a storm's vengeance Hoping for silence.",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [
      "On ability with Reikoku Eqipped: Gain 5 DEF for 6 Seconds",
      "Cooldown: 10 Seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "hivemaster helm": {
    "name": "Hivemaster Helm",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "A nefarious helm combining pheromones and Killer Honey to captivate Killer Bees into servitude.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "Summon 3 bees to aid you in combat for 6 seconds",
      "Bee Attack: 120 damage every 0.6 seconds",
      "Bee Range: 4 sqrs",
      "Red Bee Effect: Inflicts Curse for 4 seconds after being active for 1.6 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "hivemind mace": {
    "name": "Hivemind Mace",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "The guiding power of the realm's pollinating drones. Even when stolen from their proper queen, it can still briefly influence their minds to service.",
    "mpCost": 130,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Summons: Orbiting bee.",
      "Lifetime: 10 seconds",
      "Summon damage per shot: 207.5 base, +4.6 per DEX over 55"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "hollyhock hide": {
    "name": "Hollyhock Hide",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A lightweight floral coat fitted with the molted shell of a colossal insect. The energy of its evolution still pulses through, reacting upon blows.",
    "stats": [
      {
        "stat": "DEF",
        "value": 11,
        "text": "+11 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Green Thumb: 10% chance to receive +10 dexterity for 5 seconds on taking damage."
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "honey circlet": {
    "name": "Honey Circlet",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The solid honey on this ring renews its wearer with incredible energy.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "honeytomb snare": {
    "name": "Honeytomb Snare",
    "tier": "ST",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A strange trap that subdues would-be pilferers with a torrent of sticky honey.",
    "mpCost": 110,
    "cooldown": 3,
    "stats": [],
    "specials": [
      "Trap damage: 150 base, +3 per DEX over 32",
      "Trap radius: 2.5 base, +0.125 per DEX over 32",
      "Slowed seconds: 1.2 base, +0.1 per DEX over 32",
      "Bomb damage: 150 base, +3 per DEX over 32",
      "Bomb radius: 1 base, +0.02125 per DEX over 32"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "horrific claws": {
    "name": "Horrific Claws",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Fetid claws imbued with dangerous chemicals, pulled from the Horrific Creation.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8% SPD → WIS"
      }
    ],
    "specials": [
      "WIS, from total SPD: +0.08 per SPD"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "hydra skin armor": {
    "name": "Hydra Skin Armor",
    "tier": "T12",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Superlative leather armor fashioned from the skin of a twelve-headed swamp hydra.",
    "stats": [
      {
        "stat": "DEF",
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [],
    "tags": [],
    "feedPower": 435
  },
  "iceborn arsenal": {
    "name": "Iceborn Arsenal",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "The Advisor would come to know that power is given to the opportune, and those who would adapt and utilize the Frost would be capable of becoming its master.",
    "shots": [
      {
        "damage": "54–100",
        "shots": 3,
        "rofPct": 20,
        "range": 6.75,
        "armorPiercing": true
      },
      {
        "damage": "100–130",
        "shots": 2,
        "rofPct": 80,
        "range": 4.48,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "imperial keepsake": {
    "name": "Imperial Keepsake",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "As a memento of their kingdom, royal slurps are given one of these sacred pearls when adventuring out into the world.",
    "stats": [
      {
        "stat": "HP",
        "value": 55,
        "text": "+55 HP"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "imprisonment orb": {
    "name": "Imprisonment Orb",
    "tier": "T2",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "An orb used by starwizards to bind their demonic opponents.",
    "mpCost": 85,
    "stats": [],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume 25 Hex on an enemy: Apply petrify for 3 seconds.",
      "Hex damage: 250 base, +3 per WIS over 50",
      "Damage per hex stack: 7 base, +0.15 per WIS over 50",
      "Radius: 2.5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 15
  },
  "incubation mace": {
    "name": "Incubation Mace",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Easter celebrations call for eggs, but Oryx's strict regulations on anything that might be a chicken makes eggs risky. This mace mimics the functions of an egg to summon pre-grown rabbits, with exactly the personality you'd expect from an animal raised by a weapon.",
    "mpCost": 135,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Summons: Wandering rabbit, click or hold your Summon Control button to move it.",
      "Charge Duration: 2.6 seconds",
      "Rabbits charge and discharge twice.",
      "Summon damage per shot: 325 base, +3 per WIS over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "interregnum": {
    "name": "Interregnum",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Our fight was glorious, but in the end, I fell in battle and joined him in undeath.",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "35% chance on ability use: Gain 5 attack for 4 seconds.",
      "Cooldown: 8 seconds."
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "irradiance sheath": {
    "name": "Irradiance Sheath",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "Believed to be some kind of artificial organ, this sheath embeds the weapon in a solid crystal coating before violently fracturing into shrapnel when drawn.",
    "mpCost": 130,
    "cooldown": 3,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Max Dash Distance: 8 tiles",
      "Trail Damage: 1200",
      "Multiplier: 13/17/22/28/35 % to ATT",
      "Each stack lasts for 10 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "jade storm": {
    "name": "Jade Storm",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A grand scroll capable of summoning sharpened emerald shards, slicing through even the most durable opponent.",
    "mpCost": 110,
    "stats": [],
    "specials": [
      "Damage per shot: 687.5 base, +7.75 per DEF over 9"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 700
  },
  "judge's robe": {
    "name": "Judge's Robe",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The designated members of Oryx's court are fitted with this honorary robe, symbolizing their status among his legion. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 11,
        "text": "+11 DEF"
      },
      {
        "stat": "WIS",
        "value": 9,
        "text": "+9 WIS"
      }
    ],
    "specials": [
      "Mad God's Rage: Gain 5 attack and dexterity for 3 seconds when hit under 80% HP."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750,
    "forgefire": 100
  },
  "kageboshi": {
    "name": "Kageboshi",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "Imbued with haunting energies of a foreign rite, the layered blade of this shadowy tool is never finished with its victim.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 500 base, +11.5 per WIS over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 900
  },
  "kagenohikari": {
    "name": "Kagenohikari",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An ethereal lantern charged with the hundreds of hopes and memories of bygone souls. Its light seeks to guide and protect those still dwelling within the mortal plane.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      },
      {
        "stat": "MP",
        "value": 10,
        "text": "-10% Ability MP Cost"
      }
    ],
    "specials": [
      "Reduces the Magic casting cost of your Ability by 10%",
      "On Ability: Summon a level 2 assorted Friendly Spirit.",
      "The spirit synergizes in the presence of different spirits.",
      "Pink Spirit: Heals allies and attacks enemies within 3 squares.",
      "Blue Spirit: Slows and attacks enemies within 3 squares.",
      "Yellow Spirit: Curses and attacks enemies within 3 squares."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "kaiken": {
    "name": "Kaiken",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "Still believing himself a monk, Daichi knew an open blade contrasts his superficial rank. Yet he could not bear to abandon his wicked material weapon, and so he forever concealed it with this sheath.",
    "mpCost": 120,
    "cooldown": 4,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Max Dash Distance: 5 tiles",
      "Trail Damage: 1600",
      "Enemies hit by the trail are slowed for 2 seconds.",
      "Multiplier: 8/12/17/23/30 % to DEX",
      "Each stack lasts for 10 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "kamishimo": {
    "name": "Kamishimo",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "While being made of soft fabric, this outfit is mysteriously sturdy.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "kazekiri": {
    "name": "Kazekiri",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A Katana made to harness the energy of the Wind.",
    "shots": [
      {
        "damage": "105–130",
        "shots": 2,
        "rofPct": 85,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "kogbold cower shield": {
    "name": "Kogbold Cower Shield",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "A large sheet of plating intended to be used as a blast shield in explosives testing. When confronted with intruders some of the more cowardly Kogbolds choose to use them to protect themselves while fleeing.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On ability use below 50% health: Grant 20 defense instead of the usual 15",
      "Damage per shot: 362.5 base, +7.5 per DEF over 20"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 900
  },
  "kogbold multitool": {
    "name": "Kogbold Multitool",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "The KI132 Bladed Multitool finds its way into the hands of many Kogbold Engineers sent out on expeditions. It is equipped with blades for any situation, as well as a handy pair of pliers.",
    "mpCost": 90,
    "stats": [],
    "specials": [
      "Fires 12 projectiles over a large area, each dealing 200-250 damage and exposing for 4 seconds.",
      "Projectiles deal 4 extra damage per player Dexterity over 42",
      "[Sweep] Damage per shot: 225 base, +4 per DEX over 42",
      "[Strike] Damage per shot: 500 base, +4 per ATT over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Form: Strike, Shield",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 900
  },
  "kusanagi": {
    "name": "Kusanagi",
    "tier": "T14",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "An awe-inspiring sword gifted to only the most worthy mortals from the highest heavens, channeling gales of wind in the hands of the blameless.",
    "shots": [
      {
        "damage": "175–225",
        "shots": 1,
        "rofPct": 100,
        "range": 4.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 950
  },
  "labyrinth dweller's sheath": {
    "name": "Labyrinth Dweller's Sheath",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "The Woodland Labyrinth is a lamentable example of mortal meddling in the ways of nature, a harsh reality its occupants are keenly aware of. A sheath like this, fully embracing their own ways of life, is no doubt a bitter expression of dissent.",
    "mpCost": 120,
    "cooldown": 3,
    "stats": [
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "Max Dash Distance: 7 tiles",
      "Trail Damage: 800",
      "1.5 width",
      "Multiplier: 10/20/30/40/50 % to SPD",
      "Each stack lasts for 15 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "laser pointer": {
    "name": "Laser Pointer",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Early prototype versions of the KI470 Laser pointing device came with no inbuilt limiter on their power output. First batch testing resulted in many schematics cut clean in half, as well as multiple layers of steel wall.",
    "shots": [
      {
        "damage": "95–130",
        "shots": 1,
        "rofPct": 150,
        "range": 6.86,
        "armorPiercing": true
      },
      {
        "damage": "50–75",
        "shots": 1,
        "rofPct": 50,
        "range": 7.18,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "laser rifle": {
    "name": "Laser Rifle",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "One of the many feats of alien technology in Calbrik's arsenal. It comes equipped with an automatic missile launcher.",
    "shots": [
      {
        "damage": "80–120",
        "shots": 4,
        "rofPct": 35,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [
      "Alien Gear",
      "On Enemy Hit: 15% to fire a homing rocket that explodes near enemies.",
      "Homing Rocket: Deals 400-500 damage in a 3 square radius, scaling with your Attack and Status Effects"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "leaf bow": {
    "name": "Leaf Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Fashioned from the finest logs found within the Woodland Labyrinths, this bow uses sharp leaves instead of conventional arrows. Such lightweight ammunition allows for quick movement.",
    "shots": [
      {
        "damage": "120–175",
        "shots": 1,
        "rofPct": 140,
        "range": 7.2,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Swarm Tree's Wrath",
    "feedPower": 800,
    "forgefire": 700
  },
  "leaf dragon hide armor": {
    "name": "Leaf Dragon Hide Armor",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Light armor crafted from the hard-as-steel leafy scales of a Leaf Dragon.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Ability Use: Increase defense by 15 for 5 seconds.",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Drake Warden",
    "feedPower": 700,
    "forgefire": 700
  },
  "leather armor": {
    "name": "Leather Armor",
    "tier": "T1",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Armor made of hardened leather.",
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 7
  },
  "lifebringing lotus": {
    "name": "Lifebringing Lotus",
    "tier": "ST",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "Sprouted and plucked from an ancient, enchanted riverbank, this flower's spores weaken the roots of evil and strengthen righteous hearts.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Woodland Blessing: Trap creates an Aura that provides Healing and Berserk within 4 Squares for as long as the trap remains untriggered.",
      "Trap damage: +0.0001 per DEX over 32",
      "Bomb damage: 675 base, +14 per DEX over 32",
      "Bomb radius: 3 base, +0.03125 per DEX over 32"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "lightshow scepter": {
    "name": "Lightshow Scepter",
    "tier": "ST",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "This enchanted cane adds pizzazz to any battle! The cleverly engineered lighting effects inside become stronger for a bigger audience.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "With Full Set: -50 mana for 5 seconds",
      "Lightning damage: 200 base, +6 per WIS over 50",
      "Lightning targets: 3 base, +0.125 per WIS over 50",
      "Shock damage: 40 base, +2.2 per WIS over 60",
      "Shock targets: 2 base, +0.05 per WIS over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "loch sheath": {
    "name": "Loch Sheath",
    "tier": "ST",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "Masters of swordsmanship recognize how much can be learned from the flow of the ocean's waves.",
    "mpCost": 130,
    "cooldown": 4,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Max Dash Distance: 7 tiles",
      "Trail Damage: 1000",
      "Multiplier: 8/12/17/23/30 % to DEX",
      "Each stack lasts for 10 seconds",
      "On Dash: Summons Tornado for 8 seconds",
      "Tornado Shots: 50-100 Damage"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "longbow of the midnight diamond": {
    "name": "Longbow of the Midnight Diamond",
    "tier": "T14",
    "subtype": "Longbow",
    "gearTypeSummary": "Burst-fire converging bow subtype (high single-target burst, no pierce).",
    "description": "An ancient longbow forged with an unmatched forgotten technique.",
    "shots": [
      {
        "damage": "110–145",
        "shots": 1,
        "rofPct": 96,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "110–145",
        "shots": 1,
        "rofPct": 92,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "110–145",
        "shots": 1,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 950
  },
  "loot bonus": {
    "name": "Loot-Enchant Swap Set",
    "tier": "DIVINE",
    "subtype": "Enchantment Strategy",
    "gearTypeSummary": "Universal 2026 4-slot farming swap set equipped right before a boss dies or chest pops.",
    "description": "Keep cheap Rare/Legendary/Divine items across all 4 slots rolled purely for Loot Bonus IV + Lucky Streak on your ring.",
    "stats": [
      {
        "stat": "LOOT",
        "value": 4,
        "text": "4× Loot Bonus IV (All 4 Slots)"
      },
      {
        "stat": "RING",
        "value": 3,
        "text": "+3% XP / +3% Loot / +3% Dust (Lucky Streak)"
      }
    ],
    "specials": [
      "Fight bosses in your main combat gear, then hot-swap to this set right before the kill.",
      "Massively increases white-bag odds, ST drops, stat pots, and high-rarity Divine rolls."
    ],
    "tags": [
      "2026 Enchant Meta",
      "All Classes"
    ]
  },
  "lumiaire": {
    "name": "Lumiaire",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "This ceremonial mace controls the forces of light and darkness. Archbishop Leucoryx uses it for distinguished offerings in the name of his god.",
    "shots": [
      {
        "damage": "80–100",
        "shots": 2,
        "rofPct": 150,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "mace of the celestial forest": {
    "name": "Mace of the Celestial Forest",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Limon's power of nature restoration are infused into this mace for her children to wield, traversing the realm and planting seeds of new life in the wake of wanton destruction.",
    "mpCost": 105,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Summon: Random stationary sprite tree with varying attack styles.",
      "Lifetime: 12 seconds",
      "Shots hit multiple targets.",
      "Shots pass through obstacles."
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 700,
    "forgefire": 500
  },
  "mace of the depths": {
    "name": "Mace of the Depths",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "This formerly ordinary mace was twisted by Arachna's son after plucking it from a hapless victim. Though he has no reason to use it himself, some believe the Son of Arancha keeps it as reminder to his kin to not cross him as he did his mother.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "Summons: Circling spider around spawn.",
      "Lifetime: 10 seconds",
      "Burst Cooldown: 0.4 seconds",
      "Summon damage per shot: 300 base, +2 per SPD over 44"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "mad javelin": {
    "name": "Mad Javelin",
    "tier": "UT",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "Oryx's most versatile bowmen receive javelin training, requiring a steady hand and perfect focus to inflict devastating damage.",
    "mpCost": 120,
    "cooldown": 3,
    "stats": [
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEX",
        "value": -3,
        "text": "-3 DEX"
      }
    ],
    "specials": [
      "Mental Click: 33% chance of increasing attack by a further 10",
      "Damage per shot: 1400 base, +35 per ATT over 55"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "magic protective matrix": {
    "name": "Magic Protective Matrix",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Standard issue armor for Commander Calbrik's fleet. It stores energy to power a defensive shield when its wearer needs it most. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "specials": [
      "Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750
  },
  "makakoyumi": {
    "name": "Makakoyumi",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A bow believed to have only been fired in dissent against the heavens. In retribution, the empyrean rulers have cursed this device to tether its wielders in shackles of divine light.",
    "shots": [
      {
        "damage": "800",
        "shots": 1,
        "rofPct": 33,
        "range": 7.5,
        "armorPiercing": false
      },
      {
        "damage": "20–40",
        "shots": 1,
        "rofPct": 200,
        "range": 2.8,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Divine Disfavor: Forced slowed whilst shooting."
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "makeshift blowpipe": {
    "name": "Makeshift Blowpipe",
    "tier": "ST",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "Fully functional, but barely keeping itself together, users of this blowpipe benefit greatly from its powerful sting.",
    "mpCost": 60,
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      }
    ],
    "specials": [
      "Damage per shot: 362.5 base, +4 per ATT over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "mantle of skuld": {
    "name": "Mantle of Skuld",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "With little need for conventional armor, Skuld prefers to empower her magic arts even further.",
    "stats": [
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "mantle of the monarchy": {
    "name": "Mantle of the Monarchy",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The lavish robes of the kingdom's royalty, outfitted with pauldrons on both shoulders for a more distinguished appearance. A sinister presence remains channeled through the draping fabric.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "VIT",
        "value": 20,
        "text": "+20 VIT"
      }
    ],
    "specials": [
      "On Hit: +120HP and Healing [40/s] for 3 seconds when under 80% HP.",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "marble seal": {
    "name": "Marble Seal",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A seal made from the Marble Colossus' head. The power of a pure and mighty paladin still remains within.",
    "mpCost": 135,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Summon an Eye of Marble for 4.5 seconds",
      "Eye Effect: Armored within 3 sqrs",
      "Eye Effect: Damaging within 3 sqrs"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "masamune": {
    "name": "Masamune",
    "tier": "T12",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A magnificent legendary blade which only cuts those who deserve death.",
    "shots": [
      {
        "damage": "145–195",
        "shots": 1,
        "rofPct": 100,
        "range": 4.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies"
    ],
    "feedPower": 450
  },
  "maw of malignance": {
    "name": "Maw of Malignance",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "Deep within the blood, cartilage, and twisted bone lies the cranium of a once-human victim.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "On Ability Use: Toss a horrific maw that lasts 5 seconds",
      "Healing: 50 HP/s",
      "Max Heal Targets: 5 players",
      "Range: 5 tiles"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "mechanical mace": {
    "name": "Mechanical Mace",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "A wicked mace constructed by Dr. Terrible to impose the Mad God's will. It stands as one of Oryx's greatest attempts at merging magic and technology.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      }
    ],
    "specials": [
      "On Ability Use: Summons an exalted Oryx Eye.",
      "Cooldown: 30 seconds.",
      "Damage: 375 - 525",
      "Summon damage per shot: 167.5 base, +5 per VIT over 24",
      "Summon damage per shot: 450 base, +5 per VIT over 24"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "mechraptor sigil": {
    "name": "Mechraptor Sigil",
    "tier": "ST",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "This device was forged by an engineer attempting to artificially recreate the ways of the druid. Using it allows for not only summoning robotic raptor companions, but to form a suit of armor that might be piloted to lead them.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Transformation: When the meter is full switch the ability to take the form of the Raptor for 10s. Gaining 25 Att, 100 Vit, and improving the ability attack and summons. Reduces weapon range by 30%",
      "Damage per shot: 312.5 base, +4 per WIS over 42",
      "[Raptor Form] Damage per shot: 312.5 base, +4 per WIS over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Raptor Form",
      "Soulbound"
    ]
  },
  "memento mori": {
    "name": "Memento Mori",
    "tier": "ST",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "I found a great spectre floating above me. He reached out and granted me his cranium.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Does not heal.",
      "Summon damage per shot: 565 base, +4 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "mercy's bane": {
    "name": "Mercy's Bane",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Skuld enchanted this signature armor by channeling Oryx's relentless rage into its metal plates. This aura of anger now grants the strength of unbridled fury to anyone reckless enough to wear it themselves.",
    "stats": [
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "midnight star": {
    "name": "Midnight Star",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "Legends speak of a star touched by Horizon that pierces through the light of the heavens. As eons passed, the caged tyrant sharpened broken scales like razorblades, imbuing his hatred as inky black darkness to forge a dark myth into reality.",
    "mpCost": 85,
    "stats": [
      {
        "stat": "SPD",
        "value": 10,
        "text": "+10 SPD"
      }
    ],
    "specials": [
      "Afterimages: 3 extra afterimages follow each star",
      "Damage per shot: 450 base, +12 per SPD over 65"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 700
  },
  "mighty stein": {
    "name": "Mighty Stein",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "A mighty mug for a mighty drink! Be merry! Sprite Credits: Dappertron",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      }
    ],
    "specials": [
      "Poison damage: 800 base, +18 per VIT over 30",
      "Impact damage: 400 base, +9 per VIT over 30",
      "Extra damage taken, %: 9 base, +0.175 per VIT over 30",
      "Radius: 5.5 base, +0.04 per VIT over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 650,
    "forgefire": 500
  },
  "mischief": {
    "name": "Mischief",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A whimsical dagger surrounded by a maelstrom of spiritual energy. Its desirability lies in its uniquely chaotic nature.",
    "shots": [
      {
        "damage": "70–300",
        "shots": 1,
        "rofPct": 105,
        "range": 5.2,
        "armorPiercing": false
      },
      {
        "damage": "40–100",
        "shots": 1,
        "rofPct": 13,
        "range": 5.2,
        "armorPiercing": true
      },
      {
        "damage": "20–110",
        "shots": 1,
        "rofPct": 25,
        "range": 5.2,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "mithril chainmail": {
    "name": "Mithril Chainmail",
    "tier": "T6",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Chainmail made with reinforcing mithril ribs.",
    "stats": [
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 41
  },
  "mithril dagger": {
    "name": "Mithril Dagger",
    "tier": "T7",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "An extremely sharp dagger made from the strongest and most desirable of all metals.",
    "shots": [
      {
        "damage": "70–140",
        "shots": 1,
        "rofPct": 105,
        "range": 5.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 53
  },
  "molten mantle": {
    "name": "Molten Mantle",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A suffocating black smoke began to pour out, consuming the young enchantress. As her soul and mind burned to dust, the fibers of this robe were strangely unscathed.",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "morning star of reckoning": {
    "name": "Morning Star of Reckoning",
    "tier": "T14",
    "subtype": "Morning Star",
    "gearTypeSummary": "Short-range 5-shot wand subtype with huge close-range burst.",
    "description": "A golden morning star of unrelenting power, created for the sole purpose of the destruction.",
    "shots": [
      {
        "damage": "90–125",
        "shots": 2,
        "rofPct": 15,
        "range": 6.4,
        "armorPiercing": false
      },
      {
        "damage": "90–125",
        "shots": 2,
        "rofPct": 50,
        "range": 6.4,
        "armorPiercing": false
      },
      {
        "damage": "90–125",
        "shots": 1,
        "rofPct": 90,
        "range": 6.4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 950
  },
  "motivational megaphone": {
    "name": "Motivational Megaphone",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A faintly magical device used by Griefkeeper Zole to amplify his own voice throughout the Penitentiary's cell branch. Peculiarly, speaking into it warps any attempts at encouragement into toxic insults.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Long-Range Assault: Buffs are centered on cursor instead of on user",
      "Party Effect: Within 4 sqrs Berserk for 4 seconds",
      "On hitting at least 1 target: Gain Healing for 3 seconds",
      "Damage: 800 base, +30 per WIS over 65"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "murky toxin": {
    "name": "Murky Toxin",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "A deadly substance concocted with ingredients found in the sewers.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Poison damage: 900 base, +13 per DEX over 70",
      "Extra damage taken, %: 10.5 base, +0.2 per DEX over 70",
      "Radius: 2.5 base, +0.01 per DEX over 70",
      "Poison damage: 450 base, +13 per ATT over 60",
      "Extra damage taken, %: 8 base, +0.2 per ATT over 60",
      "Radius: 5 base, +0.025 per ATT over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "necrofish poison": {
    "name": "Necrofish Poison",
    "tier": "T7",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "The oceanic Necrofish's highly noxious poisons, secreted from its spines to befoul entire swaths of the seas.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Poison damage: 1250 base, +21 per WIS over 50",
      "Impact damage: 400 base, +3.6 per WIS over 50",
      "Extra damage taken, %: 10.5 base, +0.25 per WIS over 50",
      "Radius: 5.5 base, +0.025 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "necronomicon": {
    "name": "Necronomicon",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "A tattered tome possessing the forbidden knowledge of pagan priests of old. It speaks of casting terrible curses upon opponents, but such impure power comes at a cost.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "Heal: 140 base, +1.36 per WIS over 76",
      "Damage per shot: 400 base, +3.3 per WIS over 76"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Tradeable"
    ],
    "forgefire": 500
  },
  "neo acidic slasher": {
    "name": "Neo Acidic Slasher",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Modified with even more rainwater this weapon has become too heavy to wield for most. Its strikes are now reminiscent of the earthquakes that have been plaguing Forax ever since Neo Energy was infused into the planet.",
    "shots": [
      {
        "damage": "650–700",
        "shots": 1,
        "rofPct": 40,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "awakened": "Neo Acidic Awakening (Extra Piercing Shots)",
    "forgefire": 500
  },
  "neo blazon bow": {
    "name": "Neo Blazon Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Reinforced with katalonian laser technology this bow is now brighter than the star that birthed it. Any who lay eyes upon it run the risk of going blind.",
    "shots": [
      {
        "damage": "65–130",
        "shots": 1,
        "rofPct": 200,
        "range": 7.59,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      }
    ],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo comet of calamity": {
    "name": "Neo Comet of Calamity",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Upon the coronation of King Suesogian I, a meteor shower was ushered with the power of this staff. Many on Malogia consider the king to be the fabled Nizos as if it were a mere prophecy. The truth is that the great lord Nizos vanished when Malogia needed it the most.",
    "shots": [
      {
        "damage": "200–235",
        "shots": 2,
        "rofPct": 40,
        "range": 9,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo corrosion cutter": {
    "name": "Neo Corrosion Cutter",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "An easy way to create an acid blade is to pour acid in a hunger's hollow fang. Once frozen its edge will be both sharp and corrosive. This technique is even more effective when using a starvation's fang.",
    "shots": [
      {
        "damage": "250–270",
        "shots": 1,
        "rofPct": 70,
        "range": 5,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo dueling daggers": {
    "name": "Neo Dueling Daggers",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "These sentient daggers share some similarities with Bubblars such as their way to duplicate themselves. With three daggers in hand it becomes trivial to be influenced by them and start slashing friends and foes alike.",
    "shots": [
      {
        "damage": "90–105",
        "shots": 2,
        "rofPct": 120,
        "range": 5.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Passes Obstacles",
      "Soulbound"
    ],
    "awakened": "Bubbling Scourge",
    "forgefire": 500
  },
  "neo entropy reactor": {
    "name": "Neo Entropy Reactor",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Once pure neo energy is added in an incomprehensible reaction occurs one that approaches the limit of time and space as we know it. One could power any technology they could think of using this reactor.",
    "stats": [],
    "specials": [
      "Neo Alien Catalyst: Gain strength based on the amount of Neo Alien Gear you wear.",
      "Effect: Restores 175 HP when taking damage when below 300 HP.",
      "Cooldown: 60 seconds.",
      "On Taking Damage: 5% chance to trigger one of the Neo Alien Cores effects.",
      "Cooldown: 15 seconds."
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "neo fitted protective matrix": {
    "name": "Neo Fitted Protective Matrix",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Specially commissioned armor used by the Calbrik Guard, the most elite soldiers from Commander Calbrik's fleet. It is enhanced by incorporating neo energy in its shield system providing better durability.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      }
    ],
    "specials": [
      "Neo Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "awakened": "Matrix Enhancements (Katalonian DEX / Foraxian SPD / Malogian VIT / Untarian WIS)",
    "forgefire": 500
  },
  "neo foramite staff": {
    "name": "Neo Foramite Staff",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "The increased intensity of acid rains has weakened even the highly resistant foramite. This weakness allows for more acid to flow increasing the lethality of this staff.",
    "shots": [
      {
        "damage": "105–130",
        "shots": 1,
        "rofPct": 70,
        "range": 10.5,
        "armorPiercing": false
      },
      {
        "damage": "94–117",
        "shots": 2,
        "rofPct": 55,
        "range": 10.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo heavy protective matrix": {
    "name": "Neo Heavy Protective Matrix",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Specially commissioned armor used by the Calbrik Guard, the most elite soldiers from Commander Calbrik's fleet. It is enhanced by incorporating neo energy in its shield system providing better durability.",
    "stats": [
      {
        "stat": "DEF",
        "value": 26,
        "text": "+26 DEF"
      }
    ],
    "specials": [
      "Neo Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "awakened": "Matrix Enhancements (Katalonian DEX / Foraxian SPD / Malogian VIT / Untarian WIS)",
    "forgefire": 500
  },
  "neo laser rifle": {
    "name": "Neo Laser Rifle",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Rebuilt using blueprints and materials found through-out the galaxy, this modified Laser Rifle is outlawed by most galactic regulations due to its catastrophic destructive prowess. It is considered a doomsday device by most of the universe.",
    "shots": [
      {
        "damage": "100–140",
        "shots": 4,
        "rofPct": 35,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [
      "Neo Alien Gear",
      "On Enemy Hit: 25% to fire a homing rocket that explodes near enemies.",
      "Homing Rocket: Deals 450-550 damage in a 3 square radius, scaling with your Attack and Status Effects"
    ],
    "tags": [
      "Neo Alien",
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "neo loaded core": {
    "name": "Neo Loaded Core",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The different kind of neo energy are harmonized together in this core. The end result is a core that can generate almost limitless energy.",
    "stats": [],
    "specials": [
      "Neo Alien Catalyst: Gain strength based on the amount of Neo Alien Gear you wear."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "neo magic protective matrix": {
    "name": "Neo Magic Protective Matrix",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Specially commissioned armor used by the Calbrik Guard, the most elite soldiers from Commander Calbrik's fleet. It is enhanced by incorporating neo energy in its shield system providing better durability.",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [
      "Neo Alien Gear",
      "Effect: Taking damage when below 50% HP gain Invulnerable for 1.4 seconds.",
      "Effect: Taking damage when below 50% HP gain Dazed for 5 seconds.",
      "Cooldown: 180 seconds."
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "awakened": "Matrix Enhancements (Katalonian DEX / Foraxian SPD / Malogian VIT / Untarian WIS)",
    "forgefire": 500
  },
  "neo moonbeam blade": {
    "name": "Neo Moonbeam Blade",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "This dual-bladed version reflects additional moonlight when spinning the blade creating a stronger beam. This was the original theory behind this weapon. In practice simply throwing it to directly cut targets is more effective.",
    "shots": [
      {
        "damage": "180",
        "shots": 1,
        "rofPct": 111,
        "range": 11.4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo reality reactor": {
    "name": "Neo Reality Reactor",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This reactor no longer obeys the rules of the world. It is capable of even restarting the universe itself, creating a new reality in the owners' image. Technology has surpassed the realm of the divine.",
    "stats": [],
    "specials": [
      "Neo Alien Catalyst: Gain strength based on the amount of Neo Alien Gear you wear.",
      "Effect: Restores 200 HP and 100 MP when taking damage when below 300 HP.",
      "Cooldown: 60 seconds.",
      "On Taking Damage: 10% chance to trigger one of the Neo Alien Cores effects.",
      "Cooldown: 10 seconds."
    ],
    "tags": [
      "Neo Alien",
      "Soulbound"
    ],
    "forgefire": 1600
  },
  "neo snowblind wand": {
    "name": "Neo Snowblind Wand",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Every bit of Untaris has been taken over by Tarul, even the frozen crystal that enamors this very wand. All it's good for now is expanding the cosmic parasite's vision of the universe.",
    "shots": [
      {
        "damage": "230–260",
        "shots": 1,
        "rofPct": 85,
        "range": 6.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 500
  },
  "neo warlord wand": {
    "name": "Neo Warlord Wand",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Katalund once had its own intelligent organic life, they ravaged the planet with constant battles over territory. It is unknown how their civilization came to an end but it can be certain they once used wands like this one to take over the world.",
    "shots": [
      {
        "damage": "105–150",
        "shots": 1,
        "rofPct": 110,
        "range": 9,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Neo Alien Gear"
    ],
    "tags": [
      "Neo Alien",
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "awakened": "Stinger Shards",
    "forgefire": 500
  },
  "noble mandolin": {
    "name": "Noble Mandolin",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "Endless melodies from this fine instrument once filled the halls of the castle. It is without any apparent wear, yet even the most upbeat tune sounds somber when it is played.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Self Only: On use, lowers your shot speed by half for 4 seconds."
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "oceanic apparel": {
    "name": "Oceanic Apparel",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Woven together from the silk of the oceanic Deepstriders, this robe is completely resistant to the tides of the ocean. Such garments are commonplace for royal Slurp attire.",
    "stats": [
      {
        "stat": "HP",
        "value": 55,
        "text": "+55 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "ocular entrapment": {
    "name": "Ocular Entrapment",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A questionably sentient artifact smuggled from the Penitentiary's administration branch. Repeatedly irritating the summoned entity causes it to spew corrosive tears in a large area.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [
      "Eyebawl Toss: Summon a lingering eyebawl that lasts for 10 seconds",
      "Upon repeated throws targeting an Eyebawl, it deals 1200 damage within 6 sqrs",
      "Eyebawl Damage Cooldown: 0.8 seconds",
      "Eyebawl Toss Cooldown: 2 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "omnipotence ring": {
    "name": "Omnipotence Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An unfathomable amount of strength pulses through this ring. Only the most righteous mortals can touch this ring and live.",
    "stats": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "MP",
        "value": 90,
        "text": "+90 MP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1500,
    "forgefire": 900
  },
  "oppressor's staff": {
    "name": "Oppressor's Staff",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Initially built solely for Oryx's reckless use, the construction of this staff proved potent enough to mass produce for Oryx's champions. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "250–280",
        "shots": 1,
        "rofPct": 75,
        "range": 7.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "orb of aether": {
    "name": "Orb of Aether",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "This Orb creates a concentrated area of energy. The energy is so dense at its core that foes are paralyzed.",
    "mpCost": 125,
    "stats": [],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Aether Trap: On ability use spawns a slowing and paralyzing Trap lasts 5 seconds, 3 second cooldown.",
      "Slow: 4.5 radius",
      "Paralyze: 2.5 radius"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "orb of conflict": {
    "name": "Orb of Conflict",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "This orb of ancient bloodstone has a dark reputation of twisting those who wield it.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume Hex on an enemy: Rend the enemies soul creating a soulshard that lasts for 8 seconds. Additional shards are created every 25 hex consumed.",
      "Soulshard: Slowly follows enemies pulsing 300 damage within 5 tiles every 1.2 seconds. Costs 1.5 summon power.",
      "Hex damage: 350 base, +7 per ATT over 50",
      "Damage per hex stack: 20 base, +0.25 per ATT over 50",
      "Damaging seconds: 2 base, +0.1 per ATT over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "orb of conquest": {
    "name": "Orb of Conquest",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "Oryx's sentries use these cursed orbs as their watchful eyes, maintaining and enforcing the Mad God's constant rule across the realm.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume Hex on an enemy: Unleash a burst of 4 spiraling projectiles on the enemy. They deal 120-180 damage plus 2 damage per Defense over 20. Gains 2 additional projectiles every 25 stacks.",
      "Conquerer's Energy: Increase your defense by 10 for 8 seconds. 15 second cooldown.",
      "Hex damage: 300 base, +5 per DEF over 20",
      "Damage per hex stack: 12 base, +0.2 per DEF over 20",
      "Radius: 3.5 base, +0.1 per DEF over 20"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "orb of sweet demise": {
    "name": "Orb of Sweet Demise",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "A magical honeycomb that was once crucial in repelling an assault from the Hornet Rebellion.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume 25 Hex on an enemy: Increases slow duration on that target to 5 seconds and 7 seconds at 50 stacks.",
      "Consume 50 Hex on an enemy: Apply weak for 3 seconds. Increasing by 2 seconds every 25 additional stacks.",
      "Hex damage: 375 base, +10 per WIS over 50",
      "Damage per hex stack: 10 base, +0.3 per WIS over 50",
      "Radius: 2 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 200,
    "forgefire": 60
  },
  "ornate armor": {
    "name": "Ornate Armor",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "To my shock, a spirit arose from the lamp and thanked me for freeing him. The Genie would only allow me access to the contents of the lamp if I proved myself against his vast spiritual power.",
    "stats": [
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [
      "On taking at least 20 damage: Healing for 5 seconds",
      "Cooldown: 20 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "oryx's escutcheon": {
    "name": "Oryx's Escutcheon",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "An enormous shield decorated with the crest of Oryx, an infamous symbol of oppression dreaded across the realm.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      }
    ],
    "specials": [
      "On Ability Use: Summons three consecutive Exalted Beams that each deal 1000-1200 damage in a 2.75 square radius, inflicting Stunned for 2 seconds",
      "Max Cast Range: 3.0 squares"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "oryx's greatsword": {
    "name": "Oryx's Greatsword",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Forged eons ago in the fires of Shaitan's domain, this infamous blade has cut down countless mighty heroes throughout the ages.",
    "shots": [
      {
        "damage": "185–215",
        "shots": 1,
        "rofPct": 120,
        "range": 3.5,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ]
  },
  "overalls of endurance": {
    "name": "Overalls of Endurance",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The cloth does nothing to soften incoming attacks, but the blows only make the wearer angrier.",
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On taking at least 20 damage: +5 DEX for 4 seconds.",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "overclocking amulet": {
    "name": "Overclocking Amulet",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Placing this trinket into an appropriate slot found on Steamworks machines activates their overclock drastically increasing output. The increased speed causes a greater amount of wear on the parts of the machine, usage of this item is only authorized to higher ranking Kogbolds.",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": -8,
        "text": "-8 DEF"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Kogbold Spirit",
    "feedPower": 800,
    "forgefire": 900
  },
  "overwhelming axehead": {
    "name": "Overwhelming Axehead",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "An extremely heavy axehead salvaged from Griefkeeper Zole's rather bulky choice of weaponry. Throwing it takes a tremendous amount of effort, but it has the capacity to obliterate everything in its path.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Unstoppable Force: Launches a giant projectile with 7 hitboxes",
      "Relentless Recharge: On shooting after ability use, restore 2MP/shot for 5s.",
      "Damage per shot: 425 base, +5 per DEX over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "parasitic concoction": {
    "name": "Parasitic Concoction",
    "tier": "ST",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "Swarming cells fill this jar, prepared to bind to whatever may foolishly approach them.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "VIT",
        "value": -2,
        "text": "-2 VIT"
      }
    ],
    "specials": [
      "Poison damage: 750 base, +19 per WIS over 50",
      "Extra damage taken, %: 7.5 base, +0.2 per WIS over 50",
      "Radius: 2.67 base, +0.025 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "peacekeeper": {
    "name": "Peacekeeper",
    "tier": "UT",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "A veritable artifact from the forgotten splendor of a kingdom none wish to remember. No matter the craftsmanship of its gilded design, this unwelcome sight is now only a sobering reminder of a mistake without regret.",
    "mpCost": 135,
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Summon damage per shot: 175 base, +1 per DEF over 9",
      "Summon damage per shot: 550 base, +3 per ATT over 42",
      "Summon damage per shot: 125 base, +2 per DEX over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "penetrating blast spell": {
    "name": "Penetrating Blast Spell",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "This spell's destructive power is so notorious that casting it was banned for many generations.",
    "mpCost": 85,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      }
    ],
    "specials": [
      "Damage per shot: 350 base, +3 per VIT over 35",
      "Shots: 8 base, +0.05 per VIT over 35"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 700
  },
  "pernicious peridot": {
    "name": "Pernicious Peridot",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A cursed gemstone imbued with numerous plagues. While unfavorable to one's stamina, it proves itself useful with the associated resistances.",
    "stats": [
      {
        "stat": "HP",
        "value": 150,
        "text": "+150 HP"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "pharaoh's requiem": {
    "name": "Pharaoh's Requiem",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "An unusually crafted lute with an ancient style of construction, meant to produce soothing sounds of deep sleep and keep wrathful gods dormant.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Pharaoh's Wrath: Summons a Pharaoh's mask on the cursors location that inflicts Weak for 3 secs within 3 sqrs every 1 sec",
      "Pharaoh's Ward: Upon taking at least 50 damage, protects you with Armored on Self for 3 secs. Inflicts Weak on enemies for 5 secs within 5 sqrs",
      "Pharaoh's Ward Cooldown: 15 seconds",
      "Party Effect: Within 4.5 sqrs Inspired for 4 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 1000,
    "forgefire": 700
  },
  "pirate king's cutlass": {
    "name": "Pirate King's Cutlass",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Used only by the pirates who would make themselves kings, this cutlass is said to be cursed as each Pirate King seems to be killed rather unexpectedly.",
    "shots": [
      {
        "damage": "180–230",
        "shots": 1,
        "rofPct": 130,
        "range": 3.3,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Molecular Blade",
    "feedPower": 800,
    "forgefire": 500
  },
  "pixie-enchanted sword": {
    "name": "Pixie-Enchanted Sword",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Pixies are often a more aggressive fae. It makes great sense that they would provide heroes with swords as fine as this.",
    "shots": [
      {
        "damage": "75–90",
        "shots": 4,
        "rofPct": 100,
        "range": 4.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "plague poison": {
    "name": "Plague Poison",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "A foul poison harvested from the corpses of plague victims. It infects many targets, but kills slowly.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Poison damage: 1000 base, +17 per WIS over 50",
      "Extra damage taken, %: 8.5 base, +0.15 per WIS over 50",
      "Radius: 9 base, +0.05 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 1000,
    "forgefire": 500
  },
  "planefetter orb": {
    "name": "Planefetter Orb",
    "tier": "T6",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "An orb of astral amethyst, crystallized beneath the titanic mountains of the earth plane and used to secure dangerous creatures in distant realms.",
    "mpCost": 105,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Consume 25 Hex on an enemy: Apply petrify for 3 seconds.",
      "Hex damage: 550 base, +7 per WIS over 50",
      "Damage per hex stack: 15 base, +0.25 per WIS over 50",
      "Radius: 3.5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling"
    ],
    "feedPower": 380
  },
  "polarity poison": {
    "name": "Polarity Poison",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "A perfectly concentrated blend of elemental forces, primed to diverge into an explosive result if the seal is ever broken. This flawless balance is believed to be the key to a still greater power.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [
      "Poison damage: 1250 base, +20 per WIS over 50",
      "Extra damage taken, %: 5 base, +0.2 per WIS over 50",
      "Radius: 3 base, +0.02 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "predator bow": {
    "name": "Predator Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Not one for long distance combat himself, Oryx leaves archery training in the hands of former realm heroes who defected to his side. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "110–170",
        "shots": 1,
        "rofPct": 100,
        "range": 6.3,
        "armorPiercing": false
      },
      {
        "damage": "25",
        "shots": 4,
        "rofPct": 75,
        "range": 6.3,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "primal arcana": {
    "name": "Primal Arcana",
    "tier": "UT",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "This deeply profaned magitech haunts those who bear it with distant, unending screams. One's conscience must be far beyond all reason to use its tremendous and varied powers without vacillation.",
    "mpCost": 105,
    "stats": [
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [
      "Effect: Your weapon fires three more bullets, each dealing 65-80 plus 1 for every 2 Dex over 60 damage.",
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Damage per shot: 110 base, +0.5 per DEX over 60"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "prism of apparitions": {
    "name": "Prism of Apparitions",
    "tier": "T6",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A deep blue prism of sun cut topaz, used by doppelganger spies to aid in their vile missions of assassination and murder.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [],
    "feedPower": 380
  },
  "prism of dancing swords": {
    "name": "Prism of Dancing Swords",
    "tier": "UT",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "This prism has a deep flaw that causes it to scatter light in two directions.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 750,
    "forgefire": 500
  },
  "prism of dire instability": {
    "name": "Prism of Dire Instability",
    "tier": "UT",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "Seemingly bleak at first, this prism has erratic magical properties looming inside, which affect the light it scatters in unforeseen ways.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "prism of reveries": {
    "name": "Prism of Reveries",
    "tier": "T7",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A scintillating prism of duplicity, infiltrating the deepest corners of the mind to awaken phantasmic entities that embody hatred and fear.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 570
  },
  "prism of shattered light": {
    "name": "Prism of Shattered Light",
    "tier": "UT",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "This prism's light-storing ability makes it essential equipment for Oryx's recon squad, granting them unmatched efficiency in any scenario.",
    "mpCost": 85,
    "stats": [
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "Upper Hand: +15 attack for 4 seconds when used above 50% HP",
      "Cooldown: 6 seconds",
      "Tactical Retreat: Invisible for 6 seconds when used below 50% HP",
      "Cooldown: 7 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 100
  },
  "pulsating wand": {
    "name": "Pulsating Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A wand fashioned from a familiar ordinary willow. Its pulsating glow is akin to a heartbeat.",
    "shots": [
      {
        "damage": "65–95",
        "shots": 1,
        "rofPct": 150,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "Subsequent shots become larger and then smaller again."
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "pyro sheath": {
    "name": "Pyro Sheath",
    "tier": "ST",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "This sheath can be a great tool in the hands of an experienced Kensei.",
    "mpCost": 100,
    "cooldown": 4,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Max Dash Distance: 2 tiles",
      "Trail Damage: 2200",
      "Multiplier: 50% to DEF",
      "Each stack lasts for 10 seconds",
      "On Wearing the Full Set: Bullets deal 600 damage and travel longer distance",
      "On Third Dash: 3 more shots"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "quartermaster scabbard": {
    "name": "Quartermaster Scabbard",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "A foreign sheath stolen from unknown lands by the crew of Davy Jones. Now phantoms, the headstrong ghost pirates have misused this delicate instrument as a rapier holder, twisting its effects with their chaotic ways.",
    "mpCost": 110,
    "cooldown": 3,
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      }
    ],
    "specials": [
      "Max Dash Distance: 7 tiles",
      "Trail Damage: 1000",
      "Multiplier: 8/12/17/23/30 % to MAXHP",
      "Each stack lasts for 10 seconds",
      "On Channeling: Spawns decoy for 4 seconds",
      "On Dash: Healing for 5 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "quartz cutter": {
    "name": "Quartz Cutter",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "Though its composition is merely a sharp crystal embedded in a rock, this naturally formed blade glistens with light, carving a path for its wielder to use.",
    "shots": [
      {
        "damage": "80–95",
        "shots": 3,
        "rofPct": 80,
        "range": 5.25,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ]
  },
  "queen's stinger": {
    "name": "Queen's Stinger",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The blade of this dagger was once the enormous Killer Bee Queen's stinger. It remains exceptionally sharp, and could easily cut through even the heaviest of armor in a single strike.",
    "shots": [
      {
        "damage": "150–170",
        "shots": 1,
        "rofPct": 105,
        "range": 5,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "awakened": "Buzzing Bullets",
    "forgefire": 900
  },
  "quiver of shadows": {
    "name": "Quiver of Shadows",
    "tier": "UT",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "A mysterious quiver formed of corruption and dark matter. Its ethereal existence creates a small implosion of nearby atmosphere when drawn.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": -2,
        "text": "-2 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 450 base, +5 per DEF over 9"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "quiver of shrieking specters": {
    "name": "Quiver of Shrieking Specters",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "A quiver not meant for the corporeal realm. When used by a mortal, it creates a momentary rift between death and life, briefly releasing the chilling screams of the lost.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 125 base, +4 per SPD over 41"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "quiver of thunder": {
    "name": "Quiver of Thunder",
    "tier": "UT",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "This strange quiver was created in a forgotten age by a lost tribe of Dark Elves.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Damage per shot: 1025 base, +40 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "radiant heart": {
    "name": "Radiant Heart",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "What serves as the life support for all of the artificial creatures constructed by the Crystal Entity is also capable of bestowing strength and energy to organic life.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "rage claws": {
    "name": "Rage Claws",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "Oryx's unseen strikers wield these serrated claws for precise and deadly slashes to make an example out of the Mad God's most hated adversaries.",
    "mpCost": 105,
    "stats": [],
    "specials": [
      "Killer Instinct: 33% chance to boost attack or dexterity by 15 for 3 seconds.",
      "Shots: 3 slashes from both sides of the player",
      "Damage per shot: 325 base, +5 per ATT over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "rags of the host": {
    "name": "Rags of the Host",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "The parasites wait until the most opportune time, then strike at their targets. They become hosts to a greater evil.",
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "VIT",
        "value": -4,
        "text": "-4 VIT"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "rain maker": {
    "name": "Rain Maker",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A sodden artifact held by Genji to stir nearby moisture into a torrent of localized rain. Only the Sage can extract its full potential, gracefully guiding the morning dew into a lasting downpour.",
    "mpCost": 0,
    "cooldown": 5,
    "stats": [
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "While Key Held and Shooting",
      "Rain falls 4.5 tiles away in the direction of your cursor",
      "Mana Cost",
      "Drains 68 MP/sec while shooting",
      "Rain: Deals 500-550 armor piercing damage"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "ray katana": {
    "name": "Ray Katana",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A great katana charged with the power of the sun itself.",
    "shots": [
      {
        "damage": "160",
        "shots": 1,
        "rofPct": 111,
        "range": 6.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Enemy Hit: Fire a 4 projectile beam, dealing 111 armor piercing damage per shot.",
      "Gains an extra projectile for every 4 defense past 25",
      "Cooldown: 1 second",
      "Shots: 4 base, +0.25 per DEF over 25"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 700,
    "forgefire": 700
  },
  "recurring terror spell": {
    "name": "Recurring Terror Spell",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "Believed to have been lost in a bygone era, this spell was recovered from ruins infested by horrific creatures of unknown origin. The scroll is still steeped with parasitic organisms.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "HP",
        "value": -20,
        "text": "-20 HP"
      },
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 325 base, +5 per ATT over 55"
    ],
    "tags": [
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "reikoku": {
    "name": "Reikoku",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "First summer storm cloud Inflicting a thousand cuts Brilliance, then ash.",
    "shots": [
      {
        "damage": "80–90",
        "shots": 2,
        "rofPct": 100,
        "range": 4.76,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ]
  },
  "reinforced root armor": {
    "name": "Reinforced Root Armor",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "A breastplate crafted from sturdy plantlife and shards of iron. The plants seem to react when hit heavily.",
    "stats": [
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      }
    ],
    "specials": [
      "When wearing \"Traveler's Trinket\": +20 Vit for 4 seconds when hit for at least 40 damage.",
      "Cooldown: 6 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "resplendent bow": {
    "name": "Resplendent Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "I courageously descended into the ruins, only to be bombarded with cactus spines as sharp as arrows.",
    "shots": [
      {
        "damage": "250–325",
        "shots": 2,
        "rofPct": 35,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ]
  },
  "resurrected warrior's armor": {
    "name": "Resurrected Warrior's Armor",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "A worn and battered suit of armor embedded with a mystic gem that flows with magical strength.",
    "stats": [
      {
        "stat": "MP",
        "value": 150,
        "text": "+150 MP"
      },
      {
        "stat": "DEF",
        "value": 17,
        "text": "+17 DEF"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [
      "Mystic Gem: On taking more than 40 damage gain Energized for 3 seconds",
      "Cooldown: 6 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 900,
    "forgefire": 500
  },
  "ring of decades": {
    "name": "Ring of Decades",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Cut from a fallen star, a deep purple emanating an unearthly glow, hinting at the power fused within.",
    "stats": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 350
  },
  "ring of exalted health": {
    "name": "Ring of Exalted Health",
    "tier": "T5",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A huge, flawless topaz set in a stunningly beautiful gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      }
    ],
    "specials": [],
    "tags": [],
    "feedPower": 300
  },
  "ring of pagan favor": {
    "name": "Ring of Pagan Favor",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "When the arduous path to anointment is complete, the priest is decorated with this symbolic ring of servitude, modeled after Oryx's famed warriors.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "ring of paramount dexterity": {
    "name": "Ring of Paramount Dexterity",
    "tier": "T4",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A very large citrine set in a dazzling gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 113
  },
  "ring of paramount health": {
    "name": "Ring of Paramount Health",
    "tier": "T4",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A very large topaz set in a dazzling gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 113
  },
  "ring of paramount magic": {
    "name": "Ring of Paramount Magic",
    "tier": "T4",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A very large amethyst set in a dazzling gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 113
  },
  "ring of paramount speed": {
    "name": "Ring of Paramount Speed",
    "tier": "T4",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A very large emerald set in a dazzling gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 113
  },
  "ring of paramount wisdom": {
    "name": "Ring of Paramount Wisdom",
    "tier": "T4",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A very large sapphire set in a dazzling gold ring.",
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 113
  },
  "ring of pure wishes": {
    "name": "Ring of Pure Wishes",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Many do not realize how powerful a kind wish is.",
    "stats": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "MP",
        "value": 45,
        "text": "+45 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "On shoot with the Healing buff: Gain 4 ATT for 3 seconds, 6 second cooldown."
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "ring of the covetous heart": {
    "name": "Ring of the Covetous Heart",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "As I lifted the stone from its resting place it became readily apparent there was more to it than met the eye...",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ]
  },
  "ring of the inferno": {
    "name": "Ring of the Inferno",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "With the enchantress reduced to ash, the stone burst, scattering the relics of the mystic into the realm's lava fissures. They have since awaited a daring hero to recover the pieces from the clutches of demons.",
    "stats": [
      {
        "stat": "HP",
        "value": 25,
        "text": "+25 HP"
      },
      {
        "stat": "MP",
        "value": 75,
        "text": "+75 MP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "ring of the nile": {
    "name": "Ring of the Nile",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The azure stone makes you feel ready for any situation.",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "MP",
        "value": 75,
        "text": "+75 MP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Ancient's Blessing",
    "feedPower": 800,
    "forgefire": 700
  },
  "ring of the pyramid": {
    "name": "Ring of the Pyramid",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The dolomite stone makes you feel able to stand against anything.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Ancient's Blessing",
    "feedPower": 800,
    "forgefire": 700
  },
  "ritual robe": {
    "name": "Ritual Robe",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A thin hood with a faded golden lace worn for sacrificial ceremonies. It has an aura of evil around it.",
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "robe of the mad scientist": {
    "name": "Robe of the Mad Scientist",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A well-worn robe used for Science!",
    "stats": [
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      },
      {
        "stat": "MP",
        "value": 15,
        "text": "-15% Ability MP Cost"
      }
    ],
    "specials": [
      "Scientist's Expertise: Reduces the Magic casting cost of your Ability by 15%"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 700,
    "forgefire": 500
  },
  "robe of the tlatoani": {
    "name": "Robe of the Tlatoani",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "An ancient ceremonial robe once worn by the Tlatoani.",
    "stats": [
      {
        "stat": "MP",
        "value": 90,
        "text": "+90 MP"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Masked God's Dance",
    "feedPower": 200,
    "forgefire": 60
  },
  "rocky robe": {
    "name": "Rocky Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The practices of the earth mages died out with their bloodline, a consequence of notoriously being rather secretive types. But the traits of this garb, hardy and unyielding, tell much of their ways.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Earth's Blessing: Grants Armored for 5 seconds on ability use when worn with Stonemould Mace",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "ronin's wakizashi": {
    "name": "Ronin's Wakizashi",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "An artifact once wielded by a wandering samurai with no master to serve. It was preserved in the Cursed Library for historical purposes, but it remains just as deadly despite its age.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Damage per shot: 325 base, +3 per WIS over 42",
      "Shots: 2 base, +0.085 per WIS over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 500,
    "forgefire": 500
  },
  "royal guard's cuirass": {
    "name": "Royal Guard's Cuirass",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Armor of the bridge sentinel, adorned with honors which now serve only as a bitter reminder of what once was.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [
      "On Shoot: When in combat, gain invulnerable for 1.6 seconds.",
      "Cooldown: 20 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "runes of knowledge": {
    "name": "Runes of Knowledge",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A stone slab adorned with enigmatic symbols, harkening to an era of ancient technology still shrouded in obscurity. These same inscrutable runes are found etched on surfaces within the Tundra, beckoning those who dare to decipher their secrets.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Rune Carvings: Conjure mysterious runes that deal 110-160 damage every 0.6 seconds to enemies within 5 squares, lasting 6 seconds.",
      "Damage per shot: 160 base, +3.8 per WIS over 42"
    ],
    "tags": [
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "ruthven's rosary": {
    "name": "Ruthven's Rosary",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ruby-beaded necklace, carried by the cadaverous followers of Lord Ruthven.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "ryu's blade": {
    "name": "Ryu's Blade",
    "tier": "ST",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "Calls upon old energy to unleash a swarm of dragon like energy spirits.",
    "mpCost": 85,
    "stats": [
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [
      "Damage per shot: 187.5 base, +8 per DEX over 35",
      "Shots: 4 base, +0.03 per DEX over 35"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "sage's wakibiki": {
    "name": "Sage's Wakibiki",
    "tier": "UT",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "A worn plate from the Sage's armor. Its outwardly poor condition belies a strange, revitalizing effect still flowing within.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      },
      {
        "stat": "WIS",
        "value": 15,
        "text": "+15 WIS"
      },
      {
        "stat": "HP",
        "value": 80,
        "text": "+80% VIT → HP"
      }
    ],
    "specials": [
      "On Ability Use: Summon a Friendly Spirit which slows enemies and zaps them for 150 damage/sec.",
      "The spirit synergizes in the presence of different spirits.",
      "Upgrade Levels",
      "1: Slows within 3 squares.",
      "2: Slows and deals 100 damage/sec within 3 squares.",
      "3: Slows and deals 200 damage/sec within 3 squares."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "saif of the deep": {
    "name": "Saif of the Deep",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "In the right hands, this fluid blade lashes out with stinging water whips. Such adept control over the wild waters is thought to be a sign of great achievement for any swordsman.",
    "shots": [
      {
        "damage": "70–85",
        "shots": 4,
        "rofPct": 70,
        "range": 5.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ]
  },
  "scepter of devastation": {
    "name": "Scepter of Devastation",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "A loathsome scepter that converges the life energy of parasites into a soul-rotting bolt of destruction.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "HP",
        "value": -20,
        "text": "-20 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [
      "Lightning damage: 200 base, +10 per WIS over 50",
      "Lightning targets: 1 base, +0.066667 per WIS over 50",
      "Shock damage: 250 base, +25 per ATT over 65",
      "Shock targets: 1 base, +0.066667 per ATT over 65"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "scepter of fulmination": {
    "name": "Scepter of Fulmination",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "This scepter's blast is so powerful it will slow opponents.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "ATT",
        "value": 2,
        "text": "+2 ATT"
      },
      {
        "stat": "WIS",
        "value": 2,
        "text": "+2 WIS"
      }
    ],
    "specials": [
      "Lightning damage: 150 base, +6 per WIS over 50",
      "Lightning targets: 5 base, +0.166667 per WIS over 50",
      "Shock damage: 60 base, +1.4 per WIS over 50",
      "Shock targets: 2 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 900,
    "forgefire": 500
  },
  "scepter of rust": {
    "name": "Scepter of Rust",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "This electrical rod is actually used to remove rust from machine parts through electrolysis. When used on a living or artificial creature however, the shock causes muscles to tense and circuits to go haywire, reducing the assailant's power.",
    "mpCost": 75,
    "stats": [
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [
      "Lightning damage: 300 base, +5.5 per WIS over 50",
      "Lightning targets: 3 base, +0.166667 per WIS over 50",
      "Shock damage: 90 base, +2 per WIS over 50",
      "Shock targets: 3 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "scholar's seal": {
    "name": "Scholar's Seal",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A symbolic seal gifted to the most renowned philosophers of ancient times.",
    "mpCost": 200,
    "cooldown": 5,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Bonus MP: 34 base, +0.2 per WIS over 50",
      "Healing seconds: 3 base, +0.1 per WIS over 50",
      "Radius: 5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "scorchium stone": {
    "name": "Scorchium Stone",
    "tier": "ST",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "A young enchantress used a rare flame-absorbing stone to capture the lava spirits.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "Every 25 Hex consumed: fires additional shots.",
      "Hex damage: 500 base, +12 per VIT over 30",
      "Damage per hex stack: 10 base, +0.25 per VIT over 30",
      "Radius: 3.5 base, +0.1 per VIT over 30",
      "Damage per shot: 300 base, +3 per VIT over 30"
    ],
    "tags": [
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "seal of blasphemous prayer": {
    "name": "Seal of Blasphemous Prayer",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A seal that is said to briefly borrow the power of the Gods themselves. Some Paladins shun its dark power, others embrace it.",
    "mpCost": 120,
    "cooldown": 5,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Healing seconds: 5 base, +0.1 per WIS over 50",
      "Radius: 5 base, +0.1 per WIS over 50",
      "Damaging seconds: 5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "seal of cubic conundra": {
    "name": "Seal of Cubic Conundra",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A seal granting the user access to other dimensions, though the means by which this is accomplished are unknown.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      }
    ],
    "specials": [
      "Healing seconds: 4 base, +0.1 per WIS over 50",
      "Radius: 4.5 base, +0.1 per WIS over 50",
      "Damaging seconds: 4 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "seal of invocation": {
    "name": "Seal of Invocation",
    "tier": "T7",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A jubilant seal of celebration, granted to the most righteous crusaders as they challenge the evergrowing threat of demonic legions.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Bonus HP: 80 base, +0.2 per WIS over 50",
      "Healing seconds: 4.5 base, +0.1 per WIS over 50",
      "Radius: 4.5 base, +0.1 per WIS over 50",
      "Damaging seconds: 4.5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "seal of the battle god": {
    "name": "Seal of the Battle God",
    "tier": "UT",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "Given to Oryx's most esteemed gladiators, this twisted artifact is capable of focusing all of the wearer's strength into a single blow, mirroring the Mad God's own fighting style.",
    "mpCost": 110,
    "cooldown": 2,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Stagger: When below 50% HP, Armored on self for 2 seconds.",
      "Counter: When above 50% HP, increases attack by 100 for 0.6 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 100
  },
  "seal of the blessed champion": {
    "name": "Seal of the Blessed Champion",
    "tier": "T6",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A holy seal of heavenly omnipotence, given to aid mortal warriors in their fight against chaos and darkness.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Bonus HP: 70 base, +0.2 per WIS over 50",
      "Healing seconds: 4 base, +0.1 per WIS over 50",
      "Radius: 4.5 base, +0.1 per WIS over 50",
      "Damaging seconds: 4 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling"
    ],
    "feedPower": 380
  },
  "seal of the divine": {
    "name": "Seal of the Divine",
    "tier": "T4",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "A consecrated seal of the heavens, shining with divine brilliance and godly power.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Bonus HP: 50 base, +0.2 per WIS over 50",
      "Healing seconds: 3.5 base, +0.1 per WIS over 50",
      "Radius: 4.5 base, +0.1 per WIS over 50",
      "Damaging seconds: 3.5 base, +0.1 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 68
  },
  "seal of the enchanted forest": {
    "name": "Seal of the Enchanted Forest",
    "tier": "ST",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "Protect the helpless, embolden the heroic, slow the progress of evil. - Inscription, in Fae.",
    "mpCost": 115,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      }
    ],
    "specials": [
      "On Use: +250 HP for 6s"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "sealed crystal skull": {
    "name": "Sealed Crystal Skull",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "An undamaged version of a well known archaeological artifact, radiating a potent dark energy. This rare find is coveted by many explorers.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Summon damage per shot: 237.5 base, +0.2 per MP over 355"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 900,
    "forgefire": 500
  },
  "sentinel's sidearm": {
    "name": "Sentinel's Sidearm",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "Use of magical weapons is typically reserved for the king's mage units. For a swordsman to receive such a fine piece of craft was considered a great honor, and perhaps still is.",
    "mpCost": 100,
    "cooldown": 0.8,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Effect: Fire 3 swords that pause and target the nearest enemy."
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "sentry turret": {
    "name": "Sentry Turret",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "Turretsmiths innovate new automated defence measures to help protect the Steamworks, from rapid firing cannons to multiple flails attached to a spinning post.",
    "mpCost": 150,
    "cooldown": 3,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Gun Turret: This turret rapidly fires towards enemies.",
      "Bullets deal 195-295 damage. Turret remains for 6 seconds."
    ],
    "tags": [
      "Form: Flail Turret, Heavy Turret",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "shadow serpent sidearm": {
    "name": "Shadow Serpent Sidearm",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "An angular wakizashi crafted from the core of the Shadow Cube God. In spite of the narrow blade, it can unleash quite a devastating onslaught.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Squarepent: Shoots a slithering trail of projectiles",
      "Segments: 3",
      "Damage per shot: 600 base, +3 per VIT over 42",
      "Shots: 1 base, +0.015 per VIT over 42",
      "Damage per shot: 700 base, +3 per VIT over 42",
      "Damage per shot: +3 per VIT over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "sharktooth sigil": {
    "name": "Sharktooth Sigil",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "This necklace is adorned with the tooth of a great white shark. Druids who familiarize themselves with this item may take on its form becoming the apex of the seas.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Fires 3 Parallel shots, these gain 3.5 damage per spd over 50.",
      "Shark Form: When the meter is full switch the ability to take the form of a Shark for 7s. Granting 25 Spd, 25 Dex, Lethal Strike, and improving the ability. Reduces weapon range by 25%",
      "Stealth: Gain up to 3s of invisbility, doubled when transformed, 5s cooldown.",
      "Damage per shot: 415 base, +3.5 per SPD over 50",
      "[Shark Form] Lethal Strike damage: 25 base, +0.33 per SPD over 50",
      "[Shark Form] Damage per shot: 325 base, +2 per SPD over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Stat-Scaling",
      "Form: Shark Form",
      "Tradeable"
    ],
    "forgefire": 700
  },
  "shendyt of geb": {
    "name": "Shendyt of Geb",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A ceremonial garment worn by those who worship the god Geb.",
    "stats": [
      {
        "stat": "HP",
        "value": 25,
        "text": "+25 HP"
      },
      {
        "stat": "MP",
        "value": 25,
        "text": "+25 MP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "VIT",
        "value": 7,
        "text": "+7 VIT"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ]
  },
  "shield of ogmur": {
    "name": "Shield of Ogmur",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "This massive shield was created for the wealthy and powerful Ogre kings as a sign of their unrivaled strength.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      }
    ],
    "specials": [
      "Damage per shot: 350 base, +8 per ATT over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "shield of orcish regalia": {
    "name": "Shield of Orcish Regalia",
    "tier": "T7",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "A mighty shield smithed in the burning rivers of the demonic realms to grant the right of sovereignty over the brutal Orclands.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      }
    ],
    "specials": [
      "Damage per shot: 370 base, +5 per WIS over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "siege scepter": {
    "name": "Siege Scepter",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "First assembled as a combat modification to Treasurer Gemsbok's gilded scepter, this artifact consumes substantial magical energy to detonate a chaotic blast.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Mad God's Wrath: Release a nova of dazing 200 damage shots across 4.5 tiles",
      "Nova Effect: Dazed for 3 seconds",
      "Nova Cooldown: 8 seconds",
      "Lightning damage: 450 base, +10 per WIS over 50",
      "Lightning targets: 3 base, +0.066667 per WIS over 50",
      "Shock damage: 150 base, +16 per DEF over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "sigil of the rhino": {
    "name": "Sigil of the Rhino",
    "tier": "T7",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "A gilded sigil with ruby gemstones, delicately shaped into the form of the Rhino. This form represents the pinnacle of normal druids, only surpassed by druids choosing to specialize in more mythical creatures.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [
      "Rhino Form: When the meter is full switch the ability to take the form of a Rhino for 9.5s. Granting 45 Att, 26 Def, and a bite attack. Reduces weapon range by 33%",
      "Bite Attack: Fires 4 additional shots at your cursor that deal 420-440 damage increased by 2.75 for every wis over 42.",
      "Damage per shot: 1200 base, +11.5 per WIS over 42",
      "[Rhino Form] Damage per shot: 1200 base, +11.5 per WIS over 42",
      "[Rhino Form] Damage per shot: 430 base, +2.75 per WIS over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Rhino Form",
      "Tradeable"
    ]
  },
  "silken sigil": {
    "name": "Silken Sigil",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "A live spiderling with a string formed of its own silk, a druid may befriend it to gain increased familiarity with the form of a spider, a traditionally hard form to undertake.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Spider Form: When the meter is full switch the ability to take the form of a Spider for 12s. Gaining 35 Att, 250 Max HP, Poison Burst, and firing double the shots. Reduces weapon range by 40%",
      "Damage per shot: 335 base, +5.5 per WIS over 42",
      "[Spider Form] Damage per shot: 335 base, +5.5 per WIS over 42"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Spider Form",
      "Tradeable"
    ],
    "forgefire": 500
  },
  "sinister syringes": {
    "name": "Sinister Syringes",
    "tier": "UT",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "A chilling metal container filled with miscellaneous medical instruments coated in poison. Its syringes require blood as a catalyst, taking a considerable toll on both victim and user alike.",
    "mpCost": 0,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [
      "While Key Held and Shooting",
      "Drain 20 MP/sec and -50 VIT for 1s",
      "Spend 3 HP/shot to fire a deadly needle"
    ],
    "tags": [
      "Armor Piercing",
      "Form: Stitches",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "skull of corrupted souls": {
    "name": "Skull of Corrupted Souls",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "The cursed skull of a corrupted mind. Good intentions can go horribly wrong.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 66,
        "text": "+66 HP"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [
      "Summon damage per shot: 182.5 base, +1.8 per WIS over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1300,
    "forgefire": 900
  },
  "skull of endless torment": {
    "name": "Skull of Endless Torment",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "This skull glows with the stolen soul of a phoenix trapped in the skull many years ago by Shaitan.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "On Ability use with full meter: Purify status effects within 4 Squares",
      "[Raise Dead] Summon damage per shot: 82.5 base, +1 per ATT over 55",
      "[Raise Dead] Damage: 250 base, +20 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 700
  },
  "skull of restless souls": {
    "name": "Skull of Restless Souls",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "An unnaturally pristine skull adorned with a crown of thorns. Various parts of this once holy figure continue to be worshipped as sacred relics post-mortem as they bestow graces and miracles through the traces of divine power abiding within.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Summons: Undead skeletons that last for 5 seconds and chases enemies",
      "[Attack Mode] Summon damage per shot: 157.5 base, +3 per WIS over 55",
      "[Defense Mode] Damage: 250 base, +14 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Defense Mode",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "skullish remains of esben": {
    "name": "Skullish Remains of Esben",
    "tier": "UT",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "The skull still seems to contain some of the Void Entity's power.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "SPD",
        "value": -3,
        "text": "-3 SPD"
      }
    ],
    "specials": [
      "Summon damage per shot: 212.5 base, +1.5 per DEF over 9"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "skyward lute": {
    "name": "Skyward Lute",
    "tier": "T6",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A misty lute created by the exalted songweavers in their task to awaken the wind deity Shu.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Party Effect: Within 4.5 sqrs Inspired for 6 seconds.",
      "Projectile Speed Multiplier: x1.25"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 380
  },
  "slashing sheath": {
    "name": "Slashing Sheath",
    "tier": "T0",
    "subtype": "Sheaths",
    "gearTypeSummary": "Sheaths equipment item.",
    "description": "A standard, lightweight sheath fit for enabling quick draws in a forward dash.",
    "shots": [
      {
        "damage": "150–250",
        "shots": 1,
        "rofPct": 100,
        "range": 8,
        "armorPiercing": false
      }
    ],
    "mpCost": 60,
    "cooldown": 3,
    "stats": [],
    "specials": [
      "Max Dash Distance: 3.5 tiles",
      "Trail Damage: 200",
      "Multiplier: 1/5/10/16/23 % to ATT",
      "Each stack lasts for 10 seconds"
    ],
    "tags": [
      "Pierces Enemies"
    ],
    "feedPower": 4
  },
  "slurpian sea scroll": {
    "name": "Slurpian Sea Scroll",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "An enchanted parchment, written in the Slurpian dialect. Its magic commands the tides, allowing one to propel their own movement.",
    "mpCost": 110,
    "stats": [],
    "specials": [
      "Damage: 800 base, +6 per SPD over 42",
      "Radius: 3 base, +0.035 per SPD over 42",
      "Hits: 2 base, +0.04 per SPD over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "snake charmer pungi": {
    "name": "Snake Charmer Pungi",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A ceremonial pungi that contains the spirits of fifteen snakes, guiding the righteous through their many paths ahead.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 650,
    "forgefire": 500
  },
  "snake eye ring": {
    "name": "Snake Eye Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ring made from the eye of the Snake Queen.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Ability Use: Speedy for 2 seconds",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Draconic Gaze",
    "feedPower": 110,
    "forgefire": 60
  },
  "snakeskin armor": {
    "name": "Snakeskin Armor",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A tight fitting garment of snake skin that is both functional and stylish.",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Ancient Artifacts",
    "forgefire": 60
  },
  "snakeskin shield": {
    "name": "Snakeskin Shield",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "A shield made of snake skin stretched across a rigid frame.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 275 base, +9 per SPD over 36"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Tradeable"
    ],
    "forgefire": 60
  },
  "socket blade": {
    "name": "Socket Blade",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A rather unusual ratcheting blade used by the Kogbolds to tighten the bolts on the Kogbold Steamwalker.",
    "shots": [
      {
        "damage": "720–870",
        "shots": 1,
        "rofPct": 30,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1400,
    "forgefire": 500
  },
  "sonic wave sheath": {
    "name": "Sonic Wave Sheath",
    "tier": "T7",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "A marvelous sheath of inimitably brilliant constitution. Drawing one's blade from within emits a furious sonic wave, propelling the weapon beyond its known limits.",
    "mpCost": 140,
    "cooldown": 3,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      }
    ],
    "specials": [
      "Max Dash Distance: 7 tiles",
      "Trail Damage: 1600",
      "Multiplier: 8/12/17/23/30 % to ATT",
      "Each stack lasts for 10 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 570
  },
  "soul of the bearer": {
    "name": "Soul of the Bearer",
    "tier": "ST",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "All shall know my power. Not even the Mad God can stop me.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "Speedy seconds: 2.5 base, +0.1 per WIS over 55",
      "Berserk seconds: 2.5 base, +0.1 per WIS over 55"
    ],
    "tags": [
      "Tradeable"
    ]
  },
  "soul's guidance": {
    "name": "Soul's Guidance",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A crude walking stick enchanted by Skuld's distinct style of sorcery, constructed to guide fallen spirits to the afterlife.",
    "shots": [
      {
        "damage": "115–165",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Shoot: 15% chance with a 0.4 second cooldown to release a Forgotten Soul",
      "Lifetime: 8 seconds",
      "Soul Damage: 200",
      "Soul Charge: Drifts away after 5 seconds, inflicting Curse for 4 seconds upon detonation"
    ],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "soulcursed scythe": {
    "name": "Soulcursed Scythe",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A two-faced blade enchanted with the wicked power of immortal beings.",
    "shots": [
      {
        "damage": "345–460",
        "shots": 1,
        "rofPct": 40,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "While Lethal Strike is active: Shoots a powerful scythe",
      "Chain Damage: 50 (ignores armor)",
      "Blade Damage: 100-300",
      "Scythe Range: 5.5"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "soulforged blades": {
    "name": "Soulforged Blades",
    "tier": "T14",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The weight of a single swing carries the vigor of a hundred past heroes, their souls bound together in the shape of blades so they may once again slay evil.",
    "shots": [
      {
        "damage": "105–140",
        "shots": 1,
        "rofPct": 90,
        "range": 4.8,
        "armorPiercing": false
      },
      {
        "damage": "80–110",
        "shots": 1,
        "rofPct": 110,
        "range": 4.8,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 950
  },
  "soulless robe": {
    "name": "Soulless Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "...finally, I cornered and killed the beast. When I awoke in a cold sweat...I felt youthful, powerful.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ]
  },
  "sourcestone": {
    "name": "Sourcestone",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Unknown.",
    "stats": [
      {
        "stat": "HP",
        "value": 110,
        "text": "+110 HP"
      },
      {
        "stat": "MP",
        "value": 110,
        "text": "+110 MP"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "Source of Life: On ability use, restore 60 HP",
      "Source of Magic: On taking damage, restore 60MP",
      "Cooldown: 8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "spectral cloth armor": {
    "name": "Spectral Cloth Armor",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A ghostly fabric from the other side.",
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 650,
    "forgefire": 500
  },
  "spectral ring of horrors": {
    "name": "Spectral Ring of Horrors",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The charm embedded into this ring grants the power to absorb and redirect souls for placement in the afterlife.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "spellblade of the everlasting death": {
    "name": "Spellblade of the Everlasting Death",
    "tier": "T14",
    "subtype": "Spellblade",
    "gearTypeSummary": "Dual-shot staff subtype with enemy-piercing & armor-piercing utility.",
    "description": "A spellblade forged through the suffering of souls that have lost their way.",
    "shots": [
      {
        "damage": "115–140",
        "shots": 1,
        "rofPct": 100,
        "range": 6.6,
        "armorPiercing": false
      },
      {
        "damage": "85–100",
        "shots": 1,
        "rofPct": 100,
        "range": 6.6,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 950
  },
  "spider shuriken": {
    "name": "Spider Shuriken",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "An arachnid star which slings silk to tangle predators while granting oneself the speed and stamina of Arachna's most agile young.",
    "mpCost": 0,
    "stats": [],
    "specials": [
      "Damage per shot: 250 base, +8.5 per WIS over 20",
      "Bonus SPD: 2 base, +0.08 per WIS over 20"
    ],
    "tags": [
      "Passes Obstacles",
      "Tradeable"
    ],
    "forgefire": 60
  },
  "spider's eye ring": {
    "name": "Spider's Eye Ring",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ring crafted from the faceted eye of an enormous spider.",
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Taking Damage: Slow enemies within 4.5 tiles for 3 seconds",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Eye of the Spider",
    "feedPower": 110,
    "forgefire": 60
  },
  "spirit dagger": {
    "name": "Spirit Dagger",
    "tier": "UT",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A dagger that was condemned to Davy Jones' Locker.",
    "shots": [
      {
        "damage": "50–280",
        "shots": 1,
        "rofPct": 105,
        "range": 5.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 500
  },
  "spirit staff": {
    "name": "Spirit Staff",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "The souls of legendary heroes live on in this vibrant elderwood staff. It represents the ancient druidic pact to protect the domains of Fey across the Realm.",
    "shots": [
      {
        "damage": "65–90",
        "shots": 1,
        "rofPct": 105,
        "range": 10.5,
        "armorPiercing": false
      },
      {
        "damage": "54–77",
        "shots": 2,
        "rofPct": 80,
        "range": 10.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 600,
    "forgefire": 500
  },
  "spiteful scutum": {
    "name": "Spiteful Scutum",
    "tier": "UT",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "A shield from a place beyond the gates of war and peace.",
    "mpCost": 90,
    "cooldown": 1.5,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 600 base, +20 per DEX over 34"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "sporous spray spell": {
    "name": "Sporous Spray Spell",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "An ancient druidic spell that invokes earth spirits into furnishing the soil with a noxious, deadly skullshroom colony.",
    "mpCost": 110,
    "stats": [],
    "specials": [
      "On Ability use",
      "Creates a Deadly Mushroom that lasts 4.8 seconds.",
      "Damage: 800 base, +9 per WIS over 42",
      "Radius: 3 base, +0.035 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "squadron sheathing": {
    "name": "Squadron Sheathing",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Oryx's assassins use this flexible armor to remain agile as they harness the Mad God's power. Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [
      "Mad God's Rage: Gain 5 attack and dexterity for 3 seconds when hit under 80% HP."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750,
    "forgefire": 100
  },
  "st abraham's wand": {
    "name": "St. Abraham's Wand",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A wand made from a brilliant white cross designed to ward off evil.",
    "shots": [
      {
        "damage": "155–180",
        "shots": 1,
        "rofPct": 90,
        "range": 16.68,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Tradeable"
    ],
    "feedPower": 500,
    "forgefire": 500
  },
  "staff of eruption": {
    "name": "Staff of Eruption",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "In the primal era of the realm, the volcanic mountains were overrun with rampant lava spirits, spiteful creatures who sought to burn all they could touch.",
    "shots": [
      {
        "damage": "700–780",
        "shots": 1,
        "rofPct": 25,
        "range": 6,
        "armorPiercing": false
      },
      {
        "damage": "50",
        "shots": 1,
        "rofPct": 25,
        "range": 6,
        "armorPiercing": true
      },
      {
        "damage": "25",
        "shots": 1,
        "rofPct": 25,
        "range": 6,
        "armorPiercing": true
      },
      {
        "damage": "15",
        "shots": 1,
        "rofPct": 25,
        "range": 5.95,
        "armorPiercing": true
      },
      {
        "damage": "10",
        "shots": 2,
        "rofPct": 50,
        "range": 6,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ]
  },
  "staff of extreme prejudice": {
    "name": "Staff of Extreme Prejudice",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Once the most powerful staff in existence; a crack in its frame has rendered it incapable of focusing fire. It remains uniquely deadly.",
    "shots": [
      {
        "damage": "95–110",
        "shots": 10,
        "rofPct": 40,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Artificial Core",
    "feedPower": 600,
    "forgefire": 500
  },
  "staff of horror": {
    "name": "Staff of Horror",
    "tier": "T8",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A mysterious runewood staff decorated with horrific figures.",
    "shots": [
      {
        "damage": "60–105",
        "shots": 2,
        "rofPct": 100,
        "range": 8.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 75
  },
  "staff of the cosmic whole": {
    "name": "Staff of the Cosmic Whole",
    "tier": "T12",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A golden staff of transcendent understanding, made from crystals present at the formation of the universe.",
    "shots": [
      {
        "damage": "70–120",
        "shots": 2,
        "rofPct": 100,
        "range": 8.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [],
    "feedPower": 450
  },
  "staff of the crystal serpent": {
    "name": "Staff of the Crystal Serpent",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "An ancient staff used both for sacrifice and communion with the gods.",
    "shots": [
      {
        "damage": "70–85",
        "shots": 2,
        "rofPct": 110,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Crystalline Channel",
    "feedPower": 250,
    "forgefire": 60
  },
  "staff of the fundamental core": {
    "name": "Staff of the Fundamental Core",
    "tier": "T14",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "An otherworldly staff of omnipresent elation, embodied of cardinal essence and the power of deathless peace.",
    "shots": [
      {
        "damage": "90–135",
        "shots": 2,
        "rofPct": 100,
        "range": 8.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 950
  },
  "staff of unholy sacrifice": {
    "name": "Staff of Unholy Sacrifice",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A commanding staff used by vile cult leaders. Its power manifested through countless sacrifices to the demon Molek.",
    "shots": [
      {
        "damage": "155–185",
        "shots": 4,
        "rofPct": 55,
        "range": 8.05,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Shoots backwards"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "star of enlightenment": {
    "name": "Star of Enlightenment",
    "tier": "UT",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "A perfectly cut crystal encasing light from the oldest stars in the universe. All who hold it are filled with a sense of peace and concentration.",
    "mpCost": 0,
    "stats": [
      {
        "stat": "SPD",
        "value": -10,
        "text": "-10 SPD"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Damage per shot: 1750 base, +25 per WIS over 50",
      "Bonus DEX: 4 base, +0.14 per WIS over 50"
    ],
    "tags": [
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "steam pipe": {
    "name": "Steam Pipe",
    "tier": "UT",
    "subtype": "Spellblade",
    "gearTypeSummary": "Dual-shot staff subtype with enemy-piercing & armor-piercing utility.",
    "description": "Efforts by lower workers of the kogbolds to arm themselves against invaders has resulted in various interesting crudely made armaments. Fashioned from the boiler of a steam generator, this staff projects its scalding vapors towards a target, cooking them alive.",
    "shots": [
      {
        "damage": "65–85",
        "shots": 2,
        "rofPct": 100,
        "range": 12,
        "armorPiercing": false
      },
      {
        "damage": "65–85",
        "shots": 2,
        "rofPct": 100,
        "range": 12,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "MP",
        "value": 25,
        "text": "+25 MP"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 900
  },
  "steel helm": {
    "name": "Steel Helm",
    "tier": "T4",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "A well-made commander's helm of steel with silver filigree, able to inspire gallantry in large numbers of troops.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      }
    ],
    "specials": [
      "Berserk seconds: 3.5 base, +0.1 per WIS over 30",
      "Radius: 4.5 base, +0.1 per WIS over 30",
      "Speedy seconds: 3.5 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 68
  },
  "stonemould mace": {
    "name": "Stonemould Mace",
    "tier": "ST",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "To fabricate colossi from within the earth is a rare and enviable practice, often deemed sacred. The creations of this club-like mace are too brittle for the interest of certain parties, but the proven potential is a precious thing indeed.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Summon: Stone Golem, orbits the caster, this summon has 1500 Hp and 20 Def",
      "Stat Scaling: 4 Damage per Def over 9",
      "Reflect attack: Summons only shoot when they are hit.",
      "Lifetime: 10 seconds"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "sublimation sidearm": {
    "name": "Sublimation Sidearm",
    "tier": "ST",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "The Harbinger's power was used to sublimate icicles along this blade, sending many sharp projectiles towards potential foes. He would soon learn that this was useful against more than just those who would oppose the Eternal Frost.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      }
    ],
    "specials": [
      "Ability uses can combo for increased effectiveness",
      "1st attack: 3 shots deal 150-200 damage and applies -25 Max MP to self for 1.6 seconds",
      "2nd attack: 4 shots deal 250-300 damage and applies -5 Wisdom to self for 1.6 seconds",
      "3rd attack: 5 shots deal 350-400 damage and applies Silence to self for 3.2 seconds",
      "Dex Scaling: Shots gain 5 damage per DEX over 35 and 1 shot per 20 DEX over 35"
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "sunken buckler": {
    "name": "Sunken Buckler",
    "tier": "ST",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "Recovered from the wreckage of a Viking ship, this large buckler can strike unlike any other shield. It can sustain the force of its strike in the air itself, uniquely constructed to mimic the Viking tale of Thielief the Steadfast catching a relic suspended in the air during a raid of saintly territory.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 175 base, +7 per SPD over 36"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "superior": {
    "name": "Superior",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "This aptly named staff is the manifestation of Chancellor Dammah's assertions of grandeur. Although he seldom uses it for actual combat purposes, it is no less potent as a legitimate weapon.",
    "shots": [
      {
        "damage": "55–90",
        "shots": 4,
        "rofPct": 100,
        "range": 6.22,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "swampy sigil": {
    "name": "Swampy Sigil",
    "tier": "ST",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "There were dark things in that water, even before the Wetlands' corruption. Only a druid could harness such power without being corrupted themself.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 45,
        "text": "+45 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Swamp Monster Form: Transform for 9s, granting 40 Dex and Berserk. Reduces weapon range by 33%",
      "Damage per shot: 1200 base, +10 per DEX over 65",
      "Heal: 90 base, +0.75 per DEX over 65",
      "[Swamp Monster Form] Damage per shot: 1200 base, +10 per DEX over 65",
      "[Swamp Monster Form] Heal: 90 base, +0.75 per DEX over 65"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Swamp Monster Form",
      "Soulbound"
    ]
  },
  "swarmlord's sigil": {
    "name": "Swarmlord's Sigil",
    "tier": "UT",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "Fashioned by the Beekeeper, this pendant allows the wearer to command the forces of the nest directing swarms of bees to attack the wearer's enemies.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Shoots two shots forward with the listed damage. These gain 4.5 damage for every Dex over 50.",
      "Shoots four shots around dealing 110-130 damage plus 2.25 for every Att over 50.",
      "Bee Form: When the meter is full switch the ability to take the form of the Queen Bee for 7.5s. Gaining 25 Att, 30 Dex, and improving the ability attack. Reduces weapon range by 50%",
      "Damage per shot: 120 base, +2.25 per ATT over 50",
      "Damage per shot: 700 base, +4.5 per DEX over 50",
      "[Bee Form] Damage per shot: 700 base, +4.5 per DEX over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Form: Bee Form",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "sword of acclaim": {
    "name": "Sword of Acclaim",
    "tier": "T12",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A great sword of recognition, forged by the gods for the champions of humankind.",
    "shots": [
      {
        "damage": "220–275",
        "shots": 1,
        "rofPct": 100,
        "range": 3.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [],
    "feedPower": 450
  },
  "sword of the colossus": {
    "name": "Sword of the Colossus",
    "tier": "UT",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A sword with an impossibly sharp edge. It has been designed with holy magic to slash like no other blade.",
    "shots": [
      {
        "damage": "280–295",
        "shots": 1,
        "rofPct": 100,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "symbiotic ripper": {
    "name": "Symbiotic Ripper",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The melding of these creatures and their host is one of pain and suffering.",
    "shots": [
      {
        "damage": "120–170",
        "shots": 1,
        "rofPct": 125,
        "range": 5.6,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": -2,
        "text": "-2 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "symbol of the lost": {
    "name": "Symbol of the Lost",
    "tier": "ST",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "To whom this symbol belonged, and what it may have represented, remains a mystery. It serves as a grim reminder of the world unobserved, cloaked in the endless snow.",
    "mpCost": 200,
    "cooldown": 4.5,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      }
    ],
    "specials": [
      "Summon a Frostborn Crystal for 9 seconds",
      "Ally Effect: Damaging within 7 sqrs",
      "Blizzard: Creates a swarm of snowflakes for 100 armor piercing damage.",
      "Cold Snap: Deals 200 damage and inflict 2 seconds of slow to enemies within 7 sqrs every 2 seconds."
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Soulbound"
    ],
    "forgefire": 1200
  },
  "tablet of the king's avatar": {
    "name": "Tablet of the King's Avatar",
    "tier": "UT",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "Thought to have been lost to the ages, the wisdom imparted in this tablet will summon a power unrivaled by any modern spell.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Damage per shot: 270 base, +2.5 per DEX over 70"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "taiko drums": {
    "name": "Taiko Drums",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "The drum whose every beat carries with it the energy and rhythm of Kaguya. A mortal sounding this mystical instrument bears both order and disarray.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "Blitz Rhythm: Greatly increases your shot speed, whilst boosting effective weapon range",
      "Tempo Change: Control the rhythm of the drums to match the situation.",
      "[Adagio] Healing amount: 40 base, +1 per WIS over 75"
    ],
    "tags": [
      "Form: Adagio",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "tezcacoatl's tail": {
    "name": "Tezcacoatl's Tail",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Adult male basilisks are apex predators, and at full maturity their tails gain the unique ability to release piercing acid from the tip.",
    "shots": [
      {
        "damage": "200–235",
        "shots": 2,
        "rofPct": 33,
        "range": 9,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "tezutsu hanabi": {
    "name": "Tezutsu Hanabi",
    "tier": "UT",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "These fireworks are a mere fraction of Umi's spectacular stockpile. Locals believed they held the power to ward off evil spirits, whilst bringing peace and prosperity to its celebrants.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Ability Use: Summon an orbiting Friendly Spirit which chases and attacks enemies.",
      "The spirit synergizes in the presence of other spirits.",
      "Upgrade Levels",
      "1: 150-200 damage shotgun.",
      "2: 150-200 damage shotgun and infrequent 70-100 damage novas.",
      "3: 150-200 damage shotgun and frequent 70-100 damage novas."
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Fireworks Stockpile",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "the forgotten crown": {
    "name": "The Forgotten Crown",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An eerie reminder of what lies in the depths of the Shatters.",
    "stats": [
      {
        "stat": "HP",
        "value": 110,
        "text": "+110 HP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1400,
    "forgefire": 900
  },
  "the phylactery": {
    "name": "The Phylactery",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "I was a fool before, but now everything is so clear. The phylactery speaks to me, knows me, protects me.",
    "shots": [
      {
        "damage": "145–160",
        "shots": 1,
        "rofPct": 125,
        "range": 6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Tradeable"
    ]
  },
  "the twilight gemstone": {
    "name": "The Twilight Gemstone",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A peculiar stone, tremendously heavy for its size and seemingly not of this world. Its very presence in the realm raises a great deal more questions than answers, yet the uncanny energy it emanates provides only one haunting clue.",
    "stats": [
      {
        "stat": "MP",
        "value": 110,
        "text": "+110 MP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "-20% Ability MP Cost"
      }
    ],
    "specials": [
      "Reduces the Magic casting cost of your Ability by 20%"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1200,
    "forgefire": 900
  },
  "theurgy wand": {
    "name": "Theurgy Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Oryx's so-called priests use cruel wands like this to inflict suffering on their recipients. They themselves must endure this pain to begin the path to consecration.",
    "shots": [
      {
        "damage": "125–135",
        "shots": 2,
        "rofPct": 75,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ]
  },
  "thousand shot": {
    "name": "Thousand Shot",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A deadly repeater crossbow and a marvel of craftsmanship. This mechanical weapon is efficient, but carries additional weight.",
    "shots": [
      {
        "damage": "65–130",
        "shots": 1,
        "rofPct": 200,
        "range": 7.59,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 700
  },
  "thundering chorus": {
    "name": "Thundering Chorus",
    "tier": "ST",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "Baneful beats of this waist-worn instrument rile the skies, invoking the occluded power of the storm.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Party Effect: Within 4.5 sqrs Inspired for 7 seconds.",
      "Projectile Speed Multiplier: x1.25",
      "Lightning Strike: Deals 1200 Damage within 3 sqrs.",
      "Thundering Resonance: Creates 7 additional random explosions that each deal 200-250 damage within 2 sqrs.",
      "Cast Range: 5 Tiles"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "tideturner trident": {
    "name": "Tideturner Trident",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A decorated forked weapon which can influence and control water, sending torrential downpours of calamity at aggressors.",
    "shots": [
      {
        "damage": "85–125",
        "shots": 3,
        "rofPct": 70,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "tlatoani's shroud": {
    "name": "Tlatoani's Shroud",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The Tlatoani used this robe to aid them in casting their most powerful magic spells. Like their other ceremonial garbs, it rarely saw much combat application.",
    "stats": [
      {
        "stat": "MP",
        "value": 180,
        "text": "+180 MP"
      },
      {
        "stat": "WIS",
        "value": 16,
        "text": "+16 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "awakened": "Raijin's Dance",
    "feedPower": 500,
    "forgefire": 500
  },
  "toga picta": {
    "name": "Toga Picta",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "His gift was gracious, but I would not dabble in spirits. He challenged me to a duel.",
    "stats": [
      {
        "stat": "MP",
        "value": 35,
        "text": "+35 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "DEX",
        "value": -4,
        "text": "-4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "tome of holy furor": {
    "name": "Tome of Holy Furor",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "This tome was carried to battle by the members of a forgotten order.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "Holy Barrage: While Dex Boosted, 50% chance to shoot an additional 2 shots every weapon shot"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 950
  },
  "tome of holy protection": {
    "name": "Tome of Holy Protection",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "A tome dedicated to the works of a forgotten god. It is written in a strange script that glows with a pure white light.",
    "mpCost": 160,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [
      "Healing amount: 70 base, +0.495 per DEF over 40"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 1250,
    "forgefire": 700
  },
  "tome of pain": {
    "name": "Tome of Pain",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "An ancient tome covered with fleshy appendages. It contains the secrets to magic often considered blasphemous by priests, used to inflict horrible pain on others.",
    "mpCost": 140,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      }
    ],
    "specials": [
      "Heal: 120 base, +0.88 per ATT over 65",
      "Healing amount: 60 base, +0.44 per ATT over 65",
      "Radius: 8 base, +0.05 per ATT over 65",
      "Damage: 880 base, +6.65 per ATT over 65",
      "Radius: 8.5 base, +0.05 per ATT over 65",
      "Damage per shot: 880 base, +6.65 per ATT over 65"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "tome of purification": {
    "name": "Tome of Purification",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "An ancient tome cloaked in white leather, created to aid in the struggle against the ultimate evil.",
    "mpCost": 140,
    "stats": [
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [
      "Heal: 150 base, +0.935 per VIT over 45",
      "Healing amount: 75 base, +0.4675 per VIT over 45",
      "Radius: 8 base, +0.05 per VIT over 45"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 950,
    "forgefire": 500
  },
  "tome of renewing": {
    "name": "Tome of Renewing",
    "tier": "T4",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "An angelic tome, empowered by divine might and justified by the souls of the righteous.",
    "mpCost": 160,
    "stats": [
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Heal: 120 base, +0.88 per WIS over 70",
      "Healing amount: 60 base, +0.44 per WIS over 70",
      "Radius: 6.8 base, +0.05 per WIS over 70",
      "Damage: 480 base, +6.4 per WIS over 70"
    ],
    "tags": [
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 68
  },
  "tome of the mushroom tribes": {
    "name": "Tome of the Mushroom Tribes",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "A long-lost druid's tome that catalogs medicinal mushrooms. It also has many pocket spaces that contain spore samples, which can be made fully grown through incantations.",
    "mpCost": 130,
    "stats": [
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [
      "On Ability use",
      "Create a Healing Mushroom that lasts 6 seconds.",
      "While within range: Grants 90HP/s Healing effect",
      "Range: 6"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 850,
    "forgefire": 900
  },
  "tome of the tarnished gods": {
    "name": "Tome of the Tarnished Gods",
    "tier": "UT",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "An accursed collection of religious texts detailing the Mad God's rise to power, granted to Oryx's high priests by Archbishop Leucoryx as a symbol of utmost trust.",
    "mpCost": 160,
    "cooldown": 1,
    "stats": [
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [
      "Holy Orb: Healing [65/s] on allies within 7.50 sqrs",
      "Inner Effect: Healing [80/s]",
      "Darkness Orb: Zaps enemies for 250 damage every 0.6 seconds within 7.5 sqrs",
      "Inner Effect: Zaps twice as much",
      "Inner Range: 3.75 sqrs",
      "Orb Duration: 6 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 100
  },
  "tools of the tarnished": {
    "name": "Tools of the Tarnished",
    "tier": "UT",
    "subtype": "Tachi",
    "gearTypeSummary": "Dual crossing-blade katana subtype with tight convergence sweet spot.",
    "description": "Two of Groundskeeper Gretch's most coveted tools, tainted by a powerful curse that draws out the life essence of its user to maintain their finesse.",
    "shots": [
      {
        "damage": "65–75",
        "shots": 1,
        "rofPct": 150,
        "range": 4.5,
        "armorPiercing": false
      },
      {
        "damage": "290–340",
        "shots": 1,
        "rofPct": 33,
        "range": 4.5,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "DEX",
        "value": -50,
        "text": "-50% DEX → DEX"
      },
      {
        "stat": "DEX",
        "value": 70,
        "text": "+70% VIT → DEX"
      }
    ],
    "specials": [
      "DEX, from total DEX: -0.5 per DEX",
      "DEX, from total VIT: +0.7 per VIT"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "toxic toad": {
    "name": "Toxic Toad",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "It croaks, you croak.",
    "shots": [
      {
        "damage": "60–100",
        "shots": 1,
        "rofPct": 60,
        "range": 4.55,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [
      "Deadly Croak: Throws a poison on shoot every 0.4 seconds dealing 500 damage over 1 second within 2 tiles. This poison provides has a 25% damage boost and Scales off attack.",
      "Poison damage: 750 base, +10 per ATT over 50",
      "Impact damage: 350 base, +1.2 per ATT over 50",
      "Radius: 2 base, +0.025 per ATT over 50"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Soulbound"
    ],
    "forgefire": 900
  },
  "toxin tooth": {
    "name": "Toxin Tooth",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "An appalling dagger with a blade forged of a highly resilient metal, one of the very few materials that can withstand the corrosive properties surrounding it.",
    "shots": [
      {
        "damage": "265–320",
        "shots": 1,
        "rofPct": 70,
        "range": 3.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "trap of the vile spirit": {
    "name": "Trap of the Vile Spirit",
    "tier": "UT",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "A long lost artifact recovered by Davy Jones, believed to have been cursed by the gods of the seven seas themselves.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Trap damage: +0.0001 per ATT over 46",
      "Trap radius: 3 base, +0.0005 per ATT over 46",
      "Curse seconds: 2 base, +0.1 per ATT over 46",
      "Bomb damage: 1300 base, +16 per ATT over 46",
      "Bomb radius: 2 base, +0.03125 per ATT over 46"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "traveler's trinket": {
    "name": "Traveler's Trinket",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A handy compass that reminds travelers of the homes they will someday return to.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "tricorne of the high seas": {
    "name": "Tricorne of the High Seas",
    "tier": "ST",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "Pirate captains wear extravagant cocked hats to both inspire their men and intimidate their foes.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      }
    ],
    "specials": [
      "Cannon Cluster: Fires a spread cannonballs when hit for at least 40 damage.",
      "Cannonball Damage: 500",
      "Cannonball Cooldown: 3 seconds",
      "Berserk seconds: 4 base, +0.1 per WIS over 30",
      "Radius: 5 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Pierces Enemies",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "turncoat cape": {
    "name": "Turncoat Cape",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "This covering is assigned to Oryx's negotiators to conceal weaponry and get away with stolen fortunes.",
    "stats": [
      {
        "stat": "DEF",
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "SPD",
        "value": 10,
        "text": "+10 SPD"
      }
    ],
    "specials": [
      "On taking over 30 damage: Invisible for 3 seconds",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "twilight shroud": {
    "name": "Twilight Shroud",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "On simple observation, this robe appears unremarkably standard for the dressings of the court magician. But perhaps this attribute is all too emblematic of kingdom's folly.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Shoot: Restore 100 mana when In Combat below 50% MP",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "tyrant's toxin": {
    "name": "Tyrant's Toxin",
    "tier": "UT",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "Oryx demanded his alchemists make a poison capable of killing more rapidly to satisfy his impatience. The resulting brew proved rather explosive.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      }
    ],
    "specials": [
      "Cluster Bomb: Initial poison bomb creates 3 cluster bombs 1.5 tiles from its center.",
      "Cluster Damage: 550 over 2.5 sqrs",
      "Alchemical Boon: 33% chance to restore 50 MP.",
      "Poison damage: 950 base, +16 per WIS over 50",
      "Impact damage: 500 base, +10 per WIS over 50",
      "Extra damage taken, %: 5 base, +0.2 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 100
  },
  "tyrant's wand": {
    "name": "Tyrant's Wand",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Granted only to the highest ranking mages of Oryx's legion, this wand conjures pagan magic forbidden by most practitioners. Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "70–100",
        "shots": 3,
        "rofPct": 70,
        "range": 6.3,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 600,
    "forgefire": 100
  },
  "valor": {
    "name": "Valor",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "Exceedingly large and challenging to handle, this titanic blade embodies the stoic might of its true owner.",
    "shots": [
      {
        "damage": "480–555",
        "shots": 1,
        "rofPct": 45,
        "range": 4.76,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Shoot: When in combat, reduces your attack by 10."
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "vampiric cape": {
    "name": "Vampiric Cape",
    "tier": "ST",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "A dark and flowing cape donned by masters of the twilight hours.",
    "mpCost": 90,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "With Soulcursed Scythe: +10 DEX on ability use for 4 seconds",
      "With Ruthven's Rosary: Spawn 3 bats that circle and deal 60-80 Armor Piercing Damage every 0.4 seconds",
      "Lethal Strike damage: 55 base, +4 per VIT over 50",
      "Defense ignored, %: 40 base, +1 per VIT over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "vanguard's visage": {
    "name": "Vanguard's Visage",
    "tier": "UT",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "A dreadfully heavy barbute, prominently featuring inward curving horns. Such a trait has been considered taboo for eons, further marking the age of this design.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Eternal Defender: Fires a sword of projectiles towards your cursor.",
      "Berserk seconds: 3 base, +0.1 per WIS over 30",
      "Radius: 4.5 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "verdant bow": {
    "name": "Verdant Bow",
    "tier": "T9",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A highly effective bow fashioned of still-living magical springwood.",
    "shots": [
      {
        "damage": "95–105",
        "shots": 1,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "20–30",
        "shots": 2,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Armor Piercing",
      "Tradeable"
    ],
    "feedPower": 109
  },
  "vest of abandoned shadows": {
    "name": "Vest of Abandoned Shadows",
    "tier": "UT",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Formerly a nobleman's uniform, now workshopped by the court magician into a gloomy coat befitting of his accursed company.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "specials": [
      "On Shoot: When in combat, gain Armored for 4 seconds.",
      "Cooldown: 10 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 900,
    "forgefire": 900
  },
  "vesture of duality": {
    "name": "Vesture of Duality",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "This cursed robe overwhelms the wearer with conflicting thoughts of good and evil, shattering the will of the weak-minded.",
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Ability Use: Boosts attack by 15 and decreases defense by 6 for 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 1100,
    "forgefire": 900
  },
  "vigor": {
    "name": "Vigor",
    "tier": "UT",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "The energy that emanates from this staff attracts spirits of all sorts to join in on festivities. A simple wave orchestrates their movement.",
    "shots": [
      {
        "damage": "80–100",
        "shots": 1,
        "rofPct": 105,
        "range": 10.5,
        "armorPiercing": false
      },
      {
        "damage": "80–100",
        "shots": 2,
        "rofPct": 80,
        "range": 10.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Shoot: 5% chance to release a Festival Spirit",
      "Festival Spirit: 250 dmg every 1.6s",
      "Final Explosion: 250 dmg after 8.0s"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 500
  },
  "virulent venom": {
    "name": "Virulent Venom",
    "tier": "ST",
    "subtype": "Poison",
    "gearTypeSummary": "Assassin ability — lobs AoE vials dealing impact + DoT & weapon buffs.",
    "description": "Exposure to this ferocious concoction is so intensely lethal that it acts instantaneously. Its deceptively small vial allows for easy use.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Toxic Terror: Throw a poison when hit",
      "Poison Cooldown: 6 seconds",
      "Impact damage: 900 base, +20 per DEF over 25",
      "Radius: 3 base, +0.025 per DEF over 25",
      "Impact damage: 700 base, +18 per DEF over 25"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "void blade": {
    "name": "Void Blade",
    "tier": "UT",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "An astronomically heavy katana. It is forged from dark matter.",
    "shots": [
      {
        "damage": "605–755",
        "shots": 1,
        "rofPct": 30,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Consuming Void",
    "feedPower": 750,
    "forgefire": 500
  },
  "volcanic sheath": {
    "name": "Volcanic Sheath",
    "tier": "UT",
    "subtype": "Sheath",
    "gearTypeSummary": "Kensei ability — dashes with invuln frames & stacking damage multipliers.",
    "description": "Archdemon Malphas took a conspicuous liking to this outsider's sheath, smuggled in by a newly demonic soul. Perhaps its design reminded him of something?",
    "mpCost": 100,
    "cooldown": 2,
    "stats": [
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [
      "Max Dash Distance: 6 tiles",
      "Trail Damage: 1200",
      "2 width",
      "Multiplier: 8/12/17/23/30 % to WIS",
      "Each stack lasts for 10 seconds",
      "Explosion: 400 base dmg and 50 more dmg for each 5 WIS above 50."
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 700,
    "forgefire": 500
  },
  "wakizashi of crossing fires": {
    "name": "Wakizashi of Crossing Fires",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "A blade created within the Hellforge and enchanted with dark magics to grant its wielder the power of a demon king.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "VIT",
        "value": 2,
        "text": "+2 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 425 base, +5.5 per ATT over 55"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 1000,
    "forgefire": 700
  },
  "wakizashi of eastern winds": {
    "name": "Wakizashi of Eastern Winds",
    "tier": "UT",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "A wakizashi used by a powerful swordsman in ancient times. It seems to dance through the air as you swing it.",
    "mpCost": 80,
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Damage per shot: 375 base, +12 per SPD over 41"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Tradeable"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "wand of death": {
    "name": "Wand of Death",
    "tier": "T8",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A fearsome wand that fires bolts of penetrating death magic.",
    "shots": [
      {
        "damage": "115–155",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "feedPower": 75
  },
  "wand of recompense": {
    "name": "Wand of Recompense",
    "tier": "T12",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A great golden wand of the heavens, created by angels to wreak justice on the slayers of the innocent.",
    "shots": [
      {
        "damage": "135–175",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies"
    ],
    "feedPower": 450
  },
  "wand of retribution": {
    "name": "Wand of Retribution",
    "tier": "T14",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A golden wand of breathtaking power, created by elemental forces from the realms of ice and flame to unleash revenge on their enemies.",
    "shots": [
      {
        "damage": "165–205",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 950
  },
  "wand of the bulwark": {
    "name": "Wand of the Bulwark",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "This strange weapon was used by ancient battle mages to deter invaders. The secret to its construction has long been lost.",
    "shots": [
      {
        "damage": "500–600",
        "shots": 1,
        "rofPct": 33,
        "range": 3,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Tradeable"
    ],
    "feedPower": 650,
    "forgefire": 500
  },
  "wand of the fallen": {
    "name": "Wand of the Fallen",
    "tier": "UT",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Made from a cherry tree branch. This wand was gifted by Xil to Daichi for bringing him into this world.",
    "shots": [
      {
        "damage": "205–240",
        "shots": 1,
        "rofPct": 85,
        "range": 6.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 750,
    "forgefire": 700
  },
  "warmonger": {
    "name": "Warmonger",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Rarely brandished and in pristine condition, the old monarchy deemed this exquisite recurve too dignified for all but royalty to handle. Though it remains unproven in practical combat, this bow's raw potential is unmatched, waiting to be drawn out through pure focus.",
    "shots": [
      {
        "damage": "95–110",
        "shots": 2,
        "rofPct": 120,
        "range": 8,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Shoot: When in combat, reduces your dexterity by 5."
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Soulbound"
    ],
    "feedPower": 1000,
    "forgefire": 900
  },
  "watarimono": {
    "name": "Watarimono",
    "tier": "ST",
    "subtype": "Wakizashi",
    "gearTypeSummary": "Samurai ability — angled slash waves inflicting Exposed (-20 DEF).",
    "description": "A blade made from iron stuck in firm dark oak. The raw power of each strike compensates for the blunt edge.",
    "mpCost": 80,
    "stats": [],
    "specials": [
      "Damage per shot: 750 base, +5 per DEF over 10"
    ],
    "tags": [
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ]
  },
  "water dragon silk robe": {
    "name": "Water Dragon Silk Robe",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A magic robe woven from enchanted threads of water harvested from a great Water Dragon's body.",
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Ability Use: +90HP and Healing [30/s] for 3 seconds when under 80% HP.",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Drake Warden",
    "feedPower": 700,
    "forgefire": 700
  },
  "wavecrest concertina": {
    "name": "Wavecrest Concertina",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A rather peculiar instrument played by the sailors of the seven seas. Its music has the unique property of attracting parrots that will obey the musician's every command.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Parrot Cannon: Throws a fighting parrot at your target",
      "Feather Frenzy: 5% chance upon shooting for a fighting parrot to protect you for 3 seconds",
      "Fighting Parrot: 450 damage within 2 sqrs every 1 second",
      "Party Effect: Within 4.5 sqrs Inspired for 4 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "feedPower": 800,
    "forgefire": 700
  },
  "woodland robe": {
    "name": "Woodland Robe",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The evergreen plant fibers woven into this robe pulse with an unusual vibrance. Consecrated in the magic of the forest, this garment lifts your steps and emboldens your mind.",
    "stats": [
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [
      "Fey Assistance: 3% chance to spawn a fairy while shooting.",
      "Zap Fairy: Zaps enemies for 100dmg every 0.8s for 6.4s",
      "Cooldown: 6.4 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 275,
    "forgefire": 60
  },
  "wraith's brigandine": {
    "name": "Wraith's Brigandine",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "An enduring garment of spectral steel worn by the shades of the shadows.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "wretched rags": {
    "name": "Wretched Rags",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A tattered piece of cloth crudely fashioned into a robe, barely capable of covering its wearer. However, what it lacks in physical durability is made up with a thick barrier of mana.",
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      },
      {
        "stat": "HP",
        "value": -50,
        "text": "-50% HP → HP"
      },
      {
        "stat": "HP",
        "value": 100,
        "text": "+100% MP → HP"
      }
    ],
    "specials": [
      "HP, from total HP: -0.5 per HP",
      "HP, from total MP: +1 per MP"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 900
  },
  "wyrmhide armor": {
    "name": "Wyrmhide Armor",
    "tier": "T13",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Outstanding leather armor made from the virtually impregnable hide of a great desert wyrm.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [],
    "tags": [],
    "feedPower": 650
  },
  "zaarvox's heart": {
    "name": "Zaarvox's Heart",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Made from the Heart of Zaarvox by Ulricht the first Dragon Tamer.",
    "stats": [
      {
        "stat": "DEF",
        "value": 17,
        "text": "+17 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ]
  },
  "1-bit robe": {
    "name": "1-Bit Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "No matter how you look at this garment, it is always distinctly black and red, with no in-between shades.",
    "stats": [
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [
      "On Ability Use: Gain Energized for 3.6 seconds.",
      "Empowerment: Duration is 5.6 seconds while wearing Strange Ring."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "2-Bit Mystic Set"
  },
  "a r m o r": {
    "name": "A.R.M.O.R.",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Not to be confused with a more traditional lab coat, this robe is steeped in chemicals to protect from radiation. This same substance surrounds the labratory's protective A.E.G.I.S. system.",
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scientific Summoner Set"
  },
  "aeonic talon": {
    "name": "Aeonic Talon",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "The restored and enhanced remains of a raptor limb. It imbues its wielder with predatory instinct.",
    "shots": [
      {
        "damage": "80–110",
        "shots": 2,
        "rofPct": 20,
        "range": 8.9,
        "armorPiercing": false
      },
      {
        "damage": "80–110",
        "shots": 2,
        "rofPct": 55,
        "range": 8.9,
        "armorPiercing": false
      },
      {
        "damage": "80–110",
        "shots": 1,
        "rofPct": 110,
        "range": 8.9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Skeletosaur Druid Set"
  },
  "alchemist's disheveled garbs": {
    "name": "Alchemist's Disheveled Garbs",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "This garb is worse for wear, but users have reported a significant decrease in excruciating chemical burns.",
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Alchemist Assassin Set",
    "forgefire": 700
  },
  "alexander's band": {
    "name": "Alexander's Band",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A keepsake held closely by Thessal, clinging to the unlikely chance of her king's continued wellbeing. Any sailor knows this slim hope is all that contains the true beast of the seas.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Tidal Wave Kensei Set"
  },
  "ancient eminence": {
    "name": "Ancient Eminence",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A cryptic scroll from the castle archives, unlike anything else in the forsaken collection. Only with supreme occult power may one harness the equalized power of the immortal elements, a technique long attributed to mere legend.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "With Defiled Equilibrium",
      "Summon Inferno and Blizzard for 4.8 seconds.",
      "Cooldown: 5.8 seconds",
      "Damage per shot: 115 base, +2.3 per WIS over 42",
      "Shots: 16 base, +0.0667 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Twilight Archmage Set"
  },
  "archangel's judgement": {
    "name": "Archangel's Judgement",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "The eldest of Daeva warriors crafted this sacred weapon to smite all that dare oppose the forces of the light.",
    "shots": [
      {
        "damage": "60–75",
        "shots": 4,
        "rofPct": 85,
        "range": 15,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Daeva Trickster Set"
  },
  "astronomer's gown": {
    "name": "Astronomer's Gown",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "What was once the simple vestments of an astronomer have become a curtain of stardust and dreams, a priceless record of countless travel through worlds that may never be visited again.",
    "stats": [
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [
      "On Ability Use: Gain Energized for 3.6 seconds.",
      "Empowerment: Duration is 5.6 seconds while wearing Eye of Divination."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Astral Arcanist Set",
    "forgefire": 600
  },
  "augur of the tempest": {
    "name": "Augur of the Tempest",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A breathtaking amulet believed to portend the will of the storm. The large stone within faintly swirls, as though an entire cyclone were somehow petrified by force of the earth.",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Concussive Waves: Grants additional recursive thunder explosions to the lightning strike of Thunderous Chorus"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Caller Bard Set"
  },
  "b o o m": {
    "name": "B.O.O.M.",
    "tier": "ST",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Development of this compact M.E.R.V. took an explosive turn.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Summon: Wandering M.E.R.V., click or hold your Summon Control button to move it.",
      "Lifetime: 7 seconds",
      "Early prototype: The M.E.R.V. becomes unstable after 5 seconds.",
      "Unstable M.E.R.V: Shoots 3 paralyzing shots thrice, then explodes for 1250 damage in 4.5 squares.",
      "Summon damage per shot: 175 base, +3 per ATT over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Scientific Summoner Set"
  },
  "barrier reef": {
    "name": "Barrier Reef",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Reinforced coral creates a form of shock absorbing plates, a crucial trait for surviving the high pressure of the ocean floor.",
    "stats": [
      {
        "stat": "DEF",
        "value": 21,
        "text": "+21 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "With Alexander's Band",
      "On Shoot: Heals 200 HP when under 50% HP.",
      "Cooldown: 25 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Tidal Wave Kensei Set"
  },
  "beastly mane": {
    "name": "Beastly Mane",
    "tier": "ST",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "The Lycanthrope, with beastly mane!",
    "mpCost": 95,
    "stats": [
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      }
    ],
    "specials": [
      "Moon Rage: Fires a moon blast when hit for at least 40 damage.",
      "Moon Blast Damage: 500",
      "Moon Blast Cooldown: 3 seconds",
      "Berserk seconds: 4 base, +0.1 per WIS over 30",
      "Radius: 5 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Lycan Warrior Set"
  },
  "blizzard jacket": {
    "name": "Blizzard Jacket",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Able to fend its user in the coldest environment the realm's have to offer.",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Longer Links: When worn, Flail Snowflakes have longer chains, and the heads will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Wander Archer Set",
    "forgefire": 700
  },
  "blood axe": {
    "name": "Blood Axe",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A cursed axe that hungers for blood, it's capable of influencing its user to become more violent.",
    "shots": [
      {
        "damage": "205–225",
        "shots": 1,
        "rofPct": 120,
        "range": 33.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Blood Viking Knight Set"
  },
  "blood essence": {
    "name": "Blood Essence",
    "tier": "ST",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "Able to reanimate any slain foe still spiteful from their defeat, if one were to accumulating all this enchanted blood then it too will act on its own.",
    "mpCost": 130,
    "cooldown": 2,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Cubic Protection: Locks onto the closest player granting 20hp/sec within 3 sqrs.",
      "Summon damage per shot: 150 base, +3 per VIT over 24"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Globular Necromancer Set"
  },
  "bloody pitch fork staff": {
    "name": "Bloody Pitch Fork Staff",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "The blood of slain foes still remains on this weapon no matter how much you try to clean it off.",
    "shots": [
      {
        "damage": "60–70",
        "shots": 2,
        "rofPct": 150,
        "range": 0,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Globular Necromancer Set"
  },
  "bolt in a bottle": {
    "name": "Bolt in a Bottle",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This enchanted pendant heightens your elemental abilities and agility, enabling quick placement of Storm Totems and devastating attacks.",
    "stats": [
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Shaman Set",
    "forgefire": 500
  },
  "bolt thrower": {
    "name": "Bolt Thrower",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "This experimental device harnesses the power of lightning, allowing you to science your enemies senseless with raw energy.",
    "shots": [
      {
        "damage": "110–125",
        "shots": 1,
        "rofPct": 80,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "80–90",
        "shots": 4,
        "rofPct": 80,
        "range": 7.04,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Resurrected Huntress Set",
    "forgefire": 900
  },
  "bone bow": {
    "name": "Bone Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A rib strung together by a tendon, sure to send shivers down your enemy's spines.  Sprite Credits: Tero, Aurum",
    "shots": [
      {
        "damage": "180–235",
        "shots": 1,
        "rofPct": 100,
        "range": 4.82,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reanimated Archer Set"
  },
  "brass knuckles": {
    "name": "Brass Knuckles",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Slip on these savage Knuckles and unleash a whirlwind of swings, each powered by an uncanny dexterity that leaves foes questioning what hit them.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Mad Minotaur Set",
    "forgefire": 500
  },
  "brilliance bow": {
    "name": "Brilliance Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A revered bow hidden away for many years by those wise enough to recognize the danger of its devastating might. Its strength is unmatched throughout the universe.",
    "shots": [
      {
        "damage": "1–10",
        "shots": 3,
        "rofPct": 100,
        "range": 7,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Golden Archer Set"
  },
  "bud of beginning": {
    "name": "Bud of Beginning",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Within this unknown bud lies a hum of Natures energy, if well cared for it may one day bloom into something never before seen.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "Blossoming Potential: On ability use grants 1 Stacking Wis for 20 seconds.",
      "Cooldown: 1 second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Phytomancer Summoner Set",
    "forgefire": 300
  },
  "burlap cowl": {
    "name": "Burlap Cowl",
    "tier": "ST",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "This once held potatoes. Now it can barely hold back his rage.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Berserk seconds: 5 base, +0.1 per WIS over 30",
      "Radius: 3 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Killbilly Warrior Set",
    "forgefire": 900
  },
  "burlap hat": {
    "name": "Burlap Hat",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A humble hat with some dirt and straw stuck between the cloth. Being a scarecrow ain't much, but it's honest work.  Sprite Credits: Bonk, Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scarecrow Trickster Set"
  },
  "c l a w": {
    "name": "C.L.A.W.",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A highly versatile tool modified from what was once just a vial holder. It can extend and retract, tighten for wrench functions, and shoot energy blasts. All the usual tools of science!",
    "shots": [
      {
        "damage": "80–110",
        "shots": 3,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Burst Count: 5",
      "Burst Delay: 2 seconds",
      "Minimum Burst Delay: 1 second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scientific Summoner Set"
  },
  "c o n t r o l l e r": {
    "name": "C.O.N.T.R.O.L.L.E.R.",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This feat of technology enables approved users to control all primary functions of the lab facility and access otherwise encrypted data.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scientific Summoner Set"
  },
  "cane of caduceus": {
    "name": "Cane of Caduceus",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A short cane adorned with an ornamental golden tip, used to poke and prod at those who had passed - and those who were soon to join them...",
    "shots": [
      {
        "damage": "50–85",
        "shots": 2,
        "rofPct": 100,
        "range": 7,
        "armorPiercing": false
      },
      {
        "damage": "115–155",
        "shots": 1,
        "rofPct": 40,
        "range": 7,
        "armorPiercing": true
      },
      {
        "damage": "0",
        "shots": 1,
        "rofPct": 40,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Tradeable"
    ],
    "setName": "Plague Doctor Priest Set",
    "forgefire": 900
  },
  "cane of the void": {
    "name": "Cane of the Void",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A short cane adorned with a void crystal, used to poke and prod those whose souls were destined to end in The Void.",
    "shots": [
      {
        "damage": "50–85",
        "shots": 2,
        "rofPct": 100,
        "range": 7,
        "armorPiercing": false
      },
      {
        "damage": "115–155",
        "shots": 1,
        "rofPct": 40,
        "range": 7,
        "armorPiercing": true
      },
      {
        "damage": "0",
        "shots": 1,
        "rofPct": 40,
        "range": 0,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Tradeable"
    ],
    "setName": "Void Doctor Priest Set"
  },
  "carrot cake crest": {
    "name": "Carrot Cake Crest",
    "tier": "ST",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "Shield yourself with sweetness, and let your cakes do the rest.",
    "mpCost": 140,
    "cooldown": 5,
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Summon a sweet carrot cake for 5 seconds",
      "Carrot cake effect: Sugar bombs enemies and deals 150-200 damage within 4.5 sqrs every 0.4 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fresh Carrot Paladin Set"
  },
  "carved golem remains": {
    "name": "Carved Golem Remains",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A makeshift dagger hastily crafted from the debris of a fallen golem. It may be blunt, but it is also very lightweight.",
    "shots": [
      {
        "damage": "155–170",
        "shots": 1,
        "rofPct": 105,
        "range": 6.3,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lost Golem Set"
  },
  "chainmail body armor": {
    "name": "Chainmail Body Armor",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Painstakingly forged through an immeasurable amount of iron rings linked together, this armor allows its wearer to remain more agile and flexible than traditional armors. The speed rivals that of the legendary Viking Diggsun, whose tide-turning charge on the edge of the battlefield won a great war.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Nordic Knight Set"
  },
  "chocolate bunny ears": {
    "name": "Chocolate Bunny Ears",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Ears of chocolate, ears of charm, ears that make every hop a little sweeter.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Sweet Hop: Increases Chocolate Egg Mace summon damage to 800-1200, health to 2000, and defense to 30."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Chocolate Bunny Summoner Set"
  },
  "chocolate egg mace": {
    "name": "Chocolate Egg Mace",
    "tier": "ST",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Enemies who dare face its sweet wrath will quickly learn that the chocolate they once craved is now their undoing.",
    "mpCost": 120,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Summon: Chocolate Golem, orbits the caster, this summon has 1500 Hp and 20 Def",
      "Stat Scaling: 4 Damage per Def over 9",
      "Reflect attack: Summons only shoot when they are hit.",
      "Lifetime: 10 seconds",
      "Summon damage per shot: 800 base, +4 per DEF over 9"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Chocolate Bunny Summoner Set"
  },
  "chocolate glazed robe": {
    "name": "Chocolate Glazed Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A robe so sweet, even the fiercest of foes can't help but admire its flavor, without the mess.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Cocoa's Blessing: Grants Armored for 5 seconds on ability use when worn with Chocolate Egg Mace",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Chocolate Bunny Summoner Set"
  },
  "collarbone collar": {
    "name": "Collarbone Collar",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "There's a certain irony to this macabre amulet. It's not very comfortable to wear and will seldom let you snooze.  Sprite Credits: Tero, Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On shoot while Speedy: Gain 5 SPD for 1 Second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reanimated Archer Set"
  },
  "consecrated trap": {
    "name": "Consecrated Trap",
    "tier": "ST",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "She had the Archexorcist himself bless this trap. She hoped it would be enough to help catch a miscreation of this size.",
    "mpCost": 110,
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Blessing of the Fanatic: Trap creates an Aura that provides Healing and Berserk within 4 Squares for as long as the trap remains untriggered.",
      "Trap damage: 0 base, +0.0001 per DEX over 32",
      "Bomb damage: 675 base, +14 per DEX over 32",
      "Bomb radius: 3 base, +0.0313 per DEX over 32"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Cursed Cursebreaker Huntress Set"
  },
  "corruption tether": {
    "name": "Corruption Tether",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "This transmogrified crook bolsters the ability to peer into pocket dimensions and cling to the essence within. Such a characteristic arguably makes the staff itself sentient, a harrowing trait for the tool which gave the Shattered Kingdom its name.",
    "shots": [
      {
        "damage": "175–210",
        "shots": 1,
        "rofPct": 100,
        "range": 24,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Twilight Archmage Set"
  },
  "cosmic astrolabe": {
    "name": "Cosmic Astrolabe",
    "tier": "ST",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "A glassy projection of arcanic lights provide an accurate chart of the stars beyond the Realm. Through a careful process of measurement and divination, one can travel along ley lines of starlight to reach worlds unknown.",
    "mpCost": 180,
    "stats": [],
    "specials": [
      "Solar Flare: Curse enemies for 4 seconds within 5.6 tiles.",
      "Empowerment: Duration increases to 6.5 seconds while wearing Nebular Rod",
      "Star Fire: Emit flaming stars for 185-315 damage plus 1 damage for every ATT over 50.",
      "Empowerment: Gain additional stars while Energized.",
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "[Space Warp] Hex damage: 400 base, +5 per ATT over 50",
      "[Space Warp] Damage per hex stack: 10 base, +0.15 per ATT over 50",
      "[Space Warp] Radius: 5.6 base, +0.1 per ATT over 50",
      "[Space Warp] Damage per shot: 250 base, +1 per ATT over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Time Warp",
      "Soulbound"
    ],
    "setName": "Astral Arcanist Set",
    "forgefire": 1200
  },
  "cuband": {
    "name": "Cuband",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Fitted with a cube shaped crystal, this band is capable of mitigating harm to the wearer.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On Shoot: Restores 100 HP while In Combat.",
      "Cooldown: 20 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Cuboid Necromancer Set"
  },
  "cubic frame": {
    "name": "Cubic Frame",
    "tier": "ST",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "The angular remains of a cube. It can be temporarily resurrected through the dark arts.",
    "mpCost": 130,
    "cooldown": 2,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Cubic Protection: Locks onto the closest player granting 20hp/sec within 3 sqrs.",
      "Summon damage per shot: 150 base, +3 per VIT over 24"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Cuboid Necromancer Set"
  },
  "cupid's garments": {
    "name": "Cupid's Garments",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Who said diapers couldn't be fashionable?  Sprite Credits: WunderWafe",
    "stats": [
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Valentine's Day Archer Set"
  },
  "curse binding robes": {
    "name": "Curse Binding Robes",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Robes used to subdue and bind any violent foe to reluctantly follow their commands and be controlled.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On Taking Damage while In Combat: Cast a blood spike that move outward and lingers",
      "Cooldown: 2 seconds",
      "With full set: Blood spike deals twice the damage and lasts twice as long"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Globular Necromancer Set"
  },
  "cursed harpoon": {
    "name": "Cursed Harpoon",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Ancient legends say that the Phantom Diver never misses when he tosses this terrible harpoon. The fact these legends cannot be traced back to before last week is not important.",
    "shots": [
      {
        "damage": "85–125",
        "shots": 3,
        "rofPct": 70,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Undersea Phantom Wizard Set"
  },
  "cyclone chestplate": {
    "name": "Cyclone Chestplate",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "This mythical Minotaur chest plate infuses your weapon with a speed that mirrors the guardians of ancient labyrinths, making you the calm yet devastating eye of the cyclone in battle.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 17,
        "text": "+17 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Mad Minotaur Set",
    "forgefire": 700
  },
  "daevite progenitor": {
    "name": "Daevite Progenitor",
    "tier": "ST",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "A glorious artifact, bestowed upon mortals from Daeva warriors. Emulating their altruistic goals, this prism can forge countless fighters from the pure lights of the heavens.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "Decoy Duration: 4 seconds",
      "Divine Blessing: Each piece of the set provides a unique attribute to the Decoy",
      "When worn with weapon: 150% Decoy Damage",
      "When worn with armor: 150% Decoy Range",
      "When worn with ring: 150% Decoy Duration"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Daeva Trickster Set"
  },
  "daopao": {
    "name": "Daopao",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Traditional garments characterized by flowing robes, wide sleeves, and intricate designs.",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "specials": [
      "On ability with Thunder Mallet Eqipped: Gain 5 DEF for 6 Seconds",
      "Cooldown: 10 Seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lei Gong Set"
  },
  "darkness overcoat": {
    "name": "Darkness Overcoat",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The void cloth absorbs the various bodily fluids that could stain the material.",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      },
      {
        "stat": "VIT",
        "value": 3,
        "text": "+3 VIT"
      }
    ],
    "specials": [
      "Nice Leeches: Leeches will heal players throughout their lifetime"
    ],
    "tags": [
      "Tradeable"
    ],
    "setName": "Void Doctor Priest Set"
  },
  "defiled equilibrium": {
    "name": "Defiled Equilibrium",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An unsettling glow looms beneath the partitioned gem's surface, ever-changing yet always in immaculate balance. Soon enough its power may be unleashed again.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Wearing Ancient Eminence along with this ring allows you to summon Blizzard and Inferno for 4.8 seconds.",
      "Cooldown: 5.8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Twilight Archmage Set"
  },
  "depth charge": {
    "name": "Depth Charge",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A surprisingly modern explosive for breaching boats below the waterline. Don't forget to run when you throw it to avoid the blast!",
    "mpCost": 110,
    "stats": [],
    "specials": [
      "Blast Damage: 650 - 950",
      "Blast Radius: 3 tiles",
      "Damage: 800 base, +6 per SPD over 42",
      "Radius: 3 base, +0.035 per SPD over 42",
      "Hits: 2 base, +0.04 per SPD over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Undersea Phantom Wizard Set"
  },
  "devil horn headband": {
    "name": "Devil Horn Headband",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The Incubus has real horns, but wearing these as well somehow makes him even more irresistible.",
    "stats": [
      {
        "stat": "HP",
        "value": 77,
        "text": "+77 HP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "On Taking Damage: 20% chance to spawn a decoy Fallen Cherub for five seconds.",
      "Cooldown: 15 seconds.",
      "On Taking Damage: 20% chance to spawn an Impcubus to aid you in combat for five seconds.",
      "Impcubus Combat: 200 damage every 0.5 seconds, within five tiles."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Incubus Sorcerer Set"
  },
  "devilish robes": {
    "name": "Devilish Robes",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Made from the finest materials and tailored to show off the Incubus' physique.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "MP",
        "value": -50,
        "text": "-50 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Incubus Sorcerer Set"
  },
  "dimensional union": {
    "name": "Dimensional Union",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A weapon made from the union of the Sprite World's elemental energies and the Third Dimension's squares.",
    "shots": [
      {
        "damage": "55–95",
        "shots": 1,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Homing Squares: Deals 80-115 damage in a 1 square radius every 0.2 seconds, scaling with your Attack and Status Effects",
      "Cooldown: 1 Second",
      "Duration: 1.6 Seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Extra Dimensional Druid Set"
  },
  "divination cloak": {
    "name": "Divination Cloak",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A ritualistic garment worn to protect the wearer from harmful spirits.",
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Divine Rage",
      "Invocation Scroll Yin shots now do 48-60 armor piercing damage",
      "Invocation Scroll Yang shots now do 60-72 armor piercing damage"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Onmyoji Ninja Set"
  },
  "diving weights": {
    "name": "Diving Weights",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Thick, lead ingots used to keep a diver's feet on the floor. They are definitely not gold bars being smuggled out of a secret mine.",
    "stats": [
      {
        "stat": "HP",
        "value": 55,
        "text": "+55 HP"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Undersea Phantom Wizard Set"
  },
  "eggre battle armor": {
    "name": "Eggre Battle Armor",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Battle armor made for the Eggre warriors.  Sprite Credits: Piggby",
    "stats": [
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 17,
        "text": "+17 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On Ability Use: Deals a burst of 500 damage to enemies within 5 sqrs and poison them for 1000 damage over 5 seconds.",
      "Cooldown: 10 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Easter Knight Set"
  },
  "electric guitar": {
    "name": "Electric Guitar",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Rumored to be found deep in the aquatic ocean abyss, the fallen souls that reside within this guitar scream to be heard.",
    "shots": [
      {
        "damage": "120–145",
        "shots": 2,
        "rofPct": 85,
        "range": 6.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Demon Guitarist Set"
  },
  "enchanted chisel": {
    "name": "Enchanted Chisel",
    "tier": "ST",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "Designed for carving and also used to create bolts of thunder, smiting those that oppose justice.",
    "mpCost": 0,
    "stats": [],
    "specials": [
      "Damage per shot: 500 base, +10 per DEF over 35"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Lei Gong Set"
  },
  "eternal graved great sword": {
    "name": "Eternal Graved Great Sword",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "\"Say it with flower\" - Classic Eggre warrior motto.  Sprite Credits: Piggby",
    "shots": [
      {
        "damage": "350–400",
        "shots": 1,
        "rofPct": 60,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Easter Knight Set"
  },
  "executioner's garb": {
    "name": "Executioner's Garb",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A dark robe used to conceal the skeletal body of the specter of death.  Sprite Credits: TLMaelstrom",
    "stats": [
      {
        "stat": "MP",
        "value": 35,
        "text": "+35 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "DEX",
        "value": -4,
        "text": "-4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reaper Necromancer Set"
  },
  "eye of divination": {
    "name": "Eye of Divination",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A crystalline formation in the shape of an eye remains the sole artifact of the journey’s true purpose- a secret beyond the stars waiting to be discovered. Beyond the dark horizons of the cosmic plane, what else has Cronus left behind for the explorers of the present to discover?",
    "stats": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120% ATT → HP"
      },
      {
        "stat": "MP",
        "value": 120,
        "text": "+120% ATT → MP"
      }
    ],
    "specials": [
      "HP, from total ATT: +1.2 per ATT",
      "MP, from total ATT: +1.2 per ATT"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Astral Arcanist Set",
    "forgefire": 300
  },
  "eye of the void": {
    "name": "Eye of the Void",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Though lacking physical form, this trinket grants a sense of sight that allows beings from the realm of shadow to peer into the worlds bathed in light.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Corrupted Paladin"
  },
  "fallen one's blade": {
    "name": "Fallen One's Blade",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "This cryptic blade has been forged from belligerent energies of the great beyond. Wielding it twists mortal comprehension of right and wrong.",
    "shots": [
      {
        "damage": "125–150",
        "shots": 2,
        "rofPct": 100,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Corrupted Paladin"
  },
  "firelight necklace": {
    "name": "Firelight Necklace",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A beautiful accessory which burns constantly to guide you through battle.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fiery Kensei Set"
  },
  "firestarter": {
    "name": "Firestarter",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Forged in the heart of an eternal blaze, this sacred weapon funnels the fury of ancestral spirits. Each arrow sears both flesh and soul.",
    "shots": [
      {
        "damage": "200–275",
        "shots": 3,
        "rofPct": 30,
        "range": 7.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ancestral Shaman Set",
    "forgefire": 900
  },
  "first mate's hook": {
    "name": "First Mate's Hook",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Less prominent pirates use personal hooks to signify their rank. Though it is almost entirely symbolic on its own, no true pirate is complete without one.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      },
      {
        "stat": "DEX",
        "value": -5,
        "text": "-5 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Pirate King Warrior Set"
  },
  "flame guard": {
    "name": "Flame Guard",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Made of refractory material, this heavy armor is capable of summoning a powerful creature for extra defense.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [
      "On Hit: Summons a fire lizard for 0.9 seconds",
      "Fire Shots: 200-300 Damage",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fiery Kensei Set"
  },
  "flames of genesis": {
    "name": "Flames of Genesis",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A mere flame from the legendary forgefire used by Daeva master crafters, this trinket grants awe-inspiring powers to those deemed worthy.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "VIT",
        "value": 8,
        "text": "+8 VIT"
      }
    ],
    "specials": [
      "On Shoot: Release a ring of fire when In Combat",
      "Cooldown: 3 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Daeva Trickster Set"
  },
  "fresh breeze quiver": {
    "name": "Fresh Breeze Quiver",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "As the wind whispers through the morning air, it strikes with both elegance and intent.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "Effect: Fire 3 projectiles in a line with the closest inflicting Paralyzed and the middle inflicting Slowed",
      "With Painted Egg Amulet: Fire an additional two lines of projectiles",
      "Slow Duration: 2 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Painted Egg Archer Set"
  },
  "frostbite mittens": {
    "name": "Frostbite Mittens",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Powerful snow throwing gloves, only the most cold-blooded of hands are able to bear the cold these mittens bring.",
    "shots": [
      {
        "damage": "95–115",
        "shots": 3,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": true
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 2,
        "text": "+2 SPD"
      }
    ],
    "specials": [
      "Spare Snowball: When worn, Gun Critters will fire 2 projectiles, and every 3rd shot will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Frost Wander Archer Set",
    "forgefire": 900
  },
  "frozen golem core": {
    "name": "Frozen Golem Core",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A small golem core set in a ring. A blue light glows inside.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Wearing Frozen Golem Spell with this ring allows you to summon Shard Golem and Frost Golem for 4.8 seconds.",
      "Cooldown: 5.8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frozen Golem Wizard Set"
  },
  "frozen golem spell": {
    "name": "Frozen Golem Spell",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "A spell used to summon frozen golems.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "With Frozen Golem Core",
      "Summon Shard Golem and Frost Golem for 4.8 seconds.",
      "Cooldown: 5.8 seconds",
      "Damage per shot: 115 base, +2.3 per WIS over 42",
      "Shots: 16 base, +0.0667 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Frozen Golem Wizard Set"
  },
  "frozen golem staff": {
    "name": "Frozen Golem Staff",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A staff carried by a frozen golem, fitted with a blue gem.",
    "shots": [
      {
        "damage": "175–210",
        "shots": 1,
        "rofPct": 100,
        "range": 24,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frozen Golem Wizard Set"
  },
  "frozen heart": {
    "name": "Frozen Heart",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "In the white wastes, Squall answers no prayers, spares no lives, and grants no solace.",
    "stats": [
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      },
      {
        "stat": "HP",
        "value": 32,
        "text": "+32% MP → HP"
      },
      {
        "stat": "MP",
        "value": 16,
        "text": "+16% HP → MP"
      }
    ],
    "specials": [
      "On ability use: Boosts ally defense by 9 for 9 seconds while wearing Heartsteel Claymore.",
      "HP, from total MP: +0.32 per MP",
      "MP, from total HP: +0.16 per HP"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Harbinger Set",
    "forgefire": 300
  },
  "fur coat": {
    "name": "Fur Coat",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Woven together by slain beasts, strong enough to protect its user from cold environments and dangerous threats while keeping the user perfectly warm.",
    "stats": [
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Blood Viking Knight Set"
  },
  "garb of the ordained": {
    "name": "Garb of the Ordained",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "He would face this threat wearing his most ceremonial garments.",
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 14,
        "text": "+14 DEF"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Archexorcist Priest Set"
  },
  "ghastly mace": {
    "name": "Ghastly Mace",
    "tier": "ST",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "Now fated to perpetuate the Banshee's curse, the Summoner wielded power over lesser spirits.",
    "mpCost": 150,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Summon: A Terrible Spectre, click or hold your Summon Control button to move it.",
      "Lifetime: 7 seconds",
      "Unbearable Presence: The M.E.R.V. becomes unstable after 5 seconds.",
      "Unstable Ectoplasm: Shoots 3 paralyzing shots thrice, then explodes for 1250 damage in 4.5 squares.",
      "Summon damage per shot: 175 base, +3 per ATT over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Ghostly Banshee Summoner Set"
  },
  "gothic bouffant": {
    "name": "Gothic Bouffant",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This gigantic wig contains a lot of electrical energy due to being 90% wire wool.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 3,
        "text": "+3 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Resurrected Huntress Set",
    "forgefire": 500
  },
  "gravekeeper's scythe": {
    "name": "Gravekeeper's Scythe",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "The swirling swings of this scythe can slice through bone as if it were a feeble stalk.  Sprite Credits: TLMaelstrom",
    "shots": [
      {
        "damage": "55–125",
        "shots": 3,
        "rofPct": 75,
        "range": 6.66,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reaper Necromancer Set"
  },
  "gravetender's vest": {
    "name": "Gravetender's Vest",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A well-worn studded leather that has witnessed many battles and many more losses. It is the common wear of those who must bear the burden of burying those forever lost to the fight against the gods.",
    "stats": [
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20% DEX → DEF"
      }
    ],
    "specials": [
      "Grave Resistance: Gain 5/10/15/20 defense for 5 seconds on ability use.",
      "Empowerment: Empower with additional Spellbound Soulthief items.",
      "DEF, from total DEX: +0.2 per DEX"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Spellbound Soulthief Set",
    "forgefire": 600
  },
  "grim goblet": {
    "name": "Grim Goblet",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Drinking the blood within is said to separate one's soul from their flesh, becoming an eternal disciple of the afterlife.  Sprite Credits: TLMaelstrom",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "35% chance on ability use: Gain 5 attack for 4 seconds.",
      "Cooldown: 8 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reaper Necromancer Set"
  },
  "grotesque scepter": {
    "name": "Grotesque Scepter",
    "tier": "ST",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "A scepter that can be evoked to unleash overwhelmingly powerful blasts upon others. Even the most crazed scientists wouldn't use this scepter without taking note of its side effects.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Lightning damage: 935 base, +4 per WIS over 50",
      "Lightning targets: 3 base, +0.0769 per WIS over 50",
      "Shock damage: 150 base, +4.5 per SPD over 60",
      "Shock targets: 1 base, +0.1 per SPD over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Horrific Sorcerer Set"
  },
  "hailstorm": {
    "name": "Hailstorm",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Tugging the bowstring fiber disrupts a delicate balance between the limbs of this bow, rapidly crystallizing the surrounding frost into a serrated bolt of hail.",
    "shots": [
      {
        "damage": "50–55",
        "shots": 3,
        "rofPct": 120,
        "range": 6.4,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Storm Caller Bard Set"
  },
  "hardened carrot armor": {
    "name": "Hardened Carrot Armor",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Fortified with nature's blessing, no blade can slice through this crunch.",
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On ability use: Release a nova of shots.",
      "Nova cooldown: 4.8 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fresh Carrot Paladin Set"
  },
  "harmonious harp": {
    "name": "Harmonious Harp",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A delightful instrument played among the serene choirs of saintly singers in the hallowed realms above.",
    "shots": [
      {
        "damage": "120–145",
        "shots": 2,
        "rofPct": 85,
        "range": 6.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Angelic Bard Set"
  },
  "heartbreaker wand": {
    "name": "Heartbreaker Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "This wand can help you fall madly in love, with a heavy emphasis on the mad.",
    "shots": [
      {
        "damage": "65–165",
        "shots": 1,
        "rofPct": 150,
        "range": 14.4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Incubus Sorcerer Set"
  },
  "heartsteel claymore": {
    "name": "Heartsteel Claymore",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "The harbinger will tread through the Tundra, uncaring of the life that may have ended at the hands of the deepsteel blade.",
    "shots": [
      {
        "damage": "325–375",
        "shots": 1,
        "rofPct": 60,
        "range": 16,
        "armorPiercing": false
      },
      {
        "damage": "150–200",
        "shots": 2,
        "rofPct": 20,
        "range": 16,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Harbinger Set",
    "forgefire": 1200
  },
  "heartstruck bow": {
    "name": "Heartstruck Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Some people wear their heart on their sleeve, I chose to use mine as ammunition!  Sprite Credits: WunderWafe",
    "shots": [
      {
        "damage": "120–175",
        "shots": 1,
        "rofPct": 140,
        "range": 7.2,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Valentine's Day Archer Set"
  },
  "heavenly halo": {
    "name": "Heavenly Halo",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ring of light bestowed upon the virtuous as a divine symbol of their consecration.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Angelic Bard Set"
  },
  "heavenly magatama": {
    "name": "Heavenly Magatama",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Spiraling treasure Prayer beads for the downpour Coiled in grateful hands.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Raijin Disciple Set"
  },
  "hellfire broadsword": {
    "name": "Hellfire Broadsword",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A merciless blade forged in the intense fires of the realm's core, designed for use by great demon lords.  Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "75–90",
        "shots": 4,
        "rofPct": 100,
        "range": 4.55,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Unholy Paladin Set"
  },
  "helm of draconic dominance": {
    "name": "Helm of Draconic Dominance",
    "tier": "ST",
    "subtype": "Helm",
    "gearTypeSummary": "Warrior ability — buffs self & allies with Berserk, Speedy, or Armored.",
    "description": "The last piece of the Taming ritual requires a man to be bound to a Dragon. Wizards were able to link a man to a Dragon's spirit using magic and pain. Using its powers comes with a great cost.",
    "mpCost": 95,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Effect on Self",
      "Berserk seconds: 2 base, +0.1 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Dragon Tamer Set"
  },
  "hivemind circlet": {
    "name": "Hivemind Circlet",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The parasites are not individual beings; they share a single consciousness.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": -2,
        "text": "-2 VIT"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10% ATT → WIS"
      }
    ],
    "specials": [
      "WIS, from total ATT: +0.1 per ATT"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Flesh Collector Set"
  },
  "holy artifact": {
    "name": "Holy Artifact",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "When he heard about the horrifying Banshee at Septavius' side, the Archexorcist set out on his holiest quest yet, wielding an artifact wrested from the very hands of a God.",
    "shots": [
      {
        "damage": "125–135",
        "shots": 2,
        "rofPct": 75,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Archexorcist Priest Set"
  },
  "hooded skull": {
    "name": "Hooded Skull",
    "tier": "ST",
    "subtype": "Skull",
    "gearTypeSummary": "Necromancer ability — drains AoE life force to deal damage & heal.",
    "description": "A skull haunted by the chilling breath of a reanimated killer. The number 66 is strangely carved on one side.  Sprite Credits: TLMaelstrom",
    "mpCost": 120,
    "stats": [
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Does not heal.",
      "Summon damage per shot: 565 base, +4 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Reaper Necromancer Set"
  },
  "horned ring": {
    "name": "Horned Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The severed head of an imp grew horns posthumously, an eerie piece of natural decor.  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "MP",
        "value": 45,
        "text": "+45 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "On shoot with the Healing buff: Gain 4 ATT for 3 seconds, 6 second cooldown."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Unholy Paladin Set"
  },
  "hull of the tundra": {
    "name": "Hull of the Tundra",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The armor from the pitiful resistance was absorbed into this endless deepsteel plate. As the blizzard rages on, the plates grow ever more dense.",
    "stats": [
      {
        "stat": "HP",
        "value": 45,
        "text": "+45 HP"
      },
      {
        "stat": "MP",
        "value": 45,
        "text": "+45 MP"
      },
      {
        "stat": "DEF",
        "value": 19,
        "text": "+19 DEF"
      }
    ],
    "specials": [
      "Upon taking 25+ damage: Summon a snowflake which activates after 1.6 seconds and attacks for 250 damage.",
      "Empowerment: Snowflakes deal 500 damage while near a Frostborn Crystal."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Harbinger Set",
    "forgefire": 600
  },
  "hyper sigil": {
    "name": "Hyper Sigil",
    "tier": "ST",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "A three-dimensional slice of a fourth-dimensional object, fashioned into a sigil.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Cube Form: Transform for 9s, granting 200 MP, 35 Att, and Slowing enemies within 6 sqrs. Reduces weapon range by 33%",
      "Square Attack: 16 projectiles up to 4.5 tiles away. Gains 2.5 damage per ATT past 60.",
      "[Normal Ability] Damage per shot: 125 base, +2.5 per ATT over 60",
      "[Cube Form] Damage per shot: 125 base, +2.5 per ATT over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Cube Form",
      "Soulbound"
    ],
    "setName": "Extra Dimensional Druid Set"
  },
  "immortal mantle": {
    "name": "Immortal Mantle",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The scene was rocking, all were digging the sounds. Igor on chains, backed by his baying hounds.  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Shoot: Restore 100 mana when In Combat below 50% MP",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Paranormal Wizard Set"
  },
  "indomptable": {
    "name": "Indomptable",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "All initiates who start the path of becoming a Dragon Tamer are given a special weapon. If an initiate completes the Path alive, this weapon is given a name by the Elders.",
    "shots": [
      {
        "damage": "550–600",
        "shots": 1,
        "rofPct": 33,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Dragon Tamer Set"
  },
  "inferno pick": {
    "name": "Inferno Pick",
    "tier": "ST",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "Forged in the hot lavas of the abyss, this pick has a dark influence over the player. The more they play, the stronger the possession becomes.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "Guitar: Increases your attack by 8 for 4 secs",
      "Wings: Increases your defense by 12 for 4 secs",
      "Tail: Within 4 sqrs Healing for 4 seconds",
      "Party Effect: Within 4 sqrs Inspired for 4 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Demon Guitarist Set"
  },
  "infinite bands": {
    "name": "Infinite Bands",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Infinite loops of infinite squares.",
    "stats": [
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5% Bonus MP → ATT"
      },
      {
        "stat": "HP",
        "value": 25,
        "text": "+25% Bonus MP → HP"
      }
    ],
    "specials": [
      "ATT, from bonus MP: +0.05 per MP",
      "HP, from bonus MP: +0.25 per MP"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Extra Dimensional Druid Set"
  },
  "invocation scroll": {
    "name": "Invocation Scroll",
    "tier": "ST",
    "subtype": "Star",
    "gearTypeSummary": "Ninja ability — hold for Speedy/DEX, release for piercing shurikens.",
    "description": "An ancient scroll inscribed with an incantation to summon the wrath of the gods.",
    "mpCost": 0,
    "stats": [],
    "specials": [
      "While Key Held",
      "+15 Wisdom",
      "Your weapon fires two more bullets towards the center, each dealing 36 armor piercing damage",
      "Bullets deal 4 more damage per 5 DEX above 50",
      "Drain 60 MP/sec",
      "[Yin] Damage per shot: 36 base, +0.8 per DEX over 50",
      "[Yang] Damage per shot: 44 base, +1.2 per ATT over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Yang",
      "Soulbound"
    ],
    "setName": "Onmyoji Ninja Set",
    "forgefire": 900
  },
  "jagged hatchet": {
    "name": "Jagged Hatchet",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "The edge has been made blunt and ragged from smashing into trees, doors, walls, and pesky hikers.",
    "shots": [
      {
        "damage": "175–200",
        "shots": 1,
        "rofPct": 100,
        "range": 33.75,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Killbilly Warrior Set",
    "forgefire": 900
  },
  "jewel of vengeance": {
    "name": "Jewel of Vengeance",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Concentrated within this gemstone are souls of vengeance, burning to serve one final role to smite the oppressors of the living.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [
      "Blade Waltz: Retaliate every 0.4s with soul blades for 300-350 armor piercing damage.",
      "Empowerment: Empower with Armored effect, wearing Blade of Fates, or both."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Spellbound Soulthief Set",
    "forgefire": 300
  },
  "jurassic sigil": {
    "name": "Jurassic Sigil",
    "tier": "ST",
    "subtype": "Sigil",
    "gearTypeSummary": "Druid ability — builds meter on cast; Shift+Ability shapeshifts form.",
    "description": "A decayed charm relighting only a fraction of a primal beast’s flame.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Transformation: When the meter is full switch the ability to take the form of the Skeletosaur for 10s. Gaining 25 Att, 100 Vit, and improving the ability attack and summons. Reduces weapon range by 30%",
      "[Normal Ability] Damage per shot: 312.5 base, +4 per WIS over 42",
      "[Skeletosaur Form] Damage per shot: 312.5 base, +4 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Skeletosaur Form",
      "Soulbound"
    ],
    "setName": "Skeletosaur Druid Set"
  },
  "kiritsukeru": {
    "name": "Kiritsukeru",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A heavy iron blade set in a handle crafted from tough wood from the eastern tundras. Each slash carries immense amounts of force.",
    "shots": [
      {
        "damage": "240–280",
        "shots": 1,
        "rofPct": 70,
        "range": 5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Daring Discoverer Samurai Set"
  },
  "lacerated gown": {
    "name": "Lacerated Gown",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Her robe, once boldly red, was reduced to ghostly tatters.",
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ghostly Banshee Summoner Set"
  },
  "leafweave raiment": {
    "name": "Leafweave Raiment",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A garment carefully woven from delicate leaves. Provides little benefit in combat but supports a much deeper connection to nature for the wearer.",
    "stats": [
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [
      "Nature's Blessing: Grants 80 Max HP for 8 seconds and heals 80 HP on ability use",
      "Cooldown: 15 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Phytomancer Summoner Set",
    "forgefire": 600
  },
  "legacy's pendant": {
    "name": "Legacy's Pendant",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Perhaps at some point, a man wore this pendant in search of something that humans could possibly offer. As the pendant lost meaning, it became a reminder that what he sought was not of mortal nature.",
    "stats": [
      {
        "stat": "VIT",
        "value": -6,
        "text": "-6 VIT"
      },
      {
        "stat": "HP",
        "value": 120,
        "text": "+120% DEX → HP"
      },
      {
        "stat": "DEX",
        "value": 0.6,
        "text": "+0.6% HP → DEX"
      }
    ],
    "specials": [
      "Upon taking 25+ damage: Gain Berserk for 3 seconds while wearing Iceborn Arsenal",
      "HP, from total DEX: +1.2 per DEX",
      "DEX, from total HP: +0.006 per HP"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Advisor Set",
    "forgefire": 300
  },
  "lightning rod": {
    "name": "Lightning Rod",
    "tier": "ST",
    "subtype": "Trap",
    "gearTypeSummary": "Huntress ability — deploys cursor traps that trigger AoE CC & damage.",
    "description": "Slamming this charred iron rod into the ground will summon elemental energies to blast anyone who comes close.",
    "mpCost": 100,
    "cooldown": 1,
    "stats": [
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [
      "Elemental Energies: Zaps enemies for 250 damage every 0.2 seconds slowing for 2 seconds as long as the trap remains untriggered.",
      "Trap damage: 1000 base, +9 per WIS over 34",
      "Trap radius: 6 base, +-0.0062 per WIS over 34",
      "Slowed seconds: 3 base, +0.1 per WIS over 34"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Resurrected Huntress Set",
    "forgefire": 900
  },
  "lightning wand": {
    "name": "Lightning Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Unleash the untamed forces of electricity! This rod's damage output is as unpredictable as a storm, striking foes with bolts that range from a spark to a lightning blast.",
    "shots": [
      {
        "damage": "44–444",
        "shots": 1,
        "rofPct": 60,
        "range": 4.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Shaman Set",
    "forgefire": 900
  },
  "lovesick scepter": {
    "name": "Lovesick Scepter",
    "tier": "ST",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "Anyone caught in the blast of this item find themselves longing for a lost love, a yearning which Incubi find delicious.",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "With Full Set: -50 mana for 5 seconds",
      "Lightning damage: 200 base, +6 per WIS over 50",
      "Lightning targets: 3 base, +0.125 per WIS over 50",
      "Shock damage: 40 base, +2.2 per WIS over 60",
      "Shock targets: 2 base, +0.05 per WIS over 60"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Incubus Sorcerer Set"
  },
  "lucky grenade": {
    "name": "Lucky Grenade",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This grenade was launched from a firework and failed to explode. It will release deadly sparks when shaken violently enough, but until then it serves as a potent good-luck charm.",
    "stats": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "High Explosive: When placing an Unstable Firework, releases a cone of bullets towards the mouse pointer.",
      "Bullets deal 150-175 damage. 1 second cooldown."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Kogbold Pyrotechnician Wizard Set",
    "forgefire": 500
  },
  "luminous armor": {
    "name": "Luminous Armor",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A devastating fracture in the center of this breathtaking armor tarnished its raw defensive abilities, but the dubious blessing of the Crystal Entity still allows it to aid the wearer in other ways.",
    "stats": [
      {
        "stat": "HP",
        "value": 200,
        "text": "+200 HP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Crystal Kunoichi Set"
  },
  "luxurious leather": {
    "name": "Luxurious Leather",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "An illustrious lineage of acclaimed bowmen have passed down this famed attire. It boasts such immense defensive power that its wearer is considered invincible.",
    "stats": [
      {
        "stat": "DEF",
        "value": 1,
        "text": "+1 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Golden Archer Set"
  },
  "mace of the woods": {
    "name": "Mace of the Woods",
    "tier": "ST",
    "subtype": "Mace",
    "gearTypeSummary": "Summoner ability — summons cursor-guided minions to attack bosses.",
    "description": "An arboreal cudgel fashioned from the heart of an Elder tree. Mages intune with nature can unleash it's full potential, summoning an entire forest in moments.",
    "mpCost": 90,
    "stats": [
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Mycorrhizal Network: Saplings gain strength when near other saplings, 3 Increases Fire Rate, 5 adds additional smaller thorn shots, and 7 increases fire rate even further.",
      "Lifetime: 15 seconds",
      "Summon damage per shot: 140 base, +1 per WIS over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Phytomancer Summoner Set",
    "forgefire": 1200
  },
  "magic wand": {
    "name": "Magic Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "The classic kit of a magician, built to both dazzle and destroy one's enemies.",
    "shots": [
      {
        "damage": "65–165",
        "shots": 1,
        "rofPct": 150,
        "range": 14.4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Court Magician Sorcerer Set"
  },
  "magical winter scarf": {
    "name": "Magical Winter Scarf",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Knitted with love and care, it's magical properties are able to keep its user warm and protect their heart from turning cold.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [
      "Target Analysis: When worn, Heavy Critters increase damage to 350-525, and every other shot will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Wander Archer Set",
    "forgefire": 500
  },
  "magician's robe": {
    "name": "Magician's Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Filled with all the necessary tools of showmanship, this dapper robe is a must-have for any true magician.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "MP",
        "value": -50,
        "text": "-50 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Court Magician Sorcerer Set"
  },
  "maize machete": {
    "name": "Maize Machete",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "Using real corn as a weapon proved to be counterintuitive, so it was substituted with candy corn. Surprisingly, this only worsened the crow problem.  Sprite Credits: Bonk, Aurum",
    "shots": [
      {
        "damage": "155–170",
        "shots": 1,
        "rofPct": 105,
        "range": 6.3,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scarecrow Trickster Set"
  },
  "mala beads": {
    "name": "Mala Beads",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A string of prayer beads made from a combination of wood, seeds and gemstones. This ancient relic emboldens the wearer during meditation and spiritual practices.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lei Gong Set"
  },
  "mechpilot's jerkin": {
    "name": "Mechpilot's Jerkin",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A well fitting electrically resistant suit perfect for operating heavy machinery.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Mechanical Raptor Druid Set"
  },
  "metal-plated corset": {
    "name": "Metal-plated Corset",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Of course, a quirk of her... condition was the overwhelming desire to look great.",
    "stats": [
      {
        "stat": "DEF",
        "value": 11,
        "text": "+11 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "Hunting Frenzy: 10% chance to receive +10 dexterity for 5 seconds on taking damage."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Cursed Cursebreaker Huntress Set"
  },
  "monochrome staff": {
    "name": "Monochrome Staff",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A legendary weapon whose attacks are said to be as intense as its red color. Rumor has it that this may not even be the original.",
    "shots": [
      {
        "damage": "140–168",
        "shots": 1,
        "rofPct": 75,
        "range": 13.6,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 21,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 18,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 16,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 20,
        "range": 0.7,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "2-Bit Mystic Set"
  },
  "moonstone ring": {
    "name": "Moonstone Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "And shun the frumious Man-Wolf-Beast!",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      },
      {
        "stat": "DEX",
        "value": -4,
        "text": "-4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lycan Warrior Set"
  },
  "mossy guard": {
    "name": "Mossy Guard",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "An old leather armor overtaken by moss. The overgrowth seems to have made the armor self-healing.",
    "stats": [
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "On Taking Damage above 85% HP: Heal 150 HP.",
      "Cooldown: 20 second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Swamp Hermit Druid Set"
  },
  "naval uniform": {
    "name": "Naval Uniform",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The buccaneers that raided the realm before Oryx's rule famously wore such attire. Its opulence does not make for the most practical choice when sailing, but it was valued as a status symbol.",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 19,
        "text": "+19 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "DEX",
        "value": -2,
        "text": "-2 DEX"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Pirate King Warrior Set"
  },
  "nebular rod": {
    "name": "Nebular Rod",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A pristine cloud of nebular stardust gently rests atop a focusing rod in a tranquil stasis, until it is catalyzed into a microscopic genesis of stellar proportions. It is a reminder of the thin divide between uncreation and creation, a transcendental dance of the cosmos.",
    "shots": [
      {
        "damage": "140–168",
        "shots": 1,
        "rofPct": 75,
        "range": 13.6,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 21,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 18,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 16,
        "range": 0.7,
        "armorPiercing": false
      },
      {
        "damage": "90–115",
        "shots": 1,
        "rofPct": 20,
        "range": 0.7,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Astral Arcanist Set",
    "forgefire": 1200
  },
  "nectar crossfire": {
    "name": "Nectar Crossfire",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A flexible ironwax bow created by the Felwasp Guards to defend their larvae from assailants.",
    "shots": [
      {
        "damage": "125–135",
        "shots": 1,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": false
      },
      {
        "damage": "80",
        "shots": 1,
        "rofPct": 100,
        "range": 7.04,
        "armorPiercing": true
      },
      {
        "damage": "0",
        "shots": 1,
        "rofPct": 100,
        "range": 0,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Swarming Huntress Set"
  },
  "nutrient rich carrot blade": {
    "name": "Nutrient Rich Carrot Blade",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "Every swing feeds the body, every strike nourishes the soul.",
    "shots": [
      {
        "damage": "125–150",
        "shots": 2,
        "rofPct": 100,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fresh Carrot Paladin Set"
  },
  "omamori": {
    "name": "Omamori",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A paper amulet dedicated to the deities. It is said to bring luck and protection to its holder.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "Divine Strike: Invocation Scroll creates an additional 2 shots if used with the Shakujo",
      "These shots deal 25% more damage, but are not armor piercing"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Onmyoji Ninja Set"
  },
  "orb of the sabbath": {
    "name": "Orb of the Sabbath",
    "tier": "ST",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "A crystal ball known to be able to summon magically constructed bats, but this technique has only been mastered by Totalia's kind.  Sprite Credits: Aurum",
    "mpCost": 100,
    "stats": [],
    "specials": [
      "Speedy seconds: 2.5 base, +0.1 per WIS over 55",
      "Berserk seconds: 2.5 base, +0.1 per WIS over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Totalia Mystic Set"
  },
  "painted egg amulet": {
    "name": "Painted Egg Amulet",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Like a fragile egg waiting to hatch, it holds immense potential within its delicate shell.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Painted Egg Archer Set"
  },
  "painted eggshell armor": {
    "name": "Painted Eggshell Armor",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Like the first crack of dawn after a long winter, it shields with both strength and grace.",
    "stats": [
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [
      "On taking at least 20 damage: Healing for 5 seconds",
      "Cooldown: 20 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Painted Egg Archer Set"
  },
  "performer's hat": {
    "name": "Performer's Hat",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A classy top hat known to have all manner of surprises in store, including rabbits, of course.",
    "stats": [
      {
        "stat": "HP",
        "value": 77,
        "text": "+77 HP"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "On Taking Damage: 20% chance to spawn a decoy rabbit for five seconds.",
      "Cooldown: 15 seconds.",
      "On Taking Damage: 20% chance to spawn a dove to aid you in combat for five seconds.",
      "Dove Combat: 200 damage every 0.5 seconds, within five tiles."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Court Magician Sorcerer Set"
  },
  "phantom pendant": {
    "name": "Phantom Pendant",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Everything was cool, Ruthven's a part of the band. And his monster mash was the hit of the land.  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Wearing Spectral Spell along with this ring allows you to summon Animated Staff and Spectral Skull for 4.8 seconds.",
      "Cooldown: 5.8 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Paranormal Wizard Set"
  },
  "phantom sickle": {
    "name": "Phantom Sickle",
    "tier": "ST",
    "subtype": "Dagger",
    "gearTypeSummary": "Fast mid-range weapon for Rogue, Assassin & Trickster.",
    "description": "A crescent of weightless shadow that glimmers like frost on midnight air, the Phantom Sickle cuts through illusions and unravels the echoes clinging to wandering spirits. Its spectral edge parts unseen veils with each sweep, revealing hidden truths that linger just beyond mortal sight.",
    "shots": [
      {
        "damage": "180–260",
        "shots": 3,
        "rofPct": 45,
        "range": 4,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Shot Cycle: 1, 3, 5"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Spectral Sentry Rogue Set",
    "forgefire": 900
  },
  "phosphorescent rags": {
    "name": "Phosphorescent Rags",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The glowing tatters of an old diving suit. The wearer must be a spooky ghost, and not three Kogbolds standing on each other's shoulders.",
    "stats": [
      {
        "stat": "HP",
        "value": 55,
        "text": "+55 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Undersea Phantom Wizard Set"
  },
  "plague mask": {
    "name": "Plague Mask",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "It smells of lavender and roses, but it looks like death.",
    "stats": [
      {
        "stat": "HP",
        "value": 65,
        "text": "+65 HP"
      },
      {
        "stat": "DEX",
        "value": 6,
        "text": "+6 DEX"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [
      "Plump Leeches: Leeches inflict 100% more damage and deal a damaging AOE blast when they decay"
    ],
    "tags": [
      "Tradeable"
    ],
    "setName": "Plague Doctor Priest Set"
  },
  "pointy tail": {
    "name": "Pointy Tail",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The longer you wear it, the more you feel in tune with the darker forces of the realms, rumored to cause red skin.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Demon Guitarist Set"
  },
  "polygonal garbs": {
    "name": "Polygonal Garbs",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "These garbs aren't fitted for humans, making them quite uncomfortable. However, the protective properties it bestows upon the wearer are invaluable.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On Taking Damage while In Combat: Cast a squarrier of projectiles that move outward and lingers",
      "Cooldown: 2 seconds",
      "With full set: Squarrier deals twice the damage and lasts twice as long"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Cuboid Necromancer Set"
  },
  "pontifex ring": {
    "name": "Pontifex Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The origin of the stone in this ring, and its connection to the staff that bore the Banshee's curse: a secret he would carry to his grave.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "VIT",
        "value": -5,
        "text": "-5 VIT"
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Archexorcist Priest Set"
  },
  "pressure gauge band": {
    "name": "Pressure Gauge Band",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Sturdy brass gauge ring that allows for monitoring its users status while boosting power and protection.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Mechanical Raptor Druid Set"
  },
  "primal padding": {
    "name": "Primal Padding",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Sheets of megaflora adorn a reptilian hide, shedding primeval lifeblood into its wearer.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 4,
        "text": "+4 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Skeletosaur Druid Set"
  },
  "protective gloves": {
    "name": "Protective Gloves",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Thick leather gloves allowing the user to handle the most toxic of materials, but harsh words still hurt the same.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Toxicity: Toxic Toad has a 5% chance to release another Poison Grenade"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Alchemist Assassin Set",
    "forgefire": 500
  },
  "pumpkin prism": {
    "name": "Pumpkin Prism",
    "tier": "ST",
    "subtype": "Prism",
    "gearTypeSummary": "Trickster ability — teleports to cursor and deploys boss-baiting decoys.",
    "description": "The innards of a pumpkin were molded into this pile that vaguely resembles a prism. Used only by the laziest scarecrows who feel the need to outsource their job.  Sprite Credits: Bonk, Aurum",
    "mpCost": 65,
    "stats": [],
    "specials": [
      "Explosion: Dazed for 2 seconds within 1.75 sqrs"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scarecrow Trickster Set"
  },
  "quintessential quiver": {
    "name": "Quintessential Quiver",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "Royal alchemy techniques have enabled this quiver to sharpen the gilded tips held within. Arrows loosed from the case are recognized as some of the sharpest objects known to man.",
    "mpCost": 70,
    "stats": [],
    "specials": [
      "Damage per shot: 15 base, +0.5 per WIS over 34"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Golden Archer Set"
  },
  "quiver of dazing love": {
    "name": "Quiver of Dazing Love",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "It truly is dazzling when you put your heart into the work!  Sprite Credits: WunderWafe",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Damage per shot: 1025 base, +40 per ATT over 55"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Valentine's Day Archer Set"
  },
  "ragetorn armor": {
    "name": "Ragetorn Armor",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "Beware the Lycanthrope, my son!",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 19,
        "text": "+19 DEF"
      },
      {
        "stat": "SPD",
        "value": 3,
        "text": "+3 SPD"
      },
      {
        "stat": "DEX",
        "value": -2,
        "text": "-2 DEX"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lycan Warrior Set"
  },
  "razorthorn branch": {
    "name": "Razorthorn Branch",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "The branch of a great nettle tree whose poisonous razor barbs project under stress to ward off creatures. Channeling magic revitalizes it's thorns as soon as they are fired.",
    "shots": [
      {
        "damage": "80–120",
        "shots": 1.875,
        "rofPct": 80,
        "range": 8.4,
        "armorPiercing": false
      }
    ],
    "stats": [
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "specials": [
      "Nettle Burst: Alternates between firing one and two shots, every 7th shot is a 5 shot burst followed by a brief delay."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Phytomancer Summoner Set",
    "forgefire": 1200
  },
  "reaper's shroud": {
    "name": "Reaper's Shroud",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "The Reaper’s Shroud envelops the user in a cold mantle of deathly stillness that dims their life-essence to a fading whisper. Within this chilling veil, they move with grim purpose as nearby foes feel their strength falter under the weight of an unseen harvest.",
    "stats": [
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Spectral Sentry Rogue Set",
    "forgefire": 700
  },
  "regal ring": {
    "name": "Regal Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A legendary citrine ring said to grant unfathomable amounts of dexterity to those who possess it.",
    "stats": [
      {
        "stat": "DEX",
        "value": 1,
        "text": "+1 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Golden Archer Set"
  },
  "retainer's battlesuit": {
    "name": "Retainer's Battlesuit",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The suit, capable of withstanding the great cold, represented a pact between a mortal and an ever-living elemental being. Humans however, live too short lives to keep promises.",
    "stats": [
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      },
      {
        "stat": "VIT",
        "value": -6,
        "text": "-6 VIT"
      }
    ],
    "specials": [
      "On ability use: Gain +3 ATT and +3 DEX for 5 seconds",
      "With MP Debuff: Gain +6 ATT for 5 seconds",
      "With WIS Debuff: Gain +6 DEX for 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frost Advisor Set",
    "forgefire": 600
  },
  "revenant ring": {
    "name": "Revenant Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "An otherworldly gemstone is set in this oddly tight ring. It does not seem designed for human fingers.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On shoot while Speedy: Gain 5 SPD for 1 Second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Phantom Archer Set"
  },
  "ring of unbound love": {
    "name": "Ring of Unbound Love",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "My heart couldn't be anymore full!  Sprite Credits: WunderWafe",
    "stats": [
      {
        "stat": "HP",
        "value": 140,
        "text": "+140 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Valentine's Day Archer Set"
  },
  "ritualistic pa'u": {
    "name": "Ritualistic Pa'u",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "The authentic pa'u sways in rhythm with the spirit realm. Each step of the dance calls forth a memory of long lost story.",
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ancestral Shaman Set",
    "forgefire": 700
  },
  "robe of the enchantress": {
    "name": "Robe of the Enchantress",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Totalia's garbs are specially fitted to be flexible enough to ride brooms. The cloth is also flame retardant, a quality which proved essential after more than one incident.  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Totalia Mystic Set"
  },
  "rocket launcher": {
    "name": "Rocket Launcher",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "Kogbold rockets are highly explosive.  The inaccurate nature of the weapon is made up for by the sheer volume of shots they can launch at once.",
    "shots": [
      {
        "damage": "80–95",
        "shots": 1,
        "rofPct": 85,
        "range": 6.6,
        "armorPiercing": true
      },
      {
        "damage": "100–120",
        "shots": 1,
        "rofPct": 85,
        "range": 6.6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Kogbold Pyrotechnician Wizard Set",
    "forgefire": 900
  },
  "rusty cuffs": {
    "name": "Rusty Cuffs",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Used to bind aggressive golems. Considering they are no longer attached, they do not appear to have been very effective.",
    "stats": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lost Golem Set"
  },
  "sacred lute": {
    "name": "Sacred Lute",
    "tier": "ST",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "This ancient totem pulses with the echoes of long-departed guardians. When summoned, it channels ancestral wrath through blessed flame.",
    "mpCost": 120,
    "cooldown": 12,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      }
    ],
    "specials": [
      "Regular Totem: Spawn a 3000HP totem for 12 seconds unless it's destroyed that deals 100 damage to enemies within 5 sqrs every 3 seconds and buffs projectile speed, and lifetime.",
      "Upgraded Totem: Combined with the Ritualistic Pa'u or Tiki Pendant, the totem grows larger in size, has 4500HP, deals 200 damage to enemies within 5 sqrs every 3 seconds and increases projectile speed and lifetime slightly more.",
      "Ascendant Totem: Combined with the Ritualistic Pa'u and Tiki Pendant, the totem grows larger in size, has 6000HP, deals 300 damage to enemies within 5 sqrs every 3 seconds and increases projectile speed and lifetime even more.",
      "Party Effect: Within 4 sqrs Inspired for 4 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ancestral Shaman Set",
    "forgefire": 700
  },
  "sacrilege seal": {
    "name": "Sacrilege Seal",
    "tier": "ST",
    "subtype": "Seal",
    "gearTypeSummary": "Paladin ability — empowers self & allies with Healing, Damaging & HP.",
    "description": "Paladins must take an oath of righteousness to obtain their titles. Those who defect are considered deeply cursed.  Sprite Credits: Aurum",
    "mpCost": 115,
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      }
    ],
    "specials": [
      "Damaging time and range: 0 base, +0 per WIS over 30"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Unholy Paladin Set"
  },
  "savage claws": {
    "name": "Savage Claws",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "The jaws that bite, the claws that catch!",
    "shots": [
      {
        "damage": "275–280",
        "shots": 1,
        "rofPct": 80,
        "range": 4.25,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Lycan Warrior Set"
  },
  "seraphim's guard": {
    "name": "Seraphim's Guard",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "These garments have been meticulously crafted over the millennia to serve the Daeva, helping them ward off and fight against the ever burning forces of darkness.",
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "VIT",
        "value": 7,
        "text": "+7 VIT"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Daeva Trickster Set"
  },
  "shakujo": {
    "name": "Shakujo",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A short copper cane adorned with interlocking rings. The jangling of the rings can be heard whenever the Onmyoji approaches.",
    "shots": [
      {
        "damage": "145–195",
        "shots": 1,
        "rofPct": 150,
        "range": 10.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Onmyoji Ninja Set",
    "forgefire": 900
  },
  "shockwave shield": {
    "name": "Shockwave Shield",
    "tier": "ST",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "Imbued with the untamed power of the Mighty Minotaur, this shield leaves a feeling of despair and no escape to those unfortunate enough to be in it's presence.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "specials": [
      "Damage: 500"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Mad Minotaur Set",
    "forgefire": 700
  },
  "silver revolvers": {
    "name": "Silver Revolvers",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "Lord Ruthven had acquired a veritable monster from who-knows-where. Luckily, her bullets cured lycanthropy.",
    "shots": [
      {
        "damage": "160–195",
        "shots": 1,
        "rofPct": 100,
        "range": 8,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Cursed Cursebreaker Huntress Set"
  },
  "snow critters": {
    "name": "Snow Critters",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "Cute snow decorations able to come to your defence and aid you in battle with their dangerously cold artillery.",
    "mpCost": 150,
    "cooldown": 3,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Gun Critter: This critter rapidly fires towards enemies.",
      "Bullets deal 195-295 damage. Critter remains for 6 seconds."
    ],
    "tags": [
      "Form: Flail Snowflake, Heavy Critter",
      "Soulbound"
    ],
    "setName": "Frost Wander Archer Set",
    "forgefire": 900
  },
  "soul necklace": {
    "name": "Soul Necklace",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The Soul Necklace radiates a faint inner glow as it binds to the wearer’s spirit, heightening their intuition and granting whispers of guidance from lingering echoes of the past. When its power stirs, it steadies the heart and sharpens the senses as if unseen guardians watch from just beyond the veil.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Spectral Sentry Rogue Set",
    "forgefire": 500
  },
  "spectral spell": {
    "name": "Spectral Spell",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "The ghouls all came from their humble abodes to get a jolt from his electrodes.  Sprite Credits: Aurum",
    "mpCost": 90,
    "stats": [
      {
        "stat": "MP",
        "value": 20,
        "text": "+20 MP"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "With Phantom Pendant",
      "Summon Animated Staff and Spectral Skull for 4.8 seconds.",
      "Cooldown: 5.8 seconds",
      "Damage per shot: 115 base, +2.3 per WIS over 42",
      "Shots: 16 base, +0.0667 per WIS over 42"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Paranormal Wizard Set"
  },
  "spectre cloak": {
    "name": "Spectre Cloak",
    "tier": "ST",
    "subtype": "Cloak",
    "gearTypeSummary": "Rogue ability — grants stealth invisibility & Lethal Strike burst.",
    "description": "The Spectre Cloak shrouds the user in a wavering veil of spirit-light that blurs their outline and mutes their presence. While enveloped in this ghostly mantle, they slip through hostile gazes and glide between moments as if half-forgotten by the living world.",
    "mpCost": 90,
    "cooldown": 5.5,
    "stats": [
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "Super Ghost Kamikazi Attack: Shooting while at full meter expells Ghostly Replicas that chase down enemies before exploding.",
      "Ghostly Replica: Deals 150 damage within 2sqrs",
      "With Phantom Sickle: Ability meter fills twice as fast.",
      "With Reaper's Shroud: Ghostly Replicas deal double damage.",
      "With Soul Necklace equiped: Ghostly Replicas Curses enemies for 3 seconds within 2sqrs.",
      "Lethal Strike damage: 55 base, +2 per WIS over 50",
      "Defense ignored, %: 40 base, +2 per WIS over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Spectral Sentry Rogue Set",
    "forgefire": 700
  },
  "spike headband": {
    "name": "Spike Headband",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Worn as a means of punishment for prisoners.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      }
    ],
    "specials": [
      "On Shoot: Restores 100 HP while In Combat.",
      "Cooldown: 20 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Globular Necromancer Set"
  },
  "spinal quiver": {
    "name": "Spinal Quiver",
    "tier": "ST",
    "subtype": "Quiver",
    "gearTypeSummary": "Archer ability — fires status-inflicting or high-burst arrows.",
    "description": "The sternum of a long deceased adventurer. It releases a shriek when fired, making enemies shake and shudder in surprise.  Sprite Credits: Tero, Aurum",
    "mpCost": 90,
    "stats": [
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 125 base, +4 per SPD over 41"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Reanimated Archer Set"
  },
  "spring wonder bow": {
    "name": "Spring Wonder Bow",
    "tier": "ST",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "As fleeting as the season itself, but as potent as the first bloom of spring.",
    "shots": [
      {
        "damage": "250–325",
        "shots": 2,
        "rofPct": 35,
        "range": 7.5,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Painted Egg Archer Set"
  },
  "sprite's dream": {
    "name": "Sprite's Dream",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A lesser sprite that has taken the form of an armor in hopes of adventure. The pain it feels is nothing compared to the glory it seeks.",
    "stats": [
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      }
    ],
    "specials": [
      "On Ability Use: Restore 25 MP",
      "Cooldown: 1 second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Extra Dimensional Druid Set"
  },
  "spriteful shield": {
    "name": "Spriteful Shield",
    "tier": "ST",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "This magical shield was built by a tribe of mysterious forest people called the Eggre.  Sprite Credits: Piggby",
    "mpCost": 90,
    "cooldown": 1.5,
    "stats": [
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Damage per shot: 600 base, +20 per DEX over 34"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Easter Knight Set"
  },
  "squaroid staff": {
    "name": "Squaroid Staff",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A radiant staff with a square-shaped conduit at its edge. Only the most prestigious of cuboid monarchs are allowed to wield such a weapon.",
    "shots": [
      {
        "damage": "60–70",
        "shots": 2,
        "rofPct": 150,
        "range": 0,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Cuboid Necromancer Set"
  },
  "steadfast glyph": {
    "name": "Steadfast Glyph",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "When etched into stone, this mark greatly amplifies one's resilience, as though it echoes the earth's power. Hollow relics like these are an oddity, as earth shamans regarded the designed permission of flowing air as a sign of severe fault.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      }
    ],
    "specials": [
      "Runic Stone: Increases Stonemould mace summon damage to 800-1200, health to 2000, and defense to 30."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Earthen Bulwark Summoner Set"
  },
  "storied fossil": {
    "name": "Storied Fossil",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A fossilized footprint that still carries the strength of an ancient predator.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "WIS",
        "value": 10,
        "text": "+10 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Skeletosaur Druid Set"
  },
  "strange ring": {
    "name": "Strange Ring",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "It is hard to make out what is on top of this ring. Maybe it is an eye or some sort of gem?",
    "stats": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120% ATT → HP"
      },
      {
        "stat": "MP",
        "value": 120,
        "text": "+120% ATT → MP"
      }
    ],
    "specials": [
      "HP, from total ATT: +1.2 per ATT",
      "MP, from total ATT: +1.2 per ATT"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "2-Bit Mystic Set"
  },
  "stygian torch": {
    "name": "Stygian Torch",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "A blued wooden staff lit with an undying flame. Only an extraordinarily skilled sorceress can wield the fire without this attachment.  Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "145–160",
        "shots": 1,
        "rofPct": 125,
        "range": 6,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Totalia Mystic Set"
  },
  "sun bathed straw hat": {
    "name": "Sun Bathed Straw Hat",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Bask in the glow of the sun while staying safe from the shadows.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Fresh Carrot Paladin Set"
  },
  "sun star buckler": {
    "name": "Sun Star Buckler",
    "tier": "ST",
    "subtype": "Shield",
    "gearTypeSummary": "Knight ability — slams foes with stuns, armor break, or burst waves.",
    "description": "Despite the bright colorful star on this buckler, when sunlight hits this shield one is able to see it's history of blood and battle scars hidden in plain sight.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "specials": [
      "Damage per shot: 175 base, +7 per SPD over 36"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Blood Viking Knight Set"
  },
  "supernatural staff": {
    "name": "Supernatural Staff",
    "tier": "ST",
    "subtype": "Staff",
    "gearTypeSummary": "Long-range twin-shot DPS weapon for Wizard, Necromancer & Mystic.",
    "description": "While working in a lab late one night, a wizard beheld an eerie sight.  Sprite Credits: Aurum",
    "shots": [
      {
        "damage": "175–210",
        "shots": 1,
        "rofPct": 100,
        "range": 24,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Paranormal Wizard Set"
  },
  "swashbuckler's sickle": {
    "name": "Swashbuckler's Sickle",
    "tier": "ST",
    "subtype": "Sword",
    "gearTypeSummary": "Close-range high-damage melee weapon for Warrior, Knight & Paladin.",
    "description": "A clumsy yet vicious weapon favored by marauders from coast to coast. Only an experienced pirate king can perform the techniques required to unlock its full potential.",
    "shots": [
      {
        "damage": "275–280",
        "shots": 1,
        "rofPct": 80,
        "range": 4.25,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Pirate King Warrior Set"
  },
  "sweet desire wand": {
    "name": "Sweet Desire Wand",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "A taste too sweet to resist, a power too dangerous to control.",
    "shots": [
      {
        "damage": "125–145",
        "shots": 3,
        "rofPct": 100,
        "range": 18.54,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Chocolate Bunny Summoner Set"
  },
  "targeting monocular": {
    "name": "Targeting Monocular",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Wearing this brass monocle allows a Turretsmith to see down their turret's sights, granting them greater accuracy at the expense of personal style.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      }
    ],
    "specials": [
      "Target Analysis: When worn, Heavy Turrets increase damage to 350-525, and every other shot will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Kogbold Turretsmith Archer Set",
    "forgefire": 500
  },
  "thick winter coat": {
    "name": "Thick Winter Coat",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A thick winter coat with a fur collar. Warm enough to work on frozen golems all day.",
    "stats": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [
      "On Shoot: Restore 100 mana when In Combat below 50% MP",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Frozen Golem Wizard Set"
  },
  "thunder mallet": {
    "name": "Thunder Mallet",
    "tier": "ST",
    "subtype": "Katana",
    "gearTypeSummary": "Mid-range piercing blade for Ninja, Samurai & Kensei.",
    "description": "A powerful weapon once wielded by a God of thunder. Striking this legendary weapon allows the wielder to smite opposition with the might of thunderstorms.",
    "shots": [
      {
        "damage": "80–90",
        "shots": 2,
        "rofPct": 100,
        "range": 4.76,
        "armorPiercing": true
      }
    ],
    "stats": [],
    "specials": [],
    "tags": [
      "Armor Piercing",
      "Soulbound"
    ],
    "setName": "Lei Gong Set"
  },
  "thunderstorm tunic": {
    "name": "Thunderstorm Tunic",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "This mystical armor amplifies your defenses and imbues you with the swiftness needed for rapid totem placement.",
    "stats": [
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Shaman Set",
    "forgefire": 900
  },
  "tiara of eggscellent sturdiness": {
    "name": "Tiara of Eggscellent Sturdiness",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "This tiara grants really good defense.  Sprite Credits: Piggby",
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "specials": [
      "Effect: 10% chance to summon an Easter Bunny when getting hit by a projectile.",
      "Cooldown: 45 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Easter Knight Set"
  },
  "tiki pendant": {
    "name": "Tiki Pendant",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A traditional small totem carved from strong and indigenous wood, worn close to the heart. It hums with ancestral chants, protecting the wearer and amplifying the call of the spirits.",
    "stats": [
      {
        "stat": "HP",
        "value": 35,
        "text": "+35 HP"
      },
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ancestral Shaman Set",
    "forgefire": 500
  },
  "tinkerers apron": {
    "name": "Tinkerers Apron",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "This apron has many pockets containing supplies, pencils, blueprints and plenty of reloads. Each of those pockets has its own leather pocket protector.",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      }
    ],
    "specials": [
      "Longer Links: When worn, Flail Turrets have longer chains, and the heads will Slow enemies for 0.2 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Kogbold Turretsmith Archer Set",
    "forgefire": 700
  },
  "tome of exorcism": {
    "name": "Tome of Exorcism",
    "tier": "ST",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "It takes zealotry bordering on madness to even dare utter the scathing words within this Tome. Its very contents blurred his vision and set his head to spinning. But he would dare.",
    "mpCost": 130,
    "stats": [
      {
        "stat": "ATT",
        "value": 5,
        "text": "+5 ATT"
      },
      {
        "stat": "DEF",
        "value": -5,
        "text": "-5 DEF"
      }
    ],
    "specials": [
      "Drunk on Righteousness: 1% chance to become Drunk for 2 seconds after taking at least 50 damage.",
      "Heal: 120 base, +0.88 per WIS over 70",
      "Healing amount: 60 base, +0.44 per WIS over 70",
      "Radius: 6.8 base, +0.05 per WIS over 70"
    ],
    "tags": [
      "Stat-Scaling",
      "Soulbound"
    ],
    "setName": "Archexorcist Priest Set"
  },
  "tormented shriek": {
    "name": "Tormented Shriek",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "When the curious Summoner first laid hands upon this artifact, it emitted a haunting shriek. The terror it stirred within her was enough to predict her demise.",
    "shots": [
      {
        "damage": "80–110",
        "shots": 3,
        "rofPct": 100,
        "range": 9,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Burst Count: 5",
      "Burst Delay: 2 seconds",
      "Minimum Burst Delay: 1 second"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ghostly Banshee Summoner Set"
  },
  "tormentor's chainmail": {
    "name": "Tormentor's Chainmail",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "A cruel armor stitched from the victims of demonic killers, a symbol of one's ruthlessness.  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 40,
        "text": "+40 MP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Unholy Paladin Set"
  },
  "torso tunic": {
    "name": "Torso Tunic",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "A rather bare bones armor affording more protection than one would expect. This bag of bones seems so unsafe.  Sprite Credits: Tero, Aurum",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Reanimated Archer Set"
  },
  "totem scepter": {
    "name": "Totem Scepter",
    "tier": "ST",
    "subtype": "Scepter",
    "gearTypeSummary": "Sorcerer ability — chains lightning across foes with Shockblast AoE.",
    "description": "Summons static Totems that discharge electrical bolts around it. The totem’s rapid fire makes it a formidable static defense.",
    "mpCost": 120,
    "stats": [],
    "specials": [
      "Totems: deals x damage and paralyzes enemies for 0.3 seconds in a 5 tile area.",
      "Lifetime: 10 seconds",
      "with 2 pieces: Damage: 100-200",
      "with 3 pieces: Damage: 120-240",
      "with 4 pieces: Damage: 140-280"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Shaman Set",
    "forgefire": 1200
  },
  "treasure orb": {
    "name": "Treasure Orb",
    "tier": "ST",
    "subtype": "Orb",
    "gearTypeSummary": "Mystic ability — applies Curse, Hex stacks & tactical Stasis.",
    "description": "Another orb in an endless myriad of orbs for heroes to collect. What makes this specific shape so special?",
    "mpCost": 180,
    "stats": [],
    "specials": [
      "Solar Flare: Curse enemies for 4 seconds within 5.6 tiles.",
      "Empowerment: Duration increases to 6.5 seconds while wearing Monochrome Staff",
      "Star Fire: Emit flaming stars for 185-315 damage plus 1 damage for every ATT over 50.",
      "Empowerment: Gain additional stars while Energized.",
      "On enemy hit: Apply 1 Hex stacking up to 100",
      "[Space Warp] Hex damage: 400 base, +5 per ATT over 50",
      "[Space Warp] Damage per hex stack: 10 base, +0.15 per ATT over 50",
      "[Space Warp] Radius: 5.6 base, +0.1 per ATT over 50",
      "[Space Warp] Damage per shot: 0 base, +1 per ATT over 50"
    ],
    "tags": [
      "Stat-Scaling",
      "Form: Time Warp",
      "Soulbound"
    ],
    "setName": "2-Bit Mystic Set"
  },
  "unresolved grudge": {
    "name": "Unresolved Grudge",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "She would always carry an overpowering desire of revenge upon those that set her on this cursed path. She would pursue them for eternity.",
    "stats": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Ghostly Banshee Summoner Set"
  },
  "unstable firework": {
    "name": "Unstable Firework",
    "tier": "ST",
    "subtype": "Spell",
    "gearTypeSummary": "Wizard ability — detonates cursor-targeted burst projectiles.",
    "description": "The Pyrotechnicians are supposed to work on things like blasting caps and landmines, but often get distracted by the pretty colours of a violently detonating firework.",
    "mpCost": 120,
    "cooldown": 1,
    "stats": [
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      }
    ],
    "specials": [
      "Piercing Barrage: Shoots centered novas of 8 armor-piercing projectiles.",
      "Blasting Barrage: Tosses randomized novas of 8 multi-hit projectiles.",
      "Barrages: 6"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Kogbold Pyrotechnician Wizard Set",
    "forgefire": 900
  },
  "vial of sustenance": {
    "name": "Vial of Sustenance",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "And still, she would not let the Vampire's curse she carried define her. Just as she would go on to rid others of their own curses. With violence, if needed.",
    "stats": [
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Cursed Cursebreaker Huntress Set"
  },
  "void leeches": {
    "name": "Void Leeches",
    "tier": "ST",
    "subtype": "Tome",
    "gearTypeSummary": "Priest ability — heals & supports self/party with Wis-scaled effects.",
    "description": "Its belly churns like a black hole, pulling in anything nearby with a hunger that defies all laws of nature.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      }
    ],
    "specials": [
      "Summons a leech that drains enemy health",
      "Leeches explodes with an AOE Heal",
      "Switch abilities to immediately detonate Leeches"
    ],
    "tags": [
      "Form: Leeching",
      "Tradeable"
    ],
    "setName": "Void Doctor Priest Set"
  },
  "void mask": {
    "name": "Void Mask",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "It smells of nothing, but it looks like death.",
    "stats": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "DEX",
        "value": 7,
        "text": "+7 DEX"
      },
      {
        "stat": "VIT",
        "value": 3,
        "text": "+3 VIT"
      }
    ],
    "specials": [
      "Plump Leeches: Leeches inflict 100% more damage and deal a damaging AOE blast when they decay"
    ],
    "tags": [
      "Tradeable"
    ],
    "setName": "Void Doctor Priest Set"
  },
  "vortex plating": {
    "name": "Vortex Plating",
    "tier": "ST",
    "subtype": "Heavy Armor",
    "gearTypeSummary": "High-DEF plating for Sword classes, Samurai & Kensei.",
    "description": "The individual plates of this armor shift constantly in and out of realms under the Void's influence. The few mortals that have found, let alone are able to wear this cursed armor become entranced in protective and destructive forces.",
    "stats": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "specials": [
      "On ability use: Release a nova of shots.",
      "Nova cooldown: 4.8 seconds."
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Corrupted Paladin"
  },
  "wand of geb": {
    "name": "Wand of Geb",
    "tier": "ST",
    "subtype": "Wand",
    "gearTypeSummary": "Long-range piercing weapon for Priest, Sorcerer, Summoner & Druid.",
    "description": "Despite their normal pacificity, priests of Geb were able to protect themselves from aggressors.",
    "shots": [
      {
        "damage": "150–170",
        "shots": 1,
        "rofPct": 100,
        "range": 7,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "On Shoot: Releases a slowing nova.",
      "On Shoot Damage: 200-300",
      "On Shoot Range: 3.6",
      "On Shoot Shot Effect: Slowed for 3 seconds",
      "With Full Set: Nova range becomes 6 tiles",
      "On Shoot Cooldown: 5 seconds"
    ],
    "tags": [
      "Tradeable"
    ],
    "setName": "Priest of Geb Set"
  },
  "wedding dress": {
    "name": "Wedding Dress",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "You can barely tell that this dress was taken from a poor bride who was buried in it.",
    "stats": [
      {
        "stat": "DEF",
        "value": 16,
        "text": "+16 DEF"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "VIT",
        "value": 3,
        "text": "+3 VIT"
      }
    ],
    "specials": [
      "On taking at least 20 damage: Releases 3 damaging sparks (200-275 damage) in a cone.",
      "Cooldown: 5 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Resurrected Huntress Set",
    "forgefire": 700
  },
  "willow sprout": {
    "name": "Willow Sprout",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A humble sapling left untouched by the curse that pervades the Wetlands. Perhaps there is hope after all.",
    "stats": [
      {
        "stat": "SPD",
        "value": 6,
        "text": "+6 SPD"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      },
      {
        "stat": "HP",
        "value": 260,
        "text": "+260% Bonus DEX → HP"
      }
    ],
    "specials": [
      "HP, from bonus DEX: +2.6 per DEX"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Swamp Hermit Druid Set"
  },
  "wind dancer robe": {
    "name": "Wind Dancer Robe",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Hardly attire of any sort, but rather a sustained cone of latent energy called forth by unseen wind spirits. Stray gusts glide beneath each step, affording both impressive speed and a thrilling lighter-than-air sensation.",
    "stats": [
      {
        "stat": "ATT",
        "value": -5,
        "text": "-5 ATT"
      },
      {
        "stat": "DEF",
        "value": 13,
        "text": "+13 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "DEX",
        "value": 12,
        "text": "+12 DEX"
      }
    ],
    "specials": [
      "Superstorm: Increases the cast range of Thundering Chorus' Lightning Strike to 10 Tiles"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Storm Caller Bard Set"
  },
  "wings of sanctity": {
    "name": "Wings of Sanctity",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "A breathtaking pair of delicate white wings used by the empyrean seraphim to reach the highest peaks of the heavens.",
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Angelic Bard Set"
  },
  "wings of the fallen": {
    "name": "Wings of the Fallen",
    "tier": "ST",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "Torn from a powerful demon, these wings carry a dark energy that grant the wearer flight and confidence.",
    "stats": [
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Demon Guitarist Set"
  },
  "winter boots": {
    "name": "Winter Boots",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "Made for traversing through the cold realms, they provide great comfort while allowing the hero to not lose their footing no matter the terrain.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 4,
        "text": "+4 ATT"
      }
    ],
    "specials": [
      "On Shoot: Armored for 5 seconds if below 50% health",
      "Cooldown: 15 seconds",
      "With Blood Axe: Berserk for 5 seconds on ability use",
      "Cooldown: 7 seconds"
    ],
    "tags": [
      "Soulbound"
    ],
    "setName": "Blood Viking Knight Set"
  },
  "witch's brooch": {
    "name": "Witch's Brooch",
    "tier": "ST",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "The true source of Totalia's powers. This ornament contains a small amount of liquid freely moving inside. It's cold-hot-fresh!  Sprite Credits: Aurum",
    "stats": [
      {
        "stat": "MP",
        "value": 80,
        "text": "+80 MP"
      },
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Totalia Mystic Set"
  },
  "withered poncho": {
    "name": "Withered Poncho",
    "tier": "ST",
    "subtype": "Leather Armor",
    "gearTypeSummary": "Balanced DEF + offensive stats for Bow, Dagger, Ninja & Druid.",
    "description": "Once worn by a remarkably ineffective scarecrow who was regularly swarmed by the very thing it swore to destroy.  Sprite Credits: Bonk, Aurum",
    "stats": [
      {
        "stat": "ATT",
        "value": 8,
        "text": "+8 ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "VIT",
        "value": 7,
        "text": "+7 VIT"
      }
    ],
    "specials": [],
    "tags": [
      "Soulbound"
    ],
    "setName": "Scarecrow Trickster Set"
  },
  "bramble bow": {
    "name": "Bramble Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A prickly bow with unshaven thorns jutting out from the grip, making it unwieldy to fire.",
    "shots": [
      {
        "damage": "30–45",
        "shots": 3,
        "rofPct": 120,
        "range": 7.04,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Awakened (Thornswarm): Engulf enemies in a torrent of rapid armor-piercing thorns (30–45 dmg × 3, 13.92 range) at 170% rate of fire."
    ],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Thornswarm",
    "feedPower": 80,
    "forgefire": 60
  },
  "ring of skeletal specters": {
    "name": "Ring of Skeletal Specters",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A ghastly ring that calls upon the eager hands of an impossible undead creature.",
    "stats": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "specials": [
      "On Taking Damage: Shots above 20 damage summon hands which slam the ground dealing 150 damage in a radius of 6 squares every second for 3 seconds",
      "On enemy: Slowed for 0.8 seconds",
      "Cooldown: 8 seconds",
      "Awakened (Necrotic Knowledge): −10% Ability MP Cost and increases WIS by 20% of bonus WIS."
    ],
    "tags": [
      "Soulbound"
    ],
    "awakened": "Necrotic Knowledge",
    "forgefire": 500
  },
  "chasuble of holy light": {
    "name": "Chasuble of Holy Light",
    "tier": "UT",
    "subtype": "Robe",
    "gearTypeSummary": "Caster armor granting DEF, MP & WIS/ATT for Staff, Wand & Bard.",
    "description": "An ornate robe worn by servants of the faith.",
    "stats": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      },
      {
        "stat": "WIS",
        "value": 6,
        "text": "+6 WIS"
      }
    ],
    "specials": [],
    "tags": [
      "Tradeable"
    ],
    "feedPower": 450,
    "forgefire": 500
  },
  "coral bow": {
    "name": "Coral Bow",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "A bow fashioned from living coral found in only the deepest ocean trenches. It is the favored weapon of those that inhabit the realms beneath the waves.",
    "shots": [
      {
        "damage": "75–95",
        "shots": 2,
        "rofPct": 125,
        "range": 7.77,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Awakened (Coral Volley): +5 DEX and fires a varying extra volley (1–3) of 10–20 armor-piercing arrows."
    ],
    "tags": [
      "Pierces Enemies",
      "Tradeable"
    ],
    "awakened": "Coral Volley",
    "feedPower": 750,
    "forgefire": 500
  },
  "piper's pan flute": {
    "name": "Piper's Pan Flute",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "A peculiar instrument used by rat hunters of yore to lure rodents to their demise.",
    "mpCost": 70,
    "stats": [
      {
        "stat": "HP",
        "value": 20,
        "text": "+20 HP"
      },
      {
        "stat": "VIT",
        "value": 2,
        "text": "+2 VIT"
      }
    ],
    "specials": [
      "Luring Melody: Captivate rats to follow you.",
      "Party Effect: Within 4.5 sqrs Inspired for 4.5 seconds.",
      "Projectile Speed Multiplier: x1.25"
    ],
    "tags": [
      "Soulbound"
    ]
  },
  "the triangle": {
    "name": "The Triangle",
    "tier": "UT",
    "subtype": "Lute",
    "gearTypeSummary": "Bard ability — plays songs granting Inspired (+25% range) & party buffs.",
    "description": "Although quite simple, its sound is unmistakable. This isn't just any triangle.",
    "mpCost": 100,
    "stats": [
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "WIS",
        "value": 3,
        "text": "+3 WIS"
      }
    ],
    "specials": [
      "Self Only: On use, quadruples shot speed for 4 seconds.",
      "On Use: Fires 3 piercing projectiles (300–450 base dmg each, passes obstacles, 10 range).",
      "Damage per shot: 375 avg base, +25 per ATT over 55",
      "Bonus ATT: 5 base, +0.0125 per WIS over 75"
    ],
    "tags": [
      "Pierces Enemies",
      "Passes Obstacles",
      "Stat-Scaling",
      "Soulbound"
    ],
    "forgefire": 700
  },
  "ring of cubed wisdom": {
    "name": "Ring of Cubed Wisdom",
    "tier": "UT",
    "subtype": "Ring",
    "gearTypeSummary": "Universal accessory boosting core stats, sustain, or special procs.",
    "description": "A cubic sapphire embedded in a circular gold ring.",
    "stats": [
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      },
      {
        "stat": "HP",
        "value": 175,
        "text": "+175% Bonus WIS → HP"
      },
      {
        "stat": "MP",
        "value": 250,
        "text": "+250% Bonus WIS → MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15% Bonus WIS → ATT"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15% Bonus WIS → DEF"
      },
      {
        "stat": "SPD",
        "value": 15,
        "text": "+15% Bonus WIS → SPD"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15% Bonus WIS → DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15% Bonus WIS → VIT"
      }
    ],
    "specials": [
      "HP, from bonus WIS: +1.75 per bonus WIS (+175%)",
      "MP, from bonus WIS: +2.5 per bonus WIS (+250%)",
      "ATT / DEF / SPD / DEX / VIT, from bonus WIS: +0.15 each per bonus WIS (+15%)"
    ],
    "tags": [
      "Soulbound"
    ],
    "forgefire": 700
  },
  "b o w": {
    "name": "B.O.W.",
    "tier": "UT",
    "subtype": "Bow",
    "gearTypeSummary": "Multi-shot piercing ranged weapon for Archer, Huntress & Bard.",
    "description": "The arrows of this grotesque bow are laced with an inverted energy, causing shots to lose velocity and create brief barriers.",
    "shots": [
      {
        "damage": "70–95",
        "shots": 5,
        "rofPct": 120,
        "range": 11.2,
        "armorPiercing": false
      }
    ],
    "stats": [],
    "specials": [
      "Burst Count: 3",
      "Burst Delay: 1 second",
      "Minimum Burst Delay: 0.6 seconds",
      "Inverted Energy: Shots decelerate from 18 to 2 tiles/s over 1.2s (11.2 tile max travel), creating brief piercing arrow barriers."
    ],
    "tags": [
      "Pierces Enemies",
      "Soulbound"
    ],
    "feedPower": 950,
    "forgefire": 700
  }
};

function normalizeTooltipKey(s: string): string {
  return s
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/crystallized/g, 'crystallised')
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const TOOLTIP_KEY_ALIASES: Record<string, string> = {
  'b.o.w.': 'b o w',
  'b.o.w': 'b o w',
  'skeletal specter ring': 'ring of skeletal specters',
  'skeletal specters': 'ring of skeletal specters',
  'cubed wisdom': 'ring of cubed wisdom',
  'pan flute': "piper's pan flute",
  'triangle': 'the triangle',
  'chasuble': 'chasuble of holy light',
  'cbow': 'coral bow',
};

export function getItemTooltipByKey(key: string): ItemTooltipData | undefined {
  if (ITEM_TOOLTIPS[key]) return ITEM_TOOLTIPS[key];
  const lower = key.toLowerCase().trim();
  if (ITEM_TOOLTIPS[lower]) return ITEM_TOOLTIPS[lower];
  const alias = TOOLTIP_KEY_ALIASES[lower];
  if (alias && ITEM_TOOLTIPS[alias]) return ITEM_TOOLTIPS[alias];
  const norm = normalizeTooltipKey(key);
  if (ITEM_TOOLTIPS[norm]) return ITEM_TOOLTIPS[norm];
  const normAlias = TOOLTIP_KEY_ALIASES[norm];
  return normAlias ? ITEM_TOOLTIPS[normAlias] : undefined;
}
