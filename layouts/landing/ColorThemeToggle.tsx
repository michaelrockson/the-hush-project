"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  applyColorTheme,
  getActiveColorTheme,
  saveColorTheme,
} from "@/lib/theme/colorTheme";

export function ColorThemeToggle() {
  function toggleColorTheme() {
    const nextTheme = getActiveColorTheme() === "dark" ? "light" : "dark";
    applyColorTheme(nextTheme);
    saveColorTheme(nextTheme);
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleColorTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      <Moon aria-hidden className="dark:hidden" />
      <Sun aria-hidden className="hidden dark:block" />
    </Button>
  );
}
