// Auto-generated from verified Dec 16, 2026 RotMG Exalt live client Forge data
// Source: build_lab_data.json + ITEM_SPRITE_INDEX + 2026 Rarity-Inheritance meta rules

export type ForgeCategory =
  | 'Rarity Inheritance'
  | 'Neo Alien Forge'
  | 'Kogbold Upgrade'
  | 'Exaltation UT'
  | 'Mid-Late UT'
  | 'Early-Game UT';

export interface ForgeMaterials {
  common?: number;
  rare?: number;
  legendary?: number;
  mythical?: number;
}

export interface ForgeRecipe {
  key: string; // normalized lowercase key matching ITEM_SPRITE_INDEX
  name: string;
  slot?: 'Weapon' | 'Ability' | 'Armor' | 'Ring';
  category: ForgeCategory;
  forgefire: number;
  blueprintRequired: boolean;
  blueprintSource?: string;
  materials: ForgeMaterials;
  requiredItems: { name: string; count: number }[];
  dungeonItems: { count: number; label: string }[];
  inheritsRarity: boolean;
  inheritanceNote?: string;
  summary: string;
}

export const ALL_FORGE_RECIPES: ForgeRecipe[] = [
  {
    "key": "amulet of restoration",
    "name": "Amulet of Restoration",
    "slot": "Ring",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Amulet of Dispersion",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Spectral Penitentiary (Vial of Soul Extract)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Haunted Cemetery drop! Never spend a Vial of Soul Extract on a 0-slot base.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Amulet of Dispersion + 1× core item from Spectral Penitentiary (Vial of Soul Extract) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "boundless vessel",
    "name": "Boundless Vessel",
    "slot": "Armor",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Resurrected Warrior's Armor",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Spectral Penitentiary (Vial of Soul Extract)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Haunted Cemetery drop! Never spend a Vial of Soul Extract on a 0-slot base.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Resurrected Warrior's Armor + 1× core item from Spectral Penitentiary (Vial of Soul Extract) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "deliverance",
    "name": "Deliverance",
    "slot": "Weapon",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Soul's Guidance",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Spectral Penitentiary (Vial of Soul Extract)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Haunted Cemetery drop! Never spend a Vial of Soul Extract on a 0-slot base.",
    "summary": "Wand of Deliverance — 500 Forgefire + 1× Soul's Guidance + 1× core item from Spectral Penitentiary (Vial of Soul Extract) (No blueprint required; inherits exact rarity & slots from Soul's Guidance)."
  },
  {
    "key": "fortitude",
    "name": "Fortitude",
    "slot": "Weapon",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Wand of the Bulwark",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Moonlight Village (Concentrated Soul Fire)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Wand of the Bulwark! Farm Snake Pit for a 3–4 slot Legendary/Divine base before spending Concentrated Soul Fire.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Wand of the Bulwark + 1× core item from Moonlight Village (Concentrated Soul Fire) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "mischief",
    "name": "Mischief",
    "slot": "Weapon",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Spirit Dagger",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Moonlight Village (Concentrated Soul Fire)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Spirit Dagger! Farm Davy Jones' Locker for a 3–4 slot Legendary/Divine Spirit Dagger before spending Concentrated Soul Fire.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Spirit Dagger + 1× core item from Moonlight Village (Concentrated Soul Fire) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "pandemic poison",
    "name": "Pandemic Poison",
    "slot": "Ability",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Plague Poison",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Spectral Penitentiary (Vial of Soul Extract)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Haunted Cemetery drop! Never spend a Vial of Soul Extract on a 0-slot base.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Plague Poison + 1× core item from Spectral Penitentiary (Vial of Soul Extract) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "vigor",
    "name": "Vigor",
    "slot": "Weapon",
    "category": "Rarity Inheritance",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Spirit Staff",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Moonlight Village (Concentrated Soul Fire)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Preserves EXACT rarity, 3–4 slots & shininess of the base Spirit Staff! Use the Magic Woods Fairy Ring forge trick for a guaranteed 4-slot Divine Spirit Staff → Divine Vigor.",
    "summary": "Rarity-inheritance upgrade — 500 Forgefire + 1× Spirit Staff + 1× core item from Moonlight Village (Concentrated Soul Fire) (No blueprint required; preserves exact base rarity, slots & shininess)."
  },
  {
    "key": "entropy reactor",
    "name": "Entropy Reactor",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Loaded Core",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "Base Alien reactor — 900 Forgefire + 1× Loaded Core + 1× Neo Essence (No blueprint required; required alongside Neo Entropy Reactor to forge Neo Reality Reactor)."
  },
  {
    "key": "loaded core",
    "name": "Loaded Core",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Alien Core: Power",
        "count": 1
      },
      {
        "name": "Alien Core: Dark Matter",
        "count": 1
      },
      {
        "name": "Alien Core: Corrosion",
        "count": 1
      },
      {
        "name": "Alien Core: Warp",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "Budget Alien ring checkpoint — 700 Forgefire + 1× Alien Core: Power + 1× Alien Core: Dark Matter + 1× Alien Core: Corrosion + 1× Alien Core: Warp (No blueprint required; feeds into Entropy Reactor → Neo Reality Reactor)."
  },
  {
    "key": "neo acidic slasher",
    "name": "Neo Acidic Slasher",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Acidic Slasher",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Acidic Slasher + 1× Neo Essence + 1× Forax Essence (No blueprint required)."
  },
  {
    "key": "neo alien core: corrosion",
    "name": "Neo Alien Core: Corrosion",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Alien Core: Corrosion",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Core with 1× Neo Essence + 2× Wormhole Essence (ingredient for Neo Loaded Core → Neo Entropy Reactor → Neo Reality Reactor).",
    "summary": "500 Forgefire + 1× Alien Core: Corrosion + 1× Neo Essence + 2× Forax Essence (No blueprint required)."
  },
  {
    "key": "neo alien core: dark matter",
    "name": "Neo Alien Core: Dark Matter",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Alien Core: Dark Matter",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Core with 1× Neo Essence + 2× Wormhole Essence (ingredient for Neo Loaded Core → Neo Entropy Reactor → Neo Reality Reactor).",
    "summary": "500 Forgefire + 1× Alien Core: Dark Matter + 1× Neo Essence + 2× Untaris Essence (No blueprint required)."
  },
  {
    "key": "neo alien core: power",
    "name": "Neo Alien Core: Power",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Alien Core: Power",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Core with 1× Neo Essence + 2× Wormhole Essence (ingredient for Neo Loaded Core → Neo Entropy Reactor → Neo Reality Reactor).",
    "summary": "500 Forgefire + 1× Alien Core: Power + 1× Neo Essence + 2× Malogia Essence (No blueprint required)."
  },
  {
    "key": "neo alien core: warp",
    "name": "Neo Alien Core: Warp",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Alien Core: Warp",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Core with 1× Neo Essence + 2× Wormhole Essence (ingredient for Neo Loaded Core → Neo Entropy Reactor → Neo Reality Reactor).",
    "summary": "500 Forgefire + 1× Alien Core: Warp + 1× Neo Essence + 2× Katalund Essence (No blueprint required)."
  },
  {
    "key": "neo blazon bow",
    "name": "Neo Blazon Bow",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Blazon Bow",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Blazon Bow + 1× Neo Essence + 1× Katalund Essence (No blueprint required)."
  },
  {
    "key": "neo comet of calamity",
    "name": "Neo Comet of Calamity",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Comet of Calamity",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Comet of Calamity + 1× Neo Essence + 1× Malogia Essence (No blueprint required)."
  },
  {
    "key": "neo corrosion cutter",
    "name": "Neo Corrosion Cutter",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Corrosion Cutter",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Corrosion Cutter + 1× Neo Essence + 1× Forax Essence (No blueprint required)."
  },
  {
    "key": "neo dueling daggers",
    "name": "Neo Dueling Daggers",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Dueling Daggers",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Dueling Daggers + 1× Neo Essence + 1× Untaris Essence (No blueprint required)."
  },
  {
    "key": "neo entropy reactor",
    "name": "Neo Entropy Reactor",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Neo Loaded Core",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades Neo Loaded Core + 2× Neo Essence — guarantees a minimum of 2 forge slots (Rare+ floor) and scales with input rarity.",
    "summary": "Neo Alien mid-endgame ring (min 2 slots) — 900 Forgefire + 1× Neo Loaded Core + 2× Neo Essence (No blueprint required; combines with Entropy Reactor for Neo Reality Reactor)."
  },
  {
    "key": "neo fire blade",
    "name": "Neo Fire Blade",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Fire Blade",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Fire Blade + 1× Neo Essence + 1× Malogia Essence (No blueprint required)."
  },
  {
    "key": "neo fitted protective matrix",
    "name": "Neo Fitted Protective Matrix",
    "slot": "Armor",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Fitted Protective Matrix",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Protective Matrix + 2× Neo Essence — preserves/inherits base rarity & slots and unlocks Awakened Matrix Enhancements (Katalonian, Foraxian, Malogian, Untarian).",
    "summary": "500 Forgefire + 1× Fitted Protective Matrix + 2× Neo Essence (No blueprint required)."
  },
  {
    "key": "neo foramite staff",
    "name": "Neo Foramite Staff",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Foramite Staff",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Foramite Staff + 1× Neo Essence + 1× Forax Essence (No blueprint required)."
  },
  {
    "key": "neo gaseous glaive",
    "name": "Neo Gaseous Glaive",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Gaseous Glaive",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Gaseous Glaive + 1× Neo Essence + 1× Katalund Essence (No blueprint required)."
  },
  {
    "key": "neo heavy protective matrix",
    "name": "Neo Heavy Protective Matrix",
    "slot": "Armor",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Heavy Protective Matrix",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Protective Matrix + 2× Neo Essence — preserves/inherits base rarity & slots and unlocks Awakened Matrix Enhancements (Katalonian, Foraxian, Malogian, Untarian).",
    "summary": "500 Forgefire + 1× Heavy Protective Matrix + 2× Neo Essence (No blueprint required)."
  },
  {
    "key": "neo laser rifle",
    "name": "Neo Laser Rifle",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Laser Rifle",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades Commander Calbrik's Laser Rifle using all 5 Alien Essences — preserves base rarity/slots (farm a 3–4 slot base Laser Rifle before upgrading!).",
    "summary": "1200 Forgefire + 1× Laser Rifle + 1× Neo Essence + 1× Malogia Essence + 1× Untaris Essence + 1× Forax Essence + 1× Katalund Essence (No blueprint required)."
  },
  {
    "key": "neo loaded core",
    "name": "Neo Loaded Core",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Neo Alien Core: Power",
        "count": 1
      },
      {
        "name": "Neo Alien Core: Dark Matter",
        "count": 1
      },
      {
        "name": "Neo Alien Core: Corrosion",
        "count": 1
      },
      {
        "name": "Neo Alien Core: Warp",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "Neo Alien core ring — 700 Forgefire + 1× Neo Alien Core: Power + 1× Neo Alien Core: Dark Matter + 1× Neo Alien Core: Corrosion + 1× Neo Alien Core: Warp (No blueprint required; feeds into Neo Entropy Reactor → Neo Reality Reactor)."
  },
  {
    "key": "neo magic protective matrix",
    "name": "Neo Magic Protective Matrix",
    "slot": "Armor",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Magic Protective Matrix",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 2
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien Protective Matrix + 2× Neo Essence — preserves/inherits base rarity & slots and unlocks Awakened Matrix Enhancements (Katalonian, Foraxian, Malogian, Untarian).",
    "summary": "500 Forgefire + 1× Magic Protective Matrix + 2× Neo Essence (No blueprint required)."
  },
  {
    "key": "neo moonbeam blade",
    "name": "Neo Moonbeam Blade",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Moonbeam Blade",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Moonbeam Blade + 1× Neo Essence + 1× Untaris Essence (No blueprint required)."
  },
  {
    "key": "neo reality reactor",
    "name": "Neo Reality Reactor",
    "slot": "Ring",
    "category": "Neo Alien Forge",
    "forgefire": 1600,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Neo Entropy Reactor",
        "count": 1
      },
      {
        "name": "Entropy Reactor",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 1
      },
      {
        "name": "Forax Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Endgame Alien pinnacle forge (1600 Forgefire + Neo Entropy Reactor + Entropy Reactor + all 5 Essences) — guarantees ≥3 forge slots (Legendary/Divine floor)!",
    "summary": "Endgame Alien BiS ring (guarantees ≥3 slots!) — 1600 Forgefire + 1× Neo Entropy Reactor + 1× Entropy Reactor + 1× Neo Essence + 1× Malogia Essence + 1× Untaris Essence + 1× Forax Essence + 1× Katalund Essence (No blueprint required)."
  },
  {
    "key": "neo snowblind wand",
    "name": "Neo Snowblind Wand",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Snowblind Wand",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Untaris Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Snowblind Wand + 1× Neo Essence + 1× Untaris Essence (No blueprint required)."
  },
  {
    "key": "neo sun's judgement",
    "name": "Neo Sun's Judgement",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Sun's Judgement",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Malogia Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Sun's Judgement + 1× Neo Essence + 1× Malogia Essence (No blueprint required)."
  },
  {
    "key": "neo warlord wand",
    "name": "Neo Warlord Wand",
    "slot": "Weapon",
    "category": "Neo Alien Forge",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Warlord Wand",
        "count": 1
      },
      {
        "name": "Neo Essence",
        "count": 1
      },
      {
        "name": "Katalund Essence",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrades base Alien weapon using Neo + Wormhole Essence — preserves base rarity/slots (farm a 3–4 slot base drop before upgrading!).",
    "summary": "500 Forgefire + 1× Warlord Wand + 1× Neo Essence + 1× Katalund Essence (No blueprint required)."
  },
  {
    "key": "atavistic soul sabre",
    "name": "Atavistic Soul Sabre",
    "slot": "Weapon",
    "category": "Kogbold Upgrade",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Ancient Stone Sword",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Kogbold Steamworks (Kogbold Enhancement Core)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrade recipe using 1× Kogbold Enhancement Core + base weapon (preserves/raises minimum slot floor — upgrade a high-slot base drop!).",
    "summary": "Kogbold Core weapon upgrade — 500 Forgefire + 1× Ancient Stone Sword + 1× core item from Kogbold Steamworks (Kogbold Enhancement Core) (No blueprint required; preserves/raises minimum slot floor)."
  },
  {
    "key": "clockwork repeater",
    "name": "Clockwork Repeater",
    "slot": "Weapon",
    "category": "Kogbold Upgrade",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Doom Bow",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Kogbold Steamworks (Kogbold Enhancement Core)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrade recipe using 1× Kogbold Enhancement Core + base weapon (preserves/raises minimum slot floor — upgrade a high-slot base drop!).",
    "summary": "Kogbold Core weapon upgrade — 500 Forgefire + 1× Doom Bow + 1× core item from Kogbold Steamworks (Kogbold Enhancement Core) (No blueprint required; preserves/raises minimum slot floor)."
  },
  {
    "key": "mechanical kogbold limb",
    "name": "Mechanical Kogbold Limb",
    "slot": "Weapon",
    "category": "Kogbold Upgrade",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Tezcacoatl's Tail",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Kogbold Steamworks (Kogbold Enhancement Core)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Upgraded Tezcacoatl's Tail — upgrade recipe using 1× Kogbold Enhancement Core + Tezcacoatl's Tail (preserves/raises minimum slot floor; upgrade a high-slot base drop!).",
    "summary": "Upgraded Tezcacoatl's Tail — 500 Forgefire + 1× Tezcacoatl's Tail + 1× core item from Kogbold Steamworks (Kogbold Enhancement Core) (No blueprint required; preserves/raises minimum slot floor)."
  },
  {
    "key": "socket blade",
    "name": "Socket Blade",
    "slot": "Weapon",
    "category": "Kogbold Upgrade",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Void Blade",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "core item from Kogbold Steamworks (Kogbold Enhancement Core)"
      }
    ],
    "inheritsRarity": true,
    "inheritanceNote": "Upgrade recipe using 1× Kogbold Enhancement Core + base weapon (preserves/raises minimum slot floor — upgrade a high-slot base drop!).",
    "summary": "Kogbold Core weapon upgrade — 500 Forgefire + 1× Void Blade + 1× core item from Kogbold Steamworks (Kogbold Enhancement Core) (No blueprint required; preserves/raises minimum slot floor)."
  },
  {
    "key": "accursed memory",
    "name": "Accursed Memory",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Spellbound Soulthief Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Spellbound Soulthief Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "adventurer's scarf",
    "name": "Adventurer's Scarf",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Starter Biomes (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "armor of nil",
    "name": "Armor of Nil",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Void (Void Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "avarice",
    "name": "Avarice",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Treasurer Gemsbok)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "battalion banner",
    "name": "Battalion Banner",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chief Beisa)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "beehemoth quiver",
    "name": "Beehemoth Quiver",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Nest",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Nest"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Nest (Blueprint required)."
  },
  {
    "key": "blade of fates",
    "name": "Blade of Fates",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Spellbound Soulthief Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST weapon"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Spellbound Soulthief Set Token + 1× ST item + 1× ST weapon (No blueprint required)."
  },
  {
    "key": "blast proof robes",
    "name": "Blast Proof Robes",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "mythical": 60
    },
    "requiredItems": [
      {
        "name": "Kogbold Pyrotechnician Wizard Set Token",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST armor"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 60 Mythical ore + 1× Kogbold Pyrotechnician Wizard Set Token + 1× ST item + 1× ST armor (No blueprint required)."
  },
  {
    "key": "bloodbath blade",
    "name": "Bloodbath Blade",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Sanguine Forest (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "bloodletting leeches",
    "name": "Bloodletting Leeches",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Plague Doctor Priest Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 120 Mythical ore + 2× Plague Doctor Priest Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "bloodshed ring",
    "name": "Bloodshed Ring",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cultist Hideout (Malus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "bow of the void",
    "name": "Bow of the Void",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Void (Void Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "brain cube",
    "name": "Brain Cube",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Factory Control Core)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "breastplate of new life",
    "name": "Breastplate of New Life",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Lost Halls (Marble Colossus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "cackling straitjacket",
    "name": "Cackling Straitjacket",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Doctor Lobotomik / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "cave dweller trap",
    "name": "Cave Dweller Trap",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Fungal Cavern (Crystal Worm Mother)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "celestial recurve",
    "name": "Celestial Recurve",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Sprite Forest (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "centaur's shielding",
    "name": "Centaur's Shielding",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chief Beisa)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "chain dagger",
    "name": "Chain Dagger",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Factory Control Core)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "chaotic scripture",
    "name": "Chaotic Scripture",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Archbishop Leucoryx)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "cloak of bloody surprises",
    "name": "Cloak of Bloody Surprises",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Bloodroot Heart / Lost Sentry / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "cloak of refraction",
    "name": "Cloak of Refraction",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern (Crystal Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "cold front",
    "name": "Cold Front",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cold Soul (Risen Hell — Realm White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "collector's monocle",
    "name": "Collector's Monocle",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Treasurer Gemsbok)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "command cornea",
    "name": "Command Cornea",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Overseer Oculon / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "crystal shield",
    "name": "Crystal Shield",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Fungal Cavern (Crystal Worm Mother)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "crystalline sigil",
    "name": "Crystalline Sigil",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern (Crystal Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "crystallised fang's venom",
    "name": "Crystallised Fang's Venom",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Adult Baneserpent / Sentient Monolith / Crystal Worm Father (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "crystallised mist",
    "name": "Crystallised Mist",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern (Crystal Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "crystallised worm spellblade",
    "name": "Crystallized Worm Spellblade",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Fungal Cavern (Crystal Worm Mother)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "damnation",
    "name": "Damnation",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "diplomatic robe",
    "name": "Diplomatic Robe",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chancellor Dammah)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "dirk of cronus",
    "name": "Dirk of Cronus",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cube God (Sprite Forest) / The Keyper (Abandoned City) / Perfected Cube God (Trials of Cronus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "divinity",
    "name": "Divinity",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Oryx the Mad God 3)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "doom's emblem",
    "name": "Doom's Emblem",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Risen Hell (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "dusky catalyst",
    "name": "Dusky Catalyst",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (Twilight Archmage)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "elegant parasol",
    "name": "Elegant Parasol",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "enforcer",
    "name": "Enforcer",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chief Beisa)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "esben's wedding ring",
    "name": "Esben's Wedding Ring",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Ice Citadel (Esben the Neurotic)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ice Citadel (Ice Cave)"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Ice Citadel (Ice Cave) (Blueprint required)."
  },
  {
    "key": "ethereal happi",
    "name": "Ethereal Happi",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "evolutionary records",
    "name": "Evolutionary Records",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Carboniferous (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "exalted god's horn",
    "name": "Exalted God's Horn",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Oryx the Mad God 3)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "experimental cannon",
    "name": "Experimental Cannon",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Kogbold Inventor Archer Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST weapon"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 120 Mythical ore + 2× Kogbold Inventor Archer Set Token + 1× ST item + 1× ST weapon (No blueprint required)."
  },
  {
    "key": "flowering kimono",
    "name": "Flowering Kimono",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "fractal blades",
    "name": "Fractal Blades",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern (Crystal Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "fungal breastplate",
    "name": "Fungal Breastplate",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (No blueprint required)."
  },
  {
    "key": "fury flail",
    "name": "Fury Flail",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Mad Minotaur Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST weapon"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Mad Minotaur Set Token + 1× ST item + 1× ST weapon (No blueprint required)."
  },
  {
    "key": "gambler's fate",
    "name": "Gambler's Fate",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Treasurer Gemsbok)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "genesis spell",
    "name": "Genesis Spell",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chancellor Dammah)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "gladiator guard",
    "name": "Gladiator Guard",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Oryx the Mad God 3)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "headless ted",
    "name": "Headless Ted",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "mythical": 30
    },
    "requiredItems": [
      {
        "name": "Killbilly Warrior Set Token",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ring"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 30 Mythical ore + 1× Killbilly Warrior Set Token + 1× ST item + 1× ST ring (No blueprint required)."
  },
  {
    "key": "helm of the juggernaut",
    "name": "Helm of the Juggernaut",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crab Sovereign / Grand Sphinx / Sigma Werewolf (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "hivemaster helm",
    "name": "Hivemaster Helm",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Nest (Killer Bee Queen / The Beekeeper)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Nest"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Nest (Blueprint required)."
  },
  {
    "key": "hivemind mace",
    "name": "Hivemind Mace",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Nest (Killer Bee Queen / The Beekeeper)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Nest"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Nest (Blueprint required)."
  },
  {
    "key": "iceborn arsenal",
    "name": "Iceborn Arsenal",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Frost Advisor Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST weapon"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Frost Advisor Set Token + 1× ST item + 1× ST weapon (No blueprint required)."
  },
  {
    "key": "incubation mace",
    "name": "Incubation Mace",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Relentless Springs",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore (Blueprint required)."
  },
  {
    "key": "irradiance sheath",
    "name": "Irradiance Sheath",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "kageboshi",
    "name": "Kageboshi",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Garnet Statue / Skull Knight / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "kagenohikari",
    "name": "Kagenohikari",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Kitsune Umi)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "kogbold cower shield",
    "name": "Kogbold Cower Shield",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Factory Control Core)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "kogbold multitool",
    "name": "Kogbold Multitool",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Aerial Warship (Runic Tundra) / Kogbold Expedition Engine (Runic Tundra) / Factory Control Core (Kogbold Steamworks)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "laser pointer",
    "name": "Laser Pointer",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Factory Control Core)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "lumiaire",
    "name": "Lumiaire",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Archbishop Leucoryx)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "makakoyumi",
    "name": "Makakoyumi",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Kitsune Umi)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "makeshift blowpipe",
    "name": "Makeshift Blowpipe",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Alchemist Assassin Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 120 Mythical ore + 2× Alchemist Assassin Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "mantle of the monarchy",
    "name": "Mantle of the Monarchy",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "marble seal",
    "name": "Marble Seal",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Lost Halls (Marble Colossus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "motivational megaphone",
    "name": "Motivational Megaphone",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Griefkeeper Zole / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "noble mandolin",
    "name": "Noble Mandolin",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Forgotten King)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "ocular entrapment",
    "name": "Ocular Entrapment",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Overseer Oculon / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "omnipotence ring",
    "name": "Omnipotence Ring",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Void (Void Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "orb of conflict",
    "name": "Orb of Conflict",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Skull Shrine / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "oryx's escutcheon",
    "name": "Oryx's Escutcheon",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Oryx the Mad God 3)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "overalls of endurance",
    "name": "Overalls of Endurance",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "mythical": 60
    },
    "requiredItems": [
      {
        "name": "Killbilly Warrior Set Token",
        "count": 1
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST armor"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 60 Mythical ore + 1× Killbilly Warrior Set Token + 1× ST item + 1× ST armor (No blueprint required)."
  },
  {
    "key": "overclocking amulet",
    "name": "Overclocking Amulet",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "overwhelming axehead",
    "name": "Overwhelming Axehead",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Griefkeeper Zole / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "peacekeeper",
    "name": "Peacekeeper",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Forgotten King)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "polarity poison",
    "name": "Polarity Poison",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (Twilight Archmage)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "primal arcana",
    "name": "Primal Arcana",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (Twilight Archmage)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "queen's stinger",
    "name": "Queen's Stinger",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Nest (Killer Bee Queen)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Nest"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Nest (Blueprint required)."
  },
  {
    "key": "quiver of shadows",
    "name": "Quiver of Shadows",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Void (Void Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "quiver of thunder",
    "name": "Quiver of Thunder",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (No blueprint required)."
  },
  {
    "key": "rain maker",
    "name": "Rain Maker",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "ray katana",
    "name": "Ray Katana",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Rock Dragon / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "ritual robe",
    "name": "Ritual Robe",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cultist Hideout (Malus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "royal guard's cuirass",
    "name": "Royal Guard's Cuirass",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "runes of knowledge",
    "name": "Runes of Knowledge",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Runic Tundra (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "sage's wakibiki",
    "name": "Sage's Wakibiki",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "scepter of rust",
    "name": "Scepter of Rust",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Factory Control Core)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "seal of blasphemous prayer",
    "name": "Seal of Blasphemous Prayer",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Pentaract / The Lich King / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "sentinel's sidearm",
    "name": "Sentinel's Sidearm",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Bridge Sentinel)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "sentry turret",
    "name": "Sentry Turret",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Kogbold Inventor Archer Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 120 Mythical ore + 2× Kogbold Inventor Archer Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "shield of ogmur",
    "name": "Shield of Ogmur",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Lord of the Lost Lands / Bilgewater's Galleon / The Keyper (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "sinister syringes",
    "name": "Sinister Syringes",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Doctor Lobotomik / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "skull of corrupted souls",
    "name": "Skull of Corrupted Souls",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cultist Hideout (Malus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "skull of restless souls",
    "name": "Skull of Restless Souls",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Dead Church (Biome White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "skullish remains of esben",
    "name": "Skullish Remains of Esben",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Ice Citadel (Esben the Neurotic)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ice Citadel (Ice Cave)"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Ice Citadel (Ice Cave) (Blueprint required)."
  },
  {
    "key": "sourcestone",
    "name": "Sourcestone",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Void (Void Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "sporous spray spell",
    "name": "Sporous Spray Spell",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Fungal Cavern (Crystal Worm Mother)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "staff of unholy sacrifice",
    "name": "Staff of Unholy Sacrifice",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Cultist Hideout (Malus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "star of enlightenment",
    "name": "Star of Enlightenment",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Crystal Cavern (Crystal Entity)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (Blueprint required)."
  },
  {
    "key": "steam pipe",
    "name": "Steam Pipe",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Kogbold Steamworks (Kogbold Flying Machine)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Kogbold Steamworks"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Kogbold Steamworks (Blueprint required)."
  },
  {
    "key": "sublimation sidearm",
    "name": "Sublimation Sidearm",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Frost Advisor Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Frost Advisor Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "superior",
    "name": "Superior",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Chancellor Dammah)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "swarmlord's sigil",
    "name": "Swarmlord's Sigil",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Nest (Killer Bee Queen)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Nest"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Nest (Blueprint required)."
  },
  {
    "key": "sword of the colossus",
    "name": "Sword of the Colossus",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Lost Halls (Marble Colossus)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lost Halls or Cultist Hideout or The Void"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Lost Halls or Cultist Hideout or The Void (Blueprint required)."
  },
  {
    "key": "symbol of the lost",
    "name": "Symbol of the Lost",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 1200,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Frost Harbinger Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST ability"
      }
    ],
    "inheritsRarity": false,
    "summary": "1200 Forgefire + 120 Mythical ore + 2× Frost Harbinger Set Token + 1× ST item + 1× ST ability (No blueprint required)."
  },
  {
    "key": "tablet of the king's avatar",
    "name": "Tablet of the King's Avatar",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Avatar of the Forgotten King / Flying Behemoth / Behemoth's Egg (Realm Event White)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (Blueprint required)."
  },
  {
    "key": "taiko drums",
    "name": "Taiko Drums",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Sage Genji / Drummer Kaguya / Dancer Miko)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "tezutsu hanabi",
    "name": "Tezutsu Hanabi",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Moonlight Village (Kitsune Umi)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Moonlight Village"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Moonlight Village (Blueprint required)."
  },
  {
    "key": "the forgotten crown",
    "name": "The Forgotten Crown",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Forgotten King)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "the twilight gemstone",
    "name": "The Twilight Gemstone",
    "slot": "Ring",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (Twilight Archmage)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "tome of the mushroom tribes",
    "name": "Tome of the Mushroom Tribes",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Fungal Cavern or Crystal Cavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Fungal Cavern or Crystal Cavern (No blueprint required)."
  },
  {
    "key": "tools of the tarnished",
    "name": "Tools of the Tarnished",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Groundskeeper Gretch / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "toxic toad",
    "name": "Toxic Toad",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "mythical": 120
    },
    "requiredItems": [
      {
        "name": "Alchemist Assassin Set Token",
        "count": 2
      }
    ],
    "dungeonItems": [
      {
        "count": 1,
        "label": "ST item"
      },
      {
        "count": 1,
        "label": "ST weapon"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 120 Mythical ore + 2× Alchemist Assassin Set Token + 1× ST item + 1× ST weapon (No blueprint required)."
  },
  {
    "key": "trap of the vile spirit",
    "name": "Trap of the Vile Spirit",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": false,
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "realm white"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× realm white (No blueprint required)."
  },
  {
    "key": "turncoat cape",
    "name": "Turncoat Cape",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Treasurer Gemsbok)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "valor",
    "name": "Valor",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Bridge Sentinel)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "vanguard's visage",
    "name": "Vanguard's Visage",
    "slot": "Ability",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Bridge Sentinel)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "vest of abandoned shadows",
    "name": "Vest of Abandoned Shadows",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "vesture of duality",
    "name": "Vesture of Duality",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Sanctuary (Archbishop Leucoryx)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Sanctuary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Oryx's Sanctuary (Blueprint required)."
  },
  {
    "key": "warmonger",
    "name": "Warmonger",
    "slot": "Weapon",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "The Shatters (The Forgotten King)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Shatters"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from The Shatters (Blueprint required)."
  },
  {
    "key": "wretched rags",
    "name": "Wretched Rags",
    "slot": "Armor",
    "category": "Exaltation UT",
    "forgefire": 900,
    "blueprintRequired": true,
    "blueprintSource": "Spectral Penitentiary (Groundskeeper Gretch / Soulwarden Murcian)",
    "materials": {
      "rare": 160,
      "legendary": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Spectral Penitentiary"
      }
    ],
    "inheritsRarity": false,
    "summary": "900 Forgefire + 160 Rare / 60 Legendary ore + 2× item from Spectral Penitentiary (Blueprint required)."
  },
  {
    "key": "adamantine helm",
    "name": "Adamantine Helm",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Abyss of Demons (Archdemon Malphas)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 3,
        "label": "item from Abyss of Demons"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 3× item from Abyss of Demons (Blueprint required)."
  },
  {
    "key": "aegis armor",
    "name": "Aegis Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "amaterasu",
    "name": "Amaterasu",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "ancient stone sword",
    "name": "Ancient Stone Sword",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Castle (Stone Guardian)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Castle"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Oryx's Castle (Blueprint required)."
  },
  {
    "key": "berserker's breastplate",
    "name": "Berserker's Breastplate",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Abyss of Demons (Archdemon Malphas)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Abyss of Demons"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Abyss of Demons (Blueprint required)."
  },
  {
    "key": "blacklight artifice",
    "name": "Blacklight Artifice",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "blade of the assailant",
    "name": "Blade of the Assailant",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "bone dagger",
    "name": "Bone Dagger",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Manor of the Immortals"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Manor of the Immortals (No blueprint required)."
  },
  {
    "key": "bottled medusozoan",
    "name": "Bottled Medusozoan",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Cnidarian Reef (Royal Cnidarian)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cnidarian Reef"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Cnidarian Reef (Blueprint required)."
  },
  {
    "key": "bounty hunter's dagger",
    "name": "Bounty Hunter's Dagger",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "brutal buckler",
    "name": "Brutal Buckler",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "bubblegum bucket",
    "name": "Bubblegum Bucket",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Candyland Hunting Grounds",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Candyland Hunting Grounds"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Candyland Hunting Grounds (Blueprint required)."
  },
  {
    "key": "candy-coated armor",
    "name": "Candy-Coated Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Candyland Hunting Grounds",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Candyland Hunting Grounds"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Candyland Hunting Grounds (Blueprint required)."
  },
  {
    "key": "chief's war horn",
    "name": "Chief's War Horn",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "cloak of cubic enigma",
    "name": "Cloak of Cubic Enigma",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "The Third Dimension (Shadow Cube Blaster / Tesseract Goddess / Masquarerader) or Trials of Cronus (Perfected Cube God)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Third Dimension"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from The Third Dimension (Blueprint required)."
  },
  {
    "key": "cloak of the darkened sun",
    "name": "Cloak of the Darkened Sun",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "cnidaria rod",
    "name": "Cnidaria Rod",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Cnidarian Reef (Royal Cnidarian)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cnidarian Reef"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Cnidarian Reef (Blueprint required)."
  },
  {
    "key": "conducting wand",
    "name": "Conducting Wand",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Mad Lab (Horrific Creation)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mad Lab"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Mad Lab (Blueprint required)."
  },
  {
    "key": "coral silk armor",
    "name": "Coral Silk Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 160,
      "rare": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ocean Trench"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 160 Common / 80 Rare ore + 2× item from Ocean Trench (No blueprint required)."
  },
  {
    "key": "coral venom trap",
    "name": "Coral Venom Trap",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Ocean Trench (Thessal the Mermaid Goddess / Coral Gift)",
    "materials": {
      "common": 160,
      "rare": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ocean Trench"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 80 Rare ore + 2× item from Ocean Trench (Blueprint required)."
  },
  {
    "key": "corruption cutter",
    "name": "Corruption Cutter",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Cursed Library (Corruption Phantom)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cursed Library"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Cursed Library (Blueprint required)."
  },
  {
    "key": "crystal mace",
    "name": "Crystal Mace",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mysterious Crystal (Crystal Prisoner)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Realm setpieces"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Realm setpieces (Blueprint required)."
  },
  {
    "key": "crystal sword",
    "name": "Crystal Sword",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mysterious Crystal (Crystal Prisoner)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Realm setpieces"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Realm setpieces (Blueprint required)."
  },
  {
    "key": "cursed spire spell",
    "name": "Cursed Spire Spell",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "demon blade",
    "name": "Demon Blade",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Abyss of Demons (Archdemon Malphas / Abyss Idol)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Abyss of Demons"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Abyss of Demons (Blueprint required)."
  },
  {
    "key": "demon lord's skull",
    "name": "Demon Lord's Skull",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "doku no ken",
    "name": "Doku No Ken",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "The Crawling Depths",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Crawling Depths"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from The Crawling Depths (Blueprint required)."
  },
  {
    "key": "doom bow",
    "name": "Doom Bow",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Undead Lair (Septavius the Ghost God / Lair Spectral Skeleton)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Undead Lair"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Undead Lair (Blueprint required)."
  },
  {
    "key": "draconic insignia",
    "name": "Draconic Insignia",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Draconis (Ivory Wyvern)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Draconis"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Draconis (Blueprint required)."
  },
  {
    "key": "elder heartwood staff",
    "name": "Elder Heartwood Staff",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Woodland Labyrinth (Murderous Megamoth / Swarm Tree)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Woodland Labyrinth"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Woodland Labyrinth (Blueprint required)."
  },
  {
    "key": "fire dragon battle armor",
    "name": "Fire Dragon Battle Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Draconis (Pyyr the Crimson Dragon)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Draconis"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Draconis (Blueprint required)."
  },
  {
    "key": "fractured hannya",
    "name": "Fractured Hannya",
    "slot": "Ring",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Hidden Interregnum",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore (Blueprint required)."
  },
  {
    "key": "ghostly prism",
    "name": "Ghostly Prism",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Davy Jones' Locker (Davy Jones / Sunken Treasure)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Davy Jones' Locker"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Davy Jones' Locker (Blueprint required)."
  },
  {
    "key": "harlequin armor",
    "name": "Harlequin Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Puppet Master's Theatre (The Puppet Master / Oryx Puppet)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Puppet Master's Theatre"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Puppet Master's Theatre (Blueprint required)."
  },
  {
    "key": "hawkmaster sigil",
    "name": "Hawkmaster Sigil",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "helm of exalted might",
    "name": "Helm of Exalted Might",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "henchman's claymore",
    "name": "Henchman's Claymore",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "jade storm",
    "name": "Jade Storm",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mountain Temple (Daichi the Fallen / Old Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mountain Temple"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Mountain Temple (Blueprint required)."
  },
  {
    "key": "judge's robe",
    "name": "Judge's Robe",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "kaiken",
    "name": "Kaiken",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mountain Temple (Daichi the Fallen / Old Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mountain Temple"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Mountain Temple (Blueprint required)."
  },
  {
    "key": "labyrinth dweller's sheath",
    "name": "Labyrinth Dweller's Sheath",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Woodland Labyrinth (Swarm Tree)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Woodland Labyrinth"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Woodland Labyrinth (Blueprint required)."
  },
  {
    "key": "leaf bow",
    "name": "Leaf Bow",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Woodland Labyrinth (Murderous Megamoth / Swarm Tree)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Woodland Labyrinth"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Woodland Labyrinth (Blueprint required)."
  },
  {
    "key": "leaf dragon hide armor",
    "name": "Leaf Dragon Hide Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Draconis (Limoz the Viridian Dragon)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Draconis"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Draconis (Blueprint required)."
  },
  {
    "key": "mace of the celestial forest",
    "name": "Mace of the Celestial Forest",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Sprite World (Limon the Sprite Goddess)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Sprite World"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Sprite World (Blueprint required)."
  },
  {
    "key": "mace of the depths",
    "name": "Mace of the Depths",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "The Crawling Depths",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Crawling Depths"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from The Crawling Depths (Blueprint required)."
  },
  {
    "key": "mad javelin",
    "name": "Mad Javelin",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "maw of malignance",
    "name": "Maw of Malignance",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Parasite Chambers (Nightmare Colony / Infested Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Parasite Chambers"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Parasite Chambers (Blueprint required)."
  },
  {
    "key": "mechanical mace",
    "name": "Mechanical Mace",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "midnight star",
    "name": "Midnight Star",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Draconis (Ivory Wyvern)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Draconis"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Draconis (Blueprint required)."
  },
  {
    "key": "mighty stein",
    "name": "Mighty Stein",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Beer God (Runic Tundra — Realm White)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Tavern"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from The Tavern (Blueprint required)."
  },
  {
    "key": "murky toxin",
    "name": "Murky Toxin",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Toxic Sewers (Gulpord the Slime God / Golden Rat)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Toxic Sewers"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Toxic Sewers (Blueprint required)."
  },
  {
    "key": "necronomicon",
    "name": "Necronomicon",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cursed Library"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Cursed Library (No blueprint required)."
  },
  {
    "key": "oppressor's staff",
    "name": "Oppressor's Staff",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "orb of aether",
    "name": "Orb of Aether",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mountain Temple (Daichi the Fallen / Old Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mountain Temple"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Mountain Temple (Blueprint required)."
  },
  {
    "key": "orb of conquest",
    "name": "Orb of Conquest",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "penetrating blast spell",
    "name": "Penetrating Blast Spell",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Secluded Thicket"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Secluded Thicket (No blueprint required)."
  },
  {
    "key": "pharaoh's requiem",
    "name": "Pharaoh's Requiem",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Tomb of the Ancients (Nut)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Tomb of the Ancients"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Tomb of the Ancients (Blueprint required)."
  },
  {
    "key": "pirate king's cutlass",
    "name": "Pirate King's Cutlass",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Deadwater Docks"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Deadwater Docks (No blueprint required)."
  },
  {
    "key": "plague poison",
    "name": "Plague Poison",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Haunted Cemetery (Pumpkin King / Grave Caretaker / Ghost of Skuld)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Haunted Cemetery"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Haunted Cemetery (Blueprint required)."
  },
  {
    "key": "predator bow",
    "name": "Predator Bow",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "prism of dancing swords",
    "name": "Prism of Dancing Swords",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Puppet Master's Theatre (The Puppet Master / Oryx Puppet)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Puppet Master's Theatre"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Puppet Master's Theatre (Blueprint required)."
  },
  {
    "key": "prism of dire instability",
    "name": "Prism of Dire Instability",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "core item from Puppet Master's Encore"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× core item from Puppet Master's Encore (No blueprint required)."
  },
  {
    "key": "prism of shattered light",
    "name": "Prism of Shattered Light",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "quartermaster scabbard",
    "name": "Quartermaster Scabbard",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Davy Jones' Locker (Davy Jones)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Davy Jones' Locker"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Davy Jones' Locker (Blueprint required)."
  },
  {
    "key": "rage claws",
    "name": "Rage Claws",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "recurring terror spell",
    "name": "Recurring Terror Spell",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Parasite Chambers (Nightmare Colony / Infested Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Parasite Chambers"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Parasite Chambers (Blueprint required)."
  },
  {
    "key": "resurrected warrior's armor",
    "name": "Resurrected Warrior's Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Haunted Cemetery"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Haunted Cemetery (No blueprint required)."
  },
  {
    "key": "ring of the nile",
    "name": "Ring of the Nile",
    "slot": "Ring",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Tomb of the Ancients (Geb)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Tomb of the Ancients"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Tomb of the Ancients (Blueprint required)."
  },
  {
    "key": "ring of the pyramid",
    "name": "Ring of the Pyramid",
    "slot": "Ring",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Tomb of the Ancients (Bes)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Tomb of the Ancients"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Tomb of the Ancients (Blueprint required)."
  },
  {
    "key": "robe of the mad scientist",
    "name": "Robe of the Mad Scientist",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mad Lab"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Mad Lab (No blueprint required)."
  },
  {
    "key": "scepter of devastation",
    "name": "Scepter of Devastation",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Parasite Chambers (Nightmare Colony / Infested Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Parasite Chambers"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Parasite Chambers (Blueprint required)."
  },
  {
    "key": "scepter of fulmination",
    "name": "Scepter of Fulmination",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Mad Lab (Dr. Terrible)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mad Lab"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Mad Lab (Blueprint required)."
  },
  {
    "key": "scholar's seal",
    "name": "Scholar's Seal",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Cursed Library (Avalon the Archivist)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cursed Library"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Cursed Library (Blueprint required)."
  },
  {
    "key": "seal of cubic conundra",
    "name": "Seal of Cubic Conundra",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "The Third Dimension (Shadow Cube Blaster / Tesseract Goddess / Masquarerader) or Trials of Cronus (Perfected Cube God)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Third Dimension"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from The Third Dimension (Blueprint required)."
  },
  {
    "key": "seal of the battle god",
    "name": "Seal of the Battle God",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "sealed crystal skull",
    "name": "Sealed Crystal Skull",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Secluded Thicket (El Dorado)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Secluded Thicket"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Secluded Thicket (Blueprint required)."
  },
  {
    "key": "shadow serpent sidearm",
    "name": "Shadow Serpent Sidearm",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "The Third Dimension (Shadow Cube Blaster / Tesseract Goddess / Masquarerader) or Trials of Cronus (Perfected Cube God)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Third Dimension"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from The Third Dimension (Blueprint required)."
  },
  {
    "key": "sharktooth sigil",
    "name": "Sharktooth Sigil",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Ocean Trench (Thessal the Mermaid Goddess)",
    "materials": {
      "common": 160,
      "rare": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ocean Trench"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 80 Rare ore + 2× item from Ocean Trench (Blueprint required)."
  },
  {
    "key": "siege scepter",
    "name": "Siege Scepter",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "silken sigil",
    "name": "Silken Sigil",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "The Crawling Depths",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from The Crawling Depths"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from The Crawling Depths (Blueprint required)."
  },
  {
    "key": "skull of endless torment",
    "name": "Skull of Endless Torment",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Shaitan (Shaitan the Advisor)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Shaitan"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Shaitan (Blueprint required)."
  },
  {
    "key": "snake charmer pungi",
    "name": "Snake Charmer Pungi",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Snake Pit (Stheno the Snake Queen / Snakepit Guard)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Snake Pit"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Snake Pit (Blueprint required)."
  },
  {
    "key": "soul's guidance",
    "name": "Soul's Guidance",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Haunted Cemetery (Pumpkin King / Grave Caretaker / Ghost of Skuld)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Haunted Cemetery"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Haunted Cemetery (Blueprint required)."
  },
  {
    "key": "spectral cloth armor",
    "name": "Spectral Cloth Armor",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Davy Jones' Locker (Davy Jones / Sunken Treasure)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Davy Jones' Locker"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Davy Jones' Locker (Blueprint required)."
  },
  {
    "key": "spirit dagger",
    "name": "Spirit Dagger",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Davy Jones' Locker (Davy Jones / Sunken Treasure)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Davy Jones' Locker"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Davy Jones' Locker (Blueprint required)."
  },
  {
    "key": "spiteful scutum",
    "name": "Spiteful Scutum",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Oryx's Castle (Janus the Doorwarden)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Oryx's Castle"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Oryx's Castle (Blueprint required)."
  },
  {
    "key": "squadron sheathing",
    "name": "Squadron Sheathing",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "tezcacoatl's tail",
    "name": "Tezcacoatl's Tail",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Secluded Thicket (Tezcacoatl the Great Basilisk)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Secluded Thicket"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Secluded Thicket (Blueprint required)."
  },
  {
    "key": "thousand shot",
    "name": "Thousand Shot",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Puppet Master's Encore (The Puppet Master)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "core item from Puppet Master's Encore"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× core item from Puppet Master's Encore (Blueprint required)."
  },
  {
    "key": "tlatoani's shroud",
    "name": "Tlatoani's Shroud",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Secluded Thicket"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Secluded Thicket (No blueprint required)."
  },
  {
    "key": "tome of holy protection",
    "name": "Tome of Holy Protection",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Tomb of the Ancients (Bes)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Tomb of the Ancients"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Tomb of the Ancients (Blueprint required)."
  },
  {
    "key": "tome of pain",
    "name": "Tome of Pain",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Parasite Chambers"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Parasite Chambers (No blueprint required)."
  },
  {
    "key": "tome of the tarnished gods",
    "name": "Tome of the Tarnished Gods",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "tyrant's toxin",
    "name": "Tyrant's Toxin",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "tyrant's wand",
    "name": "Tyrant's Wand",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 100,
    "blueprintRequired": false,
    "materials": {},
    "requiredItems": [
      {
        "name": "Agents of Oryx Shard x15",
        "count": 1
      }
    ],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "100 Forgefire + 1× Agents of Oryx Shard x15 (No blueprint required)."
  },
  {
    "key": "void blade",
    "name": "Void Blade",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Toxic Sewers (Gulpord the Slime God / Master Rat)",
    "materials": {
      "common": 120,
      "rare": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Toxic Sewers"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common / 60 Rare ore + 2× item from Toxic Sewers (Blueprint required)."
  },
  {
    "key": "wakizashi of crossing fires",
    "name": "Wakizashi of Crossing Fires",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Shaitan (Shaitan the Advisor)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Shaitan"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Shaitan (Blueprint required)."
  },
  {
    "key": "wakizashi of eastern winds",
    "name": "Wakizashi of Eastern Winds",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": false,
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Woodland Labyrinth"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Woodland Labyrinth (No blueprint required)."
  },
  {
    "key": "wand of the fallen",
    "name": "Wand of the Fallen",
    "slot": "Weapon",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Mountain Temple (Daichi the Fallen / Old Chest)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mountain Temple"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Mountain Temple (Blueprint required)."
  },
  {
    "key": "water dragon silk robe",
    "name": "Water Dragon Silk Robe",
    "slot": "Armor",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Lair of Draconis (Nikao the Azure Dragon)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Lair of Draconis"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Lair of Draconis (Blueprint required)."
  },
  {
    "key": "wavecrest concertina",
    "name": "Wavecrest Concertina",
    "slot": "Ability",
    "category": "Mid-Late UT",
    "forgefire": 700,
    "blueprintRequired": true,
    "blueprintSource": "Deadwater Docks (Jon Bilgewater the Pirate King / Bilgewater's Booty / Calamity Crab)",
    "materials": {
      "common": 160,
      "rare": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Deadwater Docks"
      }
    ],
    "inheritsRarity": false,
    "summary": "700 Forgefire + 160 Common / 120 Rare ore + 2× item from Deadwater Docks (Blueprint required)."
  },
  {
    "key": "amber encrusted helmet",
    "name": "Amber Encrusted Helmet",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Ancient Ruins (Sandstone Titan / Genie)",
    "materials": {
      "common": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Ancient Ruins"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 60 Common ore + 2× item from Ancient Ruins (Blueprint required)."
  },
  {
    "key": "amulet of dispersion",
    "name": "Amulet of Dispersion",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Haunted Cemetery"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Haunted Cemetery (No blueprint required)."
  },
  {
    "key": "cloak of the planewalker",
    "name": "Cloak of the Planewalker",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Sprite World (Limon the Sprite Goddess)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Sprite World"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Sprite World (Blueprint required)."
  },
  {
    "key": "crystal bone ring",
    "name": "Crystal Bone Ring",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": false,
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (No blueprint required)."
  },
  {
    "key": "enchantment orb",
    "name": "Enchantment Orb",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Magic Woods"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common ore + 2× item from Magic Woods (No blueprint required)."
  },
  {
    "key": "experimental ring",
    "name": "Experimental Ring",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Mad Lab (Dr. Terrible / Horrific Creation)",
    "materials": {
      "common": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Mad Lab"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common ore + 2× item from Mad Lab (Blueprint required)."
  },
  {
    "key": "fairy ring",
    "name": "Fairy Ring",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Magic Woods (Fountain Spirit)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Magic Woods"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 80 Common ore + 2× item from Magic Woods (Blueprint required)."
  },
  {
    "key": "orb of sweet demise",
    "name": "Orb of Sweet Demise",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "The Hive (Queen Bee)",
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (Blueprint required)."
  },
  {
    "key": "robe of the tlatoani",
    "name": "Robe of the Tlatoani",
    "slot": "Armor",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": false,
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (No blueprint required)."
  },
  {
    "key": "ronin's wakizashi",
    "name": "Ronin's Wakizashi",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Cursed Library",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Cursed Library"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Cursed Library (Blueprint required)."
  },
  {
    "key": "snake eye ring",
    "name": "Snake Eye Ring",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Snake Pit (Stheno the Snake Queen / Snakepit Guard)",
    "materials": {
      "common": 60
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Snake Pit"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 60 Common ore + 2× item from Snake Pit (Blueprint required)."
  },
  {
    "key": "snakeskin armor",
    "name": "Snakeskin Armor",
    "slot": "Armor",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Snake Pit (Stheno the Snake Queen / Snakepit Guard)",
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Snake Pit"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore + 2× item from Snake Pit (Blueprint required)."
  },
  {
    "key": "snakeskin shield",
    "name": "Snakeskin Shield",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Snake Pit (Stheno the Snake Queen / Snakepit Guard)",
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Snake Pit"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore + 2× item from Snake Pit (Blueprint required)."
  },
  {
    "key": "spider shuriken",
    "name": "Spider Shuriken",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Spider Den (Arachna the Spider Queen)",
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (Blueprint required)."
  },
  {
    "key": "spider's eye ring",
    "name": "Spider's Eye Ring",
    "slot": "Ring",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": false,
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (No blueprint required)."
  },
  {
    "key": "spirit staff",
    "name": "Spirit Staff",
    "slot": "Weapon",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Magic Woods (Fountain Spirit)",
    "materials": {
      "common": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Magic Woods"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common ore + 2× item from Magic Woods (Blueprint required)."
  },
  {
    "key": "st abraham's wand",
    "name": "St. Abraham's Wand",
    "slot": "Weapon",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": false,
    "materials": {
      "common": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Manor of the Immortals"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common ore + 2× item from Manor of the Immortals (No blueprint required)."
  },
  {
    "key": "staff of extreme prejudice",
    "name": "Staff of Extreme Prejudice",
    "slot": "Weapon",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Sprite World (Limon the Sprite Goddess)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Sprite World"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Sprite World (Blueprint required)."
  },
  {
    "key": "staff of the crystal serpent",
    "name": "Staff of the Crystal Serpent",
    "slot": "Weapon",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Forbidden Jungle (Mixcoatl the Masked God)",
    "materials": {
      "common": 45
    },
    "requiredItems": [],
    "dungeonItems": [],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 45 Common ore (Blueprint required)."
  },
  {
    "key": "tome of purification",
    "name": "Tome of Purification",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Manor of the Immortals (Lord Ruthven / Coffin)",
    "materials": {
      "common": 120
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Manor of the Immortals"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 120 Common ore + 2× item from Manor of the Immortals (Blueprint required)."
  },
  {
    "key": "volcanic sheath",
    "name": "Volcanic Sheath",
    "slot": "Ability",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Abyss of Demons (Archdemon Malphas)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Abyss of Demons"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Abyss of Demons (Blueprint required)."
  },
  {
    "key": "wand of the bulwark",
    "name": "Wand of the Bulwark",
    "slot": "Weapon",
    "category": "Early-Game UT",
    "forgefire": 500,
    "blueprintRequired": true,
    "blueprintSource": "Snake Pit (Stheno the Snake Queen / Snakepit Guard)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Snake Pit"
      }
    ],
    "inheritsRarity": false,
    "summary": "500 Forgefire + 80 Common ore + 2× item from Snake Pit (Blueprint required)."
  },
  {
    "key": "woodland robe",
    "name": "Woodland Robe",
    "slot": "Armor",
    "category": "Early-Game UT",
    "forgefire": 60,
    "blueprintRequired": true,
    "blueprintSource": "Magic Woods (Fountain Spirit)",
    "materials": {
      "common": 80
    },
    "requiredItems": [],
    "dungeonItems": [
      {
        "count": 2,
        "label": "item from Magic Woods"
      }
    ],
    "inheritsRarity": false,
    "summary": "60 Forgefire + 80 Common ore + 2× item from Magic Woods (Blueprint required)."
  }
];

const CANONICAL_RECIPES_BY_KEY: Record<string, ForgeRecipe> = Object.fromEntries(
  ALL_FORGE_RECIPES.map((recipe) => [recipe.key, recipe])
);

export const FORGE_RECIPES_BY_KEY: Record<string, ForgeRecipe> = {
  ...CANONICAL_RECIPES_BY_KEY,
  "wand of deliverance": CANONICAL_RECIPES_BY_KEY["deliverance"],
  "upgraded tezcacoatl's tail": CANONICAL_RECIPES_BY_KEY["mechanical kogbold limb"],
  "forgotten crown": CANONICAL_RECIPES_BY_KEY["the forgotten crown"],
  "twilight gemstone": CANONICAL_RECIPES_BY_KEY["the twilight gemstone"],
  "crystallized worm spellblade": CANONICAL_RECIPES_BY_KEY["crystallised worm spellblade"],
  "st. abraham's wand": CANONICAL_RECIPES_BY_KEY["st abraham's wand"],
};

const FORGE_ALIASES: Record<string, string> = {
  "wand of deliverance": "deliverance",
  "wand of soul's guidance": "soul's guidance",
  "upgraded tezcacoatl's tail": "mechanical kogbold limb",
  "upgraded tail": "mechanical kogbold limb",
  "kogbold limb": "mechanical kogbold limb",
  "tezcacoatl tail": "tezcacoatl's tail",
  "tezcacoatl": "tezcacoatl's tail",
  "forgotten crown": "the forgotten crown",
  "crown": "the forgotten crown",
  "twilight gemstone": "the twilight gemstone",
  "gemstone": "the twilight gemstone",
  "crystallized worm spellblade": "crystallised worm spellblade",
  "void quiver": "quiver of shadows",
  "cult staff": "staff of unholy sacrifice",
  "fungal tome": "tome of the mushroom tribes",
  "fungal": "tome of the mushroom tribes",
  "qot": "quiver of thunder",
  "oreo": "seal of blasphemous prayer",
  "jugg": "helm of the juggernaut",
  "ogmur": "shield of ogmur",
  "cdirk": "dirk of cronus",
  "prot": "tome of holy protection",
  "puri": "tome of purification",
  "fulmi": "scepter of fulmination",
  "ep": "staff of extreme prejudice",
  "dbow": "doom bow",
  "dblade": "demon blade",
  "csword": "crystal sword",
  "esben ring": "esben's wedding ring",
  "esben skull": "skullish remains of esben",
  "neo comet": "neo comet of calamity",
  "neo entropy": "neo entropy reactor",
  "neo fitted matrix": "neo fitted protective matrix",
  "neo heavy matrix": "neo heavy protective matrix",
  "neo magic matrix": "neo magic protective matrix",
  "miniature alien reactor": "neo entropy reactor",
  "kage no hikari": "kagenohikari",
  "royal guard": "royal guard's cuirass",
  "centaur's": "centaur's shielding",
  "diplomatic": "diplomatic robe",
  "monocle": "collector's monocle",
  "overclocking": "overclocking amulet",
  "restoration": "amulet of restoration",
  "kimono": "flowering kimono",
  "taiko": "taiko drums",
  "mandolin": "noble mandolin",
  "megaphone": "motivational megaphone",
  "mantle": "mantle of the monarchy",
  "nil": "armor of nil",
};

function normalizeForgeKey(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/crystallized/g, 'crystallised')
    .replace(/\./g, '')
    .replace(/[^a-z0-9':\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveSingleForgeCandidate(raw: string): ForgeRecipe | undefined {
  const base = normalizeForgeKey(raw);
  if (!base) return undefined;

  const strippedTier = base
    .replace(/^awakened\s+/, '')
    .replace(/^t\d+\s+/, '')
    .replace(/\s+t\d+$/, '')
    .trim();

  const candidates = [
    base,
    strippedTier,
    'the ' + strippedTier,
    strippedTier.replace(/^the\s+/, ''),
    strippedTier.replace(/^wand of\s+/, ''),
    'wand of ' + strippedTier,
    strippedTier.replace(/^alien\s+/, ''),
  ];

  for (const c of candidates) {
    if (!c) continue;
    const direct = FORGE_RECIPES_BY_KEY[c];
    if (direct) return direct;
    const aliasedKey = FORGE_ALIASES[c];
    if (aliasedKey && FORGE_RECIPES_BY_KEY[aliasedKey]) {
      return FORGE_RECIPES_BY_KEY[aliasedKey];
    }
  }
  return undefined;
}

function resolveSegment(segment: string): ForgeRecipe | undefined {
  const direct = resolveSingleForgeCandidate(segment);
  if (direct) return direct;

  // Handle slash within segment right-to-left (target/upgraded side first)
  if (segment.includes('/')) {
    const slashParts = segment
      .split(/\s*\/\s*/)
      .map((p) => p.trim())
      .filter(Boolean);
    for (let i = slashParts.length - 1; i >= 0; i--) {
      const hit = resolveSegment(slashParts[i]);
      if (hit) return hit;
    }
  }

  // Handle secondary separators left-to-right (&, +, comma, "or", "with")
  const subParts = segment
    .split(/\s*(?:&|\+|,|\bor\b|\bwith\b)\s*/i)
    .map((p) => p.trim())
    .filter(Boolean);
  if (subParts.length > 1) {
    for (const part of subParts) {
      const hit = resolveSingleForgeCandidate(part);
      if (hit) return hit;
    }
  }

  return undefined;
}

export function lookupForgeRecipe(rawItemName: string): ForgeRecipe | undefined {
  if (!rawItemName || !rawItemName.trim()) return undefined;

  // 1. Direct normalized key / alias match on raw title
  const rawDirect = resolveSingleForgeCandidate(rawItemName);
  if (rawDirect) return rawDirect;

  // 2. Strip bracketed and parenthesized annotations (e.g. "[~70% VIT → Bonus DEX!]", "(BiS)")
  const cleaned = rawItemName
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim();

  const cleanedDirect = resolveSingleForgeCandidate(cleaned);
  if (cleanedDirect) return cleanedDirect;

  // 3. Arrow upgrade titles (e.g. "Amulet of Dispersion → Amulet of Restoration", "Spirit Staff → Vigor"):
  //    always prefer the target (right-hand side) first, then fall back left-to-right/right-to-left!
  if (/(?:→|->)/.test(cleaned)) {
    const arrowParts = cleaned
      .split(/\s*(?:→|->)\s*/)
      .map((p) => p.trim())
      .filter(Boolean);
    for (let i = arrowParts.length - 1; i >= 0; i--) {
      const hit = resolveSegment(arrowParts[i]);
      if (hit) return hit;
    }
  }

  // 4. Slash / multi-item titles (e.g. "Doom Bow / Clockwork Repeater", "Chrysalis of Eternity / Forgotten Crown")
  return resolveSegment(cleaned);
}
