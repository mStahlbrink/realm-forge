import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Bell,
  Compass,
  Flame,
  Lightbulb,
  MapPin,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
  Square,
  Swords,
  Timer,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  REALM_BIOMES,
  findDungeonByName,
  getDungeonsForBiome,
  type RealmBiome,
} from '../data/dungeons';
import {
  BIOME_OVERWORLD_META,
  CALBRIK_SPAWN_MILESTONES,
  REALM_EVENT_WHITES,
  RESPAWN_TIMER_PRESETS,
  type BiomeOverworldMeta,
  type CalbrikMilestone,
  type RealmEventBoss,
} from '../data/realmMap';
import { getStatPotionMeta } from '../data/statPotions';
import { ItemSprite } from './RotmgSprites';

export interface RealmBiomeMapPanelProps {
  onSelectBiome: (biomeName: string) => void;
  onOpenLootFinder: (dungeonQuery: string) => void;
}

type EventFilter = 'All' | 'Veteran' | 'Adept';

interface TimerSpot {
  id: string;
  spotNumber: number;
  status: 'idle' | 'running' | 'ready';
  endAtMs: number | null;
  durationMs: number;
}

interface LatitudeBandConfig {
  id: 'veteran' | 'adept' | 'starter';
  directionTag: string;
  title: string;
  beaconLabel: string;
  dropHighlight: string;
  biomeNames: string[];
  bandShell: string;
  headerBorder: string;
  beaconDot: string;
  beaconBadge: string;
  cardBorder: string;
  cardHover: string;
  portalBadge: string;
}

const LATITUDE_BANDS: LatitudeBandConfig[] = [
  {
    id: 'veteran',
    directionTag: 'NORTH',
    title: 'Veteran Biomes (5)',
    beaconLabel: 'Dark Indigo Beacon',
    dropHighlight: 'Drops Overworld LIFE / MANA + Exalt Portals',
    biomeNames: [
      'Carboniferous',
      'Floral Escape',
      'Runic Tundra',
      'Sanguine Forest',
      'Deep Sea Abyss',
    ],
    bandShell:
      'border-indigo-400/35 bg-gradient-to-b from-indigo-950/35 via-[#0e1224]/92 to-[#0b0f1c]/95',
    headerBorder: 'border-indigo-400/25',
    beaconDot:
      'bg-indigo-400 ring-4 ring-indigo-500/20 shadow-[0_0_10px_rgba(129,140,248,0.85)]',
    beaconBadge: 'border-indigo-400/45 bg-indigo-500/15 text-indigo-200',
    cardBorder: 'border-indigo-500/25 bg-[#0c1020]/90',
    cardHover:
      'hover:border-indigo-400/70 hover:bg-[#121831] hover:shadow-lg hover:shadow-indigo-950/50',
    portalBadge: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200',
  },
  {
    id: 'adept',
    directionTag: 'MID-REALM',
    title: 'Adept Biomes (7)',
    beaconLabel: 'Medium Blue Beacon',
    dropHighlight: 'Drops Overworld Rainbow Stat Pots',
    biomeNames: [
      'Abandoned City',
      'Sprite Forest',
      'Coral Reefs',
      'Shipwreck Cove',
      'Dead Church',
      'Haunted Hallows',
      'Risen Hell',
    ],
    bandShell:
      'border-blue-400/35 bg-gradient-to-b from-blue-950/30 via-[#0d1323]/92 to-[#0b0f1c]/95',
    headerBorder: 'border-blue-400/25',
    beaconDot:
      'bg-blue-400 ring-4 ring-blue-500/20 shadow-[0_0_10px_rgba(96,165,250,0.85)]',
    beaconBadge: 'border-blue-400/45 bg-blue-500/15 text-blue-200',
    cardBorder: 'border-blue-500/25 bg-[#0c1020]/90',
    cardHover:
      'hover:border-blue-400/70 hover:bg-[#111930] hover:shadow-lg hover:shadow-blue-950/50',
    portalBadge: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
  },
  {
    id: 'starter',
    directionTag: 'SOUTH SHORE',
    title: 'Starter Biomes (9)',
    beaconLabel: 'Cyan Beacon',
    dropHighlight: "Lv. 1–20 + Adventurer's Scarf",
    biomeNames: [
      'High Plains',
      'High Forest',
      'High Desert',
      'Mid Plains',
      'Mid Desert',
      'Nature Ruins',
      'Low Forest',
      'Undead Forest',
      'Beach',
    ],
    bandShell:
      'border-cyan-400/30 bg-gradient-to-b from-cyan-950/25 via-[#0c1321]/92 to-[#0a0f1a]/95',
    headerBorder: 'border-cyan-400/20',
    beaconDot:
      'bg-cyan-400 ring-4 ring-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.85)]',
    beaconBadge: 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200',
    cardBorder: 'border-cyan-500/20 bg-[#0b101d]/90',
    cardHover:
      'hover:border-cyan-400/65 hover:bg-[#10192b] hover:shadow-lg hover:shadow-cyan-950/50',
    portalBadge: 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200',
  },
];

const MAX_SPOTS_PER_PRESET = 4;

const REALM_BIOME_BY_NAME: Record<string, RealmBiome> = Object.fromEntries(
  REALM_BIOMES.map((biome) => [biome.name, biome]),
);

