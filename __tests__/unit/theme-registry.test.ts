import { THEMES, THEME_IDS, type AppTheme } from "../../src/lib/theme";
import { readFileSync } from "fs";
import { join } from "path";

const REQUIRED_KEYS: (keyof AppTheme)[] = [
  "id",
  "label",
  "scheme",
  "isGlass",
  "background",
  "surface",
  "text",
  "subtle",
  "muted",
  "border",
  "primary",
  "success",
  "danger",
  "warning",
  "buttonPrimary",
  "buttonPrimaryText",
  "buttonSecondary",
  "buttonSecondaryText",
  "buttonSecondaryBorder",
  "buttonOutline",
  "buttonOutlineText",
  "buttonOutlineBorder",
  "buttonGhost",
  "buttonGhostText",
  "buttonGhostHovered",
  "buttonDanger",
  "buttonDangerText",
  "pressed",
  "focused",
  "hovered",
  "surfaceElevated",
  "surfaceDisabled",
  "surfaceHovered",
  "info",
  "surfaceOpacity",
  "borderOpacity",
  "blurIntensity",
  "highlightOpacity",
  "backgroundGradient",
];

function parseColor(value: string): {
  r: number;
  g: number;
  b: number;
  a: number;
} {
  const hex = value.trim();
  if (hex.startsWith("#") && (hex.length === 7 || hex.length === 4)) {
    const full =
      hex.length === 4
        ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}`
        : hex;
    return {
      r: parseInt(full.slice(1, 3), 16),
      g: parseInt(full.slice(3, 5), 16),
      b: parseInt(full.slice(5, 7), 16),
      a: 1,
    };
  }
  const match = value
    .replace(/\s+/g, "")
    .match(/^rgba?\((\d+),(\d+),(\d+)(?:,([0-9.]+))?\)$/i);
  if (!match) {
    throw new Error(`Unsupported color: ${value}`);
  }
  return {
    r: Number(match[1]),
    g: Number(match[2]),
    b: Number(match[3]),
    a: match[4] === undefined ? 1 : Number(match[4]),
  };
}

function relativeLuminance(value: string): number {
  const { r, g, b } = parseColor(value);
  const toLinear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function contrastRatio(foreground: string, background: string): number {
  const l1 = relativeLuminance(foreground);
  const l2 = relativeLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("theme registry", () => {
  it("includes the five app themes", () => {
    expect(THEME_IDS.sort()).toEqual(
      [
        "github-dark",
        "github-light",
        "glass-dark",
        "glass-light",
        "midnight",
      ].sort(),
    );
  });

  it("defines every required token for each theme", () => {
    for (const id of THEME_IDS) {
      const theme = THEMES[id];
      for (const key of REQUIRED_KEYS) {
        expect(theme[key]).toBeDefined();
      }
      expect(theme.backgroundGradient).toHaveLength(2);
      parseColor(theme.background);
      parseColor(theme.primary);
      parseColor(theme.text);
    }
  });

  it("gives glass themes a positive blur intensity", () => {
    expect(THEMES["glass-light"].isGlass).toBe(true);
    expect(THEMES["glass-dark"].isGlass).toBe(true);
    expect(THEMES["glass-light"].blurIntensity).toBeGreaterThan(0);
    expect(THEMES["glass-dark"].blurIntensity).toBeGreaterThan(0);
  });

  it("uses true black for Midnight OLED", () => {
    expect(THEMES.midnight.background).toBe("#000000");
  });

  it("keeps light-theme text readable on the background", () => {
    for (const id of ["github-light", "glass-light"] as const) {
      expect(
        contrastRatio(THEMES[id].text, THEMES[id].background),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("keeps CSS variables aligned with the TypeScript registry", () => {
    const css = readFileSync(join(__dirname, "../../src/global.css"), "utf8");
    expect(css).toContain("--color-primary: #0969da");
    expect(css).toContain("--color-background: #f6f8fa");
    expect(css).toContain("--color-primary: #58a6ff");
    expect(css).toContain("--color-background: #0d1117");
    expect(css).toContain("--color-background: #e8f1fb");
    expect(css).toContain("--color-background: #0a1220");
    expect(css).toContain("--color-background: #000000");
    expect(css.toLowerCase()).not.toContain("#007aff");
  });
});
