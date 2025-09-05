import { scale, verticalScale } from "react-native-size-matters";

// app/constants/colors.ts
export const Colors = {
  primary: "#6200EE", // main app color
  secondary: "#03DAC6", // accent color
  background: "#FFFFFF", // app background
  surface: "#F5F5F5", // card/container background
  textPrimary: "#212121", // main text
  textSecondary: "#757575", // secondary text
  footer: "#181818",
  error: "#B00020", // error messages
  success: "#4CAF50", // success messages
  warning: "#FFC107", // warnings
};

export const spacingX = {
  _3: scale(3),
  _5: scale(5),
  _7: scale(7),
  _10: scale(10),
  _12: scale(12),
  _20: scale(20),
  _25: scale(25),
  _30: scale(30),
  _35: scale(35),
  _40: scale(40),
};

export const spacingY = {
  _2: verticalScale(2),
  _3: verticalScale(3),
  _5: verticalScale(5),
  _7: verticalScale(7),
  _10: verticalScale(10),
  _12: verticalScale(10),
  _15: verticalScale(15),
  _20: verticalScale(20),
  _25: verticalScale(25),
  _30: verticalScale(30),
  _35: verticalScale(35),
  _40: verticalScale(40),
};

export const radius = {
  _3: verticalScale(3),
  _5: verticalScale(5),
  _7: verticalScale(7),
  _10: verticalScale(10),
  _12: verticalScale(12),
  _15: verticalScale(15),
  _17: verticalScale(17),
  _20: verticalScale(20),
  _30: verticalScale(30),
};
