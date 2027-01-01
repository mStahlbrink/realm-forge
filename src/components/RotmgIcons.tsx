import type { ArmorType, EquipmentSlot, ItemTierKind, WeaponType } from '../types/rotmg';

export function WeaponIcon({
  weaponType,
  className = 'w-4 h-4',
}: {
  weaponType: WeaponType;
  className?: string;
}) {
  switch (weaponType) {
    case 'Sword':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M19 3L14 4L6 12L9 15L17 7L19 3Z" fill="currentColor" opacity="0.9" />
          <path d="M4 13L11 20M5.5 18.5L3 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
        </svg>
      );
    case 'Bow':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 4C13 4 19 10 19 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M6 4L19 18" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" opacity="0.65" />
          <path d="M5 19L18 6M18 6H13.5M18 6V10.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Staff':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 19L15 9" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <polygon points="17,3 21,7 17,11 13,7" fill="currentColor" />
          <circle cx="17" cy="7" r="1.5" fill="#090b12" />
        </svg>
      );
    case 'Wand':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 20L15 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M17 3V6M17 10V13M12 8H15M19 8H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="17" cy="8" r="2" fill="currentColor" />
        </svg>
      );
    case 'Dagger':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M18 4L10 10L14 14L20 6L18 4Z" fill="currentColor" />
          <path d="M8 10L14 16M9 15L5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'Katana':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M20 3C16 7 12 11 8 15" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6.5 13.5L10.5 17.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 16L4 20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function SlotIcon({
  slot,
  className = 'w-4 h-4',
}: {
  slot: EquipmentSlot;
  className?: string;
}) {
  switch (slot) {
    case 'Weapon':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M18 3L7 14L10 17L21 6L18 3Z" fill="currentColor" opacity="0.9" />
          <path d="M5 13L11 19M6.5 17.5L3 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'Ability':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon points="12,2 21,9 17,21 7,21 3,9" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.18" />
          <circle cx="12" cy="12" r="3" fill="currentColor" />
        </svg>
      );
    case 'Armor':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M6 4L9 3L12 5L15 3L18 4L21 8L18 11V20H6V11L3 8L6 4Z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.18" strokeLinejoin="round" />
        </svg>
      );
    case 'Ring':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="14" r="6.5" stroke="currentColor" strokeWidth="2.2" />
          <polygon points="12,3 15.5,7 12,10 8.5,7" fill="currentColor" />
        </svg>
      );
    case 'Utility':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M9 3H15M10 3V8L5.5 16.5C4.8 17.8 5.7 19.5 7.2 19.5H16.8C18.3 19.5 19.2 17.8 18.5 16.5L14 8V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M7.5 15H16.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

export function LootBagIcon({
  tierKind,
  className = 'w-4 h-4',
}: {
  tierKind: ItemTierKind;
  className?: string;
}) {
  const palette: Record<ItemTierKind, { body: string; tie: string }> = {
    UT: { body: '#f8fafc', tie: '#38bdf8' }, // Iconic RotMG White Bag w/ Blue Tie!
    ST: { body: '#f97316', tie: '#fde047' }, // Orange ST Bag!
    Tiered: { body: '#38bdf8', tie: '#bae6fd' }, // Cyan Tiered Bag
    Forge: { body: '#c084fc', tie: '#facc15' }, // Purple/Gold Forge Crystal Bag
    'Neo Alien': { body: '#2dd4bf', tie: '#bef264' }, // Neon Alien Bag
    Consumable: { body: '#3b82f6', tie: '#93c5fd' }, // Blue Potion Bag
  };
  const { body, tie } = palette[tierKind];
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M8 4L10 7H14L16 4L14.5 3L12 4.5L9.5 3L8 4Z" fill={body} />
      <rect x="8.5" y="6.8" width="7" height="2.2" rx="1" fill={tie} />
      <path d="M7.5 9.2C5.3 11 4.5 14 5 17.2C5.4 19.6 7.5 21 12 21C16.5 21 18.6 19.6 19 17.2C19.5 14 18.7 11 16.5 9.2H7.5Z" fill={body} />
      <circle cx="9.5" cy="14" r="1.1" fill="#090b12" opacity="0.22" />
    </svg>
  );
}

export function ArmorBadgeIcon({
  armorType,
  className = 'w-3.5 h-3.5',
}: {
  armorType: ArmorType;
  className?: string;
}) {
  if (armorType === 'Heavy') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M12 2L4 5.5V11.5C4 16.8 7.4 20.9 12 22C16.6 20.9 20 16.8 20 11.5V5.5L12 2Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
      </svg>
    );
  }
  if (armorType === 'Leather') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path d="M6 4L12 6L18 4L20 9L17 11V20H7V11L4 9L6 4Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M9 3L12 6L15 3L19 7L16 12L19 21H5L8 12L5 7L9 3Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" strokeLinejoin="round" />
    </svg>
  );
}
