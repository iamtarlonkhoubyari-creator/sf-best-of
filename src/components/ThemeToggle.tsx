"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";

export const THEME_KEY = "sf-best-of:theme";

// Watches the <html> class so any component can react to the current theme.
export function useIsDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);
  return dark;
}

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useIsDark();
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      className={`icon-btn ${className}`}
      aria-label={dark ? "switch to light mode" : "switch to dark mode"}
      title={dark ? "light mode" : "dark mode"}
    >
      <Icon name={dark ? "Sun" : "Moon"} size={16} />
    </button>
  );
}
