"use client";

import { MoonIcon, SunIcon } from "lucide-react";

export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const dark = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-highlight hover:text-highlight-foreground focus-visible:ring-[3px] focus-visible:ring-ring/30"
    >
      <MoonIcon className="size-[18px] dark:hidden" aria-hidden />
      <SunIcon className="hidden size-[18px] dark:block" aria-hidden />
    </button>
  );
}

