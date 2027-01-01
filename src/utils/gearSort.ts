import type { EquipmentSlot, PriorityTag } from '../types/rotmg';

/**
 * Canonical RotMG equipment display order:
 * Weapon -> Ability -> Armor -> Ring -> Utility
 */
export const SLOT_ORDER: Record<EquipmentSlot, number> = {
  Weapon: 0,
  Ability: 1,
  Armor: 2,
  Ring: 3,
  Utility: 4,
};

export const PRIORITY_ORDER: Record<PriorityTag, number> = {
  'MUST HAVE': 0,
  GREAT: 1,
  SWAPOUT: 2,
  BUDGET: 3,
  AVOID: 4,
};

export function compareSlots(a: EquipmentSlot, b: EquipmentSlot): number {
  return (SLOT_ORDER[a] ?? 99) - (SLOT_ORDER[b] ?? 99);
}

/**
 * Returns a new array sorted strictly by equipment slot:
 * Weapon -> Ability -> Armor -> Ring -> Utility.
 * Within the same slot, ties break by priority tag (MUST HAVE -> GREAT -> SWAPOUT -> BUDGET -> AVOID)
 * and then preserve original relative order.
 */
export function sortGearBySlot<
  T extends { slot: EquipmentSlot; priority?: PriorityTag },
>(items: readonly T[]): T[] {
  return items
    .map((item, index) => ({ item, index }))
    .sort((a, b) => {
      const slotDiff = compareSlots(a.item.slot, b.item.slot);
      if (slotDiff !== 0) return slotDiff;
      if (a.item.priority && b.item.priority) {
        const prioDiff =
          (PRIORITY_ORDER[a.item.priority] ?? 99) -
          (PRIORITY_ORDER[b.item.priority] ?? 99);
        if (prioDiff !== 0) return prioDiff;
      }
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}