const PORTAL_COUNT_BY_BIOME: Record<string, number> = Object.fromEntries(
  REALM_BIOMES.map((biome) => [biome.name, getDungeonsForBiome(biome.name).length]),
);

const CALBRIK_ACCENT_STYLES: Record<
  CalbrikMilestone['accent'],
  {
    card: string;
    topBar: string;
    pill: string;
    step: string;
  }
> = {
  cyan: {
    card: 'border-cyan-400/35 bg-gradient-to-b from-cyan-500/[0.08] to-[#0b0e18]',
    topBar: 'from-cyan-400 via-cyan-300/60 to-transparent',
    pill: 'border-cyan-400/50 bg-cyan-500/18 text-cyan-100',
    step: 'text-cyan-300/80',
  },
  emerald: {
    card: 'border-emerald-400/40 bg-gradient-to-b from-emerald-500/[0.09] to-[#0b0e18]',
    topBar: 'from-emerald-400 via-emerald-300/60 to-transparent',
    pill: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-100',
    step: 'text-emerald-300/80',
  },
  amber: {
    card: 'border-amber-400/40 bg-gradient-to-b from-amber-500/[0.09] to-[#0b0e18]',
    topBar: 'from-amber-400 via-amber-300/60 to-transparent',
    pill: 'border-amber-400/50 bg-amber-500/18 text-amber-100',
    step: 'text-amber-300/80',
  },
  rose: {
    card: 'border-rose-400/40 bg-gradient-to-b from-rose-500/[0.09] to-[#0b0e18]',
    topBar: 'from-rose-400 via-rose-300/60 to-transparent',
    pill: 'border-rose-400/50 bg-rose-500/18 text-rose-100',
    step: 'text-rose-300/80',
  },
};

function formatCountdown(ms: number): string {
  const clampedSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(clampedSec / 60);
  const secs = clampedSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function createInitialSpots(): Record<string, TimerSpot[]> {
  return Object.fromEntries(
    RESPAWN_TIMER_PRESETS.map((preset) => [
      preset.id,
      [
        {
          id: `${preset.id}-spot-1`,
          spotNumber: 1,
          status: 'idle',
          endAtMs: null,
          durationMs: preset.respawnSeconds * 1000,
        },
      ],
    ]),
  );
}

function primeAudioContext(ctxRef: { current: AudioContext | null }): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = ctxRef.current ?? new AudioCtx();
    ctxRef.current = ctx;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
  } catch {
    // Ignore Web Audio errors in restricted environments.
  }
}

function playRespawnChime(ctxRef: { current: AudioContext | null }): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = ctxRef.current ?? new AudioCtx();
    ctxRef.current = ctx;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const start = ctx.currentTime;
    const notes = [783.99, 1046.5, 1318.51]; // G5 -> C6 -> E6 soft crystalline bell
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const noteStart = start + idx * 0.11;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, noteStart);

      gain.gain.setValueAtTime(0.0001, noteStart);
      gain.gain.exponentialRampToValueAtTime(0.11, noteStart + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.42);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(noteStart);
      osc.stop(noteStart + 0.45);
    });
  } catch {
    // Web Audio may be unavailable or blocked; fail silently.
  }
}

