import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (notify) => {
  const media = window.matchMedia?.(QUERY);
  media?.addEventListener("change", notify);
  return () => media?.removeEventListener("change", notify);
};

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(QUERY).matches ?? false,
  );
}
