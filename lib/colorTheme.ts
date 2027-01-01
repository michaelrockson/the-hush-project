export type ColorTheme = "light" | "dark";

const COLOR_THEME_STORAGE_KEY = "hush-color-theme";
const LIGHT_START_HOUR = 7;
const DARK_START_HOUR = 17;

type SavedColorTheme = { theme: ColorTheme; until: number };

// Runs in <head> before first paint (see app/layout.tsx) so the page never flashes the wrong theme.
// It can't import this module, so it mirrors resolveColorTheme below: keep the two in step.
export const colorThemeInitScript = `(function(){try{var t,n=Date.now();try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(COLOR_THEME_STORAGE_KEY)}));if(s&&(s.theme==="light"||s.theme==="dark")&&s.until>n)t=s.theme}catch(e){}if(!t){var h=new Date().getHours();t=h>=${LIGHT_START_HOUR}&&h<${DARK_START_HOUR}?"light":"dark"}var d=document.documentElement;d.classList.toggle("dark",t==="dark");d.style.colorScheme=t}catch(e){}})()`;

export function getScheduledColorTheme(now: Date = new Date()): ColorTheme {
  const hour = now.getHours();
  return hour >= LIGHT_START_HOUR && hour < DARK_START_HOUR ? "light" : "dark";
}

export function getNextScheduleChange(now: Date = new Date()): Date {
  const next = new Date(now);
  next.setMinutes(0, 0, 0);
  const hour = now.getHours();

  if (hour < LIGHT_START_HOUR) {
    next.setHours(LIGHT_START_HOUR);
  } else if (hour < DARK_START_HOUR) {
    next.setHours(DARK_START_HOUR);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(LIGHT_START_HOUR);
  }

  return next;
}

function findSavedColorTheme(): ColorTheme | null {
  try {
    const saved = JSON.parse(
      localStorage.getItem(COLOR_THEME_STORAGE_KEY) ?? "null",
    ) as Partial<SavedColorTheme> | null;
    const isValidTheme = saved?.theme === "light" || saved?.theme === "dark";
    const isUnexpired = (saved?.until ?? 0) > Date.now();
    return isValidTheme && isUnexpired ? (saved.theme as ColorTheme) : null;
  } catch {
    return null;
  }
}

export function resolveColorTheme(): ColorTheme {
  return findSavedColorTheme() ?? getScheduledColorTheme();
}

export function getActiveColorTheme(): ColorTheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyColorTheme(theme: ColorTheme): void {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

// A manual choice only lasts until the next scheduled change, so the schedule always takes back over.
export function saveColorTheme(theme: ColorTheme): void {
  const saved: SavedColorTheme = {
    theme,
    until: getNextScheduleChange().getTime(),
  };
  try {
    localStorage.setItem(COLOR_THEME_STORAGE_KEY, JSON.stringify(saved));
  } catch {}
}
