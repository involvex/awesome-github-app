import {
  getTheme,
  migrateThemeSelection,
  resolveThemeId,
  type AppThemeId,
  type ColorScheme,
  type ThemeSelection,
} from "../lib/theme";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useColorScheme } from "react-native";
import { Uniwind } from "uniwind";

const THEME_STORAGE_KEY = "@app_theme_mode";

type ThemeMode = "light" | "dark" | "system";

interface ThemeContextType {
  themeSelection: ThemeSelection;
  themeId: AppThemeId;
  themeMode: ThemeMode;
  colorScheme: ColorScheme;
  glassEnabled: boolean;
  setThemeSelection: (selection: ThemeSelection) => void;
  setThemeMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function applyUniwindTheme(selection: ThemeSelection, themeId: AppThemeId) {
  try {
    if (selection === "system") {
      Uniwind.setTheme("system");
      return;
    }
    if (themeId === "github-light") {
      Uniwind.setTheme("light");
      return;
    }
    if (themeId === "github-dark") {
      Uniwind.setTheme("dark");
      return;
    }
    Uniwind.setTheme(themeId);
  } catch {
    // Uniwind is unavailable in some test environments.
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [themeSelection, setThemeSelectionState] =
    useState<ThemeSelection>("system");
  const [isLoaded, setIsLoaded] = useState(false);

  const themeId = resolveThemeId(
    themeSelection,
    systemColorScheme === "dark" ? "dark" : "light",
  );
  const theme = getTheme(themeId);
  const colorScheme = theme.scheme;
  const themeMode: ThemeMode =
    themeSelection === "system" ? "system" : theme.scheme;

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_STORAGE_KEY);
        setThemeSelectionState(migrateThemeSelection(saved));
      } catch (error) {
        console.error("Failed to load theme mode:", error);
      } finally {
        setIsLoaded(true);
      }
    };
    void loadTheme();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    const saveTheme = async () => {
      try {
        await AsyncStorage.setItem(THEME_STORAGE_KEY, themeSelection);
      } catch (error) {
        console.error("Failed to save theme mode:", error);
      }
    };
    void saveTheme();
  }, [isLoaded, themeSelection]);

  useEffect(() => {
    applyUniwindTheme(themeSelection, themeId);
    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.setAttribute("data-theme", themeId);
      if (colorScheme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
    }
  }, [colorScheme, themeId, themeSelection]);

  const value = useMemo<ThemeContextType>(
    () => ({
      themeSelection,
      themeId,
      themeMode,
      colorScheme,
      glassEnabled: theme.isGlass,
      setThemeSelection: setThemeSelectionState,
      setThemeMode: (mode: ThemeMode) => {
        if (mode === "system") {
          setThemeSelectionState("system");
          return;
        }
        setThemeSelectionState(
          mode === "dark" ? "github-dark" : "github-light",
        );
      },
    }),
    [colorScheme, theme.isGlass, themeId, themeMode, themeSelection],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