export function RealmBiomeMapPanel({
  onSelectBiome,
  onOpenLootFinder,
}: RealmBiomeMapPanelProps) {
  const [spotsByPreset, setSpotsByPreset] =
    useState<Record<string, TimerSpot[]>>(createInitialSpots);
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [eventFilter, setEventFilter] = useState<EventFilter>('All');

  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef<boolean>(soundEnabled);
  soundEnabledRef.current = soundEnabled;
  const prevReadyIdsRef = useRef<Set<string>>(new Set());

  // Cleanup Web Audio context on unmount
  useEffect(() => {
    return () => {
      try {
        if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
          void audioCtxRef.current.close();
        }
      } catch {
        // Ignore cleanup errors
      }
    };
  }, []);

  // Play respawn chime whenever any spot newly enters 'ready' state
  useEffect(() => {
    const currentReadyIds = new Set<string>();
    let newlyReady = false;

    for (const spots of Object.values(spotsByPreset)) {
      for (const spot of spots) {
        if (spot.status === 'ready') {
          currentReadyIds.add(spot.id);
          if (!prevReadyIdsRef.current.has(spot.id)) {
            newlyReady = true;
          }
        }
      }
    }

    prevReadyIdsRef.current = currentReadyIds;

    if (newlyReady && soundEnabledRef.current) {
      playRespawnChime(audioCtxRef);
    }
  }, [spotsByPreset]);

  const hasRunningTimers = useMemo(
    () =>
      Object.values(spotsByPreset).some((spots) =>
        spots.some((s) => s.status === 'running'),
      ),
    [spotsByPreset],
  );

  const activeTimerSummary = useMemo(() => {
    let running = 0;
    let ready = 0;
    for (const spots of Object.values(spotsByPreset)) {
      for (const spot of spots) {
        if (spot.status === 'running') running += 1;
        if (spot.status === 'ready') ready += 1;
      }
    }
    return { running, ready };
  }, [spotsByPreset]);

  // Drift-free wall-clock ticker using Date.now()
  useEffect(() => {
    if (!hasRunningTimers) return;

    const tick = () => {
      const current = Date.now();
      setNowMs(current);

      setSpotsByPreset((prev) => {
        let changed = false;
        const next: Record<string, TimerSpot[]> = {};

        for (const [presetId, spots] of Object.entries(prev)) {
          let presetChanged = false;
          const updatedSpots = spots.map((spot) => {
            if (
              spot.status === 'running' &&
              spot.endAtMs !== null &&
              current >= spot.endAtMs
            ) {
              changed = true;
              presetChanged = true;
              return {
                ...spot,
                status: 'ready' as const,
                endAtMs: null,
              };
            }
            return spot;
          });
          next[presetId] = presetChanged ? updatedSpots : spots;
        }

        return changed ? next : prev;
      });
    };

    tick();
    const intervalId = window.setInterval(tick, 500);
    return () => window.clearInterval(intervalId);
  }, [hasRunningTimers]);

  const handleStartSpot = (presetId: string, spotId: string) => {
    if (soundEnabledRef.current) {
      primeAudioContext(audioCtxRef);
    }
    const startNow = Date.now();
    setNowMs(startNow);
    setSpotsByPreset((prev) => ({
      ...prev,
      [presetId]: (prev[presetId] ?? []).map((spot) =>
        spot.id === spotId
          ? {
              ...spot,
              status: 'running',
              endAtMs: startNow + spot.durationMs,
            }
          : spot,
      ),
    }));
  };

  const handleStopSpot = (presetId: string, spotId: string) => {
    setSpotsByPreset((prev) => ({
      ...prev,
      [presetId]: (prev[presetId] ?? []).map((spot) =>
        spot.id === spotId
          ? {
              ...spot,
              status: 'idle',
              endAtMs: null,
            }
          : spot,
      ),
    }));
  };

  const handleAddSpot = (presetId: string, respawnSeconds: number) => {
    setSpotsByPreset((prev) => {
      const existing = prev[presetId] ?? [];
      if (existing.length >= MAX_SPOTS_PER_PRESET) return prev;

      const usedNums = new Set(existing.map((s) => s.spotNumber));
      let nextNum = 1;
      while (usedNums.has(nextNum) && nextNum <= MAX_SPOTS_PER_PRESET) {
        nextNum += 1;
      }

      const newSpot: TimerSpot = {
        id: `${presetId}-spot-${nextNum}-${Date.now()}`,
        spotNumber: nextNum,
        status: 'idle',
        endAtMs: null,
        durationMs: respawnSeconds * 1000,
      };

      return {
        ...prev,
        [presetId]: [...existing, newSpot],
      };
    });
  };

  const handleRemoveSpot = (presetId: string, spotId: string) => {
    setSpotsByPreset((prev) => {
      const existing = prev[presetId] ?? [];
      if (existing.length <= 1) return prev;
      return {
        ...prev,
        [presetId]: existing.filter((s) => s.id !== spotId),
      };
    });
  };

  const eventCounts = useMemo(() => {
    let veteran = 0;
    let adept = 0;
    for (const boss of REALM_EVENT_WHITES) {
      if (boss.biomeTier === 'Veteran') veteran += 1;
      else adept += 1;
    }
    return {
      All: REALM_EVENT_WHITES.length,
      Veteran: veteran,
      Adept: adept,
    };
  }, []);

  const filteredEvents = useMemo(() => {
    if (eventFilter === 'All') return REALM_EVENT_WHITES;
    return REALM_EVENT_WHITES.filter((boss) => boss.biomeTier === eventFilter);
  }, [eventFilter]);

  return (
    <div className="space-y-6">
      {/* =================================================================== */}
      {/* SECTION 1: VISUAL NORTH-TO-SOUTH REALM REWORK BIOME TIER MAP        */}
      {/* =================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] bg-vault-grid shadow-xl shadow-black/40">
        {/* Top Header */}
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#13182b]/95 via-[#101421]/95 to-[#13182b]/95 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-400/45 bg-indigo-500/15 text-indigo-300">
                  <Compass className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50 sm:text-xl">
                  North-to-South Realm Rework Biome Map
                </h3>
                <span className="rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-amber-200">
                  Authentic Latitude Layout
                </span>
              </div>
              <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">
                Matches the in-game Realm Rework map from{' '}
                <span className="font-semibold text-indigo-300">North Veteran Endgame</span> down
                through{' '}
                <span className="font-semibold text-blue-300">Mid-Realm Adept</span> to the{' '}
                <span className="font-semibold text-cyan-300">South Shore Spawn</span>. Click any
                biome tile to filter its dungeon portals and dropping mobs.
              </p>
            </div>

            {/* Beacon Legend */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-[#090b12]/90 px-2.5 py-1 font-mono-stat text-[11px] text-indigo-200">
                <span className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_6px_rgba(129,140,248,0.8)]" />
                Veteran · LIFE/MANA
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-400/35 bg-[#090b12]/90 px-2.5 py-1 font-mono-stat text-[11px] text-blue-200">
                <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.8)]" />
                Adept · Rainbow Pots
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-[#090b12]/90 px-2.5 py-1 font-mono-stat text-[11px] text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
                Starter · Lv. 1–20
              </span>
            </div>
          </div>
        </div>

        {/* Latitude Map Stack */}
        <div className="space-y-4 p-4 sm:p-5">
          {/* North Pole Compass Marker */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-indigo-400/30 bg-[#090b12]/90 px-3.5 py-2">
            <div className="flex items-center gap-2 font-mono-stat text-[11px] font-bold uppercase tracking-widest text-indigo-300">
              <ArrowUp className="h-3.5 w-3.5" />
              <span>NORTH · ENDGAME FRONTIER (HIGHEST DIFFICULTY &amp; EXALT PORTALS)</span>
            </div>
            <span className="hidden font-mono-stat text-[10px] uppercase tracking-wider text-slate-500 sm:inline">
              21 Biomes Mapped
            </span>
          </div>

          {LATITUDE_BANDS.map((band, bandIdx) => (
            <div key={band.id} className="space-y-3">
              {/* Latitude Band Container */}
              <div className={`overflow-hidden rounded-xl border ${band.bandShell}`}>
                {/* Band Header */}
                <div
                  className={`flex flex-col gap-2 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${band.headerBorder}`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${band.beaconDot}`} />
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-widest ${band.beaconBadge}`}
                    >
                      {band.directionTag}
                    </span>
                    <h4 className="font-display text-base font-bold tracking-wide text-slate-50">
                      {band.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono-stat text-[11px]">
                    <span className="rounded-md border border-[#242e4d] bg-[#090b12]/80 px-2 py-0.5 text-slate-300">
                      {band.beaconLabel}
                    </span>
                    <span className="text-slate-300">{band.dropHighlight}</span>
                  </div>
                </div>

                {/* Biome Cards Grid */}
                <div className="grid grid-cols-1 gap-3 p-3.5 sm:grid-cols-2 xl:grid-cols-3">
                  {band.biomeNames.map((biomeName) => {
                    const biome = REALM_BIOME_BY_NAME[biomeName];
                    const meta: BiomeOverworldMeta | undefined =
                      BIOME_OVERWORLD_META[biomeName];
                    const portalCount = PORTAL_COUNT_BY_BIOME[biomeName] ?? 0;

                    return (
                      <button
                        key={biomeName}
                        type="button"
                        onClick={() => onSelectBiome(biomeName)}
                        className={`group flex flex-col rounded-xl border p-3.5 text-left transition-all focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${band.cardBorder} ${band.cardHover}`}
                      >
                        {/* Biome Title + Portal Count */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={`h-2 w-2 shrink-0 rounded-full ${band.beaconDot}`}
                            />
                            <span className="truncate font-display text-sm font-bold tracking-wide text-slate-50 transition-colors group-hover:text-amber-200 sm:text-[15px]">
                              {biome?.name ?? biomeName}
                            </span>
                          </div>

                          <span
                            className={`shrink-0 rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold ${band.portalBadge}`}
                          >
                            {portalCount} {portalCount === 1 ? 'portal' : 'portals'}
                          </span>
                        </div>

                        {/* Overworld Stat Pot Drops */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1">
                          {meta && meta.overworldPots.length > 0 ? (
                            <>
                              <span className="mr-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider text-slate-500">
                                Pots:
                              </span>
                              {meta.overworldPots.map((pot) => {
                                const potMeta = getStatPotionMeta(pot);
                                if (!potMeta) {
                                  return (
                                    <span
                                      key={pot}
                                      className="inline-flex items-center rounded border border-[#2a3456] bg-[#090b12] px-1.5 py-0.5 font-mono-stat text-[10px] font-bold tracking-wider text-slate-300"
                                    >
                                      {pot}
                                    </span>
                                  );
                                }
                                return (
                                  <span
                                    key={pot}
                                    title={potMeta.fullName}
                                    className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold tracking-wider ${potMeta.chipClass}`}
                                  >
                                    <img
                                      src={potMeta.sprite}
                                      alt={potMeta.fullName}
                                      loading="lazy"
                                      className="h-3.5 w-3.5 shrink-0 object-contain [image-rendering:pixelated]"
                                    />
                                    <span>{potMeta.shortLabel}</span>
                                  </span>
                                );
                              })}
                            </>
                          ) : (
                            <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold text-cyan-200/90">
                              Lv. 1–20 · Adventurer&apos;s Scarf
                            </span>
                          )}
                        </div>

                        {/* Notable Events Chips */}
                        {meta && meta.notableEvents.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {meta.notableEvents.slice(0, 4).map((eventName) => (
                              <span
                                key={eventName}
                                className="rounded border border-[#232d4c] bg-[#090b12]/85 px-1.5 py-0.5 text-[10px] font-medium text-slate-300"
                              >
                                {eventName}
                              </span>
                            ))}
                            {meta.notableEvents.length > 4 && (
                              <span className="rounded border border-[#232d4c] bg-[#090b12]/85 px-1.5 py-0.5 font-mono-stat text-[10px] text-slate-400">
                                +{meta.notableEvents.length - 4} more
                              </span>
                            )}
                          </div>
                        )}

                        {/* Short Note */}
                        <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-400">
                          {meta?.shortNote ?? biome?.summary}
                        </p>

                        {/* Hover Affordance Footer */}
                        <div className="mt-auto flex items-center justify-between border-t border-[#1a2238] pt-2.5 text-[11px] font-semibold text-slate-400 transition-colors group-hover:text-amber-200">
                          <span className="font-display tracking-wide">
                            Click to filter portals
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Latitude Transition Divider */}
              {bandIdx < LATITUDE_BANDS.length - 1 && (
                <div className="flex items-center justify-center gap-3 px-2 py-0.5">
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#273255] to-transparent" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#232d4d] bg-[#090b12] px-3 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    <ArrowUp className="h-3 w-3 text-indigo-300" />
                    <span>
                      {bandIdx === 0
                        ? 'North: Veteran · South: Adept'
                        : 'North: Adept · South: Starter Shore'}
                    </span>
                    <ArrowDown className="h-3 w-3 text-cyan-300" />
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#273255] to-transparent" />
                </div>
              )}
            </div>
          ))}

          {/* South Shore Compass Marker */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-400/30 bg-[#090b12]/90 px-3.5 py-2">
            <div className="flex items-center gap-2 font-mono-stat text-[11px] font-bold uppercase tracking-widest text-cyan-300">
              <ArrowDown className="h-3.5 w-3.5" />
              <span>SOUTH SHORE · LEVEL 1 BEACH SPAWN (PUSH NORTH AS YOU LEVEL &amp; MAX)</span>
            </div>
            <span className="hidden font-mono-stat text-[10px] uppercase tracking-wider text-slate-500 sm:inline">
              South → North Progression
            </span>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: INTERACTIVE LIVE 8-MINUTE RESPAWN TIMERS                 */}
      {/* =================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#13182b] via-[#101421] to-[#13182b] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-400/45 bg-emerald-500/15 text-emerald-300">
                  <Timer className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50 sm:text-xl">
                  Live 8-Minute Respawn Timers
                </h3>
                {activeTimerSummary.running > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-0.5 font-mono-stat text-[10px] font-bold text-cyan-200">
                    <Radio className="h-3 w-3 animate-pulse" />
                    {activeTimerSummary.running} Active
                  </span>
                )}
                {activeTimerSummary.ready > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-0.5 font-mono-stat text-[10px] font-bold text-emerald-200 animate-pulse">
                    <Bell className="h-3 w-3" />
                    {activeTimerSummary.ready} Respawned!
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 sm:text-sm">
                Wall-clock synced (<code className="font-mono-stat text-slate-300">Date.now()</code>
                ) multi-spot timers so background tab throttling never drifts while farming in-game.
              </p>
            </div>

            {/* Audio Chime Toggle */}
            <button
              type="button"
              onClick={() => {
                setSoundEnabled((prev) => {
                  const next = !prev;
                  if (next) {
                    playRespawnChime(audioCtxRef);
                  }
                  return next;
                });
              }}
              className={`inline-flex shrink-0 items-center gap-2 self-start rounded-xl border px-3.5 py-2 font-display text-xs font-semibold tracking-wide transition-all sm:self-center ${
                soundEnabled
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
                  : 'border-[#283354] bg-[#090b12] text-slate-400 hover:border-slate-500 hover:text-slate-200'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-emerald-300" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4 text-slate-500" />
                  <span>Muted</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 lg:grid-cols-2">
          {RESPAWN_TIMER_PRESETS.map((preset) => {
            const spots = spotsByPreset[preset.id] ?? [];
            const portalDungeon = findDungeonByName(preset.dungeonDropped);
            const canAddSpot = spots.length < MAX_SPOTS_PER_PRESET;

            return (
              <article
                key={preset.id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#222c4a] bg-[#0c101c] shadow-lg shadow-black/30"
              >
                {/* Preset Card Header */}
                <div className="border-b border-[#1c243d] bg-[#12172a] px-4 py-3.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2a3659] bg-[#090b12] p-1.5 shadow-inner shadow-black/60">
                        {portalDungeon ? (
                          <img
                            src={portalDungeon.sprite}
                            alt={preset.dungeonDropped}
                            loading="lazy"
                            className="h-8 w-8 object-contain [image-rendering:pixelated]"
                          />
                        ) : (
                          <Timer className="h-6 w-6 text-emerald-300" />
                        )}
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="font-display text-base font-bold tracking-wide text-slate-50">
                            {preset.mobName}
                          </h4>
                          <span className="rounded border border-amber-400/40 bg-amber-500/12 px-1.5 py-0.5 font-mono-stat text-[10px] font-bold text-amber-200">
                            {formatCountdown(preset.respawnSeconds * 1000)} Respawn
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                          <button
                            type="button"
                            onClick={() => onSelectBiome(preset.biome)}
                            title={`Filter ${preset.biome} portals`}
                            className="inline-flex items-center gap-1 rounded-md border border-cyan-400/40 bg-cyan-500/12 px-2 py-0.5 font-mono-stat text-[10px] font-bold text-cyan-200 transition-colors hover:border-cyan-300 hover:bg-cyan-500/22"
                          >
                            <MapPin className="h-3 w-3" />
                            <span>{preset.biome}</span>
                          </button>
                          <span className="text-slate-500">→</span>
                          <span className="font-display font-semibold text-slate-200">
                            {preset.dungeonDropped}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenLootFinder(
                          portalDungeon?.lootFinderQuery ?? preset.dungeonDropped,
                        )
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/12 px-2.5 py-1.5 font-display text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-300/70 hover:bg-cyan-500/22 hover:text-cyan-50"
                    >
                      <span>Loot</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {preset.dropRateNote}
                  </p>
                </div>

                {/* Timer Spots List */}
                <div className="flex-1 space-y-2.5 p-4">
                  {spots.map((spot) => {
                    const remainingMs =
                      spot.status === 'running' && spot.endAtMs !== null
                        ? Math.max(0, spot.endAtMs - nowMs)
                        : spot.status === 'ready'
                          ? 0
                          : spot.durationMs;

                    const elapsedPct =
                      spot.status === 'ready'
                        ? 100
                        : spot.status === 'running'
                          ? Math.min(
                              100,
                              Math.max(
                                0,
                                ((spot.durationMs - remainingMs) / spot.durationMs) * 100,
                              ),
                            )
                          : 0;

                    const isFinalMinute =
                      spot.status === 'running' && remainingMs <= 60_000;

                    return (
                      <div
                        key={spot.id}
                        className={`rounded-xl border p-3 transition-colors ${
                          spot.status === 'ready'
                            ? 'border-emerald-400/65 bg-emerald-500/[0.11] shadow-md shadow-emerald-950/50'
                            : spot.status === 'running'
                              ? isFinalMinute
                                ? 'border-amber-400/50 bg-amber-500/[0.07]'
                                : 'border-cyan-400/40 bg-[#10172b]'
                              : 'border-[#1f2842] bg-[#090c16]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2.5">
                          {/* Spot Label + Big Monospace Countdown */}
                          <div className="flex items-center gap-3">
                            <div className="flex flex-col">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono-stat text-[11px] font-bold uppercase tracking-wider text-slate-300">
                                  Spot #{spot.spotNumber}
                                </span>
                                <span
                                  className={`rounded px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase tracking-wider ${
                                    spot.status === 'ready'
                                      ? 'bg-emerald-500/25 text-emerald-200'
                                      : spot.status === 'running'
                                        ? isFinalMinute
                                          ? 'bg-amber-500/25 text-amber-200'
                                          : 'bg-cyan-500/20 text-cyan-200'
                                        : 'bg-[#171f35] text-slate-400'
                                  }`}
                                >
                                  {spot.status === 'ready'
                                    ? 'Ready'
                                    : spot.status === 'running'
                                      ? isFinalMinute
                                        ? 'Soon'
                                        : 'Counting'
                                      : 'Idle'}
                                </span>
                              </div>

                              {spot.status === 'ready' ? (
                                <div className="mt-0.5 flex items-center gap-2">
                                  <span className="animate-pulse font-mono-stat text-xl font-extrabold tracking-wider text-emerald-300 sm:text-2xl">
                                    RESPAWNED!
                                  </span>
                                  <span className="font-mono-stat text-xs text-emerald-200/80">
                                    00:00
                                  </span>
                                </div>
                              ) : (
                                <span
                                  className={`mt-0.5 font-mono-stat text-2xl font-extrabold tracking-wider sm:text-3xl ${
                                    spot.status === 'running'
                                      ? isFinalMinute
                                        ? 'text-amber-300'
                                        : 'text-cyan-200'
                                      : 'text-slate-300'
                                  }`}
                                >
                                  {formatCountdown(remainingMs)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex items-center gap-1.5">
                            {spot.status === 'idle' ? (
                              <button
                                type="button"
                                onClick={() => handleStartSpot(preset.id, spot.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/55 bg-emerald-500/20 px-3 py-1.5 font-display text-xs font-bold tracking-wide text-emerald-100 transition-all hover:border-emerald-300 hover:bg-emerald-500/30"
                              >
                                <Play className="h-3.5 w-3.5 fill-current" />
                                <span>Start 8:00</span>
                              </button>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleStartSpot(preset.id, spot.id)}
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-display text-xs font-bold tracking-wide transition-all ${
                                    spot.status === 'ready'
                                      ? 'border-emerald-400/65 bg-emerald-500/25 text-emerald-50 hover:bg-emerald-500/35'
                                      : 'border-amber-400/45 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25'
                                  }`}
                                >
                                  <RotateCcw className="h-3.5 w-3.5" />
                                  <span>Restart</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleStopSpot(preset.id, spot.id)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#2d385c] bg-[#0b0f1b] px-2.5 py-1.5 font-display text-xs font-semibold text-slate-300 transition-colors hover:border-rose-400/55 hover:bg-rose-500/15 hover:text-rose-200"
                                >
                                  <Square className="h-3 w-3 fill-current" />
                                  <span>Stop</span>
                                </button>
                              </>
                            )}

                            {spots.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleRemoveSpot(preset.id, spot.id)}
                                aria-label={`Remove Spot #${spot.spotNumber}`}
                                title={`Remove Spot #${spot.spotNumber}`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#273152] bg-[#0b0e18] text-slate-400 transition-colors hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#171f36]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              spot.status === 'ready'
                                ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                                : isFinalMinute
                                  ? 'bg-gradient-to-r from-amber-500 to-yellow-300'
                                  : 'bg-gradient-to-r from-cyan-500 to-indigo-400'
                            }`}
                            style={{ width: `${elapsedPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}

                  {/* Add Parallel Spot Controls */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="font-mono-stat text-[11px] text-slate-500">
                      Tracking {spots.length} / {MAX_SPOTS_PER_PRESET} parallel spawn spots
                    </span>
                    <button
                      type="button"
                      disabled={!canAddSpot}
                      onClick={() => handleAddSpot(preset.id, preset.respawnSeconds)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-display text-xs font-semibold transition-all ${
                        canAddSpot
                          ? 'border-[#2c385e] bg-[#11172b] text-slate-200 hover:border-cyan-400/55 hover:bg-cyan-500/15 hover:text-cyan-100'
                          : 'cursor-not-allowed border-[#1d243b] bg-[#0a0d16] text-slate-600'
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Spot</span>
                    </button>
                  </div>
                </div>

                {/* Pro Tip Footer */}
                <div className="mt-auto border-t border-[#1b233b] bg-amber-500/[0.05] px-4 py-3 text-xs leading-relaxed text-amber-100/90">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <p>
                      <span className="mr-1.5 font-display font-bold uppercase tracking-wider text-amber-300">
                        Loop Tip:
                      </span>
                      {preset.proTip}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: SEASON 29 COMMANDER CALBRIK (50% / 66% RULE) TRACKER     */}
      {/* =================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="h-0.5 w-full bg-gradient-to-r from-cyan-400 via-amber-400 to-rose-400" />
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#13182b] via-[#101421] to-[#13182b] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md border border-teal-400/45 bg-teal-500/15 px-2 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider text-teal-200">
                  <Flame className="h-3 w-3" />
                  Season 29 Rule
                </span>
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50 sm:text-xl">
                  Commander Calbrik (50% / 66% Rule) Tracker
                </h3>
              </div>
              <p className="text-xs text-slate-400 sm:text-sm">
                Read the Realm Score &amp; colored Alien UFO positions to scout Calbrik in seconds
                and open 12 Neo Wormholes in Runic Tundra.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenLootFinder('Commander Calbrik')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-teal-400/50 bg-teal-500/15 px-3.5 py-2 font-display text-xs font-bold tracking-wide text-teal-100 transition-all hover:border-teal-300 hover:bg-teal-500/25 sm:self-center"
            >
              <span>View Calbrik &amp; Neo Loot</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
          {CALBRIK_SPAWN_MILESTONES.map((milestone, idx) => {
            const styles = CALBRIK_ACCENT_STYLES[milestone.accent];
            return (
              <div
                key={milestone.percent}
                className={`relative flex flex-col overflow-hidden rounded-xl border p-4 ${styles.card}`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${styles.topBar}`}
                />
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 font-mono-stat text-xs font-extrabold tracking-wider ${styles.pill}`}
                  >
                    {milestone.percent}
                  </span>
                  <span className={`font-mono-stat text-[10px] font-bold ${styles.step}`}>
                    STEP 0{idx + 1}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-sm font-bold tracking-wide text-slate-50">
                  {milestone.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {milestone.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: HEROES OF ORYX & EVENT WHITE DROPS BY BIOME              */}
      {/* =================================================================== */}
      <section className="overflow-hidden rounded-2xl border border-[#1f2740] bg-[#101421] shadow-xl shadow-black/40">
        <div className="border-b border-[#1f2740] bg-gradient-to-r from-[#13182b] via-[#101421] to-[#13182b] px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-400/45 bg-purple-500/15 text-purple-300">
                  <Sparkles className="h-4 w-4" />
                </div>
                <h3 className="font-display text-lg font-bold tracking-wide text-slate-50 sm:text-xl">
                  Heroes of Oryx &amp; Event White Drops by Biome
                </h3>
              </div>
              <p className="text-xs text-slate-400 sm:text-sm">
                Every Realm Event boss, biome spawn, guaranteed portal, and signature Event White.
                Hover any item sprite for full in-game stats; click a biome chip to filter its
                portals.
              </p>
            </div>

            {/* Tier Filter Buttons */}
            <div
              role="group"
              aria-label="Filter Realm events by biome tier"
              className="inline-flex shrink-0 flex-wrap items-center gap-1.5 rounded-xl border border-[#242e4d] bg-[#090b12] p-1"
            >
              {(
                [
                  { id: 'All', label: `All Events (${eventCounts.All})` },
                  { id: 'Veteran', label: `Veteran (${eventCounts.Veteran})` },
                  { id: 'Adept', label: `Adept (${eventCounts.Adept})` },
                ] as const
              ).map((tab) => {
                const isActive = eventFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setEventFilter(tab.id)}
                    className={`rounded-lg px-3 py-1.5 font-display text-xs font-semibold tracking-wide transition-all ${
                      isActive
                        ? tab.id === 'Veteran'
                          ? 'bg-indigo-500/25 text-indigo-100 ring-1 ring-indigo-400/50'
                          : tab.id === 'Adept'
                            ? 'bg-blue-500/25 text-blue-100 ring-1 ring-blue-400/50'
                            : 'bg-amber-500/20 text-amber-100 ring-1 ring-amber-400/50'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 p-4 sm:p-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((boss) => (
            <EventBossCard
              key={boss.id}
              boss={boss}
              onSelectBiome={onSelectBiome}
              onOpenLootFinder={onOpenLootFinder}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

interface EventBossCardProps {
  boss: RealmEventBoss;
  onSelectBiome: (biomeName: string) => void;
  onOpenLootFinder: (dungeonQuery: string) => void;
}

function EventBossCard({
  boss,
  onSelectBiome,
  onOpenLootFinder,
}: EventBossCardProps) {
  const isVeteran = boss.biomeTier === 'Veteran';
  const portalDungeon = boss.portalDropped
    ? findDungeonByName(boss.portalDropped)
    : undefined;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border bg-[#0c101c] shadow-lg shadow-black/30 transition-colors ${
        isVeteran
          ? 'border-indigo-500/30 hover:border-indigo-400/55'
          : 'border-blue-500/25 hover:border-blue-400/50'
      }`}
    >
      {/* Top Tier Accent */}
      <div
        className={`h-0.5 w-full bg-gradient-to-r ${
          isVeteran
            ? 'from-indigo-400 via-purple-400/75 to-transparent'
            : 'from-blue-400 via-cyan-400/75 to-transparent'
        }`}
      />

      {/* Boss Header + Clickable Biomes */}
      <div className="border-b border-[#1a2238] bg-[#121729]/90 px-3.5 py-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-display text-sm font-bold tracking-wide text-slate-50 sm:text-base">
            {boss.bossName}
          </h4>
          <span
            className={`shrink-0 rounded border px-1.5 py-0.5 font-mono-stat text-[10px] font-bold uppercase tracking-wider ${
              isVeteran
                ? 'border-indigo-400/45 bg-indigo-500/15 text-indigo-200'
                : 'border-blue-400/45 bg-blue-500/15 text-blue-200'
            }`}
          >
            {boss.biomeTier}
          </span>
        </div>

        {/* Clickable Biome Chips */}
        <div className="mt-2 flex flex-wrap gap-1.5">
          {boss.biomes.map((biomeName) => (
            <button
              key={biomeName}
              type="button"
              onClick={() => onSelectBiome(biomeName)}
              title={`Filter ${biomeName} dungeon portals`}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-stat text-[10px] font-bold transition-all hover:brightness-125 ${
                isVeteran
                  ? 'border-indigo-400/35 bg-indigo-500/12 text-indigo-200'
                  : 'border-cyan-400/35 bg-cyan-500/12 text-cyan-200'
              }`}
            >
              <MapPin className="h-2.5 w-2.5 shrink-0" />
              <span>{biomeName}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Optional Portal Dropped Strip */}
      {boss.portalDropped && (
        <div className="flex items-center justify-between gap-2 border-b border-[#182035] bg-[#0a0d17] px-3.5 py-2">
          <div className="flex min-w-0 items-center gap-2">
            {portalDungeon ? (
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#283456] bg-[#090b12] p-0.5">
                <img
                  src={portalDungeon.sprite}
                  alt={boss.portalDropped}
                  loading="lazy"
                  className="h-5 w-5 object-contain [image-rendering:pixelated]"
                />
              </div>
            ) : null}
            <div className="min-w-0">
              <div className="font-mono-stat text-[9px] font-bold uppercase tracking-wider text-slate-500">
                Portal Dropped
              </div>
              <div className="truncate font-display text-xs font-semibold text-slate-200">
                {boss.portalDropped}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenLootFinder(portalDungeon?.lootFinderQuery ?? boss.portalDropped!)
            }
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-cyan-400/40 bg-cyan-500/12 px-2 py-1 font-display text-[11px] font-semibold text-cyan-200 transition-colors hover:border-cyan-300/70 hover:bg-cyan-500/22 hover:text-cyan-50"
          >
            <span>Loot</span>
            <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      )}

      {/* Event White Drops List */}
      <div className="flex-1 space-y-2.5 p-3.5">
        <div className="font-mono-stat text-[10px] font-bold uppercase tracking-widest text-purple-300/85">
          Event White {boss.eventWhites.length === 1 ? 'Drop' : 'Drops'}
        </div>

        <div className="space-y-2">
          {boss.eventWhites.map((white) => (
            <div
              key={`${boss.id}-${white.itemName}`}
              className="flex items-start gap-2.5 rounded-lg border border-purple-500/20 bg-[#121024]/75 p-2"
            >
              <ItemSprite
                itemName={white.itemName}
                slot={white.slot}
                tierKind="UT"
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-display text-xs font-bold text-purple-100 sm:text-[13px]">
                    {white.itemName}
                  </span>
                  <span className="rounded border border-purple-400/30 bg-purple-500/12 px-1.5 py-0.5 font-mono-stat text-[9px] font-bold uppercase text-purple-200/90">
                    {white.slot}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-300">
                  {white.shortNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Farming Note Footer */}
      <div className="mt-auto border-t border-[#192138] bg-[#090c15]/90 px-3.5 py-2.5 text-[11px] leading-relaxed text-slate-400">
        <div className="flex items-start gap-1.5">
          <Swords className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400/80" />
          <p>{boss.farmingNote}</p>
        </div>
      </div>
    </article>
  );
}
