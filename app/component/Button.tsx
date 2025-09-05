import { Pressable, StyleSheet, View } from "react-native";
import Typo from "./Typo";

type buttonProps = {
  text: string;
  handleOnPress?: () => void;
};
function Button({ text, handleOnPress }: buttonProps) {
  return (
    <View>
      <Pressable onPress={handleOnPress} style={styles.button}>
        <Typo color="white">{text}</Typo>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "blue",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
  },
});
export default Button;
