export const themeColors = {
  light: {
    pageBg: "#F5F7FA",
    pillBg: "#E0E7FF",
    pillOpacity: 0.55,
    headline: "#4A5568",
    headlineAccent: "#3730A3",
    subtext: "#64748B",
  },
  dark: {
    pageBg: "#05070A",
    pillBg: "#111827",
    headline: "#FFFFFF",
    headlineAccent: "#FFFFFF",
    subtext: "#94A3B8",
    glowBlue: "rgba(37, 99, 235, 0.22)",
    glowOrange: "rgba(234, 88, 12, 0.18)",
  },
} as const;

export function getPageBackground(theme: "light" | "dark") {
  return theme === "dark" ? themeColors.dark.pageBg : themeColors.light.pageBg;
}
