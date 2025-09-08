import { StyleProp, StyleSheet, View } from "react-native";
import { ViewStyle } from "react-native-size-matters";
import Typo from "./Typo";

type EmptyDataDisplayerProps = {
  text: string;
  imageSource?: string;
  textStyle?: StyleProp<ViewStyle | any>;
};
function EmptyDataDisplayer({ text, textStyle }: EmptyDataDisplayerProps) {
  return (
    <View style={styles.container}>
      <Typo style={styles.text} color="red">
        {text}
      </Typo>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    alignContent: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "red",
  },
  text: {
    color: "red",
  },
});
export default EmptyDataDisplayer;
