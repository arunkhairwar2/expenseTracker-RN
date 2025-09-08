import { footerTabConfig } from "@/app/config/tabConfig";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";
import LogHistory from "../history-screen/history-parent";
import TouchableFooterTab from "../Icons/Touchable-footer-tab";
import ScreenWrapper from "../screenWrapper";
import AddTransactionDialog from "./addTransactionDailogBox";
import HomeScreenContent from "./home-screen-content";

const HomeScreen = () => {
  // const [today, setToday] = useState(new Date());
  // const tabs = ["Today", "Week", "Month", "Year"];

  // const [activeTab, setActiveTab] = useState("Today");
  const [activeFooterTab, setActiveFooterTab] = useState<string>("home");
  const [newEntryDialogBoxVisible, setNewEntryDialogBoxVisible] =
    useState(false);
  const router = useRouter();

  // useEffect(() => {
  //   console.log("active tab : ", activeTab);
  // }, [activeTab]);

  useEffect(() => {
    console.log("active tab:", activeFooterTab);

    if (activeFooterTab === "add") {
      setNewEntryDialogBoxVisible((prev: boolean) => !prev);
    }
    // if (activeFooterTab === "history") {
    //   router.push("/component/history-screen/history-parent");
    // }
  }, [activeFooterTab]);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          {(activeFooterTab === "home" || activeFooterTab === "add") && (
            <HomeScreenContent />
          )}
          {activeFooterTab === "history" && <LogHistory />}
        </View>

        <View style={styles.tabStyle}>
          {footerTabConfig.map((tab, index) => (
            <TouchableFooterTab
              onPress={() => setActiveFooterTab(tab.name)}
              key={index}
              imageSource={tab.imageSource}
              parentStyle={
                activeFooterTab === tab.name
                  ? styles.activeFooterTabStyle
                  : styles.inActiveFooterTabStyle
              }
            />
          ))}
        </View>

        <AddTransactionDialog
          isVisible={newEntryDialogBoxVisible}
          setIsVisible={setNewEntryDialogBoxVisible}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },

  activeFooterTabStyle: {
    backgroundColor: "yellow",
  },
  inActiveFooterTabStyle: {
    backgroundColor: "white",
  },
  contentContainer: {
    flex: 1,
    paddingBottom: 63,
  },
  tabStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    position: "absolute",
    bottom: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "#454545",
  },
});
export default HomeScreen;
