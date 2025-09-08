import { StyleProp, TextProps, TextStyle } from "react-native";
import { ViewStyle } from "react-native-size-matters";

export type ScreenWrapperProps = {
  style?: StyleProp<any>;
  children: React.ReactNode;
};

export type TypoProps = {
  size?: number;
  color?: string;
  fontWeight?: TextStyle["fontWeight"];
  children: any | null;
  style?: TextStyle;
  textProps?: TextProps;
};

export type backButtonProp = {
  style?: ViewStyle;
  iconSize?: string | number | undefined;
  iconStyle?: ViewStyle;
};

export type expenseHeaderIconProps = {
  style?: StyleProp<ViewStyle | any>;
  headerText: string;
  amouont: number;
  imageSource: string;
};

export type loggerCardProps = {
  style?: StyleProp<any>;
  amount: number;
  logText: string;
  // logType: "income" | "expense";
  logType: string;
};
export type arrowIconProps = {};
