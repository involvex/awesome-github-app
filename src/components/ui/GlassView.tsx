import {
  AccessibilityInfo,
  Platform,
  StyleSheet,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from "react-native";
import {
  GlassView as NativeGlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from "expo-glass-effect";
import { useEffect, useState, type PropsWithChildren } from "react";
import { useAppTheme } from "../../lib/theme";
import { BlurView } from "expo-blur";

export interface GlassViewProps extends PropsWithChildren<ViewProps> {
  intensity?: number;
  tint?: "light" | "dark" | "default";
  style?: StyleProp<ViewStyle>;
}

function canUseNativeGlass(): boolean {
  if (Platform.OS !== "ios") return false;
  try {
    return isLiquidGlassAvailable() && isGlassEffectAPIAvailable();
  } catch {
    return false;
  }
}

export function GlassView({
  children,
  intensity,
  tint,
  style,
  ...props
}: GlassViewProps) {
  const theme = useAppTheme();
  const [reduceTransparency, setReduceTransparency] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceTransparencyEnabled()
      .then(enabled => {
        if (mounted) setReduceTransparency(enabled);
      })
      .catch(() => {});
    const subscription = AccessibilityInfo.addEventListener(
      "reduceTransparencyChanged",
      enabled => setReduceTransparency(enabled),
    );
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  if (!theme.isGlass || reduceTransparency) {
    return (
      <View
        style={[
          {
            backgroundColor: theme.surface,
            borderColor: theme.border,
          },
          style,
        ]}
        {...props}
      >
        {children}
      </View>
    );
  }

  const resolvedTint = tint ?? (theme.scheme === "dark" ? "dark" : "light");
  const resolvedIntensity = intensity ?? theme.blurIntensity;

  if (canUseNativeGlass()) {
    return (
      <NativeGlassView
        glassEffectStyle="regular"
        colorScheme={theme.scheme}
        tintColor={theme.surface}
        style={style}
        {...props}
      >
        {children}
      </NativeGlassView>
    );
  }

  return (
    <BlurView
      intensity={resolvedIntensity}
      tint={resolvedTint}
      blurMethod={
        Platform.OS === "android" ? "dimezisBlurViewSdk31Plus" : undefined
      }
      style={[styles.blur, { borderColor: theme.border }, style]}
      {...props}
    >
      <View
        pointerEvents="none"
        style={[
          StyleSheet.absoluteFill,
          {
            backgroundColor: theme.surface,
            opacity: 0.55,
          },
        ]}
      />
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  blur: {
    overflow: "hidden",
  },
});
