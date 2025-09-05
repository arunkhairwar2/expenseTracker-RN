import { backButtonProp } from "@/type";
import { useRouter } from "expo-router";
import { CaretLeft } from "phosphor-react-native";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

const BackButton = ({ style, iconStyle, iconSize = 10 }: backButtonProp) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      onPress={() => router.back()}
      style={style ? [styles.button, style as object] : styles.button}
    >
      <CaretLeft
        color="white"
        weight="bold"
        size={iconSize}
        style={{
          backgroundColor: "gray",
          borderRadius: "50%",
        }}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {},
});
export default BackButton;
