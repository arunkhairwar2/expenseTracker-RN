import { Colors, spacingX, spacingY } from "@/constant/theme";
import { router } from "expo-router";
import React from "react";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { verticalScale } from "react-native-size-matters";
import Button from "../component/Button";
import ScreenWrapper from "../component/screenWrapper";
import Typo from "../component/Typo";

function Welcome() {
  const moveToHomeScreen = () => {
    router.push("/component/lock-screen");
  };
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/*Login button & image*/}

        <TouchableOpacity
          style={styles.loginButton}
          onPress={() => {
            router.push("/(auth)/login");
          }}
        >
          <Typo fontWeight={"500"} color="white">
            Sign In
          </Typo>
        </TouchableOpacity>
        <Image
          resizeMode="contain"
          style={styles.welcomeImage}
          source={require("../../assets/images/girlSavingMoney.png")}
        />
        {/* footer */}
        <View style={styles.footer}>
          <View style={{ alignItems: "flex-start" }}>
            <Typo size={25} fontWeight={"700"} color="white">
              Simple solution for
            </Typo>
            <Typo size={25} fontWeight={"700"} color="white">
              your budget
            </Typo>
          </View>

          <View style={{ alignItems: "flex-start", gap: 2 }}>
            <Typo size={15} color={Colors.textSecondary}>
              counter and distribute the income
            </Typo>
            <Typo size={15} color={Colors.textSecondary}>
              correctly.....
            </Typo>
          </View>
          <View>
            {/* buttons */}
            <Button text="continue" handleOnPress={moveToHomeScreen} />
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
}

export default Welcome;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: spacingX._7,
  },
  welcomeImage: {
    width: "100%",
    height: verticalScale(200),
    alignSelf: "center",
    // marginTop: 200,
  },
  loginButton: {
    alignSelf: "flex-end",
    marginRight: spacingX._20,
  },
  footer: {
    backgroundColor: Colors.footer,
    alignItems: "center",
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(45),
    gap: spacingY._20,
    shadowColor: "white",
    shadowOffset: { width: 0, height: -10 },
    elevation: 10,
    shadowRadius: 25,
    shadowOpacity: 0.15,
  },
});
