import { useTheme } from "../contexts/ThemeContext";

export type ColorScheme = "light" | "dark";

export type AppThemeId =
  "github-light" | "github-dark" | "glass-light" | "glass-dark" | "midnight";

export type ThemeSelection = AppThemeId | "system";

export interface AppTheme {
  id: AppThemeId;
  label: string;
  scheme: ColorScheme;
  isGlass: boolean;
  background: string;
  surface: string;
  text: string;
  subtle: string;
  muted: string;
  border: string;
  primary: string;
  success: string;
  danger: string;
  warning: string;
  buttonPrimary: string;
  buttonPrimaryText: string;
  buttonSecondary: string;
  buttonSecondaryText: string;
  buttonSecondaryBorder: string;
  buttonOutline: string;
  buttonOutlineText: string;
  buttonOutlineBorder: string;
  buttonGhost: string;
  buttonGhostText: string;
  buttonGhostHovered: string;
  buttonDanger: string;
  buttonDangerText: string;
  pressed: string;
  focused: string;
  hovered: string;
  surfaceElevated: string;
  surfaceDisabled: string;
  surfaceHovered: string;
  info: string;
  surfaceOpacity: number;
  borderOpacity: number;
  blurIntensity: number;
  highlightOpacity: number;
  backgroundGradient: readonly [string, string];
}

const githubLight: AppTheme = {
  id: "github-light",
  label: "GitHub Light",
  scheme: "light",
  isGlass: false,
  background: "#F6F8FA",
  surface: "#FFFFFF",
  text: "#1F2328",
  subtle: "#57606A",
  muted: "#8C959F",
  border: "#D0D7DE",
  primary: "#0969DA",
  success: "#1A7F37",
  danger: "#CF222E",
  warning: "#9A6700",
  buttonPrimary: "#0969DA",
  buttonPrimaryText: "#FFFFFF",
  buttonSecondary: "#F6F8FA",
  buttonSecondaryText: "#1F2328",
  buttonSecondaryBorder: "#D0D7DE",
  buttonOutline: "transparent",
  buttonOutlineText: "#1F2328",
  buttonOutlineBorder: "#D0D7DE",
  buttonGhost: "transparent",
  buttonGhostText: "#0969DA",
  buttonGhostHovered: "rgba(9, 105, 218, 0.08)",
  buttonDanger: "#CF222E",
  buttonDangerText: "#FFFFFF",
  pressed: "rgba(9, 105, 218, 0.15)",
  focused: "rgba(9, 105, 218, 0.25)",
  hovered: "rgba(9, 105, 218, 0.08)",
  surfaceElevated: "#FFFFFF",
  surfaceDisabled: "#E4E7EB",
  surfaceHovered: "#F3F4F6",
  info: "#0969DA",
  surfaceOpacity: 1,
  borderOpacity: 1,
  blurIntensity: 0,
  highlightOpacity: 0,
  backgroundGradient: ["#F6F8FA", "#F6F8FA"],
};

const githubDark: AppTheme = {
  id: "github-dark",
  label: "GitHub Dark",
  scheme: "dark",
  isGlass: false,
  background: "#0D1117",
  surface: "#161B22",
  text: "#E6EDF3",
  subtle: "#8B949E",
  muted: "#484F58",
  border: "#30363D",
  primary: "#58A6FF",
  success: "#3FB950",
  danger: "#F85149",
  warning: "#D29922",
  buttonPrimary: "#58A6FF",
  buttonPrimaryText: "#0D1117",
  buttonSecondary: "#161B22",
  buttonSecondaryText: "#E6EDF3",
  buttonSecondaryBorder: "#30363D",
  buttonOutline: "transparent",
  buttonOutlineText: "#58A6FF",
  buttonOutlineBorder: "#30363D",
  buttonGhost: "transparent",
  buttonGhostText: "#58A6FF",
  buttonGhostHovered: "rgba(88, 166, 255, 0.15)",
  buttonDanger: "#F85149",
  buttonDangerText: "#FFFFFF",
  pressed: "rgba(88, 166, 255, 0.25)",
  focused: "rgba(88, 166, 255, 0.35)",
  hovered: "rgba(88, 166, 255, 0.12)",
  surfaceElevated: "#161B22",
  surfaceDisabled: "#30363D",
  surfaceHovered: "#1C2128",
  info: "#58A6FF",
  surfaceOpacity: 1,
  borderOpacity: 1,
  blurIntensity: 0,
  highlightOpacity: 0,
  backgroundGradient: ["#0D1117", "#0D1117"],
};

