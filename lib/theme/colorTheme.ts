export type ColorTheme = "light" | "dark";

type ColorThemeSchedule = {
  storageKey: string;
  lightStartHour: number;
  darkStartHour: number;
};

type SavedColorTheme = { theme: ColorTheme; expiresAt: number };

const COLOR_THEME_SCHEDULE: ColorThemeSchedule = {
  storageKey: "hush-color-theme",
  lightStartHour: 7,
  darkStartHour: 17,
};

// resolveColorThemeForSchedule and applyColorTheme are serialized into colorThemeInitScript,
// so they must stay self-contained: no references to anything else in this module.
function resolveColorThemeForSchedule(schedule: ColorThemeSchedule): ColorTheme {
  try {
    const saved: Partial<SavedColorTheme> | null = JSON.parse(
      localStorage.getItem(schedule.storageKey) ?? "null",
    );
    const theme = saved?.theme;
    const isUnexpired = (saved?.expiresAt ?? 0) > Date.now();
    if ((theme === "light" || theme === "dark") && isUnexpired) return theme;
  } catch {}

  const hour = new Date().getHours();
  return hour >= schedule.lightStartHour && hour < schedule.darkStartHour
    ? "light"
    : "dark";
}

export function applyColorTheme(theme: ColorTheme): void {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

// Runs in <head> before first paint (see app/layout.tsx) so the page never flashes the wrong theme.
export const colorThemeInitScript = `try{(${applyColorTheme})((${resolveColorThemeForSchedule})(${JSON.stringify(COLOR_THEME_SCHEDULE)}))}catch(e){}`;

export function resolveColorTheme(): ColorTheme {
  return resolveColorThemeForSchedule(COLOR_THEME_SCHEDULE);
}

export function getActiveColorTheme(): ColorTheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function getNextScheduleChange(): Date {
  const { lightStartHour, darkStartHour } = COLOR_THEME_SCHEDULE;
  const now = new Date();
  const hour = now.getHours();
  const next = new Date(now);

  if (hour < lightStartHour) {
    next.setHours(lightStartHour, 0, 0, 0);
  } else if (hour < darkStartHour) {
    next.setHours(darkStartHour, 0, 0, 0);
  } else {
    next.setDate(next.getDate() + 1);
    next.setHours(lightStartHour, 0, 0, 0);
  }

  return next;
}

// A manual choice only lasts until the next scheduled change, so the schedule always takes back over.
export function saveColorTheme(theme: ColorTheme): void {
  const saved: SavedColorTheme = {
    theme,
    expiresAt: getNextScheduleChange().getTime(),
  };
  try {
    localStorage.setItem(COLOR_THEME_SCHEDULE.storageKey, JSON.stringify(saved));
  } catch {}
}
