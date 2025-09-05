import { ArrowDown } from "phosphor-react-native";
import React from "react";
import { View } from "react-native";

function DownArrow() {
  return (
    <View style={{ backgroundColor: "red", padding: 5, borderRadius: 20 }}>
      <ArrowDown color={"white"} size={32} />
    </View>
  );
}

export default DownArrow;
