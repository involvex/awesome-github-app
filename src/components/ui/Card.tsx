import { StyleSheet, View } from "react-native";
import type { PropsWithChildren } from "react";
import { useAppTheme } from "../../lib/theme";
import { GlassView } from "./GlassView";

export function Card({ children }: PropsWithChildren) {
  const theme = useAppTheme();
  const cardStyle = [
    styles.card,
    { backgroundColor: theme.surface, borderColor: theme.border },
  ];

  if (theme.isGlass) {
    return <GlassView style={cardStyle}>{children}</GlassView>;
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    shadowColor: "#0F172A",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
    borderWidth: StyleSheet.hairlineWidth,
    gap: 10,
  },
});
