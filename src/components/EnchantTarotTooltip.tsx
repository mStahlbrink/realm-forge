import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Gem, Info, Sparkles } from 'lucide-react';
import {
  extractEnchantMentions,
  resolveEnchantTarot,
  type DustColor,
  type EnchantCategory,
  type EnchantTarotInfo,
  type TarotBoostMatch,
} from '../data/tarotEnchants';

interface CategoryAccent {
  topBar: string;
  border: string;
  titleText: string;
  pill: string;
}

const CATEGORY_ACCENTS: Record<EnchantCategory, CategoryAccent> = {
  Awakened: {
    topBar: 'from-amber-400 via-yellow-300 to-amber-500',
    border: 'border-amber-400/50',
    titleText: 'text-amber-200',
    pill: 'border-amber-400/55 bg-amber-500/20 text-amber-200',
  },
  Unique: {
    topBar: 'from-purple-400 via-fuchsia-400 to-purple-500',
    border: 'border-purple-400/50',
    titleText: 'text-purple-200',
    pill: 'border-purple-400/55 bg-purple-500/20 text-purple-200',
  },
  Casting: {
    topBar: 'from-cyan-400 via-sky-300 to-cyan-500',
    border: 'border-cyan-400/45',
    titleText: 'text-cyan-200',
    pill: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200',
  },
  Recovery: {
    topBar: 'from-cyan-400 via-sky-300 to-teal-400',
    border: 'border-cyan-400/45',
    titleText: 'text-cyan-200',
    pill: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200',
  },
  Weapon: {
    topBar: 'from-cyan-400 via-sky-300 to-blue-400',
    border: 'border-cyan-400/45',
    titleText: 'text-cyan-200',
    pill: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200',
  },
  Durability: {
    topBar: 'from-cyan-400 via-teal-300 to-cyan-500',
    border: 'border-cyan-400/45',
    titleText: 'text-cyan-200',
    pill: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200',
  },
  'Base Stat': {
    topBar: 'from-emerald-400 via-teal-300 to-emerald-500',
    border: 'border-emerald-400/45',
    titleText: 'text-emerald-200',
    pill: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
  },
  'Relative %': {
    topBar: 'from-emerald-400 via-teal-300 to-emerald-500',
    border: 'border-emerald-400/45',
    titleText: 'text-emerald-200',
    pill: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
  },
  Tradeoff: {
    topBar: 'from-emerald-400 via-lime-300 to-emerald-500',
    border: 'border-emerald-400/45',
    titleText: 'text-emerald-200',
    pill: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
  },
  'Multi-Stat': {
    topBar: 'from-emerald-400 via-teal-300 to-emerald-500',
    border: 'border-emerald-400/45',
    titleText: 'text-emerald-200',
    pill: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
  },
  Reward: {
    topBar: 'from-yellow-400 via-amber-300 to-yellow-500',
    border: 'border-yellow-400/50',
    titleText: 'text-yellow-200',
    pill: 'border-yellow-400/55 bg-yellow-500/20 text-yellow-200',
  },
};

const DUST_TEXT_CLASS: Record<DustColor, string> = {
  green: 'text-emerald-300',
  red: 'text-rose-300',
  purple: 'text-purple-300',
};

function getMultiplierBadgeStyle(match: TarotBoostMatch, isTarot: boolean): string {
  if (match.multiplier >= 30) {
    return 'border-amber-300/70 bg-amber-400/22 text-amber-100 shadow-[0_0_8px_rgba(251,191,36,0.28)]';
  }
  if (match.multiplier >= 15) {
    return isTarot
      ? 'border-amber-400/65 bg-amber-500/22 text-amber-200'
      : 'border-fuchsia-400/60 bg-fuchsia-500/22 text-fuchsia-200';
  }
  if (match.multiplier >= 7) {
    return 'border-purple-400/55 bg-purple-500/20 text-purple-200';
  }
  if (isTarot) {
    return 'border-amber-400/50 bg-amber-500/18 text-amber-200';
  }
  return 'border-cyan-400/45 bg-cyan-500/18 text-cyan-200';
}

interface EnchantTarotTooltipCardProps {
  info: EnchantTarotInfo;
  anchorRect: DOMRect;
}

