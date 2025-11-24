"use client";

import { useState, useEffect } from "react";
import { useMediaQuery as useRawMediaQuery } from "@/hooks/use-media-query";

/**
 * Returns media query match **only after client mount**.
 * `isReady` is false on SSR to avoid hydration mismatches.
 */
export function useClientMediaQuery(query: string): {
  isReady: boolean;
  queryMatches: boolean | null;
} {
  const rawMatch = useRawMediaQuery(query);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return {
    isReady: mounted,
    queryMatches: mounted ? rawMatch : null, // return null before mount
  };
}
