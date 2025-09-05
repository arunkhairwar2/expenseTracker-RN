import images from "@/app/utils/image-path";
import React, { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import Typo from "../Typo";

function Header() {
  const [today, setToday] = useState<Date>(new Date());
  return (
    <View style={styles.container}>
      <Typo>{today.toDateString()}</Typo>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
        <Image
          style={styles.avatar}
          resizeMode="contain"
          source={images[`avatar`]}
        />
        <Typo>Arun</Typo>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 100,
    paddingHorizontal: 15,
    paddingVertical: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 40,
    alignSelf: "flex-end",
  },
});

export default Header;
