import React from "react";
import { TextInput } from "react-native";

function InputBox() {
  return (
    <TextInput
      style={{ borderWidth: 2, borderColor: "red" }}
      placeholder="Enter password"
    />
  );
}

export default InputBox;
