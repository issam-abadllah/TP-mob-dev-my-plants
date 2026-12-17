import { useColorScheme } from "react-native";

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  border: string;
  danger: string;
  dangerSoft: string;
  warning: string;
  warningSoft: string;
  success: string;
  successSoft: string;
  shadow: string;
};

export type Theme = {
  isDark: boolean;
  colors: ThemeColors;
};

const lightColors: ThemeColors = {
  background: "#F4F7F1",
  surface: "#FFFFFF",
  surfaceMuted: "#EAF0E6",
  text: "#17251B",
  textMuted: "#63756A",
  primary: "#2F7D4F",
  primaryText: "#FFFFFF",
  border: "#DFE7DA",
  danger: "#C24B3F",
  dangerSoft: "#FCEAE7",
  warning: "#8A5A00",
  warningSoft: "#FFF4D6",
  success: "#2F7D4F",
  successSoft: "#E3F2E6",
  shadow: "#1B3324",
};

const darkColors: ThemeColors = {
  background: "#0F1712",
  surface: "#17231B",
  surfaceMuted: "#1F2E24",
  text: "#ECF3EC",
  textMuted: "#9BAF9F",
  primary: "#6FCB8F",
  primaryText: "#0C1A10",
  border: "#28382C",
  danger: "#FF8578",
  dangerSoft: "#3A1F1C",
  warning: "#F2C879",
  warningSoft: "#33290F",
  success: "#6FCB8F",
  successSoft: "#1B3324",
  shadow: "#000000",
};

export const lightTheme: Theme = { isDark: false, colors: lightColors };
export const darkTheme: Theme = { isDark: true, colors: darkColors };

/** Follows the dark mode setting of the phone. */
export function useAppTheme(): Theme {
  const scheme = useColorScheme();
  return scheme === "dark" ? darkTheme : lightTheme;
}
