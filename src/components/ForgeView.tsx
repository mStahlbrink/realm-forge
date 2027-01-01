import { useEffect, useState } from 'react';
import { Zap } from 'lucide-react';
import { ForgeGuideSection } from './ForgeGuideSection';

export interface ForgeViewProps {
  initialQuery?: string;
}

interface QuickForgeJump {
  label: string;
  query: string;
  dotClass: string;
  hoverClass: string;
}

const QUICK_FORGE_JUMPS: QuickForgeJump[] = [
  {
    label: 'Amulet of Restoration',
    query: 'Amulet of Restoration',
    dotClass: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]',
    hoverClass: 'hover:border-amber-400/55 hover:bg-amber-500/12 hover:text-amber-100',
  },
  {
    label: 'Wand of Deliverance',
    query: 'Deliverance',
    dotClass: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]',
    hoverClass: 'hover:border-amber-400/55 hover:bg-amber-500/12 hover:text-amber-100',
  },
  {
    label: 'Vigor',
    query: 'Vigor',
    dotClass: 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.7)]',
    hoverClass: 'hover:border-amber-400/55 hover:bg-amber-500/12 hover:text-amber-100',
  },
  {
    label: 'Clockwork Repeater',
    query: 'Clockwork Repeater',
    dotClass: 'bg-orange-400 shadow-[0_0_6px_rgba(251,146,60,0.7)]',
    hoverClass: 'hover:border-orange-400/55 hover:bg-orange-500/12 hover:text-orange-100',
  },
  {
    label: 'Neo Reality Reactor',
    query: 'Neo Reality Reactor',
    dotClass: 'bg-teal-400 shadow-[0_0_6px_rgba(45,212,191,0.7)]',
    hoverClass: 'hover:border-teal-400/55 hover:bg-teal-500/12 hover:text-teal-100',
  },
  {
    label: 'The Forgotten Crown',
    query: 'The Forgotten Crown',
    dotClass: 'bg-fuchsia-400 shadow-[0_0_6px_rgba(232,121,249,0.7)]',
    hoverClass: 'hover:border-fuchsia-400/55 hover:bg-fuchsia-500/12 hover:text-fuchsia-100',
  },
];

export function ForgeView({ initialQuery }: ForgeViewProps) {
  const [jumpState, setJumpState] = useState<{
    query: string | undefined;
    nonce: number;
  }>({
    query: initialQuery,
    nonce: 0,
  });

  useEffect(() => {
    setJumpState((prev) => ({ query: initialQuery, nonce: prev.nonce }));
  }, [initialQuery]);

  const handleQuickJump = (query: string) => {
    setJumpState((prev) => ({ query, nonce: prev.nonce + 1 }));
  };

  return (
    <div className="space-y-6">
      {/* Compact Quick Forge Jump Pills */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#1f2740] bg-[#101421]/95 px-4 py-2.5 shadow-lg shadow-black/30">
        <span className="inline-flex items-center gap-1.5 font-mono-stat text-[11px] font-bold uppercase tracking-wider text-violet-300">
          <Zap className="h-3.5 w-3.5 text-amber-300" />
          <span>Quick Forge Jump</span>
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_FORGE_JUMPS.map((jump) => (
            <button
              key={jump.label}
              type="button"
              onClick={() => handleQuickJump(jump.query)}
              className={`inline-flex items-center gap-1.5 rounded-lg border border-[#232c47] bg-[#0b0e18] px-2.5 py-1 font-display text-xs font-semibold text-slate-300 transition-all ${jump.hoverClass}`}
            >
              <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${jump.dotClass}`} />
              <span>{jump.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Page 2026 Forge Blueprint & Material Guide */}
      <ForgeGuideSection key={jumpState.nonce} initialQuery={jumpState.query} />
    </div>
  );
}
