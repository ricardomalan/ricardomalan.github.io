export const universes = [
  {
    id: "formal",
    name: "Universo Formal",
    code: "U-00",
    description: "Sóbrio, limpo e direto ao ponto.",
    swatch: ["#f6f7f9", "#0f172a", "#1e40af"],
    jump: { panel: "#0f172a", text: "#f6f7f9", glitch: ["#1e40af", "#94a3b8"] },
  },
  {
    id: "manga",
    name: "Universo Mangá",
    code: "U-01",
    description: "Tinta, retícula e linhas de ação.",
    swatch: ["#f4f1ea", "#0b0b0b", "#e10600"],
    jump: { panel: "#0b0b0b", text: "#f4f1ea", glitch: ["#e10600", "#6b6b6b"] },
  },
  {
    id: "neon",
    name: "Universo Neon",
    code: "U-02",
    description: "HUD, scanlines e brilho cyber.",
    swatch: ["#07070d", "#00f0ff", "#ff2bd6"],
    jump: { panel: "#07070d", text: "#e8f1ff", glitch: ["#ff2bd6", "#00f0ff"] },
  },
  {
    id: "street",
    name: "Universo Street",
    code: "U-03",
    description: "Zine de skate, fita e sticker.",
    swatch: ["#efe6d2", "#1a1a1a", "#ff5a1f"],
    jump: { panel: "#1a1a1a", text: "#efe6d2", glitch: ["#ff5a1f", "#2b59ff"] },
  },
] as const;

export type UniverseId = (typeof universes)[number]["id"];

export const DEFAULT_UNIVERSE: UniverseId = "formal";
export const UNIVERSE_STORAGE_KEY = "rm-universe";

export function isUniverseId(v: unknown): v is UniverseId {
  return universes.some((u) => u.id === v);
}
