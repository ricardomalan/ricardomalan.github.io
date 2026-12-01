"use client";

import { motion, useTransform } from "motion/react";
import { airAt, type RunnerMotion } from "./motion";

const HOP_HEIGHT = 50;
const REAR_X = 78; // distância do rastro ao centro da moto (traseira)
const TRAIL_LEN = 760;
const TRAIL_Y = 21; // altura do eixo traseiro acima do chão
const STEP = 12;

/** Rastro de luz: altura em cada ponto = altura que a moto tinha quando passou por ali.
   Como o mundo rola sob a moto, isso equivale a uma "lombada" ancorada em cada obstáculo já passado. */
function trailPoints(distances: number[]): string[] {
  const pts: string[] = [];
  for (let s = TRAIL_LEN; s >= 0; s -= STEP) {
    let h = 0;
    for (const d of distances) h = Math.max(h, airAt(d + REAR_X + s));
    pts.push(`${(-REAR_X - s).toFixed(1)} ${(-(TRAIL_Y + h * HOP_HEIGHT)).toFixed(1)}`);
  }
  return pts;
}

/** Moto de luz original (universo neon): casco baixo, rodas de aro luminoso, piloto encolhido. */
export function LightCycle({ air, t, distances }: RunnerMotion) {
  const y = useTransform(air, (a) => -a * HOP_HEIGHT);
  const tilt = useTransform(t, (v) => -7 * Math.sin(Math.PI * 2 * v)); // nariz sobe na decolagem, desce no pouso
  const flare = useTransform(air, (a) => a * a * a);
  const flareScale = useTransform(air, (a) => 0.7 + 0.5 * a);

  const line = useTransform(distances, (ds) => `M${trailPoints(ds).join("L")}`);
  const area = useTransform(distances, (ds) => `M${trailPoints(ds).join("L")}L${-REAR_X} 0L${-REAR_X - TRAIL_LEN} 0Z`);

  return (
    <div className="lightcycle" aria-hidden>
      {/* rastro: acompanha a altura da moto (e curva sobre cada obstáculo já saltado) */}
      <svg className="lightcycle-trail" width="2" height="2" overflow="visible" fill="none">
        <defs>
          <linearGradient id="lc-trail" gradientUnits="userSpaceOnUse" x1={-REAR_X} x2={-REAR_X - 520}>
            <stop offset="0" stopColor="var(--accent-2)" />
            <stop offset="0.28" stopColor="var(--accent)" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="lc-wall" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={-TRAIL_Y - 60} y2="0">
            <stop offset="0" stopColor="var(--accent-2)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lc-wall-fade" gradientUnits="userSpaceOnUse" x1={-REAR_X} x2={-REAR_X - 520}>
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0.15" />
          </linearGradient>
          <mask id="lc-wall-mask" maskUnits="userSpaceOnUse" x={-REAR_X - TRAIL_LEN} y="-200" width={TRAIL_LEN} height="200">
            <rect x={-REAR_X - TRAIL_LEN} y="-200" width={TRAIL_LEN} height="200" fill="url(#lc-wall-fade)" />
          </mask>
        </defs>
        <g mask="url(#lc-wall-mask)">
          <motion.path d={area} fill="url(#lc-wall)" />
        </g>
        <motion.path d={line} stroke="url(#lc-trail)" strokeWidth="5" strokeLinejoin="round" strokeLinecap="butt" />
        <motion.path d={line} stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>

      <motion.div className="lightcycle-hop" style={{ y }}>
        <motion.div className="lightcycle-flare" style={{ opacity: flare, scale: flareScale }} />
        <motion.div className="lightcycle-body" style={{ rotate: tilt }}>
          <svg viewBox="0 0 192 72" width="192" height="72" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* carenagem (casco) */}
            <path
              d="M4 46C4 40 12 36 28 34C50 32 78 31 100 31C124 31 148 34 162 36C174 38 184 42 188 47C189 50 186 53 182 53L20 53C10 53 4 51 4 46Z"
              fill="var(--paper)"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            {/* frisos de luz */}
            <path d="M12 46L178 48" stroke="var(--accent-2)" strokeWidth="2.6" />
            <path d="M58 38L134 39" stroke="var(--accent)" strokeWidth="1.5" strokeOpacity="0.7" />
            <path d="M6 42L-2 35" stroke="var(--accent-2)" strokeWidth="2" />

            {/* piloto deitado sobre o casco */}
            <path d="M62 36C74 28 90 25 104 27" stroke="var(--accent-2)" strokeWidth="14" />
            <path d="M62 36C74 28 90 25 104 27" stroke="var(--paper)" strokeWidth="10" />
            <path d="M102 29L134 36" stroke="var(--accent-2)" strokeWidth="6" />
            <path d="M102 29L134 36" stroke="var(--paper)" strokeWidth="2.8" />
            <circle cx="110" cy="22" r="8.5" fill="var(--paper)" stroke="var(--accent-2)" strokeWidth="2.2" />
            <path d="M111 19C118 19 120 22.5 118 27L111 27Z" fill="var(--accent)" stroke="none" />
            <path d="M66 34C76 28 90 26 102 28" stroke="var(--accent)" strokeWidth="1.4" />
            {/* para-brisa baixo e translúcido */}
            <path
              d="M96 32C102 11 134 12 156 38L130 34Z"
              fill="var(--accent)"
              fillOpacity="0.15"
              stroke="var(--accent)"
              strokeWidth="2.2"
            />

            {/* paralamas luminosos sobre as rodas */}
            <path d="M6 49A24 24 0 0 1 54 49" stroke="var(--accent-2)" strokeWidth="2.4" />
            <path d="M138 49A24 24 0 0 1 186 49" stroke="var(--accent-2)" strokeWidth="2.4" />
            {/* farol */}
            <circle cx="187" cy="47" r="2.8" fill="#fff" stroke="none" />

            {/* rodas */}
            <Wheel cx={30} />
            <Wheel cx={162} />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 49)`}>
      <circle r="21" fill="var(--paper)" stroke="var(--accent)" strokeWidth="3.6" />
      <circle r="19" fill="var(--accent)" fillOpacity="0.12" stroke="none" />
      <circle r="17" stroke="var(--accent-2)" strokeWidth="1.2" strokeOpacity="0.8" />
      <g className="cycle-spin">
        <circle r="11.5" stroke="var(--accent)" strokeWidth="3.6" strokeDasharray="9 9.07" />
        <circle r="17" stroke="var(--accent-2)" strokeWidth="2.6" strokeDasharray="14 92.8" />
        <path d="M0 -8.5V8.5M-8.5 0H8.5" stroke="var(--accent-2)" strokeWidth="1.5" />
      </g>
      <circle r="3.2" fill="var(--accent-2)" stroke="none" />
    </g>
  );
}
