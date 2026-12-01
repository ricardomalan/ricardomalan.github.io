"use client";

import { createContext, useCallback, useContext, useRef, useState, useSyncExternalStore } from "react";
import {
  DEFAULT_UNIVERSE,
  UNIVERSE_STORAGE_KEY,
  isUniverseId,
  type UniverseId,
} from "@/data/universes";

type Ctx = {
  universe: UniverseId;
  /** Troca com a transição de portal */
  jump: (id: UniverseId) => void;
  jumping: boolean;
};

const UniverseContext = createContext<Ctx | null>(null);

const JUMP_MS = 900;

/* A fonte da verdade é o atributo data-universe no <html> (definido antes da hidratação
   pelo script inline). O React só se inscreve nele. */
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-universe"] });
  return () => mo.disconnect();
}
function getSnapshot(): UniverseId {
  const u = document.documentElement.dataset.universe;
  return isUniverseId(u) ? u : DEFAULT_UNIVERSE;
}
const getServerSnapshot = (): UniverseId => DEFAULT_UNIVERSE;

function apply(id: UniverseId) {
  document.documentElement.dataset.universe = id;
  try {
    localStorage.setItem(UNIVERSE_STORAGE_KEY, id);
  } catch {
    /* storage indisponível — tudo bem */
  }
}

export function UniverseProvider({ children }: { children: React.ReactNode }) {
  const universe = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [jumping, setJumping] = useState(false);
  const busy = useRef(false);

  const jump = useCallback((id: UniverseId) => {
    if (id === getSnapshot() || busy.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply(id);
      return;
    }
    busy.current = true;
    setJumping(true);
    // troca no meio do glitch, quando a tela está "rasgada"
    window.setTimeout(() => apply(id), JUMP_MS * 0.45);
    window.setTimeout(() => {
      busy.current = false;
      setJumping(false);
    }, JUMP_MS);
  }, []);

  return (
    <UniverseContext.Provider value={{ universe, jump, jumping }}>
      {children}
    </UniverseContext.Provider>
  );
}

export function useUniverse() {
  const ctx = useContext(UniverseContext);
  if (!ctx) throw new Error("useUniverse precisa estar dentro de <UniverseProvider>");
  return ctx;
}

/** Roda antes da hidratação para evitar "flash" de universo errado */
export const universeBootScript = `(function(){try{var u=localStorage.getItem("${UNIVERSE_STORAGE_KEY}");if(u==="manga"||u==="neon"||u==="street"){document.documentElement.dataset.universe=u}}catch(e){}})();`;
