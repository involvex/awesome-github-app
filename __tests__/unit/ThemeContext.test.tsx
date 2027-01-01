import { ThemeProvider, useTheme } from "../../src/contexts/ThemeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, render, waitFor } from "@testing-library/react-native";
import { Text } from "react-native";

function Probe() {
  const { themeSelection, themeId, colorScheme, setThemeSelection } =
    useTheme();
  return (
    <Text>
      {`${themeSelection}|${themeId}|${colorScheme}|${setThemeSelection.name}`}
    </Text>
  );
}

describe("ThemeContext", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("migrates legacy light storage to github-light", async () => {
    await AsyncStorage.setItem("@app_theme_mode", "light");
    const { getByText } = render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    await waitFor(() => {
      expect(getByText(/github-light\|github-light\|light/)).toBeTruthy();
    });
  });

  it("migrates legacy dark storage to github-dark", async () => {
    await AsyncStorage.setItem("@app_theme_mode", "dark");
    const { getByText } = render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>,
    );
    await waitFor(() => {
      expect(getByText(/github-dark\|github-dark\|dark/)).toBeTruthy();
    });
  });

  it("persists a new theme selection", async () => {
    function Setter() {
      const { themeSelection, setThemeSelection } = useTheme();
      return (
        <Text onPress={() => setThemeSelection("midnight")}>
          {themeSelection}
        </Text>
      );
    }

    const { getByText } = render(
      <ThemeProvider>
        <Setter />
      </ThemeProvider>,
    );

    await waitFor(() => {
      expect(getByText("system")).toBeTruthy();
    });

    await act(async () => {
      getByText("system").props.onPress();
    });

    await waitFor(async () => {
      expect(await AsyncStorage.getItem("@app_theme_mode")).toBe("midnight");
    });
  });
});
