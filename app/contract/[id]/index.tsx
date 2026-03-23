import { ContractView } from "@/contract/componen";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ContractViewScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <ContractView isEditable data={{}} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
