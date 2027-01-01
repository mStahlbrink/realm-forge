// Complete RotMG Exalt 2026 ST Sets Database (all 82 complete 4-piece ST sets across all 19 classes)

export type StSetVerdict =
  | 'Early/Mid Power Spike'
  | 'Endgame Viable'
  | 'Niche / Swapout'
  | 'Collectible / Skip';

export interface StSetBonusTier {
  pieces: 2 | 3 | 4;
  stats: { stat: string; value: number; text: string }[];
}

export interface StSetPiece {
  name: string;
  slot: 'Weapon' | 'Ability' | 'Armor' | 'Ring';
  sources: string[];
}

export interface StSetEntry {
  id: string;
  name: string;
  classId: string;
  className: string;
  weaponType: 'Sword' | 'Bow' | 'Staff' | 'Wand' | 'Dagger' | 'Katana';
  verdict: StSetVerdict;
  verdictNote: string;
  pieces: StSetPiece[];
  bonuses: StSetBonusTier[];
  totalBonus: { stat: string; value: number; text: string }[];
  primaryDungeons: string[];
  generation?: 'Legacy' | 'Reworked / Modern';
}

export const ALL_ST_SETS: StSetEntry[] = [
  {
    "id": "phantom-archer-set",
    "name": "Phantom Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Archer Stage 3 GREAT–MUST HAVE Cursed Library spike: Deathless Crossbow punches hard as a budget Void Bow, Quiver of Shrieking Specters grants Speedy + Slow nova, and 2pc–4pc bonuses stack +100 HP/MP, +10 DEF, +9 ATT & +9 SPD.",
    "pieces": [
      {
        "name": "Deathless Crossbow",
        "slot": "Weapon",
        "sources": [
          "Cursed Library (Corruption Phantom)"
        ]
      },
      {
        "name": "Quiver of Shrieking Specters",
        "slot": "Ability",
        "sources": [
          "Cursed Library (Avalon the Archivist)"
        ]
      },
      {
        "name": "Wraith's Brigandine",
        "slot": "Armor",
        "sources": [
          "Cursed Library (Avalon the Archivist / Corruption Phantom)"
        ]
      },
      {
        "name": "Revenant Ring",
        "slot": "Ring",
        "sources": [
          "Cursed Library (Avalon the Archivist / Corruption Phantom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          }
        ]
      },
      {
        "pieces": 3,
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
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "ATT",
        "value": 9,
        "text": "+9 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 9,
        "text": "+9 SPD"
      }
    ],
    "primaryDungeons": [
      "Cursed Library"
    ],
    "generation": "Legacy"
  },
  {
    "id": "treasure-hunter-archer-set",
    "name": "Treasure Hunter Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Archer Stage 2 MUST HAVE–GREAT full-set powerhouse from Ancient Ruins: Resplendent Bow out-DPSes Doom Bow, Aquamarine Amulet triples Embellished Quiver, and Ornate Armor adds Healing sustain + huge 4pc DEX/VIT stats.",
    "pieces": [
      {
        "name": "Resplendent Bow",
        "slot": "Weapon",
        "sources": [
          "Ancient Ruins (Sandstone Titan / Genie)"
        ]
      },
      {
        "name": "Embellished Quiver",
        "slot": "Ability",
        "sources": [
          "Ancient Ruins (Sandstone Titan / Genie)"
        ]
      },
      {
        "name": "Ornate Armor",
        "slot": "Armor",
        "sources": [
          "Ancient Ruins (Ancient Monolith / Sand Elemental)"
        ]
      },
      {
        "name": "Aquamarine Amulet",
        "slot": "Ring",
        "sources": [
          "Ancient Ruins (Ancient Monolith / Sand Elemental)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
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
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "primaryDungeons": [
      "Ancient Ruins"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "flesh-collector-set",
    "name": "Flesh Collector Set",
    "classId": "assassin",
    "className": "Assassin",
    "weaponType": "Dagger",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Assassin Stage 4 GREAT Parasite Chambers farm: Rags of the Host (+18 DEF, +6 ATT) and Symbiotic Ripper bridge cleanly into late leathers, while Parasitic Concoction stays an essential ranged Curse (+25% dmg) swapout.",
    "pieces": [
      {
        "name": "Symbiotic Ripper",
        "slot": "Weapon",
        "sources": [
          "Parasite Chambers (Nightmare Colony)"
        ]
      },
      {
        "name": "Parasitic Concoction",
        "slot": "Ability",
        "sources": [
          "Parasite Chambers (Infested Chest)"
        ]
      },
      {
        "name": "Rags of the Host",
        "slot": "Armor",
        "sources": [
          "Parasite Chambers (Nightmare Colony / Infested Chest)"
        ]
      },
      {
        "name": "Hivemind Circlet",
        "slot": "Ring",
        "sources": [
          "Parasite Chambers (Blob Colony & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 2,
            "text": "+2 VIT"
          },
          {
            "stat": "WIS",
            "value": 6,
            "text": "+6 WIS"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "VIT",
            "value": 2,
            "text": "+2 VIT"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "VIT",
            "value": 6,
            "text": "+6 VIT"
          },
          {
            "stat": "WIS",
            "value": 6,
            "text": "+6 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      },
      {
        "stat": "WIS",
        "value": 12,
        "text": "+12 WIS"
      }
    ],
    "primaryDungeons": [
      "Parasite Chambers"
    ],
    "generation": "Legacy"
  },
  {
    "id": "mechanical-raptor-druid-set",
    "name": "Mechanical Raptor Druid Set",
    "classId": "druid",
    "className": "Druid",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Druid Stage 4 GREAT Kogbold Steamworks farm during VIT Exalts: directly solves Druid's 250 MP bottleneck while Mechraptor Sigil unlocks high-burst Raptor Form alongside Gearhawk Morning Star.",
    "pieces": [
      {
        "name": "Gearhawk Morning Star",
        "slot": "Weapon",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      },
      {
        "name": "Mechraptor Sigil",
        "slot": "Ability",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      },
      {
        "name": "Mechpilot's Jerkin",
        "slot": "Armor",
        "sources": [
          "Kogbold Steamworks (Kogbold Flying Machine)"
        ]
      },
      {
        "name": "Pressure Gauge Band",
        "slot": "Ring",
        "sources": [
          "Kogbold Steamworks (Kogbold Battlesmith / Kogbold Steamwalker)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "value": 3,
            "text": "+3 DEF"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
          },
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": 60,
            "text": "+60 MP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "primaryDungeons": [
      "Kogbold Steamworks"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "swamp-hermit-druid-set",
    "name": "Swamp Hermit Druid Set",
    "classId": "druid",
    "className": "Druid",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Druid Stage 3 GREAT Sulfurous Wetlands shapeshift powerhouse: Swampy Sigil (+40 DEX & Berserk in Swamp Monster Form), Pulsating Wand, Mossy Guard, and Willow Sprout (DEX-to-HP scaling) stack +110 HP & +15 DEX at 4pc.",
    "pieces": [
      {
        "name": "Pulsating Wand",
        "slot": "Weapon",
        "sources": [
          "Sulfurous Wetlands (Heart of the Wetlands)"
        ]
      },
      {
        "name": "Swampy Sigil",
        "slot": "Ability",
        "sources": [
          "Sulfurous Wetlands (Heart of the Wetlands)"
        ]
      },
      {
        "name": "Mossy Guard",
        "slot": "Armor",
        "sources": [
          "Sulfurous Wetlands (Heart of the Wetlands)"
        ]
      },
      {
        "name": "Willow Sprout",
        "slot": "Ring",
        "sources": [
          "Sulfurous Wetlands (Heart of the Wetlands)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
          },
          {
            "stat": "DEX",
            "value": 7,
            "text": "+7 DEX"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 110,
        "text": "+110 HP"
      },
      {
        "stat": "SPD",
        "value": 4,
        "text": "+4 SPD"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "primaryDungeons": [
      "Sulfurous Wetlands"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "horticultural-huntress-set",
    "name": "Horticultural Huntress Set",
    "classId": "huntress",
    "className": "Huntress",
    "weaponType": "Bow",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Huntress Stage 2 GREAT Magic Woods starter ST: armor-piercing Bergenia Bow melts high-DEF early bosses (also featured on Bard), while Lifebringing Lotus creates an untriggered Healing + Berserk solo sustain aura.",
    "pieces": [
      {
        "name": "Bergenia Bow",
        "slot": "Weapon",
        "sources": [
          "Magic Woods (Fountain Spirit)"
        ]
      },
      {
        "name": "Lifebringing Lotus",
        "slot": "Ability",
        "sources": [
          "Magic Woods (Fountain Spirit)"
        ]
      },
      {
        "name": "Hollyhock Hide",
        "slot": "Armor",
        "sources": [
          "Magic Woods (Greater Fairies)"
        ]
      },
      {
        "name": "Chrysanthemum Corsage",
        "slot": "Ring",
        "sources": [
          "Magic Woods (Greater Fairies)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 70,
            "text": "+70 HP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "SPD",
        "value": 13,
        "text": "+13 SPD"
      },
      {
        "stat": "DEX",
        "value": 13,
        "text": "+13 DEX"
      }
    ],
    "primaryDungeons": [
      "Magic Woods"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "tidal-wave-kensei-set",
    "name": "Tidal Wave Kensei Set",
    "classId": "kensei",
    "className": "Kensei",
    "weaponType": "Katana",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Kensei Stage 3 GREAT Lair of Draconis farm right alongside Fire Dragon Battle Armor: Loch Sheath (+5 DEX, 7-tile dash + tornado) pairs with Barrier Reef and Alexander's Band (+10 DEX + clutch 200 HP heal proc).",
    "pieces": [
      {
        "name": "Saif of the Deep",
        "slot": "Weapon",
        "sources": [
          "Lair of Draconis (Nikao the Azure Dragon)"
        ]
      },
      {
        "name": "Loch Sheath",
        "slot": "Ability",
        "sources": [
          "Lair of Draconis (Nikao the Azure Dragon)"
        ]
      },
      {
        "name": "Barrier Reef",
        "slot": "Armor",
        "sources": [
          "Lair of Draconis (Nikao the Azure Dragon)"
        ]
      },
      {
        "name": "Alexander's Band",
        "slot": "Ring",
        "sources": [
          "Lair of Draconis (Nikao the Azure Dragon)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 10,
            "text": "+10 MP"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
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
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEX",
            "value": 10,
            "text": "+10 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "DEX",
        "value": 20,
        "text": "+20 DEX"
      }
    ],
    "primaryDungeons": [
      "Lair of Draconis"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "magmatic-mystic-set",
    "name": "Magmatic Mystic Set",
    "classId": "mystic",
    "className": "Mystic",
    "weaponType": "Staff",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Mystic Stage 2 MUST HAVE–GREAT Abyss of Demons rework winner: buffed Staff of Eruption stacks Hex rapidly (also Stage 2 MUST HAVE on Necromancer), Scorchium Stone scales off VIT, and armor/ring drop freely from minions.",
    "pieces": [
      {
        "name": "Staff of Eruption",
        "slot": "Weapon",
        "sources": [
          "Abyss of Demons (Archdemon Malphas)",
          "Infernal Abyss of Demons (Heroic Archdemon Malphas / Malphas, Gilded Forgemaster)"
        ]
      },
      {
        "name": "Scorchium Stone",
        "slot": "Ability",
        "sources": [
          "Abyss of Demons (Archdemon Malphas)",
          "Infernal Abyss of Demons (Heroic Archdemon Malphas / Malphas, Gilded Forgemaster)"
        ]
      },
      {
        "name": "Molten Mantle",
        "slot": "Armor",
        "sources": [
          "Abyss of Demons (Abyss Idol / White Demon of the Abyss)",
          "Infernal Abyss of Demons (Heroic Archdemon Malphas / Malphas, Gilded Forgemaster)"
        ]
      },
      {
        "name": "Ring of the Inferno",
        "slot": "Ring",
        "sources": [
          "Abyss of Demons (Abyss Idol / White Demon of the Abyss)",
          "Risen Hell (Realm Biome) (Red Demon)",
          "Infernal Abyss of Demons (Heroic Archdemon Malphas)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "MP",
            "value": 60,
            "text": "+60 MP"
          },
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "VIT",
            "value": 10,
            "text": "+10 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
          },
          {
            "stat": "MP",
            "value": 60,
            "text": "+60 MP"
          },
          {
            "stat": "ATT",
            "value": 15,
            "text": "+15 ATT"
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
            "stat": "VIT",
            "value": 15,
            "text": "+15 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "ATT",
        "value": 23,
        "text": "+23 ATT"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      },
      {
        "stat": "VIT",
        "value": 30,
        "text": "+30 VIT"
      }
    ],
    "primaryDungeons": [
      "Abyss of Demons",
      "Infernal Abyss of Demons",
      "Risen Hell (Realm Biome)"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "phylactery-mystic-set",
    "name": "Phylactery Mystic Set",
    "classId": "mystic",
    "className": "Mystic",
    "weaponType": "Staff",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Mystic Stage 2 GREAT Realm Lich farm (drop rates doubled in Season 30): Soul of the Bearer kept Speedy + Berserk + Stasis after Orb of Conflict lost Speedy, and Soulless Robe (+60 HP, +15 DEF) is a top survival robe.",
    "pieces": [
      {
        "name": "The Phylactery",
        "slot": "Weapon",
        "sources": [
          "Mid Plains (Realm Biome) (Phylactery Bearer)",
          "Dead Church (Realm Biome) (Shady Sect Leader)"
        ]
      },
      {
        "name": "Soul of the Bearer",
        "slot": "Ability",
        "sources": [
          "Mid Plains (Realm Biome) (Phylactery Bearer)",
          "Dead Church (Realm Biome) (Lantern Holder)"
        ]
      },
      {
        "name": "Soulless Robe",
        "slot": "Armor",
        "sources": [
          "Mid Plains (Realm Biome) (Haunted Spirit)",
          "Dead Church (Realm Biome) (Death Knight)"
        ]
      },
      {
        "name": "Ring of the Covetous Heart",
        "slot": "Ring",
        "sources": [
          "Mid Plains (Realm Biome) (Haunted Spirit)",
          "Dead Church (Realm Biome) (Revenant)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          },
          {
            "stat": "WIS",
            "value": 7,
            "text": "+7 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "VIT",
            "value": 8,
            "text": "+8 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "ATT",
            "value": 7,
            "text": "+7 ATT"
          },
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 45,
        "text": "+45 MP"
      },
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 12,
        "text": "+12 SPD"
      },
      {
        "stat": "VIT",
        "value": 8,
        "text": "+8 VIT"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "primaryDungeons": [
      "Mid Plains (Realm Biome)",
      "Dead Church (Realm Biome)"
    ],
    "generation": "Legacy"
  },
  {
    "id": "hollow-king-necromancer-set",
    "name": "Hollow King Necromancer Set",
    "classId": "necromancer",
    "className": "Necromancer",
    "weaponType": "Staff",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Necromancer Stage 2–3 GREAT Undead Lair / Haunted Hallows spike: Edictum Praetoris and Toga Picta (+10 ATT, +13 DEF) carry early DPS across all staff classes, while Memento Mori adds high-burst party Damaging.",
    "pieces": [
      {
        "name": "Edictum Praetoris",
        "slot": "Weapon",
        "sources": [
          "Undead Lair (Septavius the Ghost God / Lair Spectral Skeleton)",
          "Heroic Undead Lair (Heroic Septavius the Ghost God)"
        ]
      },
      {
        "name": "Memento Mori",
        "slot": "Ability",
        "sources": [
          "Realm Events (Ghost King)",
          "Haunted Hallows (Realm Biome) (Flesh Golem)"
        ]
      },
      {
        "name": "Toga Picta",
        "slot": "Armor",
        "sources": [
          "Undead Lair (Septavius the Ghost God / Lair Spectral Skeleton)",
          "Heroic Undead Lair (Heroic Septavius the Ghost God)"
        ]
      },
      {
        "name": "Interregnum",
        "slot": "Ring",
        "sources": [
          "Realm Events (Ghost King)",
          "Haunted Hallows (Realm Biome) (Sinister Scarecrow)",
          "Heroic Undead Lair (Heroic Septavius the Ghost God)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "VIT",
            "value": 6,
            "text": "+6 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 45,
            "text": "+45 HP"
          },
          {
            "stat": "ATT",
            "value": 7,
            "text": "+7 ATT"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          },
          {
            "stat": "VIT",
            "value": 4,
            "text": "+4 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 85,
        "text": "+85 HP"
      },
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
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
    "primaryDungeons": [
      "Undead Lair",
      "Heroic Undead Lair",
      "Realm Events",
      "Haunted Hallows (Realm Biome)"
    ],
    "generation": "Legacy"
  },
  {
    "id": "swoll-paladin-set",
    "name": "Swoll Paladin Set",
    "classId": "paladin",
    "className": "Paladin",
    "weaponType": "Sword",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Paladin Stage 2 GREAT Candyland classic: Pixie-Enchanted Sword shreds low-DEF bosses, Fairy Plate (+80 HP, +16 DEF) patches early bulk across all melee classes, and reworked Seal of the Enchanted Forest adds a +250 HP buffer.",
    "pieces": [
      {
        "name": "Pixie-Enchanted Sword",
        "slot": "Weapon",
        "sources": [
          "Candyland Hunting Grounds (Gigacorn / Cupcake)"
        ]
      },
      {
        "name": "Seal of the Enchanted Forest",
        "slot": "Ability",
        "sources": [
          "Candyland Hunting Grounds (Desire Troll & 2 others)"
        ]
      },
      {
        "name": "Fairy Plate",
        "slot": "Armor",
        "sources": [
          "Candyland Hunting Grounds (MegaRototo & 2 others)"
        ]
      },
      {
        "name": "Ring of Pure Wishes",
        "slot": "Ring",
        "sources": [
          "Candyland Hunting Grounds (Gigacorn & 5 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "ATT",
            "value": 4,
            "text": "+4 ATT"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      }
    ],
    "primaryDungeons": [
      "Candyland Hunting Grounds"
    ],
    "generation": "Legacy"
  },
  {
    "id": "mad-gods-messenger-set",
    "name": "Mad God's Messenger Set",
    "classId": "priest",
    "className": "Priest",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Priest Stage 2–3 GREAT passive farm on every Oryx's Castle run: Theurgy Wand clears early dungeons cleanly, Anointed Robe is a premier early DPS robe, and Ceremonial Merlot stays an essential Wismod +ATT swapout.",
    "pieces": [
      {
        "name": "Theurgy Wand",
        "slot": "Weapon",
        "sources": [
          "Oryx's Castle (Janus the Doorwarden / Oryx the Mad God)"
        ]
      },
      {
        "name": "Ceremonial Merlot",
        "slot": "Ability",
        "sources": [
          "Oryx's Castle (Janus the Doorwarden / Oryx the Mad God)"
        ]
      },
      {
        "name": "Anointed Robe",
        "slot": "Armor",
        "sources": [
          "Oryx's Castle (Stone Guardians / Suit of Armor)"
        ]
      },
      {
        "name": "Ring of Pagan Favor",
        "slot": "Ring",
        "sources": [
          "Oryx's Castle (Brute of Oryx / Commander of Oryx)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 100,
            "text": "+100 HP"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15 DEX"
      }
    ],
    "primaryDungeons": [
      "Oryx's Castle"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "priest-of-geb-set",
    "name": "Priest of Geb Set",
    "classId": "priest",
    "className": "Priest",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Priest Stage 3 GREAT Tomb of the Ancients mid-game staple: Shendyt of Geb bridges bulk + WIS cleanly before Ritual Robe, while Book of Geb (+5 DEF/WIS/VIT, Speedy + Purify) remains a premier rushing swapout.",
    "pieces": [
      {
        "name": "Wand of Geb",
        "slot": "Weapon",
        "sources": [
          "Tomb of the Ancients (Geb & 2 others)"
        ]
      },
      {
        "name": "Book of Geb",
        "slot": "Ability",
        "sources": [
          "Tomb of the Ancients (Nut & 2 others)"
        ]
      },
      {
        "name": "Shendyt of Geb",
        "slot": "Armor",
        "sources": [
          "Tomb of the Ancients (Bes & 2 others)"
        ]
      },
      {
        "name": "Geb's Ring of Wisdom",
        "slot": "Ring",
        "sources": [
          "Tomb of the Ancients (Worshipping Priest / Worshipping Priestess)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 150,
            "text": "+150 HP"
          },
          {
            "stat": "MP",
            "value": 150,
            "text": "+150 MP"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 150,
        "text": "+150 HP"
      },
      {
        "stat": "MP",
        "value": 150,
        "text": "+150 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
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
    "primaryDungeons": [
      "Tomb of the Ancients"
    ],
    "generation": "Legacy"
  },
  {
    "id": "akuma-slayer-set",
    "name": "Akuma Slayer Set",
    "classId": "samurai",
    "className": "Samurai",
    "weaponType": "Katana",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Samurai Stage 2 GREAT Mountain Temple spike: Ryu's Blade packs +8 DEX + DEX-scaling returning waves to patch Samurai's low 50 base DEX, while Kazekiri provides wall-piercing utility across Ninja, Samurai & Kensei.",
    "pieces": [
      {
        "name": "Kazekiri",
        "slot": "Weapon",
        "sources": [
          "Mountain Temple (Daichi the Fallen)"
        ]
      },
      {
        "name": "Ryu's Blade",
        "slot": "Ability",
        "sources": [
          "Mountain Temple (Old Chest)"
        ]
      },
      {
        "name": "Kamishimo",
        "slot": "Armor",
        "sources": [
          "Mountain Temple (Daichi the Fallen / Old Chest)"
        ]
      },
      {
        "name": "Akuma's Tear",
        "slot": "Ring",
        "sources": [
          "Mountain Temple (Daichi the Fallen / Old Chest)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          },
          {
            "stat": "DEX",
            "value": 2,
            "text": "+2 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 6,
            "text": "+6 DEX"
          },
          {
            "stat": "VIT",
            "value": 4,
            "text": "+4 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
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
      },
      {
        "stat": "DEX",
        "value": 12,
        "text": "+12 DEX"
      },
      {
        "stat": "VIT",
        "value": 4,
        "text": "+4 VIT"
      }
    ],
    "primaryDungeons": [
      "Mountain Temple"
    ],
    "generation": "Legacy"
  },
  {
    "id": "daring-discoverer-samurai-set",
    "name": "Daring Discoverer Samurai Set",
    "classId": "samurai",
    "className": "Samurai",
    "weaponType": "Katana",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Samurai Stage 2–3 GREAT Realm Event / Abandoned City set: Watarimono is a punchy enchant-friendly burst wakizashi swapout that pairs with Kiritsukeru for easy early-mid 2pc/3pc DEF, SPD & MP gains.",
    "pieces": [
      {
        "name": "Kiritsukeru",
        "slot": "Weapon",
        "sources": [
          "Realm Events (Cyclops God)",
          "Abandoned City (Realm Biome) (Sword in the Stone)"
        ]
      },
      {
        "name": "Watarimono",
        "slot": "Ability",
        "sources": [
          "Mid Desert (Realm Biome) (Oasis Giant)",
          "Abandoned City (Realm Biome) (Dragon's Treasure)"
        ]
      },
      {
        "name": "Reinforced Root Armor",
        "slot": "Armor",
        "sources": [
          "Mid Desert (Realm Biome) (Phoenix Reborn)",
          "Abandoned City (Realm Biome) (Insurgent Rebel Commander)"
        ]
      },
      {
        "name": "Traveler's Trinket",
        "slot": "Ring",
        "sources": [
          "Mid Plains (Realm Biome) (Deathmage)",
          "Abandoned City (Realm Biome) (Medusa)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "ATT",
            "value": 8,
            "text": "+8 ATT"
          },
          {
            "stat": "DEF",
            "value": 8,
            "text": "+8 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
      },
      {
        "stat": "MP",
        "value": 90,
        "text": "+90 MP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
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
    "primaryDungeons": [
      "Realm Events",
      "Abandoned City (Realm Biome)",
      "Mid Desert (Realm Biome)",
      "Mid Plains (Realm Biome)"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "frost-advisor-set",
    "name": "Frost Advisor Set",
    "classId": "samurai",
    "className": "Samurai",
    "weaponType": "Katana",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Samurai Stage 4 GREAT Gen 3 Ice Citadel set: Retainer's Battlesuit (+16 DEF, +7 DEX + ability ATT/DEX proc) directly fixes Samurai's 50 base DEX while Sublimation Sidearm unleashes a DEX-scaling 3-hit combo.",
    "pieces": [
      {
        "name": "Iceborn Arsenal",
        "slot": "Weapon",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Sublimation Sidearm",
        "slot": "Ability",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Retainer's Battlesuit",
        "slot": "Armor",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Legacy's Pendant",
        "slot": "Ring",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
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
          },
          {
            "stat": "VIT",
            "value": -2,
            "text": "-2 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 4,
            "text": "+4 DEX"
          },
          {
            "stat": "VIT",
            "value": -3,
            "text": "-3 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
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
            "value": -4,
            "text": "-4 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "DEX",
        "value": 12,
        "text": "+12 DEX"
      },
      {
        "stat": "VIT",
        "value": -9,
        "text": "-9 VIT"
      }
    ],
    "primaryDungeons": [
      "Ice Citadel"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "horrific-sorcerer-set",
    "name": "Horrific Sorcerer Set",
    "classId": "sorcerer",
    "className": "Sorcerer",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Sorcerer Stage 2 GREAT Mad Lab power spike: Abomination's Wrath (9-tile range, MP-restore proc) pairs with Garment of the Beast and Horrific Claws for huge early SPD/WIS/MP sustain before Conducting Wand.",
    "pieces": [
      {
        "name": "Abomination's Wrath",
        "slot": "Weapon",
        "sources": [
          "Mad Lab (Horrific Creation)"
        ]
      },
      {
        "name": "Grotesque Scepter",
        "slot": "Ability",
        "sources": [
          "Mad Lab (Dr Terrible)"
        ]
      },
      {
        "name": "Garment of the Beast",
        "slot": "Armor",
        "sources": [
          "Mad Lab (Crusher Abomination / Escaped Experiment)"
        ]
      },
      {
        "name": "Horrific Claws",
        "slot": "Ring",
        "sources": [
          "Mad Lab (Crusher Abomination / Escaped Experiment)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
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
            "stat": "WIS",
            "value": 3,
            "text": "+3 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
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
            "stat": "WIS",
            "value": 4,
            "text": "+4 WIS"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 10,
            "text": "+10 SPD"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "value": 18,
        "text": "+18 DEF"
      },
      {
        "stat": "SPD",
        "value": 13,
        "text": "+13 SPD"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "primaryDungeons": [
      "Mad Lab"
    ],
    "generation": "Legacy"
  },
  {
    "id": "earthen-bulwark-summoner-set",
    "name": "Earthen Bulwark Summoner Set",
    "classId": "summoner",
    "className": "Summoner",
    "weaponType": "Wand",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Summoner Stage 3 GREAT Lair of Draconis spike: Earthen Ward is a premier close-range boss-melting wand (also featured on Sorcerer & Priest), while the 4pc tanky setup adds forgiving early-mid bulk.",
    "pieces": [
      {
        "name": "Earthen Ward",
        "slot": "Weapon",
        "sources": [
          "Lair of Draconis (Limoz the Viridian Dragon)"
        ]
      },
      {
        "name": "Stonemould Mace",
        "slot": "Ability",
        "sources": [
          "Lair of Draconis (Limoz the Viridian Dragon)"
        ]
      },
      {
        "name": "Rocky Robe",
        "slot": "Armor",
        "sources": [
          "Lair of Draconis (Limoz the Viridian Dragon)"
        ]
      },
      {
        "name": "Steadfast Glyph",
        "slot": "Ring",
        "sources": [
          "Lair of Draconis (Limoz the Viridian Dragon)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 6,
            "text": "+6 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 130,
        "text": "+130 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "primaryDungeons": [
      "Lair of Draconis"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "killbilly-warrior-set",
    "name": "Killbilly Warrior Set",
    "classId": "warrior",
    "className": "Warrior",
    "weaponType": "Sword",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Warrior Stage 4 GREAT passive farm during Nest DEX Exalts: Overalls of Endurance (+14 DEF, +5 DEX + +5 DEX on hit) and Headless Ted (+90 HP, +6 DEX, +4 SPD) fuel huge DEX/HP/DEF set scaling (+25 DEX & +140 HP at 4pc).",
    "pieces": [
      {
        "name": "Jagged Hatchet",
        "slot": "Weapon",
        "sources": [
          "The Nest (Killer Bee Queen)"
        ]
      },
      {
        "name": "Burlap Cowl",
        "slot": "Ability",
        "sources": [
          "The Nest (Killer Bee Queen)"
        ]
      },
      {
        "name": "Overalls of Endurance",
        "slot": "Armor",
        "sources": [
          "The Nest (Killer Bee Queen)"
        ]
      },
      {
        "name": "Headless Ted",
        "slot": "Ring",
        "sources": [
          "The Nest (Killer Bee Queen)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 6,
            "text": "+6 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 75,
            "text": "+75 HP"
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
          },
          {
            "stat": "DEX",
            "value": 15,
            "text": "+15 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 140,
        "text": "+140 HP"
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
      },
      {
        "stat": "DEX",
        "value": 25,
        "text": "+25 DEX"
      }
    ],
    "primaryDungeons": [
      "The Nest"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "slurp-scion-wizard-set",
    "name": "Slurp Scion Wizard Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Early/Mid Power Spike",
    "verdictNote": "Wizard Stage 3 GREAT Ocean Trench Speed Wizard core: Tideturner Trident gives forgiving 3-shot range while Slurpian Sea Scroll, Oceanic Apparel, and Imperial Keepsake fix Wizard's 50 base SPD for fast rushing.",
    "pieces": [
      {
        "name": "Tideturner Trident",
        "slot": "Weapon",
        "sources": [
          "Ocean Trench (Thessal the Mermaid Goddess / Coral Gift)"
        ]
      },
      {
        "name": "Slurpian Sea Scroll",
        "slot": "Ability",
        "sources": [
          "Ocean Trench (Thessal the Mermaid Goddess / Coral Gift)"
        ]
      },
      {
        "name": "Oceanic Apparel",
        "slot": "Armor",
        "sources": [
          "Ocean Trench (Fishman Warrior & 3 others)"
        ]
      },
      {
        "name": "Imperial Keepsake",
        "slot": "Ring",
        "sources": [
          "Ocean Trench (Fishman Warrior & 3 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 9,
        "text": "+9 SPD"
      }
    ],
    "primaryDungeons": [
      "Ocean Trench"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "kogbold-turretsmith-archer-set",
    "name": "Kogbold Turretsmith Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Endgame Viable",
    "verdictNote": "Kogbold Steamworks Gen 3 Stage 4–Endgame staple: Sentry Turret deploys autonomous Gun/Flail/Heavy turrets for absurd stationary boss DPS (top endgame quick-swap trick paired with Experimental Cannon's Spare Barrel passive).",
    "pieces": [
      {
        "name": "Experimental Cannon",
        "slot": "Weapon",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      },
      {
        "name": "Sentry Turret",
        "slot": "Ability",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      },
      {
        "name": "Tinkerers Apron",
        "slot": "Armor",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      },
      {
        "name": "Targeting Monocular",
        "slot": "Ring",
        "sources": [
          "Kogbold Steamworks (Factory Control Core)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "DEF",
            "value": 1,
            "text": "+1 DEF"
          },
          {
            "stat": "SPD",
            "value": 1,
            "text": "+1 SPD"
          },
          {
            "stat": "WIS",
            "value": 4,
            "text": "+4 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 35,
            "text": "+35 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "SPD",
            "value": 2,
            "text": "+2 SPD"
          },
          {
            "stat": "WIS",
            "value": 6,
            "text": "+6 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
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
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          },
          {
            "stat": "WIS",
            "value": 10,
            "text": "+10 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "primaryDungeons": [
      "Kogbold Steamworks"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "swarming-huntress-set",
    "name": "Swarming Huntress Set",
    "classId": "huntress",
    "className": "Huntress",
    "weaponType": "Bow",
    "verdict": "Endgame Viable",
    "verdictNote": "The Nest farm during DEX Exalts: Honeytomb Snare (DEX-scaling AoE Slow trap) stays in Stage 6 & Endgame Builds, while passive Apiary Armor triggers clean 2pc offensive/DEF set bonuses (skip target-farming Nectar Crossfire).",
    "pieces": [
      {
        "name": "Nectar Crossfire",
        "slot": "Weapon",
        "sources": [
          "The Nest (Blue Soldier Bee & 2 others)"
        ]
      },
      {
        "name": "Honeytomb Snare",
        "slot": "Ability",
        "sources": [
          "The Nest (Mini Killer Bee Nest)"
        ]
      },
      {
        "name": "Apiary Armor",
        "slot": "Armor",
        "sources": [
          "The Nest (Red Soldier Bee & 3 others)",
          "Plagued Nest (Green Soldier Bee)"
        ]
      },
      {
        "name": "Honey Circlet",
        "slot": "Ring",
        "sources": [
          "The Nest (Red Soldier Bee & 3 others)",
          "Plagued Nest (Green Soldier Bee)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "DEX",
            "value": 8,
            "text": "+8 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 40,
        "text": "+40 HP"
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
      },
      {
        "stat": "DEX",
        "value": 8,
        "text": "+8 DEX"
      }
    ],
    "primaryDungeons": [
      "The Nest",
      "Plagued Nest"
    ],
    "generation": "Legacy"
  },
  {
    "id": "mad-minotaur-set",
    "name": "Mad Minotaur Set",
    "classId": "knight",
    "className": "Knight",
    "weaponType": "Sword",
    "verdict": "Endgame Viable",
    "verdictNote": "Oryx's Sanctuary (Chief Beisa) Gen 3 set led by Fury Flail — Stage 5 MUST HAVE across Knight, Warrior & Paladin and the #1 room-clearing weapon in RotMG for Lost Halls, O3, and Ice Citadel.",
    "pieces": [
      {
        "name": "Fury Flail",
        "slot": "Weapon",
        "sources": [
          "Oryx's Sanctuary (Chief Beisa)"
        ]
      },
      {
        "name": "Shockwave Shield",
        "slot": "Ability",
        "sources": [
          "Oryx's Sanctuary (Chief Beisa)"
        ]
      },
      {
        "name": "Cyclone Chestplate",
        "slot": "Armor",
        "sources": [
          "Oryx's Sanctuary (Chief Beisa)"
        ]
      },
      {
        "name": "Brass Knuckles",
        "slot": "Ring",
        "sources": [
          "Oryx's Sanctuary (Chief Beisa)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 10,
            "text": "+10 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 10,
            "text": "+10 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 10,
            "text": "+10 HP"
          },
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
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 30,
        "text": "+30 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEX",
        "value": 9,
        "text": "+9 DEX"
      }
    ],
    "primaryDungeons": [
      "Oryx's Sanctuary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "oryxs-battle-attires",
    "name": "Oryx's Battle Attires",
    "classId": "knight",
    "className": "Knight",
    "weaponType": "Sword",
    "verdict": "Endgame Viable",
    "verdictNote": "Carries Knight from Stage 3 straight into Stage 6 Endgame Builds across ALL 5 Heavy Armor classes: Mercy's Bane is an undisputed pure-DPS BiS endgame armor, while Champion's Bastion & Bloodstone Ring shine in early-mid.",
    "pieces": [
      {
        "name": "Oryx's Greatsword",
        "slot": "Weapon",
        "sources": [
          "Wine Cellar (Oryx the Mad God 2)"
        ]
      },
      {
        "name": "Champion's Bastion",
        "slot": "Ability",
        "sources": [
          "Wine Cellar (Oryx the Mad God 2)"
        ]
      },
      {
        "name": "Mercy's Bane",
        "slot": "Armor",
        "sources": [
          "Wine Cellar (Oryx the Mad God 2)"
        ]
      },
      {
        "name": "Bloodstone Ring",
        "slot": "Ring",
        "sources": [
          "Wine Cellar (Oryx the Mad God 2)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 75,
            "text": "+75 HP"
          }
        ]
      }
    ],
    "totalBonus": [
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
    "primaryDungeons": [
      "Wine Cellar"
    ],
    "generation": "Legacy"
  },
  {
    "id": "astral-arcanist-set",
    "name": "Astral Arcanist Set",
    "classId": "mystic",
    "className": "Mystic",
    "weaponType": "Staff",
    "verdict": "Endgame Viable",
    "verdictNote": "Oryx's Sanctuary (O3) Gen 3 Mystic set: Astronomer's Gown is a Stage 5 high-ATT/Energized robe alternative (featured alongside Vesture on Sorcerer), while Cosmic Astrolabe stacks ATT-scaling Hex with Time Warp utility.",
    "pieces": [
      {
        "name": "Nebular Rod",
        "slot": "Weapon",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God 3)"
        ]
      },
      {
        "name": "Cosmic Astrolabe",
        "slot": "Ability",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God 3)"
        ]
      },
      {
        "name": "Astronomer's Gown",
        "slot": "Armor",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God 3)"
        ]
      },
      {
        "name": "Eye of Divination",
        "slot": "Ring",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God 3)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 33,
            "text": "+33 HP"
          },
          {
            "stat": "MP",
            "value": 33,
            "text": "+33 MP"
          },
          {
            "stat": "ATT",
            "value": 4,
            "text": "+4 ATT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 44,
            "text": "+44 HP"
          },
          {
            "stat": "MP",
            "value": 44,
            "text": "+44 MP"
          },
          {
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 55,
            "text": "+55 HP"
          },
          {
            "stat": "MP",
            "value": 55,
            "text": "+55 MP"
          },
          {
            "stat": "ATT",
            "value": 8,
            "text": "+8 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 132,
        "text": "+132 HP"
      },
      {
        "stat": "MP",
        "value": 132,
        "text": "+132 MP"
      },
      {
        "stat": "ATT",
        "value": 18,
        "text": "+18 ATT"
      }
    ],
    "primaryDungeons": [
      "Oryx's Sanctuary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "crystal-kunoichi-set",
    "name": "Crystal Kunoichi Set",
    "classId": "ninja",
    "className": "Ninja",
    "weaponType": "Katana",
    "verdict": "Endgame Viable",
    "verdictNote": "Fungal Cavern farm during Ninja's #1 WIS Exalt route: Crystalline Kunai (+4 VIT, retaliation kunais) is an Endgame Build fast-cycling DPS star, with Quartz Cutter & Radiant Heart (+100 HP, +5 ATT) as passive swapouts.",
    "pieces": [
      {
        "name": "Quartz Cutter",
        "slot": "Weapon",
        "sources": [
          "Fungal Cavern (Crystal Worm Child & 3 others)"
        ]
      },
      {
        "name": "Crystalline Kunai",
        "slot": "Ability",
        "sources": [
          "Fungal Cavern (Crystal Worm Child & 3 others)"
        ]
      },
      {
        "name": "Luminous Armor",
        "slot": "Armor",
        "sources": [
          "Crystal Cavern (Crystallised Boomer & 4 others)",
          "Fungal Cavern (Cavern Crystal)"
        ]
      },
      {
        "name": "Radiant Heart",
        "slot": "Ring",
        "sources": [
          "Crystal Cavern (Crystallised Boomer & 4 others)",
          "Fungal Cavern (Cavern Crystal)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "ATT",
            "value": 4,
            "text": "+4 ATT"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 120,
            "text": "+120 HP"
          },
          {
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "VIT",
            "value": 10,
            "text": "+10 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 180,
        "text": "+180 HP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 20,
        "text": "+20 VIT"
      }
    ],
    "primaryDungeons": [
      "Fungal Cavern",
      "Crystal Cavern"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "raijin-disciple-set",
    "name": "Raijin Disciple Set",
    "classId": "ninja",
    "className": "Ninja",
    "weaponType": "Katana",
    "verdict": "Endgame Viable",
    "verdictNote": "Secluded Thicket Stage 4–Endgame powerhouse: Hirejou Tenne (+9 DEF, +8 ATT, +8 DEX) is an Endgame Build glass-cannon DPS leather across all 6 Leather classes, with Reikoku & Armored Daybreak Chakram fueling strong 2pc/3pc combos.",
    "pieces": [
      {
        "name": "Reikoku",
        "slot": "Weapon",
        "sources": [
          "Secluded Thicket (Tezcacoatl the Great Basilisk)"
        ]
      },
      {
        "name": "Daybreak Chakram",
        "slot": "Ability",
        "sources": [
          "Secluded Thicket (El Dorado)"
        ]
      },
      {
        "name": "Hirejou Tenne",
        "slot": "Armor",
        "sources": [
          "Secluded Thicket (Xolotl the Lightning God)"
        ]
      },
      {
        "name": "Heavenly Magatama",
        "slot": "Ring",
        "sources": [
          "Secluded Thicket (Bird Tribesman & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 8,
            "text": "+8 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 90,
            "text": "+90 HP"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEF",
        "value": 24,
        "text": "+24 DEF"
      },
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
    "primaryDungeons": [
      "Secluded Thicket"
    ],
    "generation": "Legacy"
  },
  {
    "id": "corrupted-paladin",
    "name": "Corrupted Paladin",
    "classId": "paladin",
    "className": "Paladin",
    "weaponType": "Sword",
    "verdict": "Endgame Viable",
    "verdictNote": "The Shatters Stage 5 Gen 2 set: Abyssal Insignia summons a 5s Void Rift inflicting Curse (+25% dmg taken) + AoE ticks for solo/small-group endgame clears, with heavy HP/VIT/DEX set scaling across all 4 pieces.",
    "pieces": [
      {
        "name": "Fallen One's Blade",
        "slot": "Weapon",
        "sources": [
          "The Shatters (Stone Gargoyle / Stone Idol)"
        ]
      },
      {
        "name": "Abyssal Insignia",
        "slot": "Ability",
        "sources": [
          "The Shatters (Stone Monolith / Stone Idol)"
        ]
      },
      {
        "name": "Vortex Plating",
        "slot": "Armor",
        "sources": [
          "The Shatters (Stone Knight & 3 others)"
        ]
      },
      {
        "name": "Eye of the Void",
        "slot": "Ring",
        "sources": [
          "The Shatters (Stone Mage & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "DEX",
            "value": 10,
            "text": "+10 DEX"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15 DEX"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "primaryDungeons": [
      "The Shatters"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "skuld-2-the-reghostening-set",
    "name": "Skuld 2 The ReGhostening Set",
    "classId": "rogue",
    "className": "Rogue",
    "weaponType": "Dagger",
    "verdict": "Endgame Viable",
    "verdictNote": "Haunted Cemetery Stage 2 farm housing Ghastly Drape — still BiS in 2026 Stage 6 Neo Alien Untarian WIS Endgame Builds! Etherite Dagger adds lethal burst out of stealth and immediately activates the 2pc ATT/DEX/WIS bonus.",
    "pieces": [
      {
        "name": "Etherite Dagger",
        "slot": "Weapon",
        "sources": [
          "Haunted Cemetery (Grave Caretaker / Ghost of Skuld)"
        ]
      },
      {
        "name": "Ghastly Drape",
        "slot": "Ability",
        "sources": [
          "Haunted Cemetery (Pumpkin King / Ghost of Skuld)"
        ]
      },
      {
        "name": "Mantle of Skuld",
        "slot": "Armor",
        "sources": [
          "Haunted Cemetery (Ghost Bride / Ghost of Skuld)"
        ]
      },
      {
        "name": "Spectral Ring of Horrors",
        "slot": "Ring",
        "sources": [
          "Haunted Cemetery (Troll Matriarch / Ghost of Skuld)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
          },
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "ATT",
        "value": 9,
        "text": "+9 ATT"
      },
      {
        "stat": "DEX",
        "value": 9,
        "text": "+9 DEX"
      },
      {
        "stat": "WIS",
        "value": 8,
        "text": "+8 WIS"
      }
    ],
    "primaryDungeons": [
      "Haunted Cemetery"
    ],
    "generation": "Legacy"
  },
  {
    "id": "lost-golem-set",
    "name": "Lost Golem Set",
    "classId": "trickster",
    "className": "Trickster",
    "weaponType": "Dagger",
    "verdict": "Endgame Viable",
    "verdictNote": "Lost Halls staple housing Brain of the Golem — mandatory Stage 5–6 & Endgame Build stationary Daze decoy prism without teleporting! Golem Garments (+15 DEF, +8 ATT) bridges Stage 4 nicely; skip forcing the outdated 4pc.",
    "pieces": [
      {
        "name": "Carved Golem Remains",
        "slot": "Weapon",
        "sources": [
          "Lost Halls (Agonized Titan)"
        ]
      },
      {
        "name": "Brain of the Golem",
        "slot": "Ability",
        "sources": [
          "Lost Halls (Marble Defender)"
        ]
      },
      {
        "name": "Golem Garments",
        "slot": "Armor",
        "sources": [
          "Lost Halls (Tormented Golem)"
        ]
      },
      {
        "name": "Rusty Cuffs",
        "slot": "Ring",
        "sources": [
          "Lost Halls (Golem of Anger & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "VIT",
            "value": 15,
            "text": "+15 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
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
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "primaryDungeons": [
      "Lost Halls"
    ],
    "generation": "Legacy"
  },
  {
    "id": "frost-wander-archer-set",
    "name": "Frost Wander Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Niche / Swapout",
    "verdictNote": "Winter reskin of Gen 3 Kogbold Turretsmith Archer Set: Snow Critters is functionally identical to Sentry Turret (top stationary boss DPS swapout) with Frostbite Mittens matching Experimental Cannon.",
    "pieces": [
      {
        "name": "Frostbite Mittens",
        "slot": "Weapon",
        "sources": [
          "Ice Citadel"
        ]
      },
      {
        "name": "Snow Critters",
        "slot": "Ability",
        "sources": [
          "Ice Citadel"
        ]
      },
      {
        "name": "Blizzard Jacket",
        "slot": "Armor",
        "sources": [
          "Ice Citadel"
        ]
      },
      {
        "name": "Magical Winter Scarf",
        "slot": "Ring",
        "sources": [
          "Ice Citadel"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "DEF",
            "value": 1,
            "text": "+1 DEF"
          },
          {
            "stat": "SPD",
            "value": 1,
            "text": "+1 SPD"
          },
          {
            "stat": "WIS",
            "value": 4,
            "text": "+4 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 35,
            "text": "+35 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "SPD",
            "value": 2,
            "text": "+2 SPD"
          },
          {
            "stat": "WIS",
            "value": 6,
            "text": "+6 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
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
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          },
          {
            "stat": "WIS",
            "value": 10,
            "text": "+10 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "primaryDungeons": [
      "Ice Citadel"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "acidified-assassin-set",
    "name": "Acidified Assassin Set",
    "classId": "assassin",
    "className": "Assassin",
    "weaponType": "Dagger",
    "verdict": "Niche / Swapout",
    "verdictNote": "Assassin Stage 2 SWAPOUT/BUDGET passive Toxic Sewers farm while hunting Murky Toxin: Acidic Armor + Pernicious Peridot give a beefy early HP/DEF cushion once 2pc–4pc set bonuses cancel their -SPD penalties.",
    "pieces": [
      {
        "name": "Toxin Tooth",
        "slot": "Weapon",
        "sources": [
          "Toxic Sewers (Gulpord the Slime God / Master Rat)"
        ]
      },
      {
        "name": "Virulent Venom",
        "slot": "Ability",
        "sources": [
          "Toxic Sewers (Gulpord the Slime God / Master Rat)"
        ]
      },
      {
        "name": "Acidic Armor",
        "slot": "Armor",
        "sources": [
          "Toxic Sewers (Golden Rat & 2 others)"
        ]
      },
      {
        "name": "Pernicious Peridot",
        "slot": "Ring",
        "sources": [
          "Toxic Sewers (Golden Rat & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "VIT",
            "value": 10,
            "text": "+10 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 100,
            "text": "+100 HP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEF",
            "value": 10,
            "text": "+10 DEF"
          },
          {
            "stat": "VIT",
            "value": 15,
            "text": "+15 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 50,
        "text": "+50 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 20,
        "text": "+20 DEF"
      },
      {
        "stat": "SPD",
        "value": -5,
        "text": "-5 SPD"
      },
      {
        "stat": "VIT",
        "value": 30,
        "text": "+30 VIT"
      }
    ],
    "primaryDungeons": [
      "Toxic Sewers"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "alchemist-assassin-set",
    "name": "Alchemist Assassin Set",
    "classId": "assassin",
    "className": "Assassin",
    "weaponType": "Dagger",
    "verdict": "Niche / Swapout",
    "verdictNote": "Assassin Stage 4 SWAPOUT Gen 3 Spectral Penitentiary pickup while farming Cackling Straitjacket: fun ATT-stacking poison playstyle via Toxic Toad, Makeshift Blowpipe, and high-ATT Garbs/Gloves.",
    "pieces": [
      {
        "name": "Toxic Toad",
        "slot": "Weapon",
        "sources": [
          "Spectral Penitentiary (Groundskeeper Gretch / Overseer Oculon)"
        ]
      },
      {
        "name": "Makeshift Blowpipe",
        "slot": "Ability",
        "sources": [
          "Spectral Penitentiary (Groundskeeper Gretch / Overseer Oculon)"
        ]
      },
      {
        "name": "Alchemist's Disheveled Garbs",
        "slot": "Armor",
        "sources": [
          "Spectral Penitentiary (Groundskeeper Gretch / Overseer Oculon)"
        ]
      },
      {
        "name": "Protective Gloves",
        "slot": "Ring",
        "sources": [
          "Spectral Penitentiary (Groundskeeper Gretch / Overseer Oculon)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
          },
          {
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 6,
            "text": "+6 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      }
    ],
    "primaryDungeons": [
      "Spectral Penitentiary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "angelic-bard-set",
    "name": "Angelic Bard Set",
    "classId": "bard",
    "className": "Bard",
    "weaponType": "Bow",
    "verdict": "Niche / Swapout",
    "verdictNote": "Bard Stage 4 SWAPOUT now passively farmable in Veteran Biomes & O3 minions: Angel's Fanfare scales dynamically with set pieces for a convenient party-Healing + Inspired support swapout before Taiko Drums.",
    "pieces": [
      {
        "name": "Harmonious Harp",
        "slot": "Weapon",
        "sources": [
          "Oryx's Sanctuary (Oryx Ambassador & 2 others)",
          "Runic Tundra (Realm Biome) (Legion Principal)"
        ]
      },
      {
        "name": "Angel's Fanfare",
        "slot": "Ability",
        "sources": [
          "Oryx's Sanctuary (Oryx Officer & 2 others)",
          "Carboniferous (Realm Biome) (Legion Colonel)"
        ]
      },
      {
        "name": "Wings of Sanctity",
        "slot": "Armor",
        "sources": [
          "Oryx's Sanctuary (Oryx Deacon & 2 others)",
          "Sanguine Forest (Realm Biome) (Legion Missionary)"
        ]
      },
      {
        "name": "Heavenly Halo",
        "slot": "Ring",
        "sources": [
          "Oryx's Sanctuary (Oryx Noble & 2 others)",
          "Floral Escape (Realm Biome) (Legion Commissioner)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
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
            "stat": "DEX",
            "value": 4,
            "text": "+4 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      }
    ],
    "primaryDungeons": [
      "Oryx's Sanctuary",
      "Runic Tundra (Realm Biome)",
      "Carboniferous (Realm Biome)",
      "Sanguine Forest (Realm Biome)",
      "Floral Escape (Realm Biome)"
    ],
    "generation": "Legacy"
  },
  {
    "id": "storm-caller-bard-set",
    "name": "Storm Caller Bard Set",
    "classId": "bard",
    "className": "Bard",
    "weaponType": "Bow",
    "verdict": "Niche / Swapout",
    "verdictNote": "Bard Stage 3 SWAPOUT from Lair of Draconis: Thundering Chorus (+5 DEF) adds 7s Inspired + 1200 AoE Lightning burst and pairs with armor-piercing Hailstorm for early-mid clearing before Stage 4 UTs.",
    "pieces": [
      {
        "name": "Hailstorm",
        "slot": "Weapon",
        "sources": [
          "Lair of Draconis (Feargus the Obsidian Dragon)"
        ]
      },
      {
        "name": "Thundering Chorus",
        "slot": "Ability",
        "sources": [
          "Lair of Draconis (Feargus the Obsidian Dragon)"
        ]
      },
      {
        "name": "Wind Dancer Robe",
        "slot": "Armor",
        "sources": [
          "Lair of Draconis (Feargus the Obsidian Dragon)"
        ]
      },
      {
        "name": "Augur of the Tempest",
        "slot": "Ring",
        "sources": [
          "Lair of Draconis (Feargus the Obsidian Dragon)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 45,
            "text": "+45 MP"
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
          },
          {
            "stat": "MP",
            "value": 60,
            "text": "+60 MP"
          },
          {
            "stat": "DEX",
            "value": 7,
            "text": "+7 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 105,
        "text": "+105 HP"
      },
      {
        "stat": "MP",
        "value": 105,
        "text": "+105 MP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "SPD",
        "value": 7,
        "text": "+7 SPD"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      }
    ],
    "primaryDungeons": [
      "Lair of Draconis"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "extra-dimensional-druid-set",
    "name": "Extra Dimensional Druid Set",
    "classId": "druid",
    "className": "Druid",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Gen 3 Druid set engineered to fix Druid's 250 MP cap: Hyper Sigil's Cube Form grants +200 MP, +35 ATT & AoE Slow, Sprite's Dream restores 25 MP on cast, and Infinite Bands converts bonus MP into ATT & HP.",
    "pieces": [
      {
        "name": "Dimensional Union",
        "slot": "Weapon",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Hyper Sigil",
        "slot": "Ability",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Sprite's Dream",
        "slot": "Armor",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Infinite Bands",
        "slot": "Ring",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 65,
            "text": "+65 MP"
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
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": 85,
            "text": "+85 MP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": 180,
        "text": "+180 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      }
    ],
    "primaryDungeons": [
      "Seasonal Event / Mystery ST Chest"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "skeletosaur-druid-set",
    "name": "Skeletosaur Druid Set",
    "classId": "druid",
    "className": "Druid",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Halloween 2026 Druid set featuring Jurassic Sigil’s Skeletosaur Form (+25 ATT, +100 VIT, boosted summons) and +160 HP / +15 ATT 4pc bonuses—strong tanky shapeshift swapout if acquired during the event.",
    "pieces": [
      {
        "name": "Aeonic Talon",
        "slot": "Weapon",
        "sources": [
          "Halloween 2026 Event"
        ]
      },
      {
        "name": "Jurassic Sigil",
        "slot": "Ability",
        "sources": [
          "Halloween 2026 Event"
        ]
      },
      {
        "name": "Primal Padding",
        "slot": "Armor",
        "sources": [
          "Halloween 2026 Event"
        ]
      },
      {
        "name": "Storied Fossil",
        "slot": "Ring",
        "sources": [
          "Halloween 2026 Event"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "value": 3,
            "text": "+3 DEF"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
          },
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": 60,
            "text": "+60 MP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "WIS",
        "value": 5,
        "text": "+5 WIS"
      }
    ],
    "primaryDungeons": [
      "Halloween 2026 Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "fiery-kensei-set",
    "name": "Fiery Kensei Set",
    "classId": "kensei",
    "className": "Kensei",
    "weaponType": "Katana",
    "verdict": "Niche / Swapout",
    "verdictNote": "Kensei Stage 4 SWAPOUT from Lair of Shaitan: high-burst close-range set led by Pyro Sheath (controllable 2-tile dash, 2200 trail damage, +50% DEF stack scaling) for aggressive boss burst phases.",
    "pieces": [
      {
        "name": "Fiery Katana",
        "slot": "Weapon",
        "sources": [
          "Lair of Shaitan (Shaitan the Advisor)"
        ]
      },
      {
        "name": "Pyro Sheath",
        "slot": "Ability",
        "sources": [
          "Lair of Shaitan (Shaitan the Advisor)"
        ]
      },
      {
        "name": "Flame Guard",
        "slot": "Armor",
        "sources": [
          "Lair of Shaitan (Shaitan the Advisor)"
        ]
      },
      {
        "name": "Firelight Necklace",
        "slot": "Ring",
        "sources": [
          "Lair of Shaitan (Shaitan the Advisor)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
        ]
      },
      {
        "pieces": 3,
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
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "VIT",
            "value": 10,
            "text": "+10 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "ATT",
        "value": 20,
        "text": "+20 ATT"
      },
      {
        "stat": "VIT",
        "value": 20,
        "text": "+20 VIT"
      }
    ],
    "primaryDungeons": [
      "Lair of Shaitan"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "nordic-knight-set",
    "name": "Nordic Knight Set",
    "classId": "knight",
    "className": "Knight",
    "weaponType": "Sword",
    "verdict": "Niche / Swapout",
    "verdictNote": "Knight Stage 4 SWAPOUT from Ice Citadel: Sunken Buckler (+10 DEF, +8 SPD, SPD-scaling stun wall) fixes Knight's 50 base SPD, while Gjallarhorn (+80 HP, +4 ATT, Armored/Berserk procs) is a clutch survivability ring.",
    "pieces": [
      {
        "name": "Dalvar's Battle Axe",
        "slot": "Weapon",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Sunken Buckler",
        "slot": "Ability",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Chainmail Body Armor",
        "slot": "Armor",
        "sources": [
          "Ice Citadel (Iceion & 3 others)"
        ]
      },
      {
        "name": "Gjallarhorn",
        "slot": "Ring",
        "sources": [
          "Ice Citadel (Iceion & 3 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 2,
            "text": "+2 SPD"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      },
      {
        "stat": "SPD",
        "value": 12,
        "text": "+12 SPD"
      }
    ],
    "primaryDungeons": [
      "Ice Citadel"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "2-bit-mystic-set",
    "name": "2-Bit Mystic Set",
    "classId": "mystic",
    "className": "Mystic",
    "weaponType": "Staff",
    "verdict": "Niche / Swapout",
    "verdictNote": "Event reskin of Gen 3 Astral Arcanist Set: Treasure Orb (ATT-scaling Hex + Time Warp) and 1-Bit Robe (Astronomer's Gown equivalent) carry identical endgame-grade stats if pulled from seasonal ST chests.",
    "pieces": [
      {
        "name": "Monochrome Staff",
        "slot": "Weapon",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Treasure Orb",
        "slot": "Ability",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "1-Bit Robe",
        "slot": "Armor",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Strange Ring",
        "slot": "Ring",
        "sources": [
          "Seasonal Event / Mystery ST Chest"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 33,
            "text": "+33 HP"
          },
          {
            "stat": "MP",
            "value": 33,
            "text": "+33 MP"
          },
          {
            "stat": "ATT",
            "value": 4,
            "text": "+4 ATT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 44,
            "text": "+44 HP"
          },
          {
            "stat": "MP",
            "value": 44,
            "text": "+44 MP"
          },
          {
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 55,
            "text": "+55 HP"
          },
          {
            "stat": "MP",
            "value": 55,
            "text": "+55 MP"
          },
          {
            "stat": "ATT",
            "value": 8,
            "text": "+8 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 132,
        "text": "+132 HP"
      },
      {
        "stat": "MP",
        "value": 132,
        "text": "+132 MP"
      },
      {
        "stat": "ATT",
        "value": 18,
        "text": "+18 ATT"
      }
    ],
    "primaryDungeons": [
      "Seasonal Event / Mystery ST Chest"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "lei-gong-set",
    "name": "Lei Gong Set",
    "classId": "ninja",
    "className": "Ninja",
    "weaponType": "Katana",
    "verdict": "Niche / Swapout",
    "verdictNote": "Halloween reskin of Raijin Disciple Set: Daopao (+9 DEF, +8 ATT, +8 DEX) is functionally identical to endgame-viable Hirejou Tenne! Always keep Daopao if pulled during Halloween events.",
    "pieces": [
      {
        "name": "Thunder Mallet",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Enchanted Chisel",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Daopao",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Mala Beads",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 8,
            "text": "+8 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 90,
            "text": "+90 HP"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "ATT",
        "value": 3,
        "text": "+3 ATT"
      },
      {
        "stat": "DEF",
        "value": 24,
        "text": "+24 DEF"
      },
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
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "onmyoji-ninja-set",
    "name": "Onmyoji Ninja Set",
    "classId": "ninja",
    "className": "Ninja",
    "weaponType": "Katana",
    "verdict": "Niche / Swapout",
    "verdictNote": "Gen 3 Moonlight Village Ninja set: Invocation Scroll toggles Yin (DEX) & Yang (ATT) armor-piercing center shots while held, empowered by Divination Cloak & Omamori—niche sustained DPS swapout if dropped during MV farms.",
    "pieces": [
      {
        "name": "Shakujo",
        "slot": "Weapon",
        "sources": [
          "Moonlight Village (Sage Genji & 2 others)"
        ]
      },
      {
        "name": "Invocation Scroll",
        "slot": "Ability",
        "sources": [
          "Moonlight Village (Sage Genji & 2 others)"
        ]
      },
      {
        "name": "Divination Cloak",
        "slot": "Armor",
        "sources": [
          "Moonlight Village (Sage Genji & 2 others)"
        ]
      },
      {
        "name": "Omamori",
        "slot": "Ring",
        "sources": [
          "Moonlight Village (Sage Genji & 2 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 75,
            "text": "+75 HP"
          },
          {
            "stat": "DEX",
            "value": 4,
            "text": "+4 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": 75,
            "text": "+75 MP"
          },
          {
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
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
    "primaryDungeons": [
      "Moonlight Village"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "frost-harbinger-set",
    "name": "Frost Harbinger Set",
    "classId": "paladin",
    "className": "Paladin",
    "weaponType": "Sword",
    "verdict": "Niche / Swapout",
    "verdictNote": "Paladin Stage 4 SWAPOUT Gen 3 drop while SPD-exalting Ice Citadel: Symbol of the Lost deploys a 9s Frostborn Crystal pulsing AoE Slow, 100 AP snowflakes, and Ally Damaging—solid passive utility swapout.",
    "pieces": [
      {
        "name": "Heartsteel Claymore",
        "slot": "Weapon",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Symbol of the Lost",
        "slot": "Ability",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Hull of the Tundra",
        "slot": "Armor",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      },
      {
        "name": "Frozen Heart",
        "slot": "Ring",
        "sources": [
          "Ice Citadel (Esben the Neurotic)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
          {
            "stat": "MP",
            "value": 35,
            "text": "+35 MP"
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
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 4,
            "text": "+4 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 105,
        "text": "+105 HP"
      },
      {
        "stat": "MP",
        "value": 105,
        "text": "+105 MP"
      },
      {
        "stat": "ATT",
        "value": 9,
        "text": "+9 ATT"
      },
      {
        "stat": "DEF",
        "value": 9,
        "text": "+9 DEF"
      }
    ],
    "primaryDungeons": [
      "Ice Citadel"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "plague-doctor-priest-set",
    "name": "Plague Doctor Priest Set",
    "classId": "priest",
    "className": "Priest",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Priest Stage 4 SWAPOUT Gen 3 Spectral Penitentiary pickup during ATT Exalts: Bloodletting Leeches (+5 DEF) drains enemy HP and detonates for AoE heals on ability swap, boosted by Doctor’s Overcoat & Plague Mask.",
    "pieces": [
      {
        "name": "Cane of Caduceus",
        "slot": "Weapon",
        "sources": [
          "Spectral Penitentiary (Doctor Lobotomik / Griefkeeper Zole)"
        ]
      },
      {
        "name": "Bloodletting Leeches",
        "slot": "Ability",
        "sources": [
          "Spectral Penitentiary (Doctor Lobotomik / Griefkeeper Zole)"
        ]
      },
      {
        "name": "Doctor's Overcoat",
        "slot": "Armor",
        "sources": [
          "Spectral Penitentiary (Doctor Lobotomik / Griefkeeper Zole)"
        ]
      },
      {
        "name": "Plague Mask",
        "slot": "Ring",
        "sources": [
          "Spectral Penitentiary (Doctor Lobotomik / Griefkeeper Zole)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 45,
            "text": "+45 HP"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 6,
            "text": "+6 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 55,
            "text": "+55 HP"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "DEX",
            "value": 7,
            "text": "+7 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 135,
        "text": "+135 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 18,
        "text": "+18 DEX"
      }
    ],
    "primaryDungeons": [
      "Spectral Penitentiary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "vampire-rogue-set",
    "name": "Vampire Rogue Set",
    "classId": "rogue",
    "className": "Rogue",
    "weaponType": "Dagger",
    "verdict": "Niche / Swapout",
    "verdictNote": "Rogue Stage 3 SWAPOUT from Manor of the Immortals: Vampiric Cape (+5 SPD) unlocks strong bat/DEX synergies with Soulcursed Scythe, while Hallowed Hide (+14 DEF, +5 ATT, +30 HP) is a great cross-class early-mid leather.",
    "pieces": [
      {
        "name": "Soulcursed Scythe",
        "slot": "Weapon",
        "sources": [
          "Manor of the Immortals (Lord Ruthven / Coffin)"
        ]
      },
      {
        "name": "Vampiric Cape",
        "slot": "Ability",
        "sources": [
          "Manor of the Immortals (Lord Ruthven / Coffin)"
        ]
      },
      {
        "name": "Hallowed Hide",
        "slot": "Armor",
        "sources": [
          "Manor of the Immortals (Lesser Bald Vampire & 5 others)"
        ]
      },
      {
        "name": "Ruthven's Rosary",
        "slot": "Ring",
        "sources": [
          "Manor of the Immortals (Lesser Bald Vampire & 5 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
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
        ]
      },
      {
        "pieces": 4,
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
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 15,
            "text": "+15 DEX"
          },
          {
            "stat": "VIT",
            "value": 20,
            "text": "+20 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "DEX",
        "value": 25,
        "text": "+25 DEX"
      },
      {
        "stat": "VIT",
        "value": 35,
        "text": "+35 VIT"
      }
    ],
    "primaryDungeons": [
      "Manor of the Immortals"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "court-magician-sorcerer-set",
    "name": "Court Magician Sorcerer Set",
    "classId": "sorcerer",
    "className": "Sorcerer",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Sorcerer Stage 3 SWAPOUT from Puppet Master’s Theatre: Lightshow Scepter is a hidden-gem swapout that stacks up to +40 temporary WIS before swapping straight into Cnidaria Rod or Scepter of Rust.",
    "pieces": [
      {
        "name": "Magic Wand",
        "slot": "Weapon",
        "sources": [
          "Puppet Master's Theatre (The Puppet Master)",
          "Puppet Master's Encore (The Puppet Master (Encore))"
        ]
      },
      {
        "name": "Lightshow Scepter",
        "slot": "Ability",
        "sources": [
          "Puppet Master's Theatre (The Puppet Master)",
          "Puppet Master's Encore (The Puppet Master (Encore))"
        ]
      },
      {
        "name": "Magician's Robe",
        "slot": "Armor",
        "sources": [
          "Puppet Master's Theatre (Oryx Puppet)",
          "Puppet Master's Encore (The Puppet Master (Encore))"
        ]
      },
      {
        "name": "Performer's Hat",
        "slot": "Ring",
        "sources": [
          "Puppet Master's Theatre (Oryx Puppet)",
          "Realm Events (Theatre Puppets / Encore Puppets)",
          "Puppet Master's Encore (The Puppet Master (Encore))"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "DEX",
            "value": 2,
            "text": "+2 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": -185,
            "text": "-185 MP"
          },
          {
            "stat": "WIS",
            "value": 60,
            "text": "+60 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": -185,
        "text": "-185 MP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 65,
        "text": "+65 WIS"
      }
    ],
    "primaryDungeons": [
      "Puppet Master's Theatre",
      "Puppet Master's Encore",
      "Realm Events"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "storm-shaman-set",
    "name": "Storm Shaman Set",
    "classId": "sorcerer",
    "className": "Sorcerer",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Gen 3 Cultist Hideout Sorcerer set: Totem Scepter drops 10s AoE Paralyze totems while the 4pc stacks massive +30 WIS, +20 SPD & +150 MP—situational utility/speed swapout behind Devastation & Cnidaria Rod.",
    "pieces": [
      {
        "name": "Lightning Wand",
        "slot": "Weapon",
        "sources": [
          "Cultist Hideout (Malus)"
        ]
      },
      {
        "name": "Totem Scepter",
        "slot": "Ability",
        "sources": [
          "Cultist Hideout (Malus)"
        ]
      },
      {
        "name": "Thunderstorm Tunic",
        "slot": "Armor",
        "sources": [
          "Cultist Hideout (Malus)"
        ]
      },
      {
        "name": "Bolt in a Bottle",
        "slot": "Ring",
        "sources": [
          "Cultist Hideout (Malus)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 10,
            "text": "+10 HP"
          },
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
          },
          {
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          },
          {
            "stat": "WIS",
            "value": 10,
            "text": "+10 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 50,
            "text": "+50 MP"
          },
          {
            "stat": "SPD",
            "value": 10,
            "text": "+10 SPD"
          },
          {
            "stat": "WIS",
            "value": 15,
            "text": "+15 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 60,
        "text": "+60 HP"
      },
      {
        "stat": "MP",
        "value": 150,
        "text": "+150 MP"
      },
      {
        "stat": "SPD",
        "value": 20,
        "text": "+20 SPD"
      },
      {
        "stat": "WIS",
        "value": 30,
        "text": "+30 WIS"
      }
    ],
    "primaryDungeons": [
      "Cultist Hideout"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "phytomancer-summoner-set",
    "name": "Phytomancer Summoner Set",
    "classId": "summoner",
    "className": "Summoner",
    "weaponType": "Wand",
    "verdict": "Niche / Swapout",
    "verdictNote": "Forgeable Summoner ST set featuring Mace of the Woods (scaling sapling network up to 7 summons), Leafweave Raiment (+80 Max HP & heal proc), and Bud of Beginning (stacking WIS)—niche sustained swapout behind Incubation/Peacekeeper.",
    "pieces": [
      {
        "name": "Razorthorn Branch",
        "slot": "Weapon",
        "sources": [
          "ST Forge / Mystery ST Chest"
        ]
      },
      {
        "name": "Mace of the Woods",
        "slot": "Ability",
        "sources": [
          "ST Forge / Mystery ST Chest"
        ]
      },
      {
        "name": "Leafweave Raiment",
        "slot": "Armor",
        "sources": [
          "ST Forge / Mystery ST Chest"
        ]
      },
      {
        "name": "Bud of Beginning",
        "slot": "Ring",
        "sources": [
          "ST Forge / Mystery ST Chest"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "WIS",
            "value": 4,
            "text": "+4 WIS"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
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
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 120,
        "text": "+120 MP"
      },
      {
        "stat": "DEF",
        "value": 2,
        "text": "+2 DEF"
      },
      {
        "stat": "DEX",
        "value": 9,
        "text": "+9 DEX"
      },
      {
        "stat": "WIS",
        "value": 9,
        "text": "+9 WIS"
      }
    ],
    "primaryDungeons": [
      "ST Forge / Mystery ST Chest"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "scarecrow-trickster-set",
    "name": "Scarecrow Trickster Set",
    "classId": "trickster",
    "className": "Trickster",
    "weaponType": "Dagger",
    "verdict": "Niche / Swapout",
    "verdictNote": "Halloween reskin of Lost Golem Set: Pumpkin Prism is functionally identical to Brain of the Golem (Endgame BiS stationary Daze decoy prism)! Always keep Pumpkin Prism & Withered Poncho if pulled during Halloween.",
    "pieces": [
      {
        "name": "Maize Machete",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Pumpkin Prism",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Withered Poncho",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Burlap Hat",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "VIT",
            "value": 15,
            "text": "+15 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 80,
            "text": "+80 HP"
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
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "spellbound-soulthief-set",
    "name": "Spellbound Soulthief Set",
    "classId": "trickster",
    "className": "Trickster",
    "weaponType": "Dagger",
    "verdict": "Niche / Swapout",
    "verdictNote": "Trickster Stage 4 SWAPOUT Gen 3 Spectral Penitentiary brawling set: Accursed Memory blasts 1000 AoE dmg with HP drain & 6s Armored on 3+ hits, pairing with Jewel of Vengeance; skip Gravetender's Vest (-5 SPD) while rushing.",
    "pieces": [
      {
        "name": "Blade of Fates",
        "slot": "Weapon",
        "sources": [
          "Spectral Penitentiary (Soulwarden Murcian)"
        ]
      },
      {
        "name": "Accursed Memory",
        "slot": "Ability",
        "sources": [
          "Spectral Penitentiary (Soulwarden Murcian)"
        ]
      },
      {
        "name": "Gravetender's Vest",
        "slot": "Armor",
        "sources": [
          "Spectral Penitentiary (Soulwarden Murcian)"
        ]
      },
      {
        "name": "Jewel of Vengeance",
        "slot": "Ring",
        "sources": [
          "Spectral Penitentiary (Soulwarden Murcian)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 7,
            "text": "+7 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "DEX",
            "value": 9,
            "text": "+9 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 21,
        "text": "+21 DEX"
      }
    ],
    "primaryDungeons": [
      "Spectral Penitentiary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "dragon-tamer-set",
    "name": "Dragon Tamer Set",
    "classId": "warrior",
    "className": "Warrior",
    "weaponType": "Sword",
    "verdict": "Niche / Swapout",
    "verdictNote": "Warrior Stage 3 SWAPOUT from Lair of Draconis: Zaarvox's Heart + Amulet of Drakefyre unlock the famous 2pc rushing combo (+23 total SPD without Speedy!) alongside Jugg/Amber; skip slow Indomptable for boss DPS.",
    "pieces": [
      {
        "name": "Indomptable",
        "slot": "Weapon",
        "sources": [
          "Lair of Draconis (Pyyr the Crimson Dragon)"
        ]
      },
      {
        "name": "Helm of Draconic Dominance",
        "slot": "Ability",
        "sources": [
          "Lair of Draconis (Pyyr the Crimson Dragon)"
        ]
      },
      {
        "name": "Zaarvox's Heart",
        "slot": "Armor",
        "sources": [
          "Lair of Draconis (Pyyr the Crimson Dragon)"
        ]
      },
      {
        "name": "Amulet of Drakefyre",
        "slot": "Ring",
        "sources": [
          "Lair of Draconis (Pyyr the Crimson Dragon)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "SPD",
            "value": 10,
            "text": "+10 SPD"
          }
        ]
      },
      {
        "pieces": 3,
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
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 55,
            "text": "+55 HP"
          },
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
            "stat": "SPD",
            "value": 5,
            "text": "+5 SPD"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 85,
        "text": "+85 HP"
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
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "SPD",
        "value": 15,
        "text": "+15 SPD"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      }
    ],
    "primaryDungeons": [
      "Lair of Draconis"
    ],
    "generation": "Legacy"
  },
  {
    "id": "pirate-king-warrior-set",
    "name": "Pirate King Warrior Set",
    "classId": "warrior",
    "className": "Warrior",
    "weaponType": "Sword",
    "verdict": "Niche / Swapout",
    "verdictNote": "Warrior Stage 2 SWAPOUT from Deadwater Docks: reworked Tricorne of the High Seas (+7 DEF, 500-dmg Cannon Cluster counter) pairs well with Swashbuckler's Sickle for 2pc; avoid Naval Uniform & First Mate's Hook (-DEX penalty).",
    "pieces": [
      {
        "name": "Swashbuckler's Sickle",
        "slot": "Weapon",
        "sources": [
          "Deadwater Docks (Jon Bilgewater the Pirate King & 2 others)"
        ]
      },
      {
        "name": "Tricorne of the High Seas",
        "slot": "Ability",
        "sources": [
          "Deadwater Docks (Jon Bilgewater the Pirate King)"
        ]
      },
      {
        "name": "Naval Uniform",
        "slot": "Armor",
        "sources": [
          "Deadwater Docks (Bilgewater's Booty)"
        ]
      },
      {
        "name": "First Mate's Hook",
        "slot": "Ring",
        "sources": [
          "Deadwater Docks (Deadwater Admiral & 3 others)",
          "Pirate Cave (Dreadstump the Pirate King)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "DEX",
            "value": -2,
            "text": "-2 DEX"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEX",
            "value": -3,
            "text": "-3 DEX"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 15,
            "text": "+15 ATT"
          },
          {
            "stat": "SPD",
            "value": -8,
            "text": "-8 SPD"
          },
          {
            "stat": "DEX",
            "value": -5,
            "text": "-5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      },
      {
        "stat": "MP",
        "value": 160,
        "text": "+160 MP"
      },
      {
        "stat": "ATT",
        "value": 30,
        "text": "+30 ATT"
      },
      {
        "stat": "SPD",
        "value": -8,
        "text": "-8 SPD"
      },
      {
        "stat": "DEX",
        "value": -10,
        "text": "-10 DEX"
      }
    ],
    "primaryDungeons": [
      "Deadwater Docks",
      "Pirate Cave"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "kogbold-pyrotechnician-wizard-set",
    "name": "Kogbold Pyrotechnician Wizard Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Niche / Swapout",
    "verdictNote": "Wizard Stage 4 SWAPOUT Gen 3 Kogbold Steamworks set: Blast Proof Robes (+70 HP, +10 DEF, +2 DEX) is one of the highest base-HP robes in RotMG—awesome survivability swapout for Moonlight Village Sicken phases on Wizard & Necro.",
    "pieces": [
      {
        "name": "Rocket Launcher",
        "slot": "Weapon",
        "sources": [
          "Kogbold Steamworks (Kogbold Flying Machine)"
        ]
      },
      {
        "name": "Unstable Firework",
        "slot": "Ability",
        "sources": [
          "Kogbold Steamworks (Kogbold Flying Machine)"
        ]
      },
      {
        "name": "Blast Proof Robes",
        "slot": "Armor",
        "sources": [
          "Kogbold Steamworks (Kogbold Flying Machine)"
        ]
      },
      {
        "name": "Lucky Grenade",
        "slot": "Ring",
        "sources": [
          "Kogbold Steamworks (Kogbold Flying Machine)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 10,
            "text": "+10 MP"
          },
          {
            "stat": "DEF",
            "value": 1,
            "text": "+1 DEF"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "DEX",
            "value": 8,
            "text": "+8 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 6,
        "text": "+6 DEF"
      },
      {
        "stat": "DEX",
        "value": 16,
        "text": "+16 DEX"
      }
    ],
    "primaryDungeons": [
      "Kogbold Steamworks"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "paranormal-wizard-set",
    "name": "Paranormal Wizard Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Niche / Swapout",
    "verdictNote": "Halloween reskin of Twilight Archmage Set: Immortal Mantle is functionally identical to Twilight Shroud (the +100 MP In-Combat refill swapout robe featured in Stage 5 Necromancer & Wizard guides).",
    "pieces": [
      {
        "name": "Supernatural Staff",
        "slot": "Weapon",
        "sources": [
          "The Shatters (The Forgotten King (Halloween 2019))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Spectral Spell",
        "slot": "Ability",
        "sources": [
          "The Shatters (The Forgotten King (Halloween 2019))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Immortal Mantle",
        "slot": "Armor",
        "sources": [
          "The Shatters (The Forgotten King (Halloween 2019))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Phantom Pendant",
        "slot": "Ring",
        "sources": [
          "The Shatters (The Forgotten King (Halloween 2019))",
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "primaryDungeons": [
      "The Shatters",
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "twilight-archmage-set",
    "name": "Twilight Archmage Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Niche / Swapout",
    "verdictNote": "The Shatters set featuring Twilight Shroud — high-skill Stage 5 Necromancer & caster swapout (+60 HP, +50 MP, +10 DEF, +5 SPD) that restores +100 MP every 5s when shooting In Combat below 50% MP.",
    "pieces": [
      {
        "name": "Corruption Tether",
        "slot": "Weapon",
        "sources": [
          "Sanguine Forest (Realm Biome) (Avatar of the Forgotten King)",
          "The Shatters (Pyro Warlock / Cryo Warlock)"
        ]
      },
      {
        "name": "Ancient Eminence",
        "slot": "Ability",
        "sources": [
          "The Shatters (Fire Mage & 3 others)"
        ]
      },
      {
        "name": "Twilight Shroud",
        "slot": "Armor",
        "sources": [
          "The Shatters (Ice Mage & 3 others)"
        ]
      },
      {
        "name": "Defiled Equilibrium",
        "slot": "Ring",
        "sources": [
          "The Shatters (Ice Mage & 3 others)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "primaryDungeons": [
      "Sanguine Forest (Realm Biome)",
      "The Shatters"
    ],
    "generation": "Legacy"
  },
  {
    "id": "golden-archer-set",
    "name": "Golden Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Pure April Fools / The Machine vanity trophy set (+1 DEF armor, +1 DEX ring, +1 HP 4pc bonus)—strictly a cosmetic flex item; never equip for real progression.",
    "pieces": [
      {
        "name": "Brilliance Bow",
        "slot": "Weapon",
        "sources": [
          "The Machine (Null)"
        ]
      },
      {
        "name": "Quintessential Quiver",
        "slot": "Ability",
        "sources": [
          "Sprite World (Limon the Sprite Goddess)"
        ]
      },
      {
        "name": "Luxurious Leather",
        "slot": "Armor",
        "sources": [
          "The Machine (Australia / AsiaSouthEast)"
        ]
      },
      {
        "name": "Regal Ring",
        "slot": "Ring",
        "sources": [
          "The Machine (Australia / AsiaEast)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 1,
            "text": "+1 HP"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 1,
        "text": "+1 HP"
      }
    ],
    "primaryDungeons": [
      "The Machine",
      "Sprite World"
    ],
    "generation": "Legacy"
  },
  {
    "id": "painted-egg-archer-set",
    "name": "Painted Egg Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Easter Hidden Interregnum reskin of Treasure Hunter Archer Set: identical stats to Resplendent Bow & Embellished Quiver if dropped during Easter, otherwise farm Ancient Ruins year-round.",
    "pieces": [
      {
        "name": "Spring Wonder Bow",
        "slot": "Weapon",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Fresh Breeze Quiver",
        "slot": "Ability",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Painted Eggshell Armor",
        "slot": "Armor",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Painted Egg Amulet",
        "slot": "Ring",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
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
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 75,
        "text": "+75 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      }
    ],
    "primaryDungeons": [
      "Hidden Interregnum"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "reanimated-archer-set",
    "name": "Reanimated Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Phantom Archer Set: Bone Bow & Spinal Quiver match Deathless Crossbow & Quiver of Shrieking Specters if dropped during Halloween, otherwise just farm Cursed Library year-round.",
    "pieces": [
      {
        "name": "Bone Bow",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Spinal Quiver",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Torso Tunic",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Collarbone Collar",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          }
        ]
      },
      {
        "pieces": 3,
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
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "ATT",
        "value": 9,
        "text": "+9 ATT"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "SPD",
        "value": 9,
        "text": "+9 SPD"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "valentines-day-archer-set",
    "name": "Valentine's Day Archer Set",
    "classId": "archer",
    "className": "Archer",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Legacy Belladonna's Garden Valentine's set: Ring of Unbound Love (+140 HP, +40 MP) and Cupid's Garments (+8 DEX/+8 WIS) are fine early filler if dropped, but completely outclassed by Treasure Hunter & Stage 3+ UTs.",
    "pieces": [
      {
        "name": "Heartstruck Bow",
        "slot": "Weapon",
        "sources": [
          "Belladonna's Garden (Valentine's Mystery Item)",
          "Seasonal Event (Dungeon Events (Valentine's Day 2026))"
        ]
      },
      {
        "name": "Quiver of Dazing Love",
        "slot": "Ability",
        "sources": [
          "Belladonna's Garden (Valentine's Mystery Item)",
          "Seasonal Event (Dungeon Events (Valentine's Day 2026))"
        ]
      },
      {
        "name": "Cupid's Garments",
        "slot": "Armor",
        "sources": [
          "Belladonna's Garden (Valentine's Mystery Item)",
          "Seasonal Event (Dungeon Events (Valentine's Day 2026))"
        ]
      },
      {
        "name": "Ring of Unbound Love",
        "slot": "Ring",
        "sources": [
          "Belladonna's Garden (Valentine's Mystery Item)",
          "Seasonal Event (Dungeon Events (Valentine's Day 2026))"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
        ]
      },
      {
        "pieces": 3,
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
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "VIT",
            "value": 7,
            "text": "+7 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "SPD",
        "value": 5,
        "text": "+5 SPD"
      },
      {
        "stat": "DEX",
        "value": 3,
        "text": "+3 DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "primaryDungeons": [
      "Belladonna's Garden",
      "Seasonal Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "ancestral-shaman-set",
    "name": "Ancestral Shaman Set",
    "classId": "bard",
    "className": "Bard",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Explicitly flagged SKIP in the Bard Stage 4 guide: Crystal Cavern drop with low DEF/HP that is outclassed by Motivational Megaphone, Taiko Drums, and Wretched Rags—feed or forge extras.",
    "pieces": [
      {
        "name": "Firestarter",
        "slot": "Weapon",
        "sources": [
          "Cnidarian Reef"
        ]
      },
      {
        "name": "Sacred Lute",
        "slot": "Ability",
        "sources": [
          "Cnidarian Reef"
        ]
      },
      {
        "name": "Ritualistic Pa'u",
        "slot": "Armor",
        "sources": [
          "Cnidarian Reef"
        ]
      },
      {
        "name": "Tiki Pendant",
        "slot": "Ring",
        "sources": [
          "Cnidarian Reef"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 35,
            "text": "+35 MP"
          },
          {
            "stat": "DEF",
            "value": 7,
            "text": "+7 DEF"
          },
          {
            "stat": "SPD",
            "value": 7,
            "text": "+7 SPD"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "SPD",
            "value": 13,
            "text": "+13 SPD"
          },
          {
            "stat": "DEX",
            "value": 15,
            "text": "+15 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 35,
        "text": "+35 HP"
      },
      {
        "stat": "MP",
        "value": 35,
        "text": "+35 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "SPD",
        "value": 20,
        "text": "+20 SPD"
      },
      {
        "stat": "DEX",
        "value": 20,
        "text": "+20 DEX"
      }
    ],
    "primaryDungeons": [
      "Cnidarian Reef"
    ],
    "generation": "Legacy"
  },
  {
    "id": "demon-guitarist-set",
    "name": "Demon Guitarist Set",
    "classId": "bard",
    "className": "Bard",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Oryx's Sanctuary reskin of Angelic Bard Set: identical piece-scaling Inspired/Healing kit to Angel's Fanfare—fun cosmetic swapout if dropped, otherwise outclassed by Taiko Drums & Megaphone.",
    "pieces": [
      {
        "name": "Electric Guitar",
        "slot": "Weapon",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Inferno Pick",
        "slot": "Ability",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Wings of the Fallen",
        "slot": "Armor",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Pointy Tail",
        "slot": "Ring",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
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
            "stat": "DEX",
            "value": 4,
            "text": "+4 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 80,
        "text": "+80 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 8,
        "text": "+8 DEF"
      },
      {
        "stat": "DEX",
        "value": 10,
        "text": "+10 DEX"
      }
    ],
    "primaryDungeons": [
      "Oryx's Sanctuary"
    ],
    "generation": "Legacy"
  },
  {
    "id": "cursed-cursebreaker-huntress-set",
    "name": "Cursed Cursebreaker Huntress Set",
    "classId": "huntress",
    "className": "Huntress",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Horticultural Huntress Set: Silver Revolvers & Consecrated Trap mirror Bergenia Bow & Lifebringing Lotus—handy early Halloween drop, otherwise farm Magic Woods.",
    "pieces": [
      {
        "name": "Silver Revolvers",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Consecrated Trap",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Metal-plated Corset",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Vial of Sustenance",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 70,
            "text": "+70 HP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "DEF",
        "value": 3,
        "text": "+3 DEF"
      },
      {
        "stat": "SPD",
        "value": 13,
        "text": "+13 SPD"
      },
      {
        "stat": "DEX",
        "value": 13,
        "text": "+13 DEX"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "resurrected-huntress-set",
    "name": "Resurrected Huntress Set",
    "classId": "huntress",
    "className": "Huntress",
    "weaponType": "Bow",
    "verdict": "Collectible / Skip",
    "verdictNote": "Explicitly flagged SKIP in the Huntress Stage 4 guide: Bolt Thrower & Lightning Rod are outclassed by Stage 4 UT traps (Ocular Entrapment, Rain Maker, Honeytomb Snare)—treat as collectible or ST forge fodder.",
    "pieces": [
      {
        "name": "Bolt Thrower",
        "slot": "Weapon",
        "sources": [
          "The Nest (The Beekeeper)"
        ]
      },
      {
        "name": "Lightning Rod",
        "slot": "Ability",
        "sources": [
          "The Nest (The Beekeeper)"
        ]
      },
      {
        "name": "Wedding Dress",
        "slot": "Armor",
        "sources": [
          "The Nest (The Beekeeper)"
        ]
      },
      {
        "name": "Gothic Bouffant",
        "slot": "Ring",
        "sources": [
          "The Nest (The Beekeeper)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 10,
            "text": "+10 MP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 2,
            "text": "+2 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "VIT",
            "value": 3,
            "text": "+3 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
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
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 110,
        "text": "+110 HP"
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
        "value": 5,
        "text": "+5 DEF"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "primaryDungeons": [
      "The Nest"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "blood-viking-knight-set",
    "name": "Blood Viking Knight Set",
    "classId": "knight",
    "className": "Knight",
    "weaponType": "Sword",
    "verdict": "Collectible / Skip",
    "verdictNote": "The Shatters reskin of Nordic Knight Set: Sun Star Buckler & Winter Boots mirror Sunken Buckler & Gjallarhorn if dropped in Shatters, otherwise outclassed by Escutcheon, Ogmur & endgame Knight gear.",
    "pieces": [
      {
        "name": "Blood Axe",
        "slot": "Weapon",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Sun Star Buckler",
        "slot": "Ability",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Fur Coat",
        "slot": "Armor",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Winter Boots",
        "slot": "Ring",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 25,
            "text": "+25 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 2,
            "text": "+2 SPD"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "SPD",
            "value": 4,
            "text": "+4 SPD"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      },
      {
        "stat": "SPD",
        "value": 12,
        "text": "+12 SPD"
      }
    ],
    "primaryDungeons": [
      "The Shatters"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "easter-knight-set",
    "name": "Easter Knight Set",
    "classId": "knight",
    "className": "Knight",
    "weaponType": "Sword",
    "verdict": "Collectible / Skip",
    "verdictNote": "Legacy Candyland Easter set: Eggre Battle Armor has a fun poison nova proc, but Oryx's Battle Attires and Fairy Plate outclass it cleanly—treat as collectible or ST forge material.",
    "pieces": [
      {
        "name": "Eternal Graved Great Sword",
        "slot": "Weapon",
        "sources": [
          "Candyland Hunting Grounds"
        ]
      },
      {
        "name": "Spriteful Shield",
        "slot": "Ability",
        "sources": [
          "Candyland Hunting Grounds"
        ]
      },
      {
        "name": "Eggre Battle Armor",
        "slot": "Armor",
        "sources": [
          "Candyland Hunting Grounds"
        ]
      },
      {
        "name": "Tiara of Eggscellent Sturdiness",
        "slot": "Ring",
        "sources": [
          "Candyland Hunting Grounds"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          },
          {
            "stat": "VIT",
            "value": 4,
            "text": "+4 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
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
            "value": 4,
            "text": "+4 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": 90,
        "text": "+90 MP"
      },
      {
        "stat": "SPD",
        "value": 13,
        "text": "+13 SPD"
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
      },
      {
        "stat": "WIS",
        "value": 4,
        "text": "+4 WIS"
      }
    ],
    "primaryDungeons": [
      "Candyland Hunting Grounds"
    ],
    "generation": "Legacy"
  },
  {
    "id": "totalia-mystic-set",
    "name": "Totalia Mystic Set",
    "classId": "mystic",
    "className": "Mystic",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Phylactery Mystic Set: Orb of the Sabbath & Robe of the Enchantress mirror Soul of the Bearer & Soulless Robe if dropped, otherwise farm Realm Liches year-round.",
    "pieces": [
      {
        "name": "Stygian Torch",
        "slot": "Weapon",
        "sources": [
          "Realm Events (Totalia the Malevolent)",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Orb of the Sabbath",
        "slot": "Ability",
        "sources": [
          "Realm Events (Totalia the Malevolent)",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Robe of the Enchantress",
        "slot": "Armor",
        "sources": [
          "Realm Events (Totalia the Malevolent)",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Witch's Brooch",
        "slot": "Ring",
        "sources": [
          "Realm Events (Totalia the Malevolent)",
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "SPD",
            "value": 6,
            "text": "+6 SPD"
          },
          {
            "stat": "WIS",
            "value": 7,
            "text": "+7 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "VIT",
            "value": 8,
            "text": "+8 VIT"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "ATT",
            "value": 7,
            "text": "+7 ATT"
          },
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "MP",
        "value": 45,
        "text": "+45 MP"
      },
      {
        "stat": "ATT",
        "value": 7,
        "text": "+7 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 12,
        "text": "+12 SPD"
      },
      {
        "stat": "VIT",
        "value": 8,
        "text": "+8 VIT"
      },
      {
        "stat": "WIS",
        "value": 7,
        "text": "+7 WIS"
      }
    ],
    "primaryDungeons": [
      "Realm Events",
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "cuboid-necromancer-set",
    "name": "Cuboid Necromancer Set",
    "classId": "necromancer",
    "className": "Necromancer",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "The Third Dimension Gen 2 set: Cubic Frame's healing tether and Polygonal Garbs lag behind Esben/Cultist/Tiered Skulls and Hollow King early—skip target-farming or forge spares.",
    "pieces": [
      {
        "name": "Squaroid Staff",
        "slot": "Weapon",
        "sources": [
          "The Third Dimension (Tesseract Goddess / Shadow Cube Blaster)",
          "Trials of Cronus (Perfected Cube God)"
        ]
      },
      {
        "name": "Cubic Frame",
        "slot": "Ability",
        "sources": [
          "The Third Dimension (Tesseract Goddess / Shadow Cube Blaster)",
          "Trials of Cronus (Perfected Cube God)"
        ]
      },
      {
        "name": "Polygonal Garbs",
        "slot": "Armor",
        "sources": [
          "The Third Dimension (Masquarerader & 3 others)",
          "Trials of Cronus (Perfected Cube God)"
        ]
      },
      {
        "name": "Cuband",
        "slot": "Ring",
        "sources": [
          "The Third Dimension (Masquarerader & 3 others)",
          "Trials of Cronus (Perfected Cube God)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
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
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "primaryDungeons": [
      "The Third Dimension",
      "Trials of Cronus"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "globular-necromancer-set",
    "name": "Globular Necromancer Set",
    "classId": "necromancer",
    "className": "Necromancer",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "The Shatters reskin of Cuboid Necromancer Set: Blood Essence shares Cubic Frame's sluggish tether heal and loses hard to Esben, Cultist & Tiered Skulls—treat as collectible or forge fodder.",
    "pieces": [
      {
        "name": "Bloody Pitch Fork Staff",
        "slot": "Weapon",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Blood Essence",
        "slot": "Ability",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Curse Binding Robes",
        "slot": "Armor",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      },
      {
        "name": "Spike Headband",
        "slot": "Ring",
        "sources": [
          "The Shatters (the Forgotten King)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          }
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 50,
            "text": "+50 HP"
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
        ]
      }
    ],
    "totalBonus": [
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
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "VIT",
        "value": 15,
        "text": "+15 VIT"
      }
    ],
    "primaryDungeons": [
      "The Shatters"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "reaper-necromancer-set",
    "name": "Reaper Necromancer Set",
    "classId": "necromancer",
    "className": "Necromancer",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Hollow King Necromancer Set: Gravekeeper's Scythe, Hooded Skull & Executioner's Garb mirror Edictum, Memento Mori & Toga Picta—use early if dropped, otherwise farm Undead Lair.",
    "pieces": [
      {
        "name": "Gravekeeper's Scythe",
        "slot": "Weapon",
        "sources": [
          "Wine Cellar (Event Chest (Wine Cellar 2020))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Hooded Skull",
        "slot": "Ability",
        "sources": [
          "Wine Cellar (Event Chest (Wine Cellar 2020))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Executioner's Garb",
        "slot": "Armor",
        "sources": [
          "Wine Cellar (Event Chest (Wine Cellar 2020))",
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Grim Goblet",
        "slot": "Ring",
        "sources": [
          "Wine Cellar (Event Chest (Wine Cellar 2020))",
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "VIT",
            "value": 6,
            "text": "+6 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 45,
            "text": "+45 HP"
          },
          {
            "stat": "ATT",
            "value": 7,
            "text": "+7 ATT"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          },
          {
            "stat": "VIT",
            "value": 4,
            "text": "+4 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 85,
        "text": "+85 HP"
      },
      {
        "stat": "MP",
        "value": 30,
        "text": "+30 MP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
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
    "primaryDungeons": [
      "Wine Cellar",
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "fresh-carrot-paladin-set",
    "name": "Fresh Carrot Paladin Set",
    "classId": "paladin",
    "className": "Paladin",
    "weaponType": "Sword",
    "verdict": "Collectible / Skip",
    "verdictNote": "Easter event reskin of Corrupted Paladin: Carrot Cake Crest matches Abyssal Insignia’s Curse/AoE rift if owned from Easter chests, otherwise farm The Shatters or forge.",
    "pieces": [
      {
        "name": "Nutrient Rich Carrot Blade",
        "slot": "Weapon",
        "sources": [
          "Easter Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Carrot Cake Crest",
        "slot": "Ability",
        "sources": [
          "Easter Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Hardened Carrot Armor",
        "slot": "Armor",
        "sources": [
          "Easter Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Sun Bathed Straw Hat",
        "slot": "Ring",
        "sources": [
          "Easter Event / Mystery ST Chest"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "DEX",
            "value": 10,
            "text": "+10 DEX"
          },
          {
            "stat": "VIT",
            "value": 5,
            "text": "+5 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15 DEX"
      },
      {
        "stat": "VIT",
        "value": 10,
        "text": "+10 VIT"
      }
    ],
    "primaryDungeons": [
      "Easter Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "unholy-paladin-set",
    "name": "Unholy Paladin Set",
    "classId": "paladin",
    "className": "Paladin",
    "weaponType": "Sword",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Swoll Paladin Set: Hellfire Broadsword & Tormentor's Chainmail match Pixie Sword & Fairy Plate if pulled during Halloween, otherwise farm Candyland or feed/forge.",
    "pieces": [
      {
        "name": "Hellfire Broadsword",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Sacrilege Seal",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Tormentor's Chainmail",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Horned Ring",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "ATT",
            "value": 4,
            "text": "+4 ATT"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 6,
            "text": "+6 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 100,
        "text": "+100 MP"
      },
      {
        "stat": "ATT",
        "value": 12,
        "text": "+12 ATT"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "archexorcist-priest-set",
    "name": "Archexorcist Priest Set",
    "classId": "priest",
    "className": "Priest",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Mad God's Messenger Set: Holy Artifact, Tome of Exorcism & Garb of the Ordained mirror Theurgy Wand, Ceremonial Merlot & Anointed Robe—use if dropped, otherwise farm Oryx's Castle.",
    "pieces": [
      {
        "name": "Holy Artifact",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Tome of Exorcism",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Garb of the Ordained",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Pontifex Ring",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
        ]
      },
      {
        "pieces": 3,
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 100,
            "text": "+100 HP"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 100,
        "text": "+100 HP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEX",
        "value": 15,
        "text": "+15 DEX"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "void-doctor-priest-set",
    "name": "Void Doctor Priest Set",
    "classId": "priest",
    "className": "Priest",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "Oryx's Sanctuary reskin of Gen 3 Plague Doctor Priest Set: identical Void Leeches heal-detonation kit to Bloodletting Leeches—fun cosmetic swapout or ST forge fodder.",
    "pieces": [
      {
        "name": "Cane of the Void",
        "slot": "Weapon",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Void Leeches",
        "slot": "Ability",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Darkness Overcoat",
        "slot": "Armor",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      },
      {
        "name": "Void Mask",
        "slot": "Ring",
        "sources": [
          "Oryx's Sanctuary (Oryx the Mad God)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 35,
            "text": "+35 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 5,
            "text": "+5 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 45,
            "text": "+45 HP"
          },
          {
            "stat": "DEF",
            "value": 5,
            "text": "+5 DEF"
          },
          {
            "stat": "DEX",
            "value": 6,
            "text": "+6 DEX"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 55,
            "text": "+55 HP"
          },
          {
            "stat": "DEF",
            "value": 6,
            "text": "+6 DEF"
          },
          {
            "stat": "DEX",
            "value": 7,
            "text": "+7 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 135,
        "text": "+135 HP"
      },
      {
        "stat": "DEF",
        "value": 15,
        "text": "+15 DEF"
      },
      {
        "stat": "DEX",
        "value": 18,
        "text": "+18 DEX"
      }
    ],
    "primaryDungeons": [
      "Oryx's Sanctuary"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "spectral-sentry-rogue-set",
    "name": "Spectral Sentry Rogue Set",
    "classId": "rogue",
    "className": "Rogue",
    "weaponType": "Dagger",
    "verdict": "Collectible / Skip",
    "verdictNote": "Lost Halls Gen 2/3 set: Spectre Cloak's Ghostly Replicas are fun for flavor, but Ghastly Drape and Planewalker completely dominate 2026 Rogue progression—skip or forge extras.",
    "pieces": [
      {
        "name": "Phantom Sickle",
        "slot": "Weapon",
        "sources": [
          "Lost Halls (Marble Colossus)"
        ]
      },
      {
        "name": "Spectre Cloak",
        "slot": "Ability",
        "sources": [
          "Lost Halls (Marble Colossus)"
        ]
      },
      {
        "name": "Reaper's Shroud",
        "slot": "Armor",
        "sources": [
          "Lost Halls (Marble Colossus)"
        ]
      },
      {
        "name": "Soul Necklace",
        "slot": "Ring",
        "sources": [
          "Lost Halls (Marble Colossus)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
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
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 70,
            "text": "+70 HP"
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
          },
          {
            "stat": "WIS",
            "value": 6,
            "text": "+6 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "ATT",
        "value": 6,
        "text": "+6 ATT"
      },
      {
        "stat": "SPD",
        "value": 8,
        "text": "+8 SPD"
      },
      {
        "stat": "DEX",
        "value": 14,
        "text": "+14 DEX"
      },
      {
        "stat": "WIS",
        "value": 11,
        "text": "+11 WIS"
      }
    ],
    "primaryDungeons": [
      "Lost Halls"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "incubus-sorcerer-set",
    "name": "Incubus Sorcerer Set",
    "classId": "sorcerer",
    "className": "Sorcerer",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Court Magician Sorcerer Set: Lovesick Scepter matches Lightshow Scepter’s temporary WIS swapout, but the -185 MP 4pc penalty makes full-set play a trap—forge extras.",
    "pieces": [
      {
        "name": "Heartbreaker Wand",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Lovesick Scepter",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Devilish Robes",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Devil Horn Headband",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "DEX",
            "value": 2,
            "text": "+2 DEX"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "DEX",
            "value": 3,
            "text": "+3 DEX"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "MP",
            "value": -185,
            "text": "-185 MP"
          },
          {
            "stat": "WIS",
            "value": 60,
            "text": "+60 WIS"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "MP",
        "value": -185,
        "text": "-185 MP"
      },
      {
        "stat": "DEF",
        "value": 7,
        "text": "+7 DEF"
      },
      {
        "stat": "DEX",
        "value": 5,
        "text": "+5 DEX"
      },
      {
        "stat": "WIS",
        "value": 65,
        "text": "+65 WIS"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "chocolate-bunny-summoner-set",
    "name": "Chocolate Bunny Summoner Set",
    "classId": "summoner",
    "className": "Summoner",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "Easter Hidden Interregnum reskin of Earthen Bulwark Summoner Set: Sweet Desire Wand matches Earthen Ward’s close-range boss burst if dropped, otherwise farm Lair of Draconis.",
    "pieces": [
      {
        "name": "Sweet Desire Wand",
        "slot": "Weapon",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Chocolate Egg Mace",
        "slot": "Ability",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Chocolate Glazed Robe",
        "slot": "Armor",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      },
      {
        "name": "Chocolate Bunny Ears",
        "slot": "Ring",
        "sources": [
          "Hidden Interregnum (the Syndicate)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 6,
            "text": "+6 VIT"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "MP",
            "value": 20,
            "text": "+20 MP"
          },
          {
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 60,
            "text": "+60 HP"
          },
          {
            "stat": "MP",
            "value": 40,
            "text": "+40 MP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 130,
        "text": "+130 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
      },
      {
        "stat": "DEF",
        "value": 4,
        "text": "+4 DEF"
      },
      {
        "stat": "VIT",
        "value": 6,
        "text": "+6 VIT"
      }
    ],
    "primaryDungeons": [
      "Hidden Interregnum"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "ghostly-banshee-summoner-set",
    "name": "Ghostly Banshee Summoner Set",
    "classId": "summoner",
    "className": "Summoner",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Scientific Summoner Set: shares the same clunky delayed-detonation summon as B.O.O.M.—purely a seasonal collectible or ST forge fodder.",
    "pieces": [
      {
        "name": "Tormented Shriek",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Ghastly Mace",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Lacerated Gown",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Unresolved Grudge",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 2,
            "text": "+2 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 8,
            "text": "+8 ATT"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "VIT",
            "value": 3,
            "text": "+3 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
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
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "scientific-summoner-set",
    "name": "Scientific Summoner Set",
    "classId": "summoner",
    "className": "Summoner",
    "weaponType": "Wand",
    "verdict": "Collectible / Skip",
    "verdictNote": "High Tech Terror Gen 1 set: B.O.O.M.'s delayed M.E.R.V. paralyze bomb feels clunky compared to Spider, Sprite, and Incubation Maces—collectible or ST forge fodder in 2026.",
    "pieces": [
      {
        "name": "C.L.A.W.",
        "slot": "Weapon",
        "sources": [
          "High Tech Terror (F.E.R.A.L.)"
        ]
      },
      {
        "name": "B.O.O.M.",
        "slot": "Ability",
        "sources": [
          "High Tech Terror (F.E.R.A.L.)"
        ]
      },
      {
        "name": "A.R.M.O.R.",
        "slot": "Armor",
        "sources": [
          "High Tech Terror (A.E.G.I.S.)"
        ]
      },
      {
        "name": "C.O.N.T.R.O.L.L.E.R.",
        "slot": "Ring",
        "sources": [
          "High Tech Terror (A.E.G.I.S.)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "VIT",
            "value": 2,
            "text": "+2 VIT"
          }
        ]
      },
      {
        "pieces": 3,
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
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 8,
            "text": "+8 ATT"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          },
          {
            "stat": "VIT",
            "value": 3,
            "text": "+3 VIT"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 120,
        "text": "+120 HP"
      },
      {
        "stat": "MP",
        "value": 60,
        "text": "+60 MP"
      },
      {
        "stat": "ATT",
        "value": 15,
        "text": "+15 ATT"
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
    "primaryDungeons": [
      "High Tech Terror"
    ],
    "generation": "Legacy"
  },
  {
    "id": "daeva-trickster-set",
    "name": "Daeva Trickster Set",
    "classId": "trickster",
    "className": "Trickster",
    "weaponType": "Dagger",
    "verdict": "Collectible / Skip",
    "verdictNote": "The Shatters Gen 2 set: Daevite Progenitor's piece-scaled decoy loses hard to Brain of the Golem, Ghostly Prism, and T7 Reveries in real endgame raids—keep as a trophy or forge fodder.",
    "pieces": [
      {
        "name": "Archangel's Judgement",
        "slot": "Weapon",
        "sources": [
          "The Shatters (Tablet of the Monarchy)"
        ]
      },
      {
        "name": "Daevite Progenitor",
        "slot": "Ability",
        "sources": [
          "The Shatters (Tablet of the Monarchy)"
        ]
      },
      {
        "name": "Seraphim's Guard",
        "slot": "Armor",
        "sources": [
          "The Shatters (Tablet of the Monarchy)"
        ]
      },
      {
        "name": "Flames of Genesis",
        "slot": "Ring",
        "sources": [
          "The Shatters (Tablet of the Monarchy)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "value": 5,
            "text": "+5 VIT"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "ATT",
            "value": 2,
            "text": "+2 ATT"
          },
          {
            "stat": "DEF",
            "value": 2,
            "text": "+2 DEF"
          }
        ]
      },
      {
        "pieces": 4,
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
            "stat": "ATT",
            "value": 3,
            "text": "+3 ATT"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 70,
        "text": "+70 HP"
      },
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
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
    "primaryDungeons": [
      "The Shatters"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "lycan-warrior-set",
    "name": "Lycan Warrior Set",
    "classId": "warrior",
    "className": "Warrior",
    "weaponType": "Sword",
    "verdict": "Collectible / Skip",
    "verdictNote": "Halloween reskin of Pirate King Warrior Set: inherits the same harsh -DEX penalties (-10 DEX at 4pc) that cripple Warrior DPS—keep Beastly Mane only for fun, otherwise feed or forge.",
    "pieces": [
      {
        "name": "Savage Claws",
        "slot": "Weapon",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Beastly Mane",
        "slot": "Ability",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Ragetorn Armor",
        "slot": "Armor",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      },
      {
        "name": "Moonstone Ring",
        "slot": "Ring",
        "sources": [
          "Halloween Event (Loot Broom)"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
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
            "stat": "ATT",
            "value": 5,
            "text": "+5 ATT"
          },
          {
            "stat": "DEX",
            "value": -2,
            "text": "-2 DEX"
          }
        ]
      },
      {
        "pieces": 3,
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
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
          },
          {
            "stat": "DEX",
            "value": -3,
            "text": "-3 DEX"
          }
        ]
      },
      {
        "pieces": 4,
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
            "value": 15,
            "text": "+15 ATT"
          },
          {
            "stat": "SPD",
            "value": -8,
            "text": "-8 SPD"
          },
          {
            "stat": "DEX",
            "value": -5,
            "text": "-5 DEX"
          }
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 160,
        "text": "+160 HP"
      },
      {
        "stat": "MP",
        "value": 160,
        "text": "+160 MP"
      },
      {
        "stat": "ATT",
        "value": 30,
        "text": "+30 ATT"
      },
      {
        "stat": "SPD",
        "value": -8,
        "text": "-8 SPD"
      },
      {
        "stat": "DEX",
        "value": -10,
        "text": "-10 DEX"
      }
    ],
    "primaryDungeons": [
      "Halloween Event"
    ],
    "generation": "Reworked / Modern"
  },
  {
    "id": "frozen-golem-wizard-set",
    "name": "Frozen Golem Wizard Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "Oryxmas event reskin of Twilight Archmage Set: Thick Winter Coat matches Twilight Shroud’s +100 MP swapout niche if owned, otherwise skip hunting seasonal chests and farm Shatters.",
    "pieces": [
      {
        "name": "Frozen Golem Staff",
        "slot": "Weapon",
        "sources": [
          "Oryxmas Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Frozen Golem Spell",
        "slot": "Ability",
        "sources": [
          "Oryxmas Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Thick Winter Coat",
        "slot": "Armor",
        "sources": [
          "Oryxmas Event / Mystery ST Chest"
        ]
      },
      {
        "name": "Frozen Golem Core",
        "slot": "Ring",
        "sources": [
          "Oryxmas Event / Mystery ST Chest"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 15,
            "text": "+15 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 15,
            "text": "+15 HP"
          },
          {
            "stat": "MP",
            "value": 25,
            "text": "+25 MP"
          },
          {
            "stat": "DEF",
            "value": 3,
            "text": "+3 DEF"
          },
          {
            "stat": "WIS",
            "value": 5,
            "text": "+5 WIS"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
          },
          {
            "stat": "MP",
            "value": 30,
            "text": "+30 MP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 50,
        "text": "+50 HP"
      },
      {
        "stat": "MP",
        "value": 70,
        "text": "+70 MP"
      },
      {
        "stat": "DEF",
        "value": 10,
        "text": "+10 DEF"
      },
      {
        "stat": "VIT",
        "value": 5,
        "text": "+5 VIT"
      },
      {
        "stat": "WIS",
        "value": 20,
        "text": "+20 WIS"
      }
    ],
    "primaryDungeons": [
      "Oryxmas Event"
    ],
    "generation": "Legacy"
  },
  {
    "id": "undersea-phantom-wizard-set",
    "name": "Undersea Phantom Wizard Set",
    "classId": "wizard",
    "className": "Wizard",
    "weaponType": "Staff",
    "verdict": "Collectible / Skip",
    "verdictNote": "Season 28 event reskin of Slurp Scion Wizard Set: Phosphorescent Rags & Diving Weights match Oceanic Apparel & Imperial Keepsake for Speed Wizard if owned, otherwise farm Ocean Trench.",
    "pieces": [
      {
        "name": "Cursed Harpoon",
        "slot": "Weapon",
        "sources": [
          "Seasonal Event"
        ]
      },
      {
        "name": "Depth Charge",
        "slot": "Ability",
        "sources": [
          "Seasonal Event"
        ]
      },
      {
        "name": "Phosphorescent Rags",
        "slot": "Armor",
        "sources": [
          "Seasonal Event"
        ]
      },
      {
        "name": "Diving Weights",
        "slot": "Ring",
        "sources": [
          "Seasonal Event"
        ]
      }
    ],
    "bonuses": [
      {
        "pieces": 2,
        "stats": [
          {
            "stat": "HP",
            "value": 20,
            "text": "+20 HP"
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
          }
        ]
      },
      {
        "pieces": 3,
        "stats": [
          {
            "stat": "HP",
            "value": 30,
            "text": "+30 HP"
          },
          {
            "stat": "DEF",
            "value": 4,
            "text": "+4 DEF"
          },
          {
            "stat": "SPD",
            "value": 3,
            "text": "+3 SPD"
          }
        ]
      },
      {
        "pieces": 4,
        "stats": [
          {
            "stat": "HP",
            "value": 40,
            "text": "+40 HP"
          },
          {
            "stat": "ATT",
            "value": 10,
            "text": "+10 ATT"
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
        ]
      }
    ],
    "totalBonus": [
      {
        "stat": "HP",
        "value": 90,
        "text": "+90 HP"
      },
      {
        "stat": "ATT",
        "value": 10,
        "text": "+10 ATT"
      },
      {
        "stat": "DEF",
        "value": 12,
        "text": "+12 DEF"
      },
      {
        "stat": "SPD",
        "value": 9,
        "text": "+9 SPD"
      }
    ],
    "primaryDungeons": [
      "Seasonal Event"
    ],
    "generation": "Reworked / Modern"
  }
];
