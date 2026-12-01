"use client";

import { OPEN_TERMINAL_EVENT } from "./Terminal";

const links = [
  { href: "#temporadas", label: "Temporadas" },
  { href: "#ficha", label: "Ficha" },
  { href: "#formacao", label: "Formação" },
  { href: "#contato", label: "Contato" },
];

export function Nav() {
  return (
    <header className="nav fixed inset-x-0 top-0 z-40">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <a href="#inicio" className="logo font-display text-2xl leading-none" aria-label="Início">
          RM<span className="text-accent">.</span>
        </a>
        <ul className="flex items-center gap-1 text-sm font-semibold sm:gap-2">
          {links.map((l) => (
            <li key={l.href} className={l.href === "#formacao" ? "hidden sm:block" : undefined}>
              <a href={l.href} className="nav-link rounded-[var(--radius)] px-2 py-1.5 sm:px-3">
                {l.label}
              </a>
            </li>
          ))}
          <li className="hidden md:block">
            <button
              onClick={() => window.dispatchEvent(new Event(OPEN_TERMINAL_EVENT))}
              className="kbd ml-2"
              title="Abrir terminal (~)"
              aria-label="Abrir terminal"
            >
              ~
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
