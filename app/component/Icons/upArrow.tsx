import { ArrowUp } from "phosphor-react-native";
import React from "react";
import { View } from "react-native";

function UpArrow() {
  return (
    <View style={{ backgroundColor: "green", padding: 5, borderRadius: 20 }}>
      <ArrowUp color={"white"} size={32} />
    </View>
  );
}

export default UpArrow;
