import images from "@/app/utils/image-path";
import React from "react";
import {
  Image,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

type TouchableFooterTabProps = {
  onPress?: () => void;
  parentStyle?: StyleProp<ViewStyle | any>;
  iconStyle?: StyleProp<ViewStyle | any>;
  imageSource: string;
};
function TouchableFooterTab({
  parentStyle,
  iconStyle,
  imageSource,
  onPress,
}: TouchableFooterTabProps) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.container, parentStyle]}>
      <Image
        style={[styles.imageStyle, iconStyle]}
        source={images[`${imageSource}`]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 5,
    backgroundColor: "white",
    borderRadius: 10,
  },
  imageStyle: {
    width: 30,
    height: 30,
  },
});
export default TouchableFooterTab;
