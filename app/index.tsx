import { Redirect } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";

export default function index() {
  return <Redirect href={"/(tabs)/ledger"} withAnchor />;
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
