"use client";

import { useState, useSyncExternalStore } from "react";

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
const getHashSnapshot = () => window.location.hash === "#formulas";
const getServerHashSnapshot = () => false;

/** Controls a collapsible `#formulas` sheet and auto-opens when navigated via `#formulas`. */
export function useFormulasSheet(defaultOpen = false) {
  const isFormulasHash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getServerHashSnapshot,
  );
  const [override, setOverride] = useState<boolean | null>(null);
  const showCheatSheet = override ?? (defaultOpen || isFormulasHash);
  const toggleCheatSheet = () => setOverride(!showCheatSheet);
  return { showCheatSheet, toggleCheatSheet };
}
