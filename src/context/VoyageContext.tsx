"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DESTINATIONS,
  Destination,
  DestinationId,
  TransitionStyle,
  getDestinationById,
  getDestinationByPath,
} from "@/data/destinations";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: "info" | "success" | "error" | "treasure";
}

export type CursorMode = "default" | "explore" | "travel" | "external" | "pointer";

interface VoyageContextValue {
  currentRoute: string;
  currentDestination: Destination;
  previousDestination: Destination | null;
  visitedIds: DestinationId[];
  voyageProgress: number; // 0 to 1
  setVoyageProgress: (p: number) => void;
  setActiveDestinationFromScroll: (id: DestinationId) => void;
  activeShip: "merry" | "sunny";
  setEniesTransformed: (v: boolean) => void;
  isMapOpen: boolean;
  openMap: () => void;
  closeMap: () => void;
  toggleMap: () => void;
  isTransitioning: boolean;
  transitionStyle: TransitionStyle;
  transitionTarget: Destination | null;
  navigateToDestination: (id: DestinationId, customRoute?: string) => void;
  navigateToRoute: (route: string) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  playSfx: (kind: "compass" | "wave" | "select" | "treasure") => void;
  reducedMotion: boolean;
  hasEnteredGrandLine: boolean;
  setHasEnteredGrandLine: (v: boolean) => void;
  introLoaded: boolean;
  setIntroLoaded: (v: boolean) => void;
  cursorMode: CursorMode;
  setCursorMode: (mode: CursorMode) => void;
  treasuresFound: string[];
  discoverTreasure: (id: string, label: string) => void;
  toasts: ToastItem[];
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  dismissToast: (id: string) => void;
  scrollToIslandIndex: number | null;
  clearScrollTarget: () => void;
}

const VoyageContext = createContext<VoyageContextValue | null>(null);

