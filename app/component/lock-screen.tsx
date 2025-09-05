import { useRouter } from "expo-router";
import { Backspace } from "phosphor-react-native";
import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PasscodeScreen = () => {
  const [code, setCode] = useState<string[]>([]);
  const [codeMatch, setCodeMatch] = useState<boolean>(true);
  const router = useRouter();
  const handlePress = (num: string) => {
    if (code.length < 6) {
      setCode([...code, num]);
    }
  };

  const handleDelete = () => {
    setCode(code.slice(0, -1));
  };

  const correctCode = ["1", "2", "3", "4", "5", "6"];

  const checkCode = (enteredCode: string[]) => {
    return enteredCode.join("") === correctCode.join("");
  };

  useEffect(() => {
    console.log("code length", code.length);
    if (code.length < 6) return;
    if (code.length === 6) {
      if (checkCode(code)) {
        console.log("code match");
        setCodeMatch(true);
        router.push("/component/home-Screen/home-screen-parent");
      } else {
        console.log("did not match");
        setCodeMatch(false);
        setCode([]);
      }
    }
  }, [code]);
  return (
    <SafeAreaView style={styles.container}>
      <Text style={(styles.title, { color: codeMatch ? "black" : "red" })}>
        {codeMatch ? "Enter Passcode" : "Wrong password"}
      </Text>

      {/* Passcode Dots */}
      <View style={styles.dotsContainer}>
        {Array.from({ length: 6 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { backgroundColor: code[i] ? "#000" : "transparent" },
            ]}
          />
        ))}
      </View>
      {/* {!codeMatch && <Text style={{ color: "red" }}>code did not match</Text>} */}
      {/* Number Pad */}
      <View style={styles.padContainer}>
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map(
          (item, index) => {
            if (item === "")
              return <View key={index} style={styles.emptyKey} />;

            return (
              <TouchableOpacity
                key={index}
                style={styles.key}
                onPress={() =>
                  item === "del" ? handleDelete() : handlePress(item)
                }
              >
                <Text style={styles.keyText}>
                  {item === "del" ? <Backspace size={32} /> : item}
                  {/* {item === "check" ? <Check size={32} /> : item} */}
                </Text>
              </TouchableOpacity>
            );
          }
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ececec", // simple background color
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    marginBottom: 30,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#000",
    margin: 8,
  },
  padContainer: {
    width: "80%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 20,
  },
  key: {
    width: "30%",
    aspectRatio: 1,
    margin: "1.5%",
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  keyText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  emptyKey: {
    width: "30%",
    aspectRatio: 1,
    margin: "1.5%",
  },
  emergency: {
    fontSize: 16,
    color: "red",
    marginTop: 10,
  },
});

export default PasscodeScreen;
