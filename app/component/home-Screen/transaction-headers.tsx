import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import Typo from "../Typo";

import images from "@/app/utils/image-path";
import { expenseHeaderIconProps } from "@/type";
import React from "react";

function TransctionHeaderWithIcon({
  imageSource,
  style,
  amouont,
  headerText,
}: expenseHeaderIconProps) {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: imageSource === "moneyIn" ? "#00A86B" : "#FD3C4A",
          borderRadius: 20,
        },
      ]}
    >
      <TouchableOpacity
        style={{ backgroundColor: "white", padding: 3, borderRadius: 10 }}
      >
        <Image
          style={styles.imageIcon}
          resizeMode="contain"
          source={images[`${imageSource}`]}
        />
      </TouchableOpacity>
      <View>
        <Typo color="white" size={15}>
          {headerText}
        </Typo>
        <Typo color="white" fontWeight={"600"}>
          {amouont}
        </Typo>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 10,
    padding: 15,
    alignItems: "center",
  },
  imageIcon: {
    width: 50,
    height: 40,
  },
});
export default TransctionHeaderWithIcon;
