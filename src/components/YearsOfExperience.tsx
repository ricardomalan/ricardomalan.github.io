"use client";

import { useSyncExternalStore } from "react";
import { BUILD_DATE, profile, yearsSince } from "@/data/profile";

const noop = () => () => {};

/** Anos completos de carreira: no build usa BUILD_DATE; no browser, a data de hoje (como <Duration />) */
export function YearsOfExperience() {
  const years = useSyncExternalStore(
    noop,
    () => yearsSince(profile.careerStart),
    () => yearsSince(profile.careerStart, BUILD_DATE),
  );
  return <>{years}</>;
}
