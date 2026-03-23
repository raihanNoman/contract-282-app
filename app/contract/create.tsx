import { Text, useThemeColor } from "@/components/Themed";
import { ContractView } from "@/contract/componen";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreateLedgerRecordScreen() {
  const btnBg = useThemeColor({ light: "#000", dark: "#fff" }, "text");
  const btnText = useThemeColor({ light: "#fff", dark: "#000" }, "background");

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <ContractView isEditable data={{}} />

      <Pressable
        style={[styles.mainBtn, { backgroundColor: btnBg, marginTop: 20 }]}
      >
        <Text style={{ color: btnText, fontWeight: "bold" }}>
          Sign & Send to Client
        </Text>
      </Pressable>

      <Pressable style={styles.secondaryBtn}>
        <Ionicons name="videocam-outline" size={20} color="gray" />
        <Text style={{ marginLeft: 8, color: "gray" }}>Attach Proof Video</Text>
      </Pressable>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1 },
  // The Primary "Scribe" Action Button
  mainBtn: {
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3, // For Android
  },

  // The "Attach Media" or "Secondary" Button
  secondaryBtn: {
    flexDirection: "row",
    height: 56,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
    borderWidth: 1,
    borderColor: "rgba(150,150,150,0.2)",
    borderStyle: "dashed", // Gives it that 'upload' field feel
  },
});
