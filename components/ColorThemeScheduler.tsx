"use client";

import { useEffect } from "react";
import {
  applyColorTheme,
  getNextScheduleChange,
  resolveColorTheme,
} from "@/lib/theme/colorTheme";

export function ColorThemeScheduler() {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    function syncColorTheme() {
      applyColorTheme(resolveColorTheme());
      clearTimeout(timer);
      const delay = getNextScheduleChange().getTime() - Date.now() + 1000;
      timer = setTimeout(syncColorTheme, delay);
    }

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") syncColorTheme();
    }

    syncColorTheme();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
