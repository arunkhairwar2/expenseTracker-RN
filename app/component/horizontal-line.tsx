import React from "react";
import { StyleProp, StyleSheet, View } from "react-native";
import { ViewStyle } from "react-native-size-matters";

type horizontalLineProps = {
  style?: StyleProp<ViewStyle | any>;
};
function HorizontalLine({ style }: horizontalLineProps) {
  return <View style={[styles.horizontalLine, style]} />;
}

const styles = StyleSheet.create({
  horizontalLine: {
    borderBottomWidth: 1,
    borderBottomColor: "white",
    width: "95%",
    height: 20,
    marginTop: -15,
    paddingHorizontal: 50,
  },
});

export default HorizontalLine;