export function VoyageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();

  const routeDestination = useMemo(() => getDestinationByPath(pathname), [pathname]);

  const [currentDestination, setCurrentDestination] = useState<Destination>(routeDestination);
  const [previousDestination, setPreviousDestination] = useState<Destination | null>(null);
  const [visitedIds, setVisitedIds] = useState<DestinationId[]>(["dawn-island"]);
  const [voyageProgress, setVoyageProgress] = useState<number>(0);
  const [eniesTransformed, setEniesTransformed] = useState<boolean>(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionStyle, setTransitionStyle] = useState<TransitionStyle>("ocean");
  const [transitionTarget, setTransitionTarget] = useState<Destination | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasEnteredGrandLine, setHasEnteredGrandLine] = useState(false);
  const [introLoaded, setIntroLoaded] = useState(false);
  const [cursorMode, setCursorMode] = useState<CursorMode>("default");
  const [treasuresFound, setTreasuresFound] = useState<string[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [scrollToIslandIndex, setScrollToIslandIndex] = useState<number | null>(null);

  const transitionLockRef = useRef(false);
  const queuedNavRef = useRef<{ route: string; dest: Destination } | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientTimerRef = useRef<number | null>(null);

  // Determine whether the Going Merry or Thousand Sunny is active
  const activeShip: "merry" | "sunny" = useMemo(() => {
    if (currentDestination.era === "sunny") return "sunny";
    if (currentDestination.era === "transformation" && eniesTransformed) return "sunny";
    return "merry";
  }, [currentDestination, eniesTransformed]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    try {
      const savedTreasures = window.localStorage.getItem("gl_treasures");
      if (savedTreasures) {
        const parsed = JSON.parse(savedTreasures);
        if (Array.isArray(parsed)) setTreasuresFound(parsed);
      }
      const entered = window.sessionStorage.getItem("gl_entered");
      if (entered === "1" || pathname !== "/") {
        setHasEnteredGrandLine(true);
        setIntroLoaded(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, [pathname]);

  useEffect(() => {
    const dest = getDestinationByPath(pathname);
    setCurrentDestination(dest);
    setVisitedIds((prev) => (prev.includes(dest.id) ? prev : [...prev, dest.id]));
    if (dest.era === "sunny") {
      setEniesTransformed(true);
    } else if (pathname !== "/") {
      setEniesTransformed(false);
    }
    if (pathname !== "/") {
      setHasEnteredGrandLine(true);
      setIntroLoaded(true);
      setVoyageProgress(dest.order / (DESTINATIONS.length - 1));
    }
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const p = currentDestination.palette;
    root.style.setProperty("--gl-bg", p.bg);
    root.style.setProperty("--gl-surface", p.surface);
    root.style.setProperty("--gl-text", p.text);
    root.style.setProperty("--gl-muted", p.muted);
    root.style.setProperty("--gl-accent", p.accent);
    root.style.setProperty("--gl-accent-2", p.accentSecondary);
    root.style.setProperty("--gl-border", p.border);
  }, [currentDestination]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastItem, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { ...toast, id }]);
      window.setTimeout(() => dismissToast(id), 4200);
    },
    [dismissToast]
  );

  const ensureAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current?.state === "suspended") {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playSfx = useCallback(
    (kind: "compass" | "wave" | "select" | "treasure") => {
      if (!soundEnabled || reducedMotion) return;
      const ctx = ensureAudioContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (kind === "compass") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(780, now + 0.14);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
      } else if (kind === "select") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(660, now + 0.16);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.23);
      } else if (kind === "treasure") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(587.33, now);
        osc.frequency.setValueAtTime(783.99, now + 0.08);
        osc.frequency.setValueAtTime(1046.5, now + 0.16);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.44);
      } else {
        const bufferSize = ctx.sampleRate * 0.6;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.25;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(280, now);
        filter.frequency.exponentialRampToValueAtTime(620, now + 0.25);
        filter.frequency.exponentialRampToValueAtTime(200, now + 0.58);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.035, now + 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.6);
      }
    },
    [soundEnabled, reducedMotion, ensureAudioContext]
  );

  // Atmospheric sea breeze & soft harmonic swell when sound is ON
  useEffect(() => {
    if (!soundEnabled || reducedMotion) {
      if (ambientTimerRef.current) {
        window.clearInterval(ambientTimerRef.current);
        ambientTimerRef.current = null;
      }
      return;
    }

    const ctx = ensureAudioContext();
    if (!ctx) return;

    const triggerGentleSwell = () => {
      if (!audioCtxRef.current || audioCtxRef.current.state !== "running") return;
      const now = audioCtxRef.current.currentTime;
      const bufferSize = audioCtxRef.current.sampleRate * 2.4;
      const buffer = audioCtxRef.current.createBuffer(1, bufferSize, audioCtxRef.current.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.12;
      }
      const src = audioCtxRef.current.createBufferSource();
      src.buffer = buffer;
      const filter = audioCtxRef.current.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(220, now);
      const g = audioCtxRef.current.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.014, now + 1.1);
      g.gain.linearRampToValueAtTime(0.0001, now + 2.4);
      src.connect(filter);
      filter.connect(g);
      g.connect(audioCtxRef.current.destination);
      src.start(now);
      src.stop(now + 2.4);
    };

    triggerGentleSwell();
    ambientTimerRef.current = window.setInterval(triggerGentleSwell, 3400);
    return () => {
      if (ambientTimerRef.current) {
        window.clearInterval(ambientTimerRef.current);
        ambientTimerRef.current = null;
      }
    };
  }, [soundEnabled, reducedMotion, ensureAudioContext]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      pushToast({
        title: next ? "Grand Line Ambience Enabled" : "Sound Muted",
        description: next
          ? "Gentle ocean breeze & compass audio cues active."
          : "All audio effects are muted.",
        tone: "info",
      });
      return next;
    });
  }, [pushToast]);

  const openMap = useCallback(() => {
    setIsMapOpen(true);
    playSfx("compass");
  }, [playSfx]);

  const closeMap = useCallback(() => setIsMapOpen(false), []);

  const toggleMap = useCallback(() => {
    setIsMapOpen((prev) => {
      if (!prev) playSfx("compass");
      return !prev;
    });
  }, [playSfx]);

  const setActiveDestinationFromScroll = useCallback((id: DestinationId) => {
    const dest = getDestinationById(id);
    setCurrentDestination((prev) => (prev.id === dest.id ? prev : dest));
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const executeNavigation = useCallback(
    (dest: Destination, targetRoute: string) => {
      setIsMapOpen(false);
      setHasEnteredGrandLine(true);
      setIntroLoaded(true);
      try {
        window.sessionStorage.setItem("gl_entered", "1");
      } catch {
        // Ignore
      }

      const cleanCurrent = pathname.replace(/\/+$/, "") || "/";
      const cleanTarget = targetRoute.replace(/\/+$/, "") || "/";

      // Handle hash targets on Home (`/`, `/#act-...`, `/#enies-lobby`)
      if (targetRoute.startsWith("/#")) {
        const anchorId = targetRoute.slice(2);
        if (cleanCurrent === "/") {
          window.history.pushState({ island: dest.id }, "", `/#${anchorId}`);
          document.getElementById(anchorId)?.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
          });
          setCurrentDestination(dest);
          setVisitedIds((prev) => (prev.includes(dest.id) ? prev : [...prev, dest.id]));
          playSfx("wave");
          return;
        }
        router.push(targetRoute);
        return;
      }

      if (cleanCurrent === "/" && cleanTarget === "/") {
        setScrollToIslandIndex(dest.order);
        setCurrentDestination(dest);
        setVisitedIds((prev) => (prev.includes(dest.id) ? prev : [...prev, dest.id]));
        playSfx("wave");
        return;
      }

      if (cleanCurrent === cleanTarget) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }

      if (transitionLockRef.current) {
        queuedNavRef.current = { route: targetRoute, dest };
        return;
      }

      transitionLockRef.current = true;
      setPreviousDestination(currentDestination);
      setTransitionTarget(dest);
      setTransitionStyle(dest.transition);
      setIsTransitioning(true);
      playSfx("wave");

      const exitDelay = reducedMotion ? 100 : 380;
      const settleDelay = reducedMotion ? 200 : 780;

      window.setTimeout(() => {
        setCurrentDestination(dest);
        setVisitedIds((prev) => (prev.includes(dest.id) ? prev : [...prev, dest.id]));
        router.push(targetRoute);
      }, exitDelay);

      window.setTimeout(() => {
        setIsTransitioning(false);
        setTransitionTarget(null);
        transitionLockRef.current = false;

        if (queuedNavRef.current) {
          const queued = queuedNavRef.current;
          queuedNavRef.current = null;
          executeNavigation(queued.dest, queued.route);
        }
      }, settleDelay);
    },
    [pathname, currentDestination, playSfx, reducedMotion, router]
  );

  const navigateToDestination = useCallback(
    (id: DestinationId, customRoute?: string) => {
      const dest = getDestinationById(id);
      const targetRoute = customRoute ?? dest.route;
      executeNavigation(dest, targetRoute);
    },
    [executeNavigation]
  );

  const navigateToRoute = useCallback(
    (route: string) => {
      const dest = getDestinationByPath(route);
      executeNavigation(dest, route);
    },
    [executeNavigation]
  );

  const discoverTreasure = useCallback(
    (id: string, label: string) => {
      setTreasuresFound((prev) => {
        if (prev.includes(id)) {
          pushToast({
            title: "Treasure Already Logged",
            description: `${label} (${prev.length}/5 Grand Line Relics found)`,
            tone: "info",
          });
          return prev;
        }
        const next = [...prev, id];
        try {
          window.localStorage.setItem("gl_treasures", JSON.stringify(next));
        } catch {
          // Ignore
        }
        playSfx("treasure");
        pushToast({
          title: `Treasure Discovered (${next.length}/5)`,
          description: label,
          tone: "treasure",
        });
        return next;
      });
    },
    [playSfx, pushToast]
  );

  const clearScrollTarget = useCallback(() => setScrollToIslandIndex(null), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (e.key === "Escape" && isMapOpen) {
        e.preventDefault();
        closeMap();
        return;
      }

      if (isTyping) return;

      if (e.key.toLowerCase() === "m" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        toggleMap();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMapOpen, closeMap, toggleMap]);

  const value = useMemo<VoyageContextValue>(
    () => ({
      currentRoute: pathname,
      currentDestination,
      previousDestination,
      visitedIds,
      voyageProgress,
      setVoyageProgress,
      setActiveDestinationFromScroll,
      activeShip,
      setEniesTransformed,
      isMapOpen,
      openMap,
      closeMap,
      toggleMap,
      isTransitioning,
      transitionStyle,
      transitionTarget,
      navigateToDestination,
      navigateToRoute,
      soundEnabled,
      toggleSound,
      playSfx,
      reducedMotion,
      hasEnteredGrandLine,
      setHasEnteredGrandLine,
      introLoaded,
      setIntroLoaded,
      cursorMode,
      setCursorMode,
      treasuresFound,
      discoverTreasure,
      toasts,
      pushToast,
      dismissToast,
      scrollToIslandIndex,
      clearScrollTarget,
    }),
    [
      pathname,
      currentDestination,
      previousDestination,
      visitedIds,
      voyageProgress,
      setActiveDestinationFromScroll,
      activeShip,
      isMapOpen,
      openMap,
      closeMap,
      toggleMap,
      isTransitioning,
      transitionStyle,
      transitionTarget,
      navigateToDestination,
      navigateToRoute,
      soundEnabled,
      toggleSound,
      playSfx,
      reducedMotion,
      hasEnteredGrandLine,
      introLoaded,
      cursorMode,
      treasuresFound,
      discoverTreasure,
      toasts,
      pushToast,
      dismissToast,
      scrollToIslandIndex,
      clearScrollTarget,
    ]
  );

  return <VoyageContext.Provider value={value}>{children}</VoyageContext.Provider>;
}

export function useVoyage() {
  const ctx = useContext(VoyageContext);
  if (!ctx) throw new Error("useVoyage must be used inside VoyageProvider");
  return ctx;
}
