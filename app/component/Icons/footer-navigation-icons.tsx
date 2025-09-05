import images from "@/app/utils/image-path";
import { House } from "phosphor-react-native";
import React from "react";
import { Image, View } from "react-native";

export const HomeIcon = () => {
  return (
    <View>
      <Image style={{ width: 20, height: 20 }} source={images["home"]} />
    </View>
  );
};

export const TransactionHistoryIcon = () => {
  return (
    <View>
      <House size={32} />
    </View>
  );
};

export const PiChartIcon = () => {
  return (
    <View>
      <House size={32} />
    </View>
  );
};
