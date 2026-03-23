import { Text } from "@/components/Themed";
import { SAFE_SCREEN_WIDTH, SCREEN } from "@/constants/Platform";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

const DUMMY_CONTRACTS = [
  {
    id: "1",
    title: "Tesla Model 3 Rental",
    providerId: "Hertz",
    status: "ACTIVE",
  },
  {
    id: "2",
    title: "Kitchen Remodel",
    providerId: "John Doe",
    status: "COMPLETED",
  },
];

export default function LedgerRecordScreen() {
  const router = useRouter();

  const onPress = useCallback((id: string) => {
    router.push({ pathname: "/contract/[id]", params: { id } });
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={DUMMY_CONTRACTS}
        contentContainerStyle={{
          padding: 20,
          maxWidth: SAFE_SCREEN_WIDTH,
          alignSelf: "center",
          width: SCREEN.width,
        }}
        ListHeaderComponent={<Text style={styles.header}>Ledger</Text>}
        renderItem={({ item }) => (
          <Pressable
            style={styles.listItem}
            onPress={() => onPress(item.id)}
            onPressIn={Haptics.selectionAsync}
          >
            <View>
              <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
              <Text style={{ fontSize: 12, opacity: 0.5 }}>
                {item.providerId}
              </Text>
            </View>
            <View
              style={[
                styles.statusTag,
                {
                  backgroundColor:
                    item.status === "COMPLETED" ? "#ecfdf5" : "#eff6ff",
                },
              ]}
            >
              <Text
                style={{
                  fontSize: 10,
                  color: item.status === "COMPLETED" ? "#059669" : "#2563eb",
                }}
              >
                {item.status}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  // Header Style for the Ledger List
  header: {
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 24,
    marginTop: 10,
  },

  // Each Contract Item in the FlatList
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    // Use a very subtle border that adapts to theme
    borderColor: "rgba(150,150,150,0.1)",
    backgroundColor: "rgba(150,150,150,0.02)",
  },

  // The Status Tag (Active, Completed, etc.)
  statusTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
