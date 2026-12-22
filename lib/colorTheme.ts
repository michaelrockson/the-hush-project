export type ColorTheme = "light" | "dark";

const COLOR_THEME_STORAGE_KEY = "hush-color-theme";

/**
 * Runs in <head> before first paint (see app/layout.tsx), so a saved or
 * system dark preference never flashes light first. Keep it in step with
 * applyColorTheme below.
 */
export const colorThemeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(COLOR_THEME_STORAGE_KEY)});if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";var d=document.documentElement;d.classList.toggle("dark",t==="dark");d.style.colorScheme=t}catch(e){}})()`;

export function getActiveColorTheme(): ColorTheme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyColorTheme(theme: ColorTheme): void {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
}

export function saveColorTheme(theme: ColorTheme): void {
  try {
    localStorage.setItem(COLOR_THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (private mode, policies); the theme still applies for this visit.
  }
}
