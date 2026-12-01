"use client";

import { motion, useTransform } from "motion/react";
import type { RunnerMotion } from "./motion";

const JUMP_HEIGHT = 92;
const THROW_AT = 0.2; // t em que o shuriken sai da mão
const FOLLOW_UNTIL = 0.28; // até aqui o shuriken acompanha a altura da mão; depois voa reto
const REACH = 520; // px percorridos entre t = 0.2 e t = 1
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/* Ciclo de corrida: 4 quadros de pernas/braços alternados por CSS (steps), tronco e capuz compartilhados.
   Coordenadas: viewBox 164×120, corpo centrado em x≈96, chão em y=116. */
const stroke = { stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

/** Ninja original em traço de nanquim (universo manga): corre, salta e arremessa um shuriken a cada obstáculo. */
export function Ninja({ air, t }: Pick<RunnerMotion, "air" | "t">) {
  const y = useTransform(air, (a) => -a * JUMP_HEIGHT);
  const running = useTransform(air, (a) => (a > 0.04 ? 0 : 1));
  const jumping = useTransform(air, (a) => (a > 0.04 ? 1 : 0));

  // shuriken: x/rotação/opacidade saem do mesmo t do salto
  const sy = useTransform(t, (v) => -JUMP_HEIGHT * Math.sin(Math.PI * Math.min(v, FOLLOW_UNTIL)) + Math.max(0, v - FOLLOW_UNTIL) * 40);
  const sx = useTransform(t, (v) => Math.max(0, v - THROW_AT) * REACH);
  const rotate = useTransform(t, (v) => v * 720);
  const opacity = useTransform(t, (v) => clamp01((v - THROW_AT) / 0.05) * clamp01((0.92 - v) / 0.18));
  const scale = useTransform(t, (v) => 0.55 + 0.45 * clamp01((v - THROW_AT) / 0.12));

  return (
    <div className="ninja" aria-hidden>
      <motion.div className="ninja-hop" style={{ y }}>
        <svg viewBox="0 0 164 120" width="164" height="120" overflow="visible">
          <g transform="translate(44 8)">
            {/* linhas de velocidade */}
            <g className="ninja-speed" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none">
              <path className="sp1" d="M-30 64H-6" />
              <path className="sp2" d="M-40 80H-2" />
              <path className="sp3" d="M-26 96H-10" />
              <path className="sp4" d="M-38 54H-22" />
            </g>

            {/* lenço (dois segmentos que balançam em fases diferentes) */}
            <g transform="translate(58 36)">
              <g className="scarf-a">
                <path
                  d="M0 -3C-12 -8 -24 -6 -34 -2L-34 6C-24 3 -12 4 0 5Z"
                  fill="var(--accent)"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <g transform="translate(-34 2)">
                  <g className="scarf-b">
                    <path
                      d="M0 -4C-12 -6 -22 -2 -34 -6L-27 1L-38 9C-24 6 -12 7 0 4Z"
                      fill="var(--accent)"
                      stroke="currentColor"
                      strokeWidth="2.6"
                      strokeLinejoin="round"
                    />
                  </g>
                </g>
              </g>
            </g>

            {/* corpo comum: tronco, faixa, katana nas costas, capuz */}
            <path d="M42 74L72 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M39 76L44 72" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
            <path d="M62 36L50 64" {...stroke} strokeWidth="11" />
            <path d="M44 62L57 69" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M47 66L38 76L42 80" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />

            {/* cabeça */}
            <path d="M56 19L46 17L50 25" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="66" cy="22" r="12.5" fill="currentColor" />
            <path d="M62.5 17.5H79.5Q82 17.5 82 20V25Q82 27.5 79.5 27.5H62.5Z" fill="var(--paper)" />
            <path d="M66.5 20.5L72.5 22.5M78.5 20.5L74.5 22.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M68 24.8h3.2M75.5 24.8h3.2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M56 12.5Q66 6.5 77 12" stroke="var(--accent)" strokeWidth="3.6" strokeLinecap="round" fill="none" />

            {/* quadros da corrida */}
            <motion.g style={{ opacity: running }}>
              {/* 1: passada longa */}
              <g className="nf nf1" {...stroke} strokeWidth="7.5">
                <path d="M50 66L70 82L88 106" />
                <path d="M50 66L36 85L18 77" />
                <path d="M88 106L97 105M18 77L11 72" strokeWidth="5.5" />
                <path d="M60 42L73 51L85 42" strokeWidth="6" />
                <path d="M60 42L46 50L36 59" strokeWidth="6" />
              </g>
              {/* 2: passagem */}
              <g className="nf nf2" {...stroke} strokeWidth="7.5">
                <path d="M50 66L54 88L47 108" />
                <path d="M50 66L72 80L58 94" />
                <path d="M47 108L57 108M58 94L50 98" strokeWidth="5.5" />
                <path d="M60 42L68 55L78 58" strokeWidth="6" />
                <path d="M60 42L52 54L47 63" strokeWidth="6" />
              </g>
              {/* 3: passada oposta, braços trocados */}
              <g className="nf nf3" {...stroke} strokeWidth="7.5">
                <path d="M50 66L67 83L82 107" />
                <path d="M50 66L38 88L22 94" />
                <path d="M82 107L92 107M22 94L14 92" strokeWidth="5.5" />
                <path d="M60 42L48 52L36 46" strokeWidth="6" />
                <path d="M60 42L73 52L86 45" strokeWidth="6" />
              </g>
              {/* 4: passagem oposta */}
              <g className="nf nf4" {...stroke} strokeWidth="7.5">
                <path d="M50 66L52 88L44 108" />
                <path d="M50 66L70 83L64 99" />
                <path d="M44 108L54 108M64 99L56 102" strokeWidth="5.5" />
                <path d="M60 42L50 53L46 62" strokeWidth="6" />
                <path d="M60 42L70 54L80 57" strokeWidth="6" />
              </g>
            </motion.g>

            {/* pose de salto: joelho recolhido, braço da frente estendido (mão em 96,34) */}
            <motion.g style={{ opacity: jumping }} {...stroke} strokeWidth="7.5">
              <path d="M50 66L71 72L58 87" />
              <path d="M50 66L38 80L20 76" />
              <path d="M58 87L66 90M20 76L13 70" strokeWidth="5.5" />
              <path d="M60 40L78 38L94 34" strokeWidth="6" />
              <path d="M60 40L46 46L34 38" strokeWidth="6" />
              <circle cx="97" cy="33.5" r="3.6" fill="currentColor" stroke="none" />
            </motion.g>
          </g>
        </svg>
      </motion.div>

      {/* shuriken: sai da mão (x=140, y=42 na caixa do ninja) e voa para a direita girando */}
      <div className="ninja-shuriken-anchor">
        <motion.div className="ninja-shuriken" style={{ x: sx, y: sy, rotate, opacity, scale }}>
          <svg viewBox="-12 -12 24 24" width="24" height="24">
            <path
              d="M0 -11L2.6 -2.6L11 0L2.6 2.6L0 11L-2.6 2.6L-11 0L-2.6 -2.6Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <circle r="2.2" fill="var(--paper)" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
