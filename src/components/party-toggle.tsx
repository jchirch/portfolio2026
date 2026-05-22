"use client";

import { useTheme } from "next-themes";
import { useRef } from "react";

export function PartyToggle() {
  const { theme, setTheme } = useTheme();
  const prevThemeRef = useRef<string | undefined>(undefined);
  const isParty = theme === "party";

  const onClick = () => {
    if (isParty) {
      setTheme(prevThemeRef.current ?? "dark");
    } else {
      prevThemeRef.current = theme;
      setTheme("party");
    }
  };

  return (
    <button
      type="button"
      aria-label={isParty ? "Exit party mode" : "Activate 90's party mode"}
      aria-pressed={isParty}
      title={isParty ? "Exit party mode" : "90's party mode"}
      onClick={onClick}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-base transition-transform hover:scale-110 hover:border-accent"
    >
      <span aria-hidden>🎉</span>
    </button>
  );
}
