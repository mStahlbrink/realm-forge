import { useEffect, useRef, useState } from 'react';
import { Dices, Layers, Search, Sparkles } from 'lucide-react';
import { EnchantRollSimulator } from './EnchantRollSimulator';
import { TarotArtifactsReference } from './TarotArtifactsReference';

export interface EnchantsViewProps {
  initialQuery?: string;
}

type EnchantsSubView = 'all' | 'simulator' | 'tarot';

export function EnchantsView({ initialQuery }: EnchantsViewProps) {
  const [subView, setSubView] = useState<EnchantsSubView>('all');
  const tarotSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const trimmed = initialQuery?.trim();
    if (!trimmed) return;
    setSubView((prev) => (prev === 'simulator' ? 'all' : prev));
    const timer = window.setTimeout(() => {
      tarotSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialQuery]);

  const trimmedQuery = initialQuery?.trim() ?? '';

  return (
    <div className="space-y-6">
      {/* Top Sub-View Pill Switcher Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#1f2740] bg-[#101421] px-4 py-3.5 shadow-lg shadow-black/35 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-purple-400/45 bg-purple-500/15 text-purple-300">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="font-display text-base font-bold tracking-wide text-slate-100 sm:text-lg">
              Enchants Studio &amp; Tarot Reference
            </h1>
            <p className="text-[11px] text-slate-400">
              Live odds simulator, optimal lock planner, and all 27 Tarot Cards
              &amp; Dungeon Artifacts
            </p>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Enchants tool view switcher"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-[#222c49] bg-[#090b12] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'all'}
            onClick={() => setSubView('all')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-display text-xs font-semibold transition-all ${
              subView === 'all'
                ? 'border-amber-400/60 bg-amber-500/18 text-amber-100 shadow-sm shadow-amber-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>All Enchants Tools</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subView === 'simulator'}
            onClick={() => setSubView('simulator')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-display text-xs font-semibold transition-all ${
              subView === 'simulator'
                ? 'border-fuchsia-400/60 bg-fuchsia-500/18 text-fuchsia-100 shadow-sm shadow-fuchsia-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Dices className="h-3.5 w-3.5" />
            <span>Roll Odds Simulator</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subView === 'tarot'}
            onClick={() => setSubView('tarot')}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-display text-xs font-semibold transition-all ${
              subView === 'tarot'
                ? 'border-cyan-400/60 bg-cyan-500/18 text-cyan-100 shadow-sm shadow-cyan-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Tarot Cards &amp; Artifacts (27)</span>
          </button>
        </div>
      </div>

      {/* Contextual Jump Banner when launched via Ctrl+K / initialQuery */}
      {trimmedQuery && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/45 bg-amber-500/[0.08] px-4 py-2.5 text-xs text-amber-100">
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span>
              Lookup synced for{' '}
              <strong className="font-mono-stat text-amber-200">
                &ldquo;{trimmedQuery}&rdquo;
              </strong>{' '}
              in Tarot &amp; Artifact Lookup below.
            </span>
          </div>
          {subView === 'all' && (
            <button
              type="button"
              onClick={() =>
                tarotSectionRef.current?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              className="rounded-lg border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 font-display text-[11px] font-bold text-amber-100 transition-colors hover:bg-amber-500/25"
            >
              Jump to Lookup
            </button>
          )}
        </div>
      )}

      {/* Roll Odds Simulator */}
      {(subView === 'all' || subView === 'simulator') && (
        <EnchantRollSimulator />
      )}

      {/* Tarot Cards & Artifacts Reference */}
      {(subView === 'all' || subView === 'tarot') && (
        <div ref={tarotSectionRef} className="scroll-mt-24">
          <TarotArtifactsReference initialLookupQuery={initialQuery} />
        </div>
      )}
    </div>
  );
}
