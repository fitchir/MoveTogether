export const colors = {
  primary: "#163A5F",
  primaryLight: "#EAF1F8",
  primarySoft: "#F2F6FA",

  secondary: "#20C76A",
  secondaryDark: "#159653",
  secondaryLight: "#E5F9EE",

  background: "#F4F7FB",
  surface: "#FFFFFF",

  text: "#172033",
  textMuted: "#667085",
  placeholder: "#98A2B3",

  border: "#DDE4EC",
  divider: "#E9EEF4",

  danger: "#DC2626",
  dangerLight: "#FEE2E2",

  warning: "#92400E",
  warningLight: "#FEF3C7",

  success: "#166534",
  successLight: "#DCFCE7",

  white: "#FFFFFF",
  black: "#000000",
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const radius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  round: 999,
};

export const fontSize = {
  small: 12,
  body: 15,
  medium: 16,
  large: 18,
  title: 28,
};

export const shadows = {
  card: {
    elevation: 2,
    shadowColor: colors.primary,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },
  floating: {
    elevation: 10,
    shadowColor: colors.primary,
    shadowOpacity: 0.14,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
  },
};
