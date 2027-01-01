import {
  THEMES,
  THEME_IDS,
  getScreenBackground,
  useAppTheme,
} from "../lib/theme";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";

export default function ComponentsScreen() {
  const theme = useAppTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: getScreenBackground(theme) }}
      contentContainerStyle={styles.container}
    >
      <Card>
        <Text style={[styles.heading, { color: theme.text }]}>
          UI Components
        </Text>
        <Text style={[styles.body, { color: theme.subtle }]}>
          Starter components plus live theme swatches for QA.
        </Text>
        <Button
          title="Primary action"
          onPress={() => console.log("Pressed")}
        />
      </Card>

      {THEME_IDS.map(id => {
        const preview = THEMES[id];
        return (
          <View
            key={id}
            style={[
              styles.swatch,
              {
                backgroundColor: preview.backgroundGradient[0],
                borderColor: preview.border,
              },
            ]}
          >
            <Text style={[styles.swatchTitle, { color: preview.text }]}>
              {preview.label}
            </Text>
            <View
              style={[
                styles.swatchCard,
                {
                  backgroundColor: preview.surface,
                  borderColor: preview.border,
                },
              ]}
            >
              <Text style={{ color: preview.text }}>Surface card</Text>
              <View
                style={[
                  styles.swatchButton,
                  { backgroundColor: preview.buttonPrimary },
                ]}
              >
                <Text style={{ color: preview.buttonPrimaryText }}>
                  Primary
                </Text>
              </View>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 16 },
  heading: { fontSize: 22, fontWeight: "700", marginBottom: 8 },
  body: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
  swatch: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 12,
  },
  swatchTitle: { fontSize: 16, fontWeight: "700" },
  swatchCard: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 12,
    gap: 10,
  },
  swatchButton: {
    alignSelf: "flex-start",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
});
