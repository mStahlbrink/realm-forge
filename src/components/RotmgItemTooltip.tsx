import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Flame, Hammer, Sparkles, Zap } from 'lucide-react';
import type { ItemTooltipData } from '../data/itemTooltips';
import { lookupForgeRecipe } from '../data/forgeRecipes';
import { resolveEnchantTarot } from '../data/tarotEnchants';

function formatConciseDungeonItem(di: { count: number; label: string }): string {
  const coreWithNamed = di.label.match(/^core item from .+\(([^)]+)\)\s*$/i);
  if (coreWithNamed) {
    return `${di.count}× ${coreWithNamed[1]}`;
  }
  const coreFrom = di.label.match(/^core item from (.+)$/i);
  if (coreFrom) {
    return `${di.count}× ${coreFrom[1]} ${di.count === 1 ? 'core' : 'cores'}`;
  }
  const itemFrom = di.label.match(/^item from (.+)$/i);
  if (itemFrom) {
    let place = itemFrom[1]
      .replace(/\s*\([^)]*\)$/, '')
      .replace(/^Lost Halls or Cultist Hideout or The Void$/i, 'LH / Cult / Void')
      .replace(/^Fungal Cavern or Crystal Cavern$/i, 'Fungal / Crystal')
      .replace(/^The\s+/i, '');
    if (/^Realm setpieces$/i.test(place)) {
      place = 'Realm Setpiece';
    }
    return `${di.count}× ${place} ${di.count === 1 ? 'item' : 'items'}`;
  }
  if (/^realm white$/i.test(di.label)) {
    return `${di.count}× Realm White${di.count === 1 ? '' : 's'}`;
  }
  return `${di.count}× ${di.label}`;
}

export interface RotmgItemTooltipProps {
  data: ItemTooltipData;
  spriteSrc: string;
  anchorRect: DOMRect;
}

function getTierAccent(tier: string, tags: string[]) {
  const upper = tier.toUpperCase();
  if (tags.includes('Neo Alien')) {
    return {
      topBar: 'from-teal-400 via-cyan-300 to-emerald-400',
      nameText: 'text-teal-200',
      pill: 'border-teal-400/55 bg-teal-500/20 text-teal-200',
      border: 'border-teal-400/45',
    };
  }
  if (upper === 'ST') {
    return {
      topBar: 'from-orange-500 via-amber-400 to-orange-500',
      nameText: 'text-orange-300',
      pill: 'border-orange-400/55 bg-orange-500/20 text-orange-200',
      border: 'border-orange-400/45',
    };
  }
  if (upper === 'UT') {
    return {
      topBar: 'from-purple-400 via-fuchsia-400 to-purple-500',
      nameText: 'text-purple-200',
      pill: 'border-purple-400/55 bg-purple-500/20 text-purple-200',
      border: 'border-purple-400/45',
    };
  }
  if (upper === 'DIVINE') {
    return {
      topBar: 'from-amber-400 via-yellow-300 to-amber-500',
      nameText: 'text-amber-200',
      pill: 'border-amber-400/55 bg-amber-500/20 text-amber-200',
      border: 'border-amber-400/45',
    };
  }
  return {
    topBar: 'from-sky-400 via-slate-300 to-sky-500',
    nameText: 'text-slate-100',
    pill: 'border-sky-400/45 bg-sky-500/18 text-sky-200',
    border: 'border-sky-400/40',
  };
}

