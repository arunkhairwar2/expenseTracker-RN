import React from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";
import BackButton from "../component/BackButton";
import ScreenWrapper from "../component/screenWrapper";
import Typo from "../component/Typo";

function Login() {
  return (
    <ScreenWrapper>
      <View
        style={{
          padding: 10,
        }}
      >
        <BackButton iconSize={30} />
      </View>
      <View
        style={{
          gap: 10,
          alignItems: "center",
          flex: 1,
          justifyContent: "center",
        }}
      >
        <View style={{ marginLeft: -100 }}>
          <Typo size={30} fontWeight={"800"}>
            Hey
          </Typo>
          <Typo size={30} fontWeight={"800"}>
            Welcom Back
          </Typo>
        </View>
        <View style={{ width: "80%", gap: 20 }}>
          <TextInput
            style={styles.input}
            placeholder="Enter Email"
            placeholderTextColor={"white"}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Password"
            placeholderTextColor={"white"}
          />
          <Button title="login" />
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 10,
  },
});
export default Login;
