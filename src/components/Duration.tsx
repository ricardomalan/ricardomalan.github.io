"use client";

import { useSyncExternalStore } from "react";
import { formatDuration, monthsBetween } from "@/data/profile";

const noop = () => () => {};

/** Períodos em aberto dependem de "hoje" → no build não renderiza nada, no browser calcula */
export function Duration({ start, end }: { start: string; end?: string }) {
  const months = useSyncExternalStore(
    noop,
    () => monthsBetween(start, end),
    () => (end ? monthsBetween(start, end) : null),
  );
  if (months === null) return null;
  return <>{formatDuration(months)}</>;
}
