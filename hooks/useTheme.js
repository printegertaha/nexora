"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const THEME_STORAGE_KEY = "nexora-theme";
const listeners = new Set();

function getSystemTheme() {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getResolvedTheme() {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // Ignore storage error
  }
  return getSystemTheme();
}

function applyThemeToDom(theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;

  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) metaScheme.setAttribute("content", theme);

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute(
      "content",
      theme === "light" ? "#f5f6fc" : "#060714"
    );
  }
}

function subscribe(callback) {
  listeners.add(callback);

  const onStorage = (e) => {
    if (e.key === THEME_STORAGE_KEY) {
      applyThemeToDom(getResolvedTheme());
      callback();
    }
  };

  const media =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-color-scheme: light)")
      : null;

  const onMediaChange = () => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return;
    } catch {
      // Ignore
    }
    const sys = getSystemTheme();
    applyThemeToDom(sys);
    callback();
  };

  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
    media?.addEventListener("change", onMediaChange);
  }

  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
      media?.removeEventListener("change", onMediaChange);
    }
  };
}

const emptySubscribe = () => () => {};

export function useTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    getResolvedTheme,
    () => "dark"
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    applyThemeToDom(getResolvedTheme());
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getResolvedTheme();
    const next = current === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage error
    }
    applyThemeToDom(next);
    listeners.forEach((cb) => cb());
  }, []);

  return { theme, mounted, toggleTheme };
}