function EnchantTarotTooltipCard({
  info,
  anchorRect,
}: EnchantTarotTooltipCardProps) {
  const tipRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number; ready: boolean }>({
    top: anchorRect.bottom + 10,
    left: anchorRect.left,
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

    let left = anchorRect.right + gap;
    let top = anchorRect.top - 12;

    if (left + rect.width > vw - margin) {
      const tryLeft = anchorRect.left - rect.width - gap;
      if (tryLeft >= margin) {
        left = tryLeft;
      } else {
        left = Math.max(
          margin,
          Math.min(anchorRect.left, vw - rect.width - margin),
        );
        const spaceBelow = vh - anchorRect.bottom - gap - margin;
        const spaceAbove = anchorRect.top - gap - margin;
        if (spaceBelow >= rect.height || spaceBelow >= spaceAbove) {
          top = anchorRect.bottom + gap;
        } else {
          top = anchorRect.top - rect.height - gap;
        }
      }
    }

    if (left + rect.width > vw - margin) {
      left = vw - rect.width - margin;
    }
    if (left < margin) {
      left = margin;
    }
    if (top + rect.height > vh - margin) {
      top = vh - rect.height - margin;
    }
    if (top < margin) {
      top = margin;
    }

    setPos({ top, left, ready: true });
  }, [anchorRect, info]);

  const accent = CATEGORY_ACCENTS[info.category];
  const artifacts = info.bestArtifacts.slice(0, 4);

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
      className={`pointer-events-none z-[9999] w-[356px] max-w-[92vw] overflow-hidden rounded-xl border ${accent.border} bg-[#0b0e18]/98 text-slate-100 shadow-[0_18px_48px_rgba(0,0,0,0.88)] backdrop-blur-md transition-opacity duration-100`}
    >
      {/* Top Category Accent Bar */}
      <div className={`h-1 w-full bg-gradient-to-r ${accent.topBar}`} />

      <div className="space-y-2 p-3">
        {/* Header: Enchant Display Name + Category Pill + Effect Description */}
        <div className="space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <h4
              className={`font-display text-sm leading-tight font-bold ${accent.titleText}`}
            >
              {info.displayName}
            </h4>
            <span
              className={`font-mono-stat shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${accent.pill}`}
            >
              {info.category}
            </span>
          </div>

          <div className="rounded-lg border border-[#1d253d] bg-[#111626] px-2.5 py-1.5 text-[11px] leading-snug text-slate-300">
            {info.effectDescription}
          </div>
        </div>

        {/* Section 1: Major Arcana Tarot Card (F2P) */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-300/95">
            <Sparkles className="h-3 w-3 text-amber-400" />
            <span>Major Arcana Tarot Card (F2P)</span>
          </div>

          {info.tarotCards.length > 0 ? (
            <div className="space-y-1">
              {info.tarotCards.map((m) => (
                <div
                  key={m.artifact.id}
                  className="flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-gradient-to-r from-amber-500/[0.08] via-[#101424] to-[#0d111e] p-2"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-amber-400/45 bg-gradient-to-br from-[#231b0e] to-[#080a12] shadow-[inset_0_0_10px_rgba(251,191,36,0.18)]">
                    <img
                      src={m.artifact.sprite}
                      alt={m.artifact.name}
                      className="h-9 w-9 shrink-0 object-contain [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="font-display text-xs font-bold leading-tight text-amber-100">
                        {m.artifact.name}
                      </span>
                      <span
                        className={`font-mono-stat shrink-0 rounded border px-1.5 py-[1px] text-[10px] font-extrabold ${getMultiplierBadgeStyle(
                          m,
                          true,
                        )}`}
                      >
                        {m.multiplierLabel}
                      </span>
                    </div>
                    <p className="text-[11px] leading-snug text-slate-200">
                      {m.reason}
                    </p>
                    <div className="inline-flex items-center rounded border border-[#232c48] bg-[#090c15] px-1.5 py-[1px] font-mono-stat text-[10px] text-slate-300">
                      <span className={DUST_TEXT_CLASS[m.artifact.dustColor]}>
                        {m.artifact.dustCost} {m.artifact.dustColor} dust
                      </span>
                      <span className="mx-1 text-slate-500">&bull;</span>
                      <span>{m.artifact.consumeChancePct}% consume</span>
                    </div>
                  </div>
                </div>
              ))}

              {info.noBaseTarotNote && (
                <div className="flex items-start gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/[0.07] px-2.5 py-1.5 text-[10px] leading-snug text-amber-200/95">
                  <AlertCircle className="mt-0.5 h-3 w-3 shrink-0 text-amber-400" />
                  <span>{info.noBaseTarotNote}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-start gap-2 rounded-lg border border-amber-400/30 bg-amber-500/[0.07] px-2.5 py-1.5 text-[11px] leading-snug text-amber-100/95">
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>
                {info.noBaseTarotNote ??
                  'No Major Arcana Tarot Card boosts this enchant — save your Green Dust and use a Dungeon Artifact or Premium Card instead.'}
              </span>
            </div>
          )}
        </div>

        {/* Section 2: Best Dungeon / Premium Artifacts */}
        {artifacts.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-purple-300/95">
              <Gem className="h-3 w-3 text-purple-400" />
              <span>Best Dungeon / Premium Artifacts</span>
            </div>

            <div className="space-y-1">
              {artifacts.map((m) => {
                const isPremium = m.artifact.kind === 'Premium Card';
                return (
                  <div
                    key={m.artifact.id}
                    className="flex items-start gap-2 rounded-lg border border-[#1f2842] bg-[#0e1322] p-1.5"
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        isPremium
                          ? 'border-amber-400/40 bg-gradient-to-br from-[#20190f] to-[#080a12]'
                          : 'border-purple-400/35 bg-gradient-to-br from-[#19132b] to-[#080a12]'
                      }`}
                    >
                      <img
                        src={m.artifact.sprite}
                        alt={m.artifact.name}
                        className="h-8 w-8 shrink-0 object-contain [image-rendering:pixelated] drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]"
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="flex min-w-0 flex-wrap items-center gap-1">
                          <span className="font-display text-xs font-bold leading-tight text-slate-100">
                            {m.artifact.name}
                          </span>
                          <span
                            className={`rounded border px-1 py-[1px] font-mono-stat text-[9px] font-semibold uppercase tracking-wide ${
                              isPremium
                                ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                                : 'border-purple-400/35 bg-purple-500/15 text-purple-200'
                            }`}
                          >
                            {m.artifact.kind}
                          </span>
                        </div>
                        <span
                          className={`font-mono-stat shrink-0 rounded border px-1.5 py-[1px] text-[10px] font-extrabold ${getMultiplierBadgeStyle(
                            m,
                            false,
                          )}`}
                        >
                          {m.multiplierLabel}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] leading-snug text-slate-200">
                        <span>{m.reason}</span>
                        {m.tierFilterNote && (
                          <span className="rounded border border-cyan-400/35 bg-cyan-500/12 px-1.5 py-[1px] font-mono-stat text-[9px] font-semibold text-cyan-200">
                            {m.tierFilterNote}
                          </span>
                        )}
                      </div>

                      <div className="text-[10px] leading-snug text-slate-400">
                        <span
                          className={
                            m.artifact.dustCost > 0
                              ? `font-mono-stat font-semibold ${DUST_TEXT_CLASS[m.artifact.dustColor]}`
                              : 'font-mono-stat font-semibold text-amber-200'
                          }
                        >
                          {m.artifact.dustCost > 0
                            ? `${m.artifact.dustCost} ${m.artifact.dustColor} dust`
                            : '0 extra dust'}
                        </span>
                        <span className="mx-1 text-slate-600">&bull;</span>
                        <span className="font-mono-stat">
                          {m.artifact.consumeChancePct}% consume
                        </span>
                        <span className="mx-1 text-slate-600">&bull;</span>
                        <span>{m.artifact.dropSource}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Rolling Tip */}
        {info.rollingTip && (
          <div className="flex items-start gap-1.5 border-t border-[#1b2238] pt-1.5 text-[10.5px] leading-snug text-slate-300">
            <Info className="mt-0.5 h-3 w-3 shrink-0 text-cyan-400" />
            <span>{info.rollingTip}</span>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

export interface EnchantTarotTriggerProps {
  enchantText: string;
  children: ReactNode;
  className?: string;
}

export function EnchantTarotTrigger({
  enchantText,
  children,
  className = '',
}: EnchantTarotTriggerProps) {
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);

  const handleOpen = useCallback(
    (e: MouseEvent<HTMLSpanElement> | FocusEvent<HTMLSpanElement>) => {
      setAnchorRect(e.currentTarget.getBoundingClientRect());
    },
    [],
  );

  const handleClose = useCallback(() => {
    setAnchorRect(null);
  }, []);

  useEffect(() => {
    if (!anchorRect) return;
    const dismiss = () => setAnchorRect(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('scroll', dismiss, true);
    window.addEventListener('resize', dismiss);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', dismiss, true);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anchorRect]);

  const info = useMemo(
    () => (anchorRect ? resolveEnchantTarot(enchantText) : null),
    [anchorRect, enchantText],
  );

  return (
    <>
      <span
        tabIndex={0}
        onMouseEnter={handleOpen}
        onMouseLeave={handleClose}
        onFocus={handleOpen}
        onBlur={handleClose}
        className={`cursor-help outline-none focus-visible:ring-1 focus-visible:ring-amber-400/70 ${className || 'inline-flex items-center'}`}
      >
        {children}
      </span>
      {anchorRect && info && (
        <EnchantTarotTooltipCard info={info} anchorRect={anchorRect} />
      )}
    </>
  );
}

export interface EnchantTipPillsProps {
  tipText: string;
}

export function EnchantTipPills({ tipText }: EnchantTipPillsProps) {
  const mentions = useMemo(() => extractEnchantMentions(tipText), [tipText]);

  if (mentions.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-amber-400/20 pt-1.5">
      <span className="font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-300/80">
        Tarot odds:
      </span>
      {mentions.map((mention) => (
        <EnchantTarotTrigger
          key={mention}
          enchantText={mention}
          className="inline-flex rounded-md"
        >
          <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-[#12101f]/90 px-2 py-0.5 text-[10px] font-semibold text-amber-200 transition-all hover:border-purple-400/70 hover:bg-purple-500/20 hover:text-white hover:shadow-[0_0_10px_rgba(192,132,252,0.28)]">
            <Sparkles className="h-2.5 w-2.5 shrink-0 text-amber-300" />
            <span>{mention}</span>
          </span>
        </EnchantTarotTrigger>
      ))}
    </div>
  );
}
