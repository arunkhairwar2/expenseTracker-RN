import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import temp_TransactionLogs from "../home-Screen/logData";
import LoggerCard from "../home-Screen/logger-card";
import Typo from "../Typo";

function HistoryScreen() {
  const historySlotPicker = ["All", "Today", "Week", "Month", "Year"];
  // const [item, setItem] = useState([
  //   { label: "Apple", value: "apple" },
  //   { label: "Banana", value: "banana" },
  //   { label: "Orange", value: "orange" },
  // ]);

  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(null);

  return (
    <View style={styles.scrollViewContainerStyle}>
      <View style={styles.headerContainerStyle}>
        <Typo color="white">History</Typo>
        <View style={styles.pickerWrapper}>
          <Picker mode="dropdown">
            {historySlotPicker.map((slot, index) => (
              <Picker.Item key={index} label={slot} value={slot} />
            ))}
          </Picker>
        </View>
      </View>

      {temp_TransactionLogs.length < 1 ? (
        <View style={styles.container}>
          <Typo color="red">History not found</Typo>
        </View>
      ) : (
        <View>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={styles.scrollViewStyle}
          >
            {temp_TransactionLogs.map((data: any) => (
              <LoggerCard
                key={data.id}
                amount={data.amount}
                logText={data.logText}
                logType={data.logType}
                style={styles.loggerCardStyle}
              />
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scrollViewContainerStyle: {
    padding: 20,
    paddingVertical: 15,
    width: "100%",
  },
  loggerCardStyle: {
    marginHorizontal: 0,
    marginVertical: 10,
  },
  scrollViewStyle: {
    marginVertical: 10,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  headerContainerStyle: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    // marginBottom: 15,
    justifyContent: "space-between",
  },
  pickerWrapper: {
    // flex: 1,
    width: "40%",
    height: 50,
    padding: 0,
  },
});
export default HistoryScreen;
