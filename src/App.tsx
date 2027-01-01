import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from 'react';
import {
  ArrowUpDown,
  Award,
  BookOpen,
  Compass,
  Filter,
  Flame,
  Hammer,
  Layers,
  Map,
  Menu,
  Package,
  PawPrint,
  RotateCcw,
  Search,
  Sparkles,
  Swords,
  Trophy,
} from 'lucide-react';
import { ALL_CLASSES, CLASS_BY_ID, buildDungeonIndex } from './data/classes';
import { META_2026_SECTIONS } from './data/meta2026';
import { useProgressStore } from './hooks/useProgressStore';
import {
  DEFAULT_CLASS_ID,
  buildUrlHash,
  readUrlHash,
  useUrlHashListener,
  writeUrlHash,
  type AppTab,
  type UrlRouteState,
} from './hooks/useUrlHashSync';
import { sortGearBySlot } from './utils/gearSort';
import { ClassSidebar } from './components/ClassSidebar';
import { ClassHeader } from './components/ClassHeader';
import { StageNavigator } from './components/StageNavigator';
import { GearCard } from './components/GearCard';
import { EndgameBuildStudio } from './components/EndgameBuildStudio';
import { ExaltationRoadmap } from './components/ExaltationRoadmap';
import type { CommandJumpAction } from './components/GlobalCommandPalette';
import type { EquipmentSlot, PriorityTag, StageId } from './types/rotmg';

const DungeonsView = lazy(() =>
  import('./components/DungeonsView').then((m) => ({ default: m.DungeonsView })),
);
const DungeonFinderView = lazy(() =>
  import('./components/DungeonFinderView').then((m) => ({
    default: m.DungeonFinderView,
  })),
);
const StSetsView = lazy(() =>
  import('./components/StSetsView').then((m) => ({ default: m.StSetsView })),
);
const PetsView = lazy(() =>
  import('./components/PetsView').then((m) => ({ default: m.PetsView })),
);
const FameQuestsView = lazy(() =>
  import('./components/FameQuestsView').then((m) => ({
    default: m.FameQuestsView,
  })),
);
const EnchantsView = lazy(() =>
  import('./components/EnchantsView').then((m) => ({ default: m.EnchantsView })),
);
const ForgeView = lazy(() =>
  import('./components/ForgeView').then((m) => ({ default: m.ForgeView })),
);
const MechanicsView = lazy(() =>
  import('./components/MechanicsView').then((m) => ({ default: m.MechanicsView })),
);
const MetaGuideView = lazy(() =>
  import('./components/MetaGuideView').then((m) => ({ default: m.MetaGuideView })),
);
const FreshRebuildView = lazy(() =>
  import('./components/FreshRebuildView').then((m) => ({
    default: m.FreshRebuildView,
  })),
);
const GlobalCommandPalette = lazy(() =>
  import('./components/GlobalCommandPalette').then((m) => ({
    default: m.GlobalCommandPalette,
  })),
);

interface NavTabConfig {
  id: AppTab;
  label: string;
  Icon: ComponentType<{ className?: string }>;
  activeClass: string;
}

