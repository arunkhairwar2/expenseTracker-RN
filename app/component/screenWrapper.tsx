import { ScreenWrapperProps } from "@/type";
import { Dimensions, Platform, SafeAreaView, StatusBar } from "react-native";

const { height } = Dimensions.get("window");
let paddingTop: string | number = Platform.OS === "ios" ? height * 50 : 0.06;

const ScreenWrapper = ({ style, children }: ScreenWrapperProps) => {
  return (
    <SafeAreaView
      style={[{ paddingTop, flex: 1, backgroundColor: "#454545" }, style]}
    >
      <StatusBar barStyle="light-content" />
      {children}
    </SafeAreaView>
  );
};

export default ScreenWrapper;
