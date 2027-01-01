import { StyleSheet, View } from "react-native";
import { useAppTheme } from "../../lib/theme";

export function ScreenBackdrop() {
  const theme = useAppTheme();
  if (!theme.isGlass) return null;

  const [start, end] = theme.backgroundGradient;

  return (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFill,
        {
          backgroundColor: start,
          experimental_backgroundImage: `linear-gradient(180deg, ${start}, ${end})`,
        },
      ]}
    />
  );
}