export function RotmgItemTooltip({
  data,
  spriteSrc,
  anchorRect,
}: RotmgItemTooltipProps) {
  const tipRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; ready: boolean }>({
    top: anchorRect.top,
    left: anchorRect.right + 12,
    ready: false,
  });

  useLayoutEffect(() => {
    const el = tipRef.current;
    if (!el) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 12;
    const gap = 10;
    const rect = el.getBoundingClientRect();

    // Prefer placing to the right of the hovered icon; flip left if overflow, or below/above on narrow screens
    let left = anchorRect.right + gap;
    let top = anchorRect.top - 8;

    if (left + rect.width > vw - margin) {
      const tryLeft = anchorRect.left - rect.width - gap;
      if (tryLeft >= margin) {
        left = tryLeft;
      } else {
        left = Math.max(margin, Math.min(anchorRect.left, vw - rect.width - margin));
        top = anchorRect.bottom + gap;
      }
    }

    if (top + rect.height > vh - margin) {
      top = Math.max(margin, vh - rect.height - margin);
    }
    if (top < margin) {
      top = margin;
    }

    setPos({ top, left, ready: true });
  }, [anchorRect, data]);

  useEffect(() => {
    // Re-clamp on window resize if open
    const onResize = () => setPos((p) => ({ ...p, ready: true }));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const accent = getTierAccent(data.tier, data.tags);
  const awakenedTarot = useMemo(
    () => (data.awakened ? resolveEnchantTarot(data.awakened) : null),
    [data.awakened],
  );
  const forgeRecipe = useMemo(() => lookupForgeRecipe(data.name), [data.name]);
  const topAwakenedArtifact = awakenedTarot?.bestArtifacts[0];
  const topAwakenedTarot = awakenedTarot?.tarotCards[0];

  return createPortal(
    <div
      ref={tipRef}
      role="tooltip"
      style={{
        position: 'fixed',
        top: pos.top,
        left: pos.left,
        opacity: pos.ready ? 1 : 0,
      }}
      className={`pointer-events-none z-[9999] w-[320px] max-w-[92vw] overflow-hidden rounded-xl border ${accent.border} bg-[#0b0e18]/98 text-slate-100 shadow-[0_18px_48px_rgba(0,0,0,0.85)] backdrop-blur-md transition-opacity duration-100`}
    >
      {/* Top Rarity Bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${accent.topBar}`} />

      <div className="space-y-2.5 p-3.5">
        {/* Header: Pixel Sprite + Item Name + Tier & Subtype */}
        <div className="flex items-start gap-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2b3556] bg-[#070910] p-1 shadow-inner">
            <img
              src={spriteSrc}
              alt={data.name}
              className="h-8 w-8 object-contain [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h4 className={`font-display text-sm leading-tight font-bold ${accent.nameText}`}>
                {data.name}
              </h4>
              <span
                className={`font-mono-stat shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase ${accent.pill}`}
              >
                {data.tier}
              </span>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="rounded bg-[#161d31] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-cyan-300 border border-[#273253]">
                {data.subtype}
              </span>
              {data.setName && (
                <span className="truncate rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-orange-300 border border-orange-400/35">
                  {data.setName}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* What This Type of Gear Does */}
        <div className="rounded-lg border border-[#1d253d] bg-[#111626] px-2.5 py-1.5 text-[11px] leading-snug text-slate-300">
          <span className="font-semibold text-cyan-300">{data.subtype}:</span>{' '}
          {data.gearTypeSummary}
        </div>

        {/* Weapon Shot Profiles / Ability Costs */}
        {(data.shots?.length || data.mpCost !== undefined || data.cooldown !== undefined) && (
          <div className="space-y-1.5 rounded-lg border border-[#1d253d] bg-[#080b13] p-2.5">
            {data.shots && data.shots.length > 0 && (
              <div className="space-y-1.5">
                {data.shots.map((shot, idx) => (
                  <div
                    key={idx}
                    className={
                      idx > 0 ? 'border-t border-[#171e32] pt-1.5' : ''
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono-stat text-[11px]">
                      <span className="text-slate-400">
                        Damage:{' '}
                        <span className="font-bold text-amber-300">
                          {shot.damage}
                          {shot.shots > 1 ? ` × ${shot.shots}` : ''}
                        </span>
                      </span>
                      {shot.range > 0 && (
                        <span className="text-slate-400">
                          Range:{' '}
                          <span className="font-bold text-slate-100">
                            {shot.range}
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center justify-between gap-x-3 font-mono-stat text-[10px]">
                      <span className="text-slate-400">
                        Rate of Fire:{' '}
                        <span className="font-semibold text-emerald-300">
                          {shot.rofPct}%
                        </span>
                      </span>
                      {shot.armorPiercing && (
                        <span className="font-semibold text-amber-300">
                          Ignores Defense
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {(data.mpCost !== undefined || data.cooldown !== undefined) && (
              <div className="flex flex-wrap items-center gap-3 font-mono-stat text-[11px]">
                {data.mpCost !== undefined && (
                  <span className="inline-flex items-center gap-1 text-sky-300">
                    <Zap className="h-3 w-3 text-sky-400" />
                    MP Cost: <strong className="text-sky-200">{data.mpCost}</strong>
                  </span>
                )}
                {data.cooldown !== undefined && (
                  <span className="text-slate-300">
                    Cooldown: <strong className="text-amber-200">{data.cooldown}s</strong>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* On Equip Stat Bonuses */}
        {data.stats.length > 0 && (
          <div>
            <div className="mb-1 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-slate-400">
              On Equip
            </div>
            <div className="flex flex-wrap gap-1">
              {data.stats.map((st, idx) => (
                <span
                  key={idx}
                  className={`rounded border px-1.5 py-0.5 font-mono-stat text-[11px] font-bold ${
                    st.value < 0
                      ? 'border-rose-500/40 bg-rose-500/12 text-rose-300'
                      : 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
                  }`}
                >
                  {st.text}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Special Item Mechanics / Procs / Stat Scaling */}
        {data.specials.length > 0 && (
          <div className="rounded-lg border border-amber-400/25 bg-amber-500/[0.07] p-2.5">
            <div className="mb-1 flex items-center gap-1 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-300">
              <Flame className="h-3 w-3 text-amber-400" />
              <span>Special Effect &amp; Scaling</span>
            </div>
            <ul className="space-y-1">
              {data.specials.map((line, idx) => (
                <li
                  key={idx}
                  className="text-[11px] leading-snug text-amber-100/95"
                >
                  {line}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Awakened Enchantment Potential */}
        {data.awakened && (
          <div className="space-y-1.5 rounded-lg border border-yellow-400/35 bg-yellow-500/10 px-2.5 py-1.5 text-[11px] text-yellow-200">
            <div className="flex items-start gap-1.5">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-yellow-300" />
              <span>
                <strong className="text-yellow-300">Awakened Enchant:</strong>{' '}
                {data.awakened}
              </span>
            </div>
            {(topAwakenedArtifact || topAwakenedTarot) && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 border-t border-yellow-400/20 pt-1 text-[10px] leading-tight text-amber-100/95">
                <span className="font-mono-stat font-bold uppercase tracking-wider text-amber-300/90">
                  Boost Odds:
                </span>
                {topAwakenedArtifact && (
                  <span className="inline-flex items-center gap-1 font-medium text-amber-50">
                    <img
                      src={topAwakenedArtifact.artifact.sprite}
                      alt={topAwakenedArtifact.artifact.name}
                      className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                    />
                    <span>{topAwakenedArtifact.artifact.name}</span>
                    <span className="font-mono-stat font-bold text-amber-300">
                      ({topAwakenedArtifact.multiplierLabel})
                    </span>
                  </span>
                )}
                {topAwakenedArtifact && topAwakenedTarot && (
                  <span className="text-yellow-300/70">+</span>
                )}
                {topAwakenedTarot && (
                  <span className="inline-flex items-center gap-1 font-medium text-amber-100">
                    <img
                      src={topAwakenedTarot.artifact.sprite}
                      alt={topAwakenedTarot.artifact.name}
                      className="h-4 w-4 shrink-0 object-contain [image-rendering:pixelated]"
                    />
                    <span>{topAwakenedTarot.artifact.shortName}</span>
                    <span className="font-mono-stat font-bold text-yellow-300">
                      ({topAwakenedTarot.multiplierLabel})
                    </span>
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Property Tags (Pierces Enemies, Armor Piercing, Passes Obstacles, Soulbound, etc.) */}
        {data.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded border px-1.5 py-0.5 font-mono-stat text-[9px] font-semibold uppercase tracking-wide ${
                  tag === 'Armor Piercing'
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                    : tag === 'Pierces Enemies' || tag === 'Passes Obstacles'
                      ? 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
                      : tag.startsWith('Form:')
                        ? 'border-lime-400/40 bg-lime-500/15 text-lime-200'
                        : tag === 'Neo Alien'
                          ? 'border-teal-400/45 bg-teal-500/15 text-teal-200'
                          : 'border-[#253050] bg-[#121728] text-slate-400'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Forge Recipe Block */}
        {forgeRecipe && (
          <div className="space-y-1.5 rounded-lg border border-violet-400/35 bg-gradient-to-b from-violet-500/[0.12] to-[#0d0a1a] p-2">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-1.5">
                <Hammer className="h-3 w-3 shrink-0 text-violet-300" />
                <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-violet-200">
                  Forgeable
                </span>
                <span className="font-mono-stat rounded border border-violet-400/40 bg-violet-500/20 px-1.5 py-0.5 text-[10px] font-bold text-violet-100">
                  {forgeRecipe.forgefire} Forgefire
                </span>
              </div>
              <span
                className={`font-mono-stat rounded border px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide ${
                  forgeRecipe.blueprintRequired
                    ? 'border-amber-400/50 bg-amber-500/18 text-amber-200'
                    : 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                }`}
              >
                {forgeRecipe.blueprintRequired ? 'BP Required' : 'No BP Needed'}
              </span>
            </div>

            {/* Rarity & Slot Inheritance Callout */}
            {forgeRecipe.inheritsRarity && (
              <div className="space-y-1 rounded-md border border-amber-400/45 bg-gradient-to-r from-amber-500/18 via-violet-500/18 to-amber-500/10 px-2 py-1 shadow-[0_0_12px_rgba(245,158,11,0.18)]">
                <span className="inline-flex items-center rounded border border-amber-300/55 bg-amber-400/20 px-1.5 py-0.5 font-mono-stat text-[9px] font-extrabold uppercase tracking-wider text-amber-200">
                  ★ INHERITS RARITY &amp; SLOTS
                </span>
                {forgeRecipe.inheritanceNote && (
                  <p className="text-[10px] leading-snug text-amber-100/95">
                    {forgeRecipe.inheritanceNote}
                  </p>
                )}
              </div>
            )}

            {/* Required Items, Dungeon Mats & Ore Chips */}
            {(forgeRecipe.requiredItems.length > 0 ||
              forgeRecipe.dungeonItems.length > 0 ||
              Boolean(forgeRecipe.materials.common) ||
              Boolean(forgeRecipe.materials.rare) ||
              Boolean(forgeRecipe.materials.legendary) ||
              Boolean(forgeRecipe.materials.mythical)) && (
              <div className="flex flex-wrap gap-1">
                {forgeRecipe.requiredItems.map((req, idx) => (
                  <span
                    key={`req-${idx}`}
                    className="rounded border border-violet-400/35 bg-violet-500/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-violet-100"
                  >
                    {req.count}× {req.name}
                  </span>
                ))}
                {forgeRecipe.dungeonItems.map((di, idx) => (
                  <span
                    key={`di-${idx}`}
                    className="rounded border border-fuchsia-400/35 bg-fuchsia-500/12 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-fuchsia-200"
                  >
                    {formatConciseDungeonItem(di)}
                  </span>
                ))}
                {forgeRecipe.materials.common ? (
                  <span className="rounded border border-slate-400/40 bg-slate-500/18 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-slate-200">
                    {forgeRecipe.materials.common} Common
                  </span>
                ) : null}
                {forgeRecipe.materials.rare ? (
                  <span className="rounded border border-sky-300/45 bg-sky-400/15 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-sky-200">
                    {forgeRecipe.materials.rare} Rare
                  </span>
                ) : null}
                {forgeRecipe.materials.legendary ? (
                  <span className="rounded border border-amber-400/50 bg-amber-500/18 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-amber-200">
                    {forgeRecipe.materials.legendary} Legendary
                  </span>
                ) : null}
                {forgeRecipe.materials.mythical ? (
                  <span className="rounded border border-rose-400/50 bg-rose-500/20 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-rose-200">
                    {forgeRecipe.materials.mythical} Mythical
                  </span>
                ) : null}
              </div>
            )}

            {/* Blueprint Source */}
            {forgeRecipe.blueprintRequired && forgeRecipe.blueprintSource && (
              <p className="border-t border-violet-400/20 pt-1 text-[10px] leading-snug text-violet-200/85">
                <span className="font-semibold text-amber-300/90">Blueprint:</span>{' '}
                {forgeRecipe.blueprintSource}
              </p>
            )}
          </div>
        )}

        {/* In-Game Lore Description */}
        {data.description && (
          <p className="border-t border-[#1b2238] pt-2 text-[11px] leading-relaxed italic text-slate-400">
            {data.description}
          </p>
        )}

        {/* Footer: Feed Power / Forgefire */}
        {(data.feedPower !== undefined || (!forgeRecipe && data.forgefire !== undefined)) && (
          <div className="flex items-center justify-between border-t border-[#171d30] pt-1.5 font-mono-stat text-[10px] text-slate-400">
            {data.feedPower !== undefined ? (
              <span>
                Feed Power: <strong className="text-slate-200">{data.feedPower}</strong>
              </span>
            ) : (
              <span />
            )}
            {!forgeRecipe && data.forgefire !== undefined && (
              <span className="inline-flex items-center gap-1 text-violet-300">
                <Hammer className="h-3 w-3" />
                Forge: <strong>{data.forgefire}</strong>
              </span>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
