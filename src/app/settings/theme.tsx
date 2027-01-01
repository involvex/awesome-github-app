import {
  THEMES,
  type ThemeSelection,
  getScreenBackground,
  useAppTheme,
} from "../../lib/theme";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { haptic } from "../../lib/haptics";
import { useRouter } from "expo-router";

const LIGHT_OPTIONS: ThemeSelection[] = ["github-light", "glass-light"];
const DARK_OPTIONS: ThemeSelection[] = [
  "github-dark",
  "glass-dark",
  "midnight",
];

function ThemePreview({ selection }: { selection: ThemeSelection }) {
  const preview =
    selection === "system" ? THEMES["github-light"] : THEMES[selection];

  return (
    <View
      style={[
        styles.preview,
        {
          backgroundColor: preview.backgroundGradient[0],
          borderColor: preview.border,
        },
      ]}
    >
      <View
        style={[
          styles.previewCard,
          {
            backgroundColor: preview.surface,
            borderColor: preview.border,
          },
        ]}
      >
        <View
          style={[styles.previewDot, { backgroundColor: preview.primary }]}
        />
        <View style={styles.previewTextBlock}>
          <Text
            style={[styles.previewTitle, { color: preview.text }]}
            numberOfLines={1}
          >
            {preview.label}
          </Text>
          <Text
            style={[styles.previewMeta, { color: preview.subtle }]}
            numberOfLines={1}
          >
            {preview.isGlass ? "Translucent chrome" : "Solid surfaces"}
          </Text>
        </View>
      </View>
    </View>
  );
}

function ThemeRow({
  selection,
  selected,
  onSelect,
}: {
  selection: ThemeSelection;
  selected: boolean;
  onSelect: (value: ThemeSelection) => void;
}) {
  const theme = useAppTheme();
  const label = selection === "system" ? "System" : THEMES[selection].label;

  return (
    <Pressable
      style={[
        styles.row,
        {
          backgroundColor: theme.surface,
          borderColor: selected ? theme.primary : theme.border,
        },
      ]}
      onPress={() => onSelect(selection)}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <ThemePreview selection={selection} />
      <View style={styles.rowCopy}>
        <Text style={[styles.rowLabel, { color: theme.text }]}>{label}</Text>
        <Text style={[styles.rowHint, { color: theme.subtle }]}>
          {selection === "system"
            ? "Match the device appearance"
            : THEMES[selection].isGlass
              ? "Glass chrome over a gradient"
              : THEMES[selection].scheme === "dark"
                ? "Dark GitHub surfaces"
                : "Light GitHub surfaces"}
        </Text>
      </View>
      {selected ? (
        <Ionicons
          name="checkmark-circle"
          size={22}
          color={theme.primary}
        />
      ) : (
        <Ionicons
          name="ellipse-outline"
          size={20}
          color={theme.muted}
        />
      )}
    </Pressable>
  );
}

export default function ThemeSettings() {
  const theme = useAppTheme();
  const router = useRouter();
  const { themeSelection, setThemeSelection } = useTheme();

  const handleSelect = (value: ThemeSelection) => {
    void haptic("selection");
    setThemeSelection(value);
    router.back();
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: getScreenBackground(theme) }}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <Pressable
          onPress={() => router.back()}
          style={styles.back}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={theme.text}
          />
        </Pressable>
        <Text style={[styles.title, { color: theme.text }]}>Theme</Text>
      </View>

      <Text style={[styles.group, { color: theme.subtle }]}>Follow device</Text>
      <ThemeRow
        selection="system"
        selected={themeSelection === "system"}
        onSelect={handleSelect}
      />

      <Text style={[styles.group, { color: theme.subtle }]}>Light</Text>
      {LIGHT_OPTIONS.map(option => (
        <ThemeRow
          key={option}
          selection={option}
          selected={themeSelection === option}
          onSelect={handleSelect}
        />
      ))}

      <Text style={[styles.group, { color: theme.subtle }]}>Dark</Text>
      {DARK_OPTIONS.map(option => (
        <ThemeRow
          key={option}
          selection={option}
          selected={themeSelection === option}
          onSelect={handleSelect}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: 32,
    gap: 10,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginHorizontal: -16,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  back: {
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  group: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  row: {
    padding: 12,
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowCopy: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  rowHint: {
    fontSize: 12,
  },
  preview: {
    width: 72,
    height: 52,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 6,
    justifyContent: "flex-end",
  },
  previewCard: {
    borderRadius: 8,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  previewDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  previewTextBlock: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 9,
    fontWeight: "700",
  },
  previewMeta: {
    fontSize: 8,
  },
});
