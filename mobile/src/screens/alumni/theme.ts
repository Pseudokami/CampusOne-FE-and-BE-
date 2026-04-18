export type AppTheme = {
  pageBackground: string;
  phoneFrameBackground: string;
  topBarBackground: string;
  topBarAccent: string;
  topBarText: string;
  sectionBackground: string;
  sectionCardBackground: string;
  sectionCardSecondary: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  inputBackground: string;
  inputBorder: string;
  divider: string;
  tabBarBackground: string;
  tabBarBorder: string;
  tabInactive: string;
  footerBackground: string;
  footerHeading: string;
  footerText: string;
  footerMuted: string;
};

export const lightTheme: AppTheme = {
  pageBackground: "#E5E5E5",
  phoneFrameBackground: "#FFFFFF",
  topBarBackground: "#111111",
  topBarAccent: "#F5A623",
  topBarText: "#FFFFFF",
  sectionBackground: "#F2F4F7",
  sectionCardBackground: "#FFFFFF",
  sectionCardSecondary: "#1E1E1E",
  textPrimary: "#111111",
  textSecondary: "#444444",
  textMuted: "#888888",
  inputBackground: "#FFFFFF",
  inputBorder: "#DDDDDD",
  divider: "#E7EAF0",
  tabBarBackground: "#000000",
  tabBarBorder: "rgba(255,255,255,0.08)",
  tabInactive: "#A4ADBD",
  footerBackground: "#111111",
  footerHeading: "#F5A623",
  footerText: "#CCCCCC",
  footerMuted: "rgba(255,255,255,0.45)",
};

export const darkTheme: AppTheme = {
  pageBackground: "#0B0F15",
  phoneFrameBackground: "#11161F",
  topBarBackground: "#05070A",
  topBarAccent: "#F5B400",
  topBarText: "#F8FAFC",
  sectionBackground: "#161C27",
  sectionCardBackground: "#1D2430",
  sectionCardSecondary: "#11161F",
  textPrimary: "#F8FAFC",
  textSecondary: "#C0C8D4",
  textMuted: "#8D98A9",
  inputBackground: "#11161F",
  inputBorder: "#2A3442",
  divider: "#2A3442",
  tabBarBackground: "#05070A",
  tabBarBorder: "#1B2230",
  tabInactive: "#8893A5",
  footerBackground: "#05070A",
  footerHeading: "#F5B400",
  footerText: "#C0C8D4",
  footerMuted: "#7B8597",
};
