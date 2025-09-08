import { Picker } from "@react-native-picker/picker";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Input, Overlay } from "react-native-elements";
import temp_TransactionLogs from "./logData";

type AddTransactionDialogProps = {
  isVisible: boolean;
  setIsVisible: (value: boolean) => void;
};

const AddTransactionDialog = ({
  isVisible,
  setIsVisible,
}: AddTransactionDialogProps) => {
  // const [isVisible, setIsVisible] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense">(
    "income"
  );
  const [titleNote, setTitleNote] = useState("");
  const [amount, setAmount] = useState("");

  const handleSave = () => {
    console.log({ transactionType, titleNote, amount });
    temp_TransactionLogs.push({
      id: Date.now(),
      amount: Number(amount),
      logText: titleNote,
      logType: transactionType,
      style: {},
    });
    setIsVisible(false);
    setTitleNote("");
    setAmount("");
  };

  return (
    <View>
      {/* <Button title="Add Transaction" onPress={() => setIsVisible(true)} /> */}

      <Overlay
        isVisible={isVisible}
        onBackdropPress={() => setIsVisible(false)}
        overlayStyle={styles.dialog}
      >
        <Text style={styles.dialogTitle}>Add Transaction</Text>

        <Text style={styles.label}>Transaction Type</Text>
        <Picker
          selectedValue={transactionType}
          onValueChange={setTransactionType}
          style={styles.picker}
        >
          <Picker.Item label="Income" value="income" />
          <Picker.Item label="Expense" value="expense" />
        </Picker>

        <Input
          label="Title / Note"
          placeholder="Enter title or note"
          value={titleNote}
          onChangeText={setTitleNote}
        />

        <Input
          label="Amount"
          placeholder="Enter amount"
          keyboardType="numeric"
          value={amount}
          onChangeText={setAmount}
        />

        <View style={styles.buttonRow}>
          <Button
            title="Cancel"
            type="outline"
            onPress={() => setIsVisible(false)}
            containerStyle={styles.buttonContainer}
          />

          <Button
            title="Save"
            onPress={handleSave}
            containerStyle={styles.buttonContainer}
          />
        </View>
      </Overlay>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  dialog: {
    width: 300,
    padding: 20,
    borderRadius: 10,
  },
  dialogTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
  },
  label: {
    fontWeight: "600",
    marginBottom: 5,
    marginLeft: 5,
  },
  picker: {
    marginBottom: 15,
    backgroundColor: "#f2f2f2",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  buttonContainer: {
    width: 120,
  },
});

export default AddTransactionDialog;
