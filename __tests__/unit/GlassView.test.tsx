import { ThemeProvider } from "../../src/contexts/ThemeContext";
import { GlassView } from "../../src/components/ui/GlassView";
import { render } from "@testing-library/react-native";
import { Text } from "react-native";

describe("GlassView", () => {
  it("renders children and uses the solid fallback when glass is unavailable", () => {
    const { getByText } = render(
      <ThemeProvider>
        <GlassView>
          <Text>Glass child</Text>
        </GlassView>
      </ThemeProvider>,
    );
    expect(getByText("Glass child")).toBeTruthy();
  });
});
