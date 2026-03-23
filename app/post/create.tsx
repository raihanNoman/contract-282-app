import { Text } from "@/components/Themed";
import React from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CreatePostScreen() {
  return (
    <SafeAreaView style={styles.root}>
      <Text>CreatePostScreen</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
