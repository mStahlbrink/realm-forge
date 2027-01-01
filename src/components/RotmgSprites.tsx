import { useState, type MouseEvent } from 'react';
import { CLASS_SPRITES, resolveItemSprites } from '../data/spriteMap';
import { getItemTooltipByKey } from '../data/itemTooltips';
import type { EquipmentSlot, ItemTierKind } from '../types/rotmg';
import { LootBagIcon, SlotIcon } from './RotmgIcons';
import { RotmgItemTooltip } from './RotmgItemTooltip';

export interface ClassSpriteProps {
  classId: string;
  className?: string;
  alt?: string;
}

export function ClassSprite({
  classId,
  className = 'w-7 h-7',
  alt,
}: ClassSpriteProps) {
  const [failed, setFailed] = useState(false);
  const src = CLASS_SPRITES[classId];

  if (!src || failed) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded bg-[#161c30] font-display text-xs font-bold uppercase text-amber-300 ${className}`}
      >
        {(alt ?? classId).slice(0, 2)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt ?? `${classId} class sprite`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-contain select-none [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.85)] ${className}`}
    />
  );
}

const FRAME_STYLES: Record<ItemTierKind, string> = {
  UT: 'border-purple-400/45 bg-gradient-to-br from-[#19152c] to-[#0a0c15] shadow-[inset_0_0_12px_rgba(192,132,252,0.14)]',
  ST: 'border-orange-400/50 bg-gradient-to-br from-[#271810] to-[#0b0c14] shadow-[inset_0_0_12px_rgba(251,146,60,0.16)]',
  'Neo Alien':
    'border-teal-400/50 bg-gradient-to-br from-[#0e2426] to-[#090d14] shadow-[inset_0_0_12px_rgba(45,212,191,0.16)]',
  Forge:
    'border-violet-400/50 bg-gradient-to-br from-[#211530] to-[#0a0c15] shadow-[inset_0_0_12px_rgba(167,139,250,0.16)]',
  Tiered:
    'border-sky-400/35 bg-gradient-to-br from-[#121c2e] to-[#0a0d16] shadow-[inset_0_0_10px_rgba(56,189,248,0.1)]',
  Consumable:
    'border-blue-400/40 bg-gradient-to-br from-[#111b30] to-[#0a0d16] shadow-[inset_0_0_10px_rgba(96,165,250,0.12)]',
};

const DEFAULT_FRAME =
  'border-[#2b3658] bg-gradient-to-br from-[#13192b] to-[#090b12] shadow-[inset_0_0_10px_rgba(148,163,184,0.08)]';

export interface ItemSpriteProps {
  itemName: string;
  slot?: EquipmentSlot;
  tierKind?: ItemTierKind;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  framed?: boolean;
  disableTooltip?: boolean;
  className?: string;
}

const SIZE_CONFIG = {
  xs: {
    box: 'h-7 w-7 rounded-md p-0.5',
    single: 'h-5 w-5',
    multiBox: 'h-7 min-w-7 px-1 rounded-md gap-0.5',
    multiImg: 'h-4 w-4',
  },
  sm: {
    box: 'h-9 w-9 rounded-lg p-1',
    single: 'h-7 w-7',
    multiBox: 'h-9 px-1.5 rounded-lg gap-1',
    multiImg: 'h-6 w-6',
  },
  md: {
    box: 'h-12 w-12 rounded-xl p-1.5',
    single: 'h-9 w-9',
    multiBox: 'h-12 px-2 rounded-xl gap-1.5',
    multiImg: 'h-8 w-8',
  },
  lg: {
    box: 'h-14 w-14 rounded-xl p-1.5',
    single: 'h-11 w-11',
    multiBox: 'h-14 px-2 rounded-xl gap-1.5',
    multiImg: 'h-9 w-9',
  },
};

export function ItemSprite({
  itemName,
  slot,
  tierKind,
  size = 'md',
  framed = true,
  disableTooltip = false,
  className = '',
}: ItemSpriteProps) {
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [hoverState, setHoverState] = useState<{
    key: string;
    src: string;
    rect: DOMRect;
  } | null>(null);

  const sprites = resolveItemSprites(itemName).filter((s) => !failedSrcs[s.src]);
  const cfg = SIZE_CONFIG[size];
  const frameStyle = framed
    ? `border ${tierKind ? FRAME_STYLES[tierKind] : DEFAULT_FRAME}`
    : '';

  const openTip = (key: string, src: string, e: MouseEvent<HTMLElement>) => {
    if (disableTooltip) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverState({ key, src, rect });
  };

  const closeTip = () => setHoverState(null);

  const activeTooltip = hoverState ? getItemTooltipByKey(hoverState.key) : undefined;

  if (sprites.length === 0) {
    return (
      <div
        className={`inline-flex shrink-0 items-center justify-center ${cfg.box} ${frameStyle} ${className}`}
        title={itemName}
      >
        {tierKind ? (
          <LootBagIcon tierKind={tierKind} className={cfg.single} />
        ) : slot ? (
          <SlotIcon slot={slot} className={`${cfg.single} text-slate-300`} />
        ) : null}
      </div>
    );
  }

  if (sprites.length === 1) {
    const sp = sprites[0];
    return (
      <>
        <div
          onMouseEnter={(e) => openTip(sp.key, sp.src, e)}
          onMouseLeave={closeTip}
          className={`inline-flex shrink-0 cursor-help items-center justify-center transition-all hover:ring-2 hover:ring-amber-400/55 ${cfg.box} ${frameStyle} ${className}`}
        >
          <img
            src={sp.src}
            alt={sp.name}
            loading="lazy"
            decoding="async"
            onError={() => setFailedSrcs((prev) => ({ ...prev, [sp.src]: true }))}
            className={`${cfg.single} object-contain select-none [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)] transition-transform duration-150 hover:scale-110`}
          />
        </div>
        {activeTooltip && hoverState && (
          <RotmgItemTooltip
            data={activeTooltip}
            spriteSrc={hoverState.src}
            anchorRect={hoverState.rect}
          />
        )}
      </>
    );
  }

  return (
    <>
      <div
        onMouseLeave={closeTip}
        className={`inline-flex shrink-0 items-center justify-center ${cfg.multiBox} ${frameStyle} ${className}`}
      >
        {sprites.slice(0, 2).map((sp) => (
          <span
            key={sp.src}
            onMouseEnter={(e) => openTip(sp.key, sp.src, e)}
            className="inline-flex cursor-help items-center justify-center rounded p-0.5 transition-all hover:bg-amber-400/15 hover:ring-1 hover:ring-amber-400/55"
          >
            <img
              src={sp.src}
              alt={sp.name}
              loading="lazy"
              decoding="async"
              onError={() => setFailedSrcs((prev) => ({ ...prev, [sp.src]: true }))}
              className={`${cfg.multiImg} object-contain select-none [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)] transition-transform duration-150 hover:scale-115`}
            />
          </span>
        ))}
      </div>
      {activeTooltip && hoverState && (
        <RotmgItemTooltip
          data={activeTooltip}
          spriteSrc={hoverState.src}
          anchorRect={hoverState.rect}
        />
      )}
    </>
  );
}
