import { loggerCardProps } from "@/type";
import React from "react";
import { View } from "react-native";
import DownArrow from "../Icons/downArrow";
import UpArrow from "../Icons/upArrow";
import Typo from "../Typo";

function LoggerCard({ style, amount, logType, logText }: loggerCardProps) {
  return (
    <View
      style={[
        {
          backgroundColor: "white",
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 20,
          alignItems: "center",
          padding: 5,
          borderRadius: 10,
        },
        style,
      ]}
    >
      <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
        {logType === "expense" ? <DownArrow /> : <UpArrow />}
        <Typo size={20} fontWeight={"700"} color="black">
          ₹ {amount}
        </Typo>
      </View>

      <Typo style={{ marginRight: 15 }}>{logText}</Typo>
    </View>
  );
}

export default LoggerCard;
