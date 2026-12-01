"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { formatMonth, passives, powers, profile, seasons } from "@/data/profile";
import { isUniverseId, universes } from "@/data/universes";
import { useUniverse } from "./UniverseProvider";

export const OPEN_TERMINAL_EVENT = "rm:open-terminal";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

type Line = { kind: "in" | "out"; text: string };

const BANNER: Line[] = [
  { kind: "out", text: "rm-os v1.0 — terminal do multiverso" },
  { kind: "out", text: "digite `help` para ver os comandos." },
];

export function Terminal() {
  const { jump } = useUniverse();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Atalhos: ~ / ` abrem, Esc fecha, Konami code também abre
  useEffect(() => {
    let seq: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing = target.tagName === "INPUT" || target.tagName === "TEXTAREA";
      if ((e.key === "`" || e.key === "~") && !typing) {
        e.preventDefault();
        setOpen((o) => !o);
        return;
      }
      if (e.key === "Escape") setOpen(false);
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        setOpen(true);
        setLines((l) => [...l, { kind: "out", text: "↑↑↓↓←→←→BA — cheat ativado. +30 vidas." }]);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_TERMINAL_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_TERMINAL_EVENT, onOpen);
    };
  }, []);

  // Ao abrir: foca o input e guarda quem tinha o foco; ao fechar, devolve o foco a ele
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    return () => previous?.focus?.({ preventScroll: true });
  }, [open]);

  // Focus trap: Tab / Shift+Tab ciclam entre os focáveis do diálogo
  function onDialogKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "Tab") return;
    const items = Array.from(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (items.length === 0) {
      e.preventDefault();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (!dialogRef.current?.contains(active)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  function run(raw: string) {
    const [cmd, ...args] = raw.trim().split(/\s+/);
    const out = (...t: string[]) => t.map((text) => ({ kind: "out" as const, text }));
    const goto = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    switch ((cmd ?? "").toLowerCase()) {
      case "":
        return [];
      case "help":
        return out(
          "whoami        quem é esse dev",
          "seasons       lista de temporadas (empresas)",
          "skills        poderes e passivas",
          "contact       canais de contato",
          `universe [id] lista ou salta de universo (${universes.map((u) => u.id).join(" | ")})`,
          "goto <seção>  inicio | temporadas | ficha | formacao | contato",
          "skate         ...",
          "clear         limpa a tela",
          "exit          fecha o terminal",
        );
      case "whoami":
        return out(`${profile.fullName}`, `${profile.title} · ${profile.location}`, profile.summary);
      case "seasons":
        return out(
          ...seasons.map(
            (s) =>
              `S${String(s.number).padStart(2, "0")} ${s.arc.padEnd(12)} ${s.company.padEnd(13)} ${formatMonth(
                s.episodes[0].start,
              )} → ${s.episodes.at(-1)?.end ? formatMonth(s.episodes.at(-1)!.end!) : "agora"}${s.current ? "  ● ao vivo" : ""}`,
          ),
        );
      case "skills":
        return out(`poderes: ${powers.map((p) => p.name).join(", ")}`, `passivas: ${passives.join(", ")}`);
      case "contact":
        return out(`email    ${profile.contact.email}`, `linkedin ${profile.contact.linkedin}`, `github   ${profile.contact.github}`);
      case "universe": {
        const id = args[0];
        if (!id) return out(...universes.map((u) => `${u.code} ${u.id.padEnd(7)} ${u.description}`));
        if (!isUniverseId(id)) return out(`universo desconhecido: ${id}`);
        jump(id);
        return out(`abrindo portal para ${id}...`);
      }
      case "goto": {
        const id = args[0];
        if (!id || !document.getElementById(id)) return out("uso: goto inicio | temporadas | ficha | formacao | contato");
        setOpen(false);
        goto(id);
        return [];
      }
      case "skate":
        goto("temporadas");
        setOpen(false);
        return out("dropando...");
      case "sudo":
        return out("boa tentativa. 🛹");
      case "clear":
        setLines([]);
        return null;
      case "exit":
        setOpen(false);
        return [];
      default:
        return out(`comando não encontrado: ${cmd}. tente \`help\``);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = run(value);
    if (result !== null) setLines((l) => [...l, { kind: "in", text: value }, ...result]);
    if (value.trim()) setHistory((h) => [value, ...h].slice(0, 30));
    setHIndex(-1);
    setValue("");
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(-1, Math.min(history.length - 1, hIndex + (e.key === "ArrowUp" ? 1 : -1)));
      setHIndex(next);
      setValue(next === -1 ? "" : history[next]);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            ref={dialogRef}
            onKeyDown={onDialogKeyDown}
            role="dialog"
            aria-modal="true"
            aria-label="Terminal"
            initial={{ y: 40, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="terminal w-full max-w-2xl overflow-hidden rounded-xl border border-white/15 bg-[#0c0c12] font-mono text-sm text-[#d7e3f4] shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-white/50">ricardo@multiverso: ~</span>
              <button onClick={() => setOpen(false)} className="ml-auto text-white/50 hover:text-white" aria-label="Fechar terminal">
                esc
              </button>
            </div>
            <div ref={bodyRef} className="h-[min(60svh,26rem)] overflow-y-auto p-4" onClick={() => inputRef.current?.focus()}>
              {lines.map((l, i) => (
                <p key={i} className={`whitespace-pre-wrap break-words ${l.kind === "in" ? "text-[#00f0ff]" : ""}`}>
                  {l.kind === "in" ? `❯ ${l.text}` : l.text}
                </p>
              ))}
              <form onSubmit={onSubmit} className="flex items-center gap-2">
                <span className="text-[#ff2bd6]">❯</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  className="flex-1 bg-transparent text-[#d7e3f4] outline-none"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Comando"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
