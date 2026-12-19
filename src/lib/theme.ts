// Light or dark look. The choice is a display setting kept in this browser, not study data.
import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "lambda-theme";
const listeners = new Set<() => void>();

/** Runs before the page paints so a saved light choice never flashes dark first. */
export const themeScript = `try{if(localStorage.getItem("${KEY}")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

function read(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    window.localStorage.setItem(KEY, theme);
  } catch {
    // storage unavailable: the choice still holds until the page reloads
  }
  listeners.forEach((l) => l());
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "dark");
}
