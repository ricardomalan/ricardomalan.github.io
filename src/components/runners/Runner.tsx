"use client";

import { FormalMarker } from "./FormalMarker";
import { LightCycle } from "./LightCycle";
import { Ninja } from "./Ninja";
import type { RunnerMotion } from "./motion";
import { Skater } from "./Skater";

/** Renderiza os quatro corredores; o CSS mostra só o do `[data-universe]` ativo (sem ramificar em estado
    React → sem flash nem hidratação divergente). Todos se centram no ponto de ancoragem. */
export function Runner(motion: RunnerMotion) {
  return (
    <>
      <div className="runner runner-formal">
        <FormalMarker air={motion.air} t={motion.t} />
      </div>
      <div className="runner runner-manga">
        <Ninja air={motion.air} t={motion.t} />
      </div>
      <div className="runner runner-neon">
        <LightCycle {...motion} />
      </div>
      <div className="runner runner-street">
        <Skater air={motion.air} t={motion.t} />
      </div>
    </>
  );
}