const NAV_TABS: readonly NavTabConfig[] = [
  {
    id: 'progression',
    label: 'Class Guides',
    Icon: Swords,
    activeClass:
      'bg-amber-500/20 text-amber-200 border border-amber-500/40 shadow-sm shadow-amber-500/10',
  },
  {
    id: 'dungeons',
    label: 'Dungeons',
    Icon: Map,
    activeClass:
      'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40 shadow-sm shadow-emerald-500/10',
  },
  {
    id: 'loot',
    label: 'Loot Finder',
    Icon: Compass,
    activeClass:
      'bg-cyan-500/20 text-cyan-200 border border-cyan-500/40 shadow-sm shadow-cyan-500/10',
  },
  {
    id: 'st-sets',
    label: 'ST Sets',
    Icon: Package,
    activeClass:
      'bg-orange-500/20 text-orange-200 border border-orange-500/40 shadow-sm shadow-orange-500/10',
  },
  {
    id: 'pets',
    label: 'Pets',
    Icon: PawPrint,
    activeClass:
      'bg-pink-500/20 text-pink-200 border border-pink-500/40 shadow-sm shadow-pink-500/10',
  },
  {
    id: 'fame-quests',
    label: 'Fame Quests',
    Icon: Award,
    activeClass:
      'bg-rose-500/20 text-rose-200 border border-rose-400/45 shadow-sm shadow-rose-500/10',
  },
  {
    id: 'enchants',
    label: 'Enchants',
    Icon: Sparkles,
    activeClass:
      'bg-yellow-500/20 text-yellow-200 border border-yellow-400/45 shadow-sm shadow-yellow-500/10',
  },
  {
    id: 'forge',
    label: 'Forge',
    Icon: Hammer,
    activeClass:
      'bg-violet-500/20 text-violet-200 border border-violet-500/40 shadow-sm shadow-violet-500/10',
  },
  {
    id: 'mechanics',
    label: 'Mechanics',
    Icon: BookOpen,
    activeClass:
      'bg-sky-500/20 text-sky-200 border border-sky-400/45 shadow-sm shadow-sky-500/10',
  },
  {
    id: 'meta',
    label: '2026 Meta',
    Icon: Trophy,
    activeClass:
      'bg-purple-500/20 text-purple-200 border border-purple-500/40 shadow-sm shadow-purple-500/10',
  },
];

const SLOT_FILTERS: Array<'All' | EquipmentSlot> = [
  'All',
  'Weapon',
  'Ability',
  'Armor',
  'Ring',
  'Utility',
];

const PRIORITY_FILTERS: Array<'All' | PriorityTag> = [
  'All',
  'MUST HAVE',
  'GREAT',
  'SWAPOUT',
  'BUDGET',
  'AVOID',
];

function TabLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-[#1f2740] bg-[#101421]/90 p-6 sm:p-8 shadow-xl shadow-black/35 space-y-5"
    >
      <div className="flex items-center gap-3.5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10">
          <div className="h-4 w-4 rounded-full border-2 border-amber-400/30 border-t-amber-300 animate-spin" />
        </div>
        <div className="space-y-2 flex-1 max-w-md">
          <div className="h-4 w-44 rounded bg-[#1a2138] animate-pulse" />
          <div className="h-3 w-72 max-w-full rounded bg-[#141a2d] animate-pulse" />
        </div>
        <span className="sr-only">Loading view...</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-28 rounded-xl border border-[#1c233b] bg-[#0b0e18]/90 animate-pulse" />
        <div className="h-28 rounded-xl border border-[#1c233b] bg-[#0b0e18]/90 animate-pulse" />
      </div>
    </div>
  );
}

