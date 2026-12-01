import type { MotionValue } from "motion/react";

/** px antes/depois do obstáculo em que o corredor está "no ar" */
export const JUMP_WINDOW = 130;

/** Estado de movimento que a Timeline publica; cada corredor deriva dele os próprios transforms. */
export type RunnerMotion = {
  /** 0..1 — altura relativa do salto (sin(π·t)) */
  air: MotionValue<number>;
  /** 0..1 enquanto um obstáculo passa pela janela de salto; 0 fora dela */
  t: MotionValue<number>;
  /** distância (px) de cada obstáculo até o ponto de ancoragem: > 0 = à frente, < 0 = já passou */
  distances: MotionValue<number[]>;
};

/** Altura relativa do salto para um obstáculo à distância `d` (mesma fórmula que a Timeline usa) */
export function airAt(d: number): number {
  if (Math.abs(d) >= JUMP_WINDOW) return 0;
  return Math.sin((Math.PI * (JUMP_WINDOW - d)) / (2 * JUMP_WINDOW));
}
