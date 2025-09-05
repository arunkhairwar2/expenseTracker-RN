import { imageName } from "@/app/utils/image-path";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import HorizontalLine from "../horizontal-line";
import TouchableFooterTab from "../Icons/Touchable-footer-tab";
import ScreenWrapper from "../screenWrapper";
import Typo from "../Typo";
import Header from "./header";
import logs from "./logData";
import LoggerCard from "./logger-card";
import TransctionHeaderWithIcon from "./transaction-headers";

const HomeScreen = () => {
  const [today, setToday] = useState(new Date());
  const tabs = ["Today", "Week", "Month", "Year"];
  const [activeTab, setActiveTab] = useState("Today");
  useEffect(() => {
    console.log("active tab : ", activeTab);
  }, [activeTab]);

  const showRecentTransction = () => {
    console.log("Recent transction \n", logs);
  };
  return (
    <ScreenWrapper style={styles.screenWrapper}>
      <Header />
      <View
        style={{
          justifyContent: "center",
          width: "100%",
          alignItems: "center",
        }}
      >
        <HorizontalLine />
      </View>

      <View
        style={{
          alignItems: "center",
          paddingVertical: 20,
          gap: 20,
        }}
      >
        <View>
          <Typo style={{ color: "white", fontWeight: "500" }}>
            Account Balance
          </Typo>
          <Typo style={{ color: "white", fontWeight: "500", fontSize: 50 }}>
            9400.0
          </Typo>
        </View>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingHorizontal: 20,
            gap: 30,
          }}
        >
          <TransctionHeaderWithIcon
            amouont={25000}
            headerText="income"
            imageSource="moneyIn"
          />
          <TransctionHeaderWithIcon
            amouont={11200}
            headerText="Expense"
            imageSource="moneyOut"
          />
        </View>
      </View>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          borderWidth: 1,
          borderColor: "white",
          marginHorizontal: 15,
          borderRadius: 20,
        }}
      >
        {tabs.map((tabName, index) => (
          <TouchableOpacity key={index} onPress={() => setActiveTab(tabName)}>
            <Typo
              style={{
                backgroundColor: tabName === activeTab ? "black" : undefined,
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderRadius: 25,
              }}
              color="white"
              size={15}
            >
              {tabName}
            </Typo>
          </TouchableOpacity>
        ))}
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginHorizontal: 15,
          marginVertical: 20,
        }}
      >
        <TouchableOpacity onPress={showRecentTransction}>
          <Typo color="white">Recent Transaction</Typo>
        </TouchableOpacity>
        <TouchableOpacity>
          <Typo color="white">View All</Typo>
        </TouchableOpacity>
      </View>
      <ScrollView style={{}}>
        {logs.map((data) => (
          <LoggerCard
            key={data.id}
            amount={data.amount}
            logText={data.logText}
            logType={data.logType}
            style={{ marginVertical: 10 }}
          />
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
          paddingVertical: 10,
          paddingHorizontal: 20,
        }}
      >
        <TouchableFooterTab
          imageSource="home"
          parentStyle={styles.footerTabParentStyle}
        />
        <TouchableFooterTab imageSource="transactionHistory" />
        <TouchableFooterTab imageSource="add" />
        <TouchableFooterTab imageSource={imageName.pichart} />
        <TouchableFooterTab imageSource="profile" />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  containr: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
  },

  screenWrapper: {
    position: "relative",
  },
  footerTabParentStyle: {
    backgroundColor: "yellow",
  },
});
export default HomeScreen;