export default function App() {
  const { store, getClassState, setActiveStage, cycleExalt } =
    useProgressStore();

  const initialRoute = useMemo<UrlRouteState | null>(() => readUrlHash(), []);

  const [activeTab, setActiveTab] = useState<AppTab>(
    () => initialRoute?.tab ?? 'progression',
  );
  const [selectedClassId, setSelectedClassId] = useState<string>(
    () => initialRoute?.classId ?? DEFAULT_CLASS_ID,
  );
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Stage-level filters
  const [slotFilter, setSlotFilter] = useState<'All' | EquipmentSlot>('All');
  const [priorityFilter, setPriorityFilter] = useState<'All' | PriorityTag>('All');
  const [itemSearch, setItemSearch] = useState('');
  const [showAllStages, setShowAllStages] = useState(false);
  const [rebuildMode, setRebuildMode] = useState<boolean>(() =>
    Boolean(initialRoute?.tab === 'progression' && initialRoute.rebuildMode),
  );

  // Deep-jump filter state across secondary views
  const [dungeonsQuery, setDungeonsQuery] = useState<string>(() =>
    initialRoute?.tab === 'dungeons' ? (initialRoute.query ?? '') : '',
  );
  const [dungeonsBiome, setDungeonsBiome] = useState<string>(() =>
    initialRoute?.tab === 'dungeons' ? (initialRoute.biome ?? '') : '',
  );
  const [dungeonQuery, setDungeonQuery] = useState<string>(() =>
    initialRoute?.tab === 'loot' ? (initialRoute.query ?? '') : '',
  );
  const [stSetsQuery, setStSetsQuery] = useState<string>(() =>
    initialRoute?.tab === 'st-sets' ? (initialRoute.query ?? '') : '',
  );
  const [fameQuery, setFameQuery] = useState<string>(() =>
    initialRoute?.tab === 'fame-quests' && initialRoute.query
      ? initialRoute.query
      : '',
  );
  const [enchantsQuery, setEnchantsQuery] = useState<string>(() =>
    initialRoute?.tab === 'enchants' ? (initialRoute.query ?? '') : '',
  );
  const [forgeQuery, setForgeQuery] = useState<string>(() =>
    initialRoute?.tab === 'forge' ? (initialRoute.query ?? '') : '',
  );
  const [jumpNonce, setJumpNonce] = useState(0);

  const classGuide = CLASS_BY_ID[selectedClassId] ?? ALL_CLASSES[0];
  const classState = getClassState(classGuide.id);

  const hydratingStageRef = useRef<StageId | null>(
    initialRoute?.tab === 'progression' && !initialRoute.rebuildMode
      ? (initialRoute.stageId ?? null)
      : null,
  );
  const isInitialSyncRef = useRef(true);
  const listenerExpectedHashRef = useRef<string | null>(null);

  // Hydrate initial stage from deep-link URL hash once on mount
  useEffect(() => {
    if (
      initialRoute?.tab === 'progression' &&
      !initialRoute.rebuildMode &&
      initialRoute.stageId
    ) {
      setActiveStage(initialRoute.classId ?? DEFAULT_CLASS_ID, initialRoute.stageId);
    }
  }, [initialRoute, setActiveStage]);

  const routeToSync = useMemo<UrlRouteState>(() => {
    switch (activeTab) {
      case 'progression':
        return {
          tab: 'progression',
          classId: classGuide.id,
          stageId: classState.activeStage,
          rebuildMode,
        };
      case 'dungeons':
        return {
          tab: 'dungeons',
          query: dungeonsQuery || undefined,
          biome: dungeonsBiome || undefined,
        };
      case 'loot':
        return {
          tab: 'loot',
          query: dungeonQuery || undefined,
        };
      case 'st-sets':
        return {
          tab: 'st-sets',
          query: stSetsQuery || undefined,
        };
      case 'pets':
        return { tab: 'pets' };
      case 'fame-quests':
        return {
          tab: 'fame-quests',
          query: fameQuery || undefined,
        };
      case 'enchants':
        return {
          tab: 'enchants',
          query: enchantsQuery || undefined,
        };
      case 'forge':
        return {
          tab: 'forge',
          query: forgeQuery || undefined,
        };
      case 'mechanics':
        return { tab: 'mechanics' };
      case 'meta':
        return { tab: 'meta' };
    }
  }, [
    activeTab,
    classGuide.id,
    classState.activeStage,
    rebuildMode,
    dungeonsQuery,
    dungeonsBiome,
    dungeonQuery,
    stSetsQuery,
    fameQuery,
    enchantsQuery,
    forgeQuery,
  ]);

  // Write canonical URL hash on route changes
  useEffect(() => {
    if (hydratingStageRef.current !== null) {
      if (
        activeTab === 'progression' &&
        !rebuildMode &&
        classState.activeStage !== hydratingStageRef.current
      ) {
        return;
      }
      hydratingStageRef.current = null;
    }

    if (isInitialSyncRef.current) {
      isInitialSyncRef.current = false;
      writeUrlHash(routeToSync, 'replace');
      return;
    }

    const nextHash = buildUrlHash(routeToSync);
    const isFromHistory = listenerExpectedHashRef.current === nextHash;
    listenerExpectedHashRef.current = null;

    writeUrlHash(routeToSync, isFromHistory ? 'replace' : 'push');
  }, [activeTab, rebuildMode, classState.activeStage, routeToSync]);

  // Restore exact tab, class, stage, rebuild mode, and filters on Back/Forward
  useUrlHashListener((route) => {
    setActiveTab(route.tab);
    setMobileSidebarOpen(false);
    setJumpNonce((n) => n + 1);

    switch (route.tab) {
      case 'progression': {
        const targetClassId = route.classId ?? DEFAULT_CLASS_ID;
        const nextRebuild = Boolean(route.rebuildMode);
        setSelectedClassId(targetClassId);
        setRebuildMode(nextRebuild);
        setShowAllStages(false);
        if (!nextRebuild && route.stageId) {
          setActiveStage(targetClassId, route.stageId);
        }
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'progression',
          classId: targetClassId,
          stageId: route.stageId ?? getClassState(targetClassId).activeStage,
          rebuildMode: nextRebuild,
        });
        break;
      }
      case 'dungeons': {
        const q = route.query ?? '';
        const b = route.biome ?? '';
        setDungeonsQuery(q);
        setDungeonsBiome(b);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'dungeons',
          query: q || undefined,
          biome: b || undefined,
        });
        break;
      }
      case 'loot': {
        const q = route.query ?? '';
        setDungeonQuery(q);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'loot',
          query: q || undefined,
        });
        break;
      }
      case 'st-sets': {
        const q = route.query ?? '';
        setStSetsQuery(q);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'st-sets',
          query: q || undefined,
        });
        break;
      }
      case 'enchants': {
        const q = route.query ?? '';
        setEnchantsQuery(q);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'enchants',
          query: q || undefined,
        });
        break;
      }
      case 'forge': {
        const q = route.query ?? '';
        setForgeQuery(q);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'forge',
          query: q || undefined,
        });
        break;
      }
      case 'mechanics':
        listenerExpectedHashRef.current = buildUrlHash({ tab: 'mechanics' });
        break;
      case 'pets':
        listenerExpectedHashRef.current = buildUrlHash({ tab: 'pets' });
        break;
      case 'fame-quests': {
        const q = route.query ?? '';
        setFameQuery(q);
        listenerExpectedHashRef.current = buildUrlHash({
          tab: 'fame-quests',
          query: q || undefined,
        });
        break;
      }
      case 'meta':
        listenerExpectedHashRef.current = buildUrlHash({ tab: 'meta' });
        break;
    }
  });

  // Global Ctrl+K / Cmd+K / '/' keyboard shortcut for the Command Palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        return;
      }

      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const activeEl = document.activeElement as HTMLElement | null;
        const tagName = activeEl?.tagName?.toUpperCase();
        const isEditable =
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          Boolean(activeEl?.isContentEditable);
        if (!isEditable) {
          e.preventDefault();
          setPaletteOpen(true);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const dungeonIndex = useMemo(() => buildDungeonIndex(), []);

  const getClassExalts = (classId: string) => {
    const exalts = store.byClass[classId]?.exalts;
    return exalts ? Object.values(exalts).reduce((a, b) => a + b, 0) : 0;
  };

  const activeStage =
    classGuide.stages.find((s) => s.id === classState.activeStage) ??
    classGuide.stages[0];

  const handleSelectClass = useCallback((classId: string) => {
    setSelectedClassId(classId);
    setActiveTab('progression');
    setMobileSidebarOpen(false);
    setSlotFilter('All');
    setPriorityFilter('All');
    setItemSearch('');
  }, []);

  const handleDungeonJump = useCallback((dungeonName: string) => {
    setDungeonQuery(dungeonName);
    setActiveTab('loot');
    setJumpNonce((n) => n + 1);
  }, []);

  const handleSelectClassAndStage = useCallback(
    (classId: string, stageNumber: number) => {
      const guide = CLASS_BY_ID[classId];
      if (guide) {
        const targetStage =
          guide.stages.find((s) => s.stageNumber === stageNumber) ??
          guide.stages[0];
        setSelectedClassId(classId);
        setActiveStage(classId, targetStage.id);
        setShowAllStages(false);
        setRebuildMode(false);
        setActiveTab('progression');
      }
    },
    [setActiveStage],
  );

  const navigateToTab = useCallback(
    (
      tab:
        | 'enchants'
        | 'forge'
        | 'mechanics'
        | 'st-sets'
        | 'pets'
        | 'fame-quests',
    ) => {
      if (tab === 'forge') {
        setForgeQuery('');
      } else if (tab === 'fame-quests') {
        setFameQuery('');
      }
      setActiveTab(tab);
    },
    [],
  );

  const handleCommandSelect = useCallback((action: CommandJumpAction) => {
    setMobileSidebarOpen(false);
    setJumpNonce((n) => n + 1);

    switch (action.type) {
      case 'class':
        setSelectedClassId(action.classId);
        setActiveTab('progression');
        setRebuildMode(Boolean(action.rebuild));
        setShowAllStages(false);
        setSlotFilter('All');
        setPriorityFilter('All');
        setItemSearch('');
        break;
      case 'dungeon':
        setDungeonsQuery(action.query);
        setDungeonsBiome('');
        setActiveTab('dungeons');
        break;
      case 'biome':
        setDungeonsBiome(action.biome);
        setDungeonsQuery('');
        setActiveTab('dungeons');
        break;
      case 'loot':
        setDungeonQuery(action.query);
        setActiveTab('loot');
        break;
      case 'st-set':
        setStSetsQuery(action.query);
        setActiveTab('st-sets');
        break;
      case 'enchant':
        setEnchantsQuery(action.query);
        setActiveTab('enchants');
        break;
      case 'forge':
        setForgeQuery(action.query);
        setActiveTab('forge');
        break;
      case 'pets':
        setActiveTab('pets');
        break;
      case 'fame-quests':
        setFameQuery(action.query);
        setActiveTab('fame-quests');
        break;
      case 'mechanics':
        setActiveTab('mechanics');
        break;
      case 'meta':
        setActiveTab('meta');
        break;
    }
  }, []);

  const filterItems = (items: typeof activeStage.items) => {
    const q = itemSearch.trim().toLowerCase();
    return sortGearBySlot(
      items.filter((item) => {
        if (slotFilter !== 'All' && item.slot !== slotFilter) return false;
        if (priorityFilter !== 'All' && item.priority !== priorityFilter)
          return false;
        if (q) {
          const hay =
            `${item.name} ${item.dungeon} ${item.biomeOrBoss} ${item.why} ${item.enchantTip ?? ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    );
  };

  const stagesToRender = showAllStages ? classGuide.stages : [activeStage];
  const hasActiveFilters =
    slotFilter !== 'All' || priorityFilter !== 'All' || itemSearch.trim() !== '';

  const totalExalts = Object.values(classState.exalts).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#090b12] text-slate-100 flex flex-col">
      {/* 2-Row Sticky Command Header */}
      <header className="sticky top-0 z-30 border-b border-[#1d243b] bg-[#0b0e17]/95 backdrop-blur-md">
        {/* Row 1: Brand + Global Ctrl+K Command Trigger */}
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#242d47] bg-[#121728] p-2 text-slate-300 hover:border-amber-500/50 hover:text-amber-300 transition-colors shrink-0"
              aria-label="Open class list"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 shrink-0 rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 p-[1px] shadow-lg shadow-amber-500/20">
                <div className="w-full h-full rounded-[7px] bg-[#0f1320] flex items-center justify-center">
                  <Flame className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-lg sm:text-xl font-bold tracking-wide text-slate-50 leading-none truncate">
                    REALM FORGE
                  </h1>
                  <span className="hidden sm:inline-flex items-center rounded border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold uppercase tracking-wider text-amber-300 whitespace-nowrap">
                    2026 META • 19 CLASSES
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block mt-0.5 truncate">
                  RotMG Exalt Zero-to-Endgame Gearing • Sebchoof-Style Progression &amp; Enchants
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Search everything (Ctrl+K)"
            className="group inline-flex items-center gap-2.5 rounded-xl border border-[#242d47] bg-[#101524] hover:border-amber-400/50 hover:bg-[#141a2d] px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm text-slate-400 hover:text-slate-200 transition-all shadow-sm shadow-black/25 shrink-0"
          >
            <Search className="w-4 h-4 text-amber-400/85 group-hover:text-amber-300 shrink-0" />
            <span className="hidden sm:inline pr-2 md:pr-8">
              Search everything...
            </span>
            <span className="sm:hidden">Search...</span>
            <kbd className="inline-flex items-center rounded-md border border-[#2c3656] bg-[#090c14] px-1.5 py-0.5 font-mono-stat text-[10px] font-semibold tracking-wider text-slate-300 group-hover:border-amber-400/40 group-hover:text-amber-200">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Row 2: Crisp Full-Label 10-Tab Navigation Bar */}
        <div className="border-t border-[#171e34] bg-[#090c14]/90 px-4 py-1.5 lg:px-6">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 overflow-x-auto max-w-full"
          >
            {NAV_TABS.map(({ id, label, Icon, activeClass }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? activeClass
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#111728]/80 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex flex-1 min-h-0">
        <ClassSidebar
          classes={ALL_CLASSES}
          selectedClassId={classGuide.id}
          onSelectClass={handleSelectClass}
          getClassExalts={getClassExalts}
          mobileOpen={mobileSidebarOpen}
          onCloseMobile={() => setMobileSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0 bg-vault-grid overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 py-6 lg:px-8 space-y-6">
            {activeTab === 'progression' && (
              <>
                <ClassHeader
                  classGuide={classGuide}
                  activeStageId={classState.activeStage}
                  onSelectStage={(stageId: StageId) => {
                    setActiveStage(classGuide.id, stageId);
                    setShowAllStages(false);
                    setRebuildMode(false);
                  }}
                  onDungeonClick={handleDungeonJump}
                />

                {/* Stage Stepper + View Mode Controls */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h2 className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-slate-200">
                        Zero-to-Endgame Progression Path
                      </h2>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setRebuildMode((v) => {
                            const next = !v;
                            if (next) setShowAllStages(false);
                            return next;
                          });
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          rebuildMode
                            ? 'bg-gradient-to-r from-rose-500/25 via-amber-500/20 to-rose-500/20 border-rose-400/65 text-amber-100 shadow-sm shadow-rose-500/20'
                            : 'bg-[#15111d] border-rose-500/35 text-rose-200 hover:border-amber-400/60 hover:bg-rose-500/15 hover:text-amber-100'
                        }`}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Fresh Lv. 20 Rebuild</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (rebuildMode) {
                            setRebuildMode(false);
                            setShowAllStages(true);
                          } else {
                            setShowAllStages((v) => !v);
                          }
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          !rebuildMode && showAllStages
                            ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                            : 'bg-[#111626] border-[#222b45] text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        <Layers className="w-3.5 h-3.5" />
                        {!rebuildMode && showAllStages
                          ? 'Viewing All 6 Stages'
                          : 'View All Stages'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveStage(classGuide.id, 'endgame');
                          setShowAllStages(false);
                          setRebuildMode(false);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border bg-[#111626] border-[#222b45] text-purple-300 hover:border-purple-400/50 transition-colors"
                      >
                        <Trophy className="w-3.5 h-3.5" />
                        <span>BiS &amp; Exalts ({totalExalts}/40)</span>
                      </button>
                    </div>
                  </div>

                  <StageNavigator
                    stages={classGuide.stages}
                    activeStageId={classState.activeStage}
                    onSelectStage={(stageId) => {
                      setActiveStage(classGuide.id, stageId);
                      setShowAllStages(false);
                      setRebuildMode(false);
                    }}
                  />
                </div>

                {rebuildMode ? (
                  <Suspense fallback={<TabLoadingFallback />}>
                    <FreshRebuildView
                      classGuide={classGuide}
                      onDungeonClick={handleDungeonJump}
                      onJumpToStage={(stageId: StageId) => {
                        setActiveStage(classGuide.id, stageId);
                        setShowAllStages(false);
                        setRebuildMode(false);
                      }}
                      onExitRebuild={() => setRebuildMode(false)}
                    />
                  </Suspense>
                ) : (
                  <>
                    {/* Endgame BiS Build Studio (shown prominently on Stage 6) */}
                    {!showAllStages && activeStage.id === 'endgame' && (
                      <EndgameBuildStudio
                        classGuide={classGuide}
                        onDungeonClick={handleDungeonJump}
                      />
                    )}

                    {/* Filter Bar */}
                    <section className="rounded-xl border border-[#1f2740] bg-[#0e1320]/90 p-3.5 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <div className="relative flex-1 min-w-[200px]">
                          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            value={itemSearch}
                            onChange={(e) => setItemSearch(e.target.value)}
                            placeholder={`Search ${classGuide.name} gear, dungeons, biomes, or enchants...`}
                            className="w-full rounded-lg border border-[#232c48] bg-[#090c14] pl-9 pr-3 py-1.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/60 focus:outline-none"
                          />
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#232c48] bg-[#121829]/80 px-2.5 py-1.5 font-mono-stat text-[11px] font-medium text-slate-300 whitespace-nowrap">
                          <ArrowUpDown className="w-3.5 h-3.5 text-amber-400/90" />
                          <span>Sorted: Weapon → Ability → Armor → Ring</span>
                        </span>
                        {hasActiveFilters && (
                          <button
                            type="button"
                            onClick={() => {
                              setSlotFilter('All');
                              setPriorityFilter('All');
                              setItemSearch('');
                            }}
                            className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-2 px-1"
                          >
                            Reset Filters
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 text-slate-400 mr-1">
                            <Filter className="w-3 h-3" /> Slot:
                          </span>
                          {SLOT_FILTERS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSlotFilter(slot)}
                              className={`px-2.5 py-1 rounded-md border font-medium transition-colors ${
                                slotFilter === slot
                                  ? 'border-amber-500/60 bg-amber-500/20 text-amber-200'
                                  : 'border-[#212a44] bg-[#121727] text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-slate-400 mr-1">Priority:</span>
                          {PRIORITY_FILTERS.map((prio) => (
                            <button
                              key={prio}
                              type="button"
                              onClick={() => setPriorityFilter(prio)}
                              className={`px-2.5 py-1 rounded-md border font-medium transition-colors ${
                                priorityFilter === prio
                                  ? 'border-cyan-500/60 bg-cyan-500/20 text-cyan-200'
                                  : 'border-[#212a44] bg-[#121727] text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {prio}
                            </button>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* Stage Sections & Gear Cards */}
                    <div className="space-y-8">
                      {stagesToRender.map((stage) => {
                        const filtered = filterItems(stage.items);
                        return (
                          <section key={stage.id} className="space-y-4">
                            <div className="rounded-xl border border-[#222b47] bg-gradient-to-r from-[#111626] via-[#13192b] to-[#101421] p-4 sm:p-5">
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="inline-flex items-center rounded bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 font-mono-stat text-[11px] font-bold uppercase text-amber-300">
                                      Stage {stage.stageNumber}
                                    </span>
                                    <h3 className="font-display text-lg sm:text-xl font-bold text-slate-50">
                                      {stage.title}
                                    </h3>
                                  </div>
                                  <p className="text-xs sm:text-sm text-amber-200/80 font-medium mt-1">
                                    {stage.subtitle}
                                  </p>
                                  <p className="text-sm text-slate-300 mt-2 leading-relaxed max-w-4xl">
                                    {stage.goalSummary}
                                  </p>
                                </div>
                              </div>

                              {stage.keyTip && (
                                <div className="mt-3.5 rounded-lg border border-amber-500/30 bg-amber-500/8 px-3.5 py-2.5 text-xs sm:text-sm text-amber-100/95 leading-relaxed">
                                  <span className="font-display font-bold uppercase tracking-wider text-amber-400 mr-2">
                                    Pro Tip:
                                  </span>
                                  {stage.keyTip}
                                </div>
                              )}
                            </div>

                            {filtered.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-[#263150] bg-[#0d111d] p-8 text-center text-sm text-slate-400">
                                No items in Stage {stage.stageNumber} match your current filters.
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {filtered.map((item) => (
                                  <GearCard
                                    key={item.id}
                                    item={item}
                                    onDungeonClick={handleDungeonJump}
                                  />
                                ))}
                              </div>
                            )}
                          </section>
                        );
                      })}
                    </div>

                    {/* Endgame Build Studio in "All Stages" mode */}
                    {showAllStages && (
                      <EndgameBuildStudio
                        classGuide={classGuide}
                        onDungeonClick={handleDungeonJump}
                      />
                    )}

                    {/* Exaltation Roadmap (shown on Late Game, Endgame, or All Stages) */}
                    {(showAllStages ||
                      activeStage.id === 'late' ||
                      activeStage.id === 'endgame') && (
                      <ExaltationRoadmap
                        classGuide={classGuide}
                        exalts={classState.exalts}
                        onCycleExalt={(stat) => cycleExalt(classGuide.id, stat)}
                      />
                    )}
                  </>
                )}
              </>
            )}

            {activeTab !== 'progression' && (
              <Suspense fallback={<TabLoadingFallback />}>
                {activeTab === 'dungeons' && (
                  <DungeonsView
                    key={`dungeons-${jumpNonce}`}
                    onOpenLootFinder={handleDungeonJump}
                    initialQuery={dungeonsQuery || undefined}
                    initialBiome={dungeonsBiome || undefined}
                  />
                )}

                {activeTab === 'loot' && (
                  <DungeonFinderView
                    key={`loot-${jumpNonce}`}
                    dungeonIndex={dungeonIndex}
                    initialQuery={dungeonQuery}
                    onSelectClassAndStage={handleSelectClassAndStage}
                  />
                )}

                {activeTab === 'st-sets' && (
                  <StSetsView
                    key={`st-sets-${jumpNonce}`}
                    onSelectClass={handleSelectClass}
                    onOpenLootFinder={handleDungeonJump}
                    initialQuery={stSetsQuery || undefined}
                  />
                )}

                {activeTab === 'pets' && (
                  <PetsView
                    onOpenLootFinder={handleDungeonJump}
                    onSelectClass={handleSelectClass}
                  />
                )}

                {activeTab === 'fame-quests' && (
                  <FameQuestsView
                    key={`fame-quests-${jumpNonce}`}
                    initialQuery={fameQuery}
                    onOpenDungeon={(dungeonQuery) => {
                      setDungeonsQuery(dungeonQuery);
                      setDungeonsBiome('');
                      setActiveTab('dungeons');
                      setJumpNonce((n) => n + 1);
                    }}
                    onOpenBiome={(biomeName) => {
                      setDungeonsQuery('');
                      setDungeonsBiome(biomeName);
                      setActiveTab('dungeons');
                      setJumpNonce((n) => n + 1);
                    }}
                  />
                )}

                {activeTab === 'enchants' && (
                  <EnchantsView
                    key={`enchants-${jumpNonce}`}
                    initialQuery={enchantsQuery || undefined}
                  />
                )}

                {activeTab === 'forge' && (
                  <ForgeView
                    key={`forge-${jumpNonce}`}
                    initialQuery={forgeQuery}
                  />
                )}

                {activeTab === 'mechanics' && (
                  <MechanicsView
                    sections={META_2026_SECTIONS}
                    onOpenForge={() => {
                      setForgeQuery('');
                      setActiveTab('forge');
                    }}
                  />
                )}

                {activeTab === 'meta' && (
                  <MetaGuideView
                    onSelectClass={handleSelectClass}
                    onNavigateTab={(tab) => navigateToTab(tab)}
                  />
                )}
              </Suspense>
            )}
          </div>
        </main>
      </div>

      {/* Global Ctrl+K Command Palette (lazy-loaded & mounted only when open) */}
      {paletteOpen && (
        <Suspense fallback={null}>
          <GlobalCommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onSelect={handleCommandSelect}
          />
        </Suspense>
      )}
    </div>
  );
}
