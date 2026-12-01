"use client";

import { motion, useTransform } from "motion/react";
import type { RunnerMotion } from "./motion";

/** Marcador discreto (universo formal): ponto de destaque sobre a linha do chão, com um pulso sutil
    ao cruzar cada marco da linha do tempo. Sem salto. */
export function FormalMarker({ air, t }: Pick<RunnerMotion, "air" | "t">) {
  const dot = useTransform(air, (a) => 1 + 0.25 * a);
  const ring = useTransform(t, (v) => 1 + 1.1 * v);
  const ringOpacity = useTransform(t, (v) => 0.55 * Math.sin(Math.PI * v));

  return (
    <div className="formal-marker" aria-hidden>
      <span className="formal-marker-halo" />
      <motion.span className="formal-marker-pulse" style={{ scale: ring, opacity: ringOpacity }} />
      <motion.span className="formal-marker-dot" style={{ scale: dot }} />
    </div>
  );
}
