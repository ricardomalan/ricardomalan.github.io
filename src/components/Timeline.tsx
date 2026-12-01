"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { formatMonth, seasons, type Season } from "@/data/profile";
import { Duration } from "./Duration";
import { EpisodeModal } from "./EpisodeModal";
import { Runner } from "./runners/Runner";
import { JUMP_WINDOW } from "./runners/motion";

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const obstacleRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const anchorRef = useRef<HTMLDivElement>(null);

  const distance = useMotionValue(0);
  const [sectionHeight, setSectionHeight] = useState<number | null>(null);
  const obstacles = useRef<number[]>([]);
  const anchorX = useRef(0);

  const [active, setActive] = useState(-1); // última temporada que o corredor já passou
  const [onAir, setOnAir] = useState(0); // temporada mais próxima à frente
  const [selected, setSelected] = useState<Season | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const d = Math.max(0, track.scrollWidth - vw);
      distance.set(d);
      setSectionHeight(d + vh);

      const trackLeft = track.getBoundingClientRect().left;
      obstacles.current = obstacleRefs.current.map((el) => {
        if (!el) return Infinity;
        const r = el.getBoundingClientRect();
        return r.left - trackLeft + r.width / 2;
      });
      // centro do ponto de ancoragem (todos os corredores se centram nele)
      const s = anchorRef.current?.getBoundingClientRect();
      anchorX.current = s ? s.left + s.width / 2 : vw * 0.2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distance]);

  // Foco por teclado em um slot fora da tela: rola a janela até a posição em que o trilho
  // (x = -progress * distance) coloca o slot no centro da viewport.
  const onTrackFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    const slot = (e.target as HTMLElement).closest<HTMLElement>(".track-slot");
    const section = sectionRef.current;
    if (!slot || !section) return;
    const vw = window.innerWidth;
    const rect = slot.getBoundingClientRect();
    if (rect.left >= 0 && rect.right <= vw) return; // já visível (ex.: clique do mouse)
    const d = distance.get();
    if (d <= 0) return;
    const needed = Math.min(d, Math.max(0, slot.offsetLeft + slot.offsetWidth / 2 - vw / 2));
    const progress = needed / d;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    // altura da seção = d + innerHeight → (sectionHeight - innerHeight) === d
    window.scrollTo({ top: sectionTop + progress * d, behavior: "instant" });
  };

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const x = useTransform(() => -smooth.get() * distance.get());
  const progressWidth = useTransform(smooth, (p) => `${p * 100}%`);

  // Estado genérico de movimento; cada corredor deriva os próprios transforms (ver ./runners)
  const air = useMotionValue(0);
  const t = useMotionValue(0);
  const distances = useMotionValue<number[]>([]);
  const runnerMotion = { air, t, distances };

  useMotionValueEvent(x, "change", (tx) => {
    let a = 0;
    let progress = 0;
    let passed = -1;
    const ds = obstacles.current.map((ox, i) => {
      const d = ox + tx - anchorX.current;
      if (d < 0) passed = i;
      if (Math.abs(d) < JUMP_WINDOW) {
        progress = (JUMP_WINDOW - d) / (2 * JUMP_WINDOW); // 0 → 1 enquanto o obstáculo passa
        a = Math.sin(Math.PI * progress);
      }
      return d;
    });
    air.set(a);
    t.set(progress);
    distances.set(ds);
    setActive(passed);
    setOnAir(Math.min(passed + 1, seasons.length - 1));
  });

  return (
    <section
      id="temporadas"
      ref={sectionRef}
      className="timeline relative"
      style={{ height: sectionHeight ?? "400vh" }}
    >
      {/* overflow-clip (≠ hidden) não cria contêiner rolável: o foco não consegue dar scrollLeft e dessincronizar o trilho */}
      <div className="sticky top-0 h-[100svh] overflow-clip">
        <div className="absolute inset-x-0 top-16 z-10 mx-auto flex max-w-6xl items-center justify-between px-4 sm:top-20 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
            Temporada {seasons[onAir].number} / {seasons.length}
          </p>
          <div className="h-1.5 w-32 overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--ink)_15%,transparent)] sm:w-56">
            <motion.div className="h-full bg-accent" style={{ width: progressWidth }} />
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} onFocus={onTrackFocus} className="relative flex h-full w-max items-stretch">
          {/* Prólogo */}
          <div className="track-slot flex w-[88vw] max-w-[40rem] shrink-0 flex-col justify-center pl-4 sm:w-[46vw] sm:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
            <h2 className="section-title font-display uppercase">Temporadas</h2>
            <p className="mt-4 max-w-md text-lg text-muted">
              Cada empresa é uma temporada — e cada temporada, uma Terra diferente do multiverso.
            </p>
            <p className="mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em]">
              <span className="scroll-hint" aria-hidden>
                ↓
              </span>
              Role para dropar
            </p>
          </div>

          {seasons.map((s, i) => (
            <div key={s.id} className="track-slot relative flex w-[86vw] shrink-0 items-center px-3 sm:w-[30rem] sm:px-6">
              <SeasonCard season={s} active={active >= i} onOpen={() => setSelected(s)} />
              <span
                ref={(el) => {
                  obstacleRefs.current[i] = el;
                }}
                className="obstacle"
                aria-hidden
              />
            </div>
          ))}

          {/* Final */}
          <div className="track-slot flex w-[90vw] shrink-0 flex-col justify-center px-8 sm:w-[44rem]">
            <p className="sfx-small font-display" aria-hidden>
              つづく
            </p>
            <h3 className="section-title font-display uppercase">Continua…</h3>
            <p className="mt-4 max-w-sm text-lg text-muted">
              Próximo episódio: quem sabe na sua empresa?
            </p>
            <a href="#contato" className="btn btn-primary mt-8 self-start">
              Escalar para o elenco →
            </a>
          </div>
        </motion.div>

        <div className="ground" aria-hidden />
        <div ref={anchorRef} className="runner-anchor">
          <Runner {...runnerMotion} />
        </div>
      </div>

      <EpisodeModal season={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function SeasonCard({ season, active, onOpen }: { season: Season; active: boolean; onOpen: () => void }) {
  const first = season.episodes[0];
  const last = season.episodes[season.episodes.length - 1];
  const stack = Array.from(new Set(season.episodes.flatMap((e) => e.stack))).slice(0, 5);

  return (
    <motion.article
      className="panel season-card relative flex w-full flex-col p-5 sm:p-7"
      data-active={active || undefined}
      data-current={season.current || undefined}
      whileHover={{ y: -6, rotate: -0.6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Temporada {String(season.number).padStart(2, "0")} · {season.earth}
          </p>
          <h3 className="mt-1 font-display text-4xl uppercase leading-none sm:text-5xl">{season.arc}</h3>
        </div>
        {season.current && (
          <span className="badge-live shrink-0">
            <span className="live-dot" aria-hidden /> Em exibição
          </span>
        )}
      </header>

      <div className="season-company mt-5">
        <p className="font-display text-2xl leading-tight sm:text-3xl">{season.company}</p>
        <p className="text-sm font-semibold">
          {season.episodes.map((e) => e.role).join(" → ")}
          {first.client && <span className="text-muted"> · {first.client}</span>}
        </p>
      </div>

      <p className="mt-3 text-muted">{season.tagline}</p>

      <p className="mt-4 font-mono text-xs uppercase tracking-wider">
        {formatMonth(first.start)} — {last.end ? formatMonth(last.end) : "presente"}
        <span className="text-muted">
          {" "}
          · <Duration start={first.start} end={last.end} />
        </span>
      </p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((t) => (
          <li key={t} className="tag tag-sm">
            {t}
          </li>
        ))}
      </ul>

      <button onClick={onOpen} className="btn btn-primary mt-6 self-start">
        ▶ {season.episodes.length > 1 ? `Ver ${season.episodes.length} episódios` : "Ver episódio"}
      </button>
    </motion.article>
  );
}