const glassLight: AppTheme = {
  ...githubLight,
  id: "glass-light",
  label: "Glass Light",
  isGlass: true,
  background: "#E8F1FB",
  surface: "rgba(255, 255, 255, 0.55)",
  border: "rgba(255, 255, 255, 0.45)",
  buttonSecondary: "rgba(255, 255, 255, 0.42)",
  buttonSecondaryBorder: "rgba(255, 255, 255, 0.55)",
  buttonOutlineBorder: "rgba(31, 35, 40, 0.18)",
  surfaceElevated: "rgba(255, 255, 255, 0.68)",
  surfaceDisabled: "rgba(228, 231, 235, 0.55)",
  surfaceHovered: "rgba(255, 255, 255, 0.72)",
  surfaceOpacity: 0.55,
  borderOpacity: 0.45,
  blurIntensity: 42,
  highlightOpacity: 0.35,
  backgroundGradient: ["#D6E6F8", "#F4E9FF"],
};

const glassDark: AppTheme = {
  ...githubDark,
  id: "glass-dark",
  label: "Glass Dark",
  isGlass: true,
  background: "#0A1220",
  surface: "rgba(22, 27, 34, 0.52)",
  border: "rgba(255, 255, 255, 0.14)",
  buttonSecondary: "rgba(22, 27, 34, 0.45)",
  buttonSecondaryBorder: "rgba(255, 255, 255, 0.16)",
  buttonOutlineBorder: "rgba(230, 237, 243, 0.22)",
  surfaceElevated: "rgba(28, 33, 40, 0.62)",
  surfaceDisabled: "rgba(48, 54, 61, 0.5)",
  surfaceHovered: "rgba(33, 38, 45, 0.7)",
  surfaceOpacity: 0.52,
  borderOpacity: 0.14,
  blurIntensity: 48,
  highlightOpacity: 0.22,
  backgroundGradient: ["#071018", "#1A1030"],
};

const midnight: AppTheme = {
  ...githubDark,
  id: "midnight",
  label: "Midnight OLED",
  scheme: "dark",
  isGlass: false,
  background: "#000000",
  surface: "#0A0A0A",
  text: "#F2F2F2",
  subtle: "#A3A3A3",
  muted: "#5C5C5C",
  border: "#1F1F1F",
  buttonPrimary: "#58A6FF",
  buttonPrimaryText: "#000000",
  buttonSecondary: "#0A0A0A",
  buttonSecondaryText: "#F2F2F2",
  buttonSecondaryBorder: "#1F1F1F",
  buttonOutlineText: "#58A6FF",
  buttonOutlineBorder: "#1F1F1F",
  surfaceElevated: "#111111",
  surfaceDisabled: "#1A1A1A",
  surfaceHovered: "#141414",
  surfaceOpacity: 1,
  borderOpacity: 1,
  blurIntensity: 0,
  highlightOpacity: 0,
  backgroundGradient: ["#000000", "#000000"],
};

export const THEMES: Record<AppThemeId, AppTheme> = {
  "github-light": githubLight,
  "github-dark": githubDark,
  "glass-light": glassLight,
  "glass-dark": glassDark,
  midnight,
};

export const THEME_IDS = Object.keys(THEMES) as AppThemeId[];

export const THEME_SELECTION_LABELS: Record<ThemeSelection, string> = {
  system: "System",
  "github-light": "GitHub Light",
  "github-dark": "GitHub Dark",
  "glass-light": "Glass Light",
  "glass-dark": "Glass Dark",
  midnight: "Midnight OLED",
};

export function isThemeSelection(value: string): value is ThemeSelection {
  return value === "system" || value in THEMES;
}

export function migrateThemeSelection(saved: string | null): ThemeSelection {
  if (!saved) return "system";
  if (saved === "light") return "github-light";
  if (saved === "dark") return "github-dark";
  if (isThemeSelection(saved)) return saved;
  return "system";
}

export function resolveThemeId(
  selection: ThemeSelection,
  systemScheme: ColorScheme | null | undefined,
): AppThemeId {
  if (selection === "system") {
    return systemScheme === "dark" ? "github-dark" : "github-light";
  }
  return selection;
}

export function getTheme(id: AppThemeId): AppTheme {
  return THEMES[id];
}

export function getScreenBackground(theme: AppTheme): string {
  return theme.isGlass ? "transparent" : theme.background;
}

export function useAppTheme(): AppTheme {
  const { themeId } = useTheme();
  return THEMES[themeId];
}
