import { Text, useThemeColor } from "@/components/Themed";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { ContractRecord } from "./types";

interface ContractViewProps {
  data: Partial<ContractRecord>;
  isEditable?: boolean;
  onChange?: (key: string, value: string) => void;
}

export function ContractView({
  data,
  isEditable,
  onChange,
}: ContractViewProps) {
  const borderColor = useThemeColor(
    { light: "#e4e4e7", dark: "#27272a" },
    "tint",
  );
  const bgColor = useThemeColor(
    { light: "#f9f9f9", dark: "#18181b" },
    "background",
  );
  const textColor = useThemeColor({ light: "#000", dark: "#fff" }, "text");

  return (
    <View style={[styles.card, { borderColor, backgroundColor: bgColor }]}>
      <TextInput
        placeholder="Contract Title (e.g. Living Room Plumbing)"
        placeholderTextColor="#71717a"
        value={data.title}
        editable={isEditable}
        onChangeText={(text) => onChange?.("title", text)}
        style={[styles.titleInput, { color: textColor }]}
      />

      <TextInput
        placeholder="Detail the clauses and obligations..."
        placeholderTextColor="#71717a"
        value={data.clauses}
        multiline
        editable={isEditable}
        onChangeText={(text) => onChange?.("clauses", text)}
        style={[styles.clauseInput, { color: textColor }]}
      />

      <View style={styles.partyGrid}>
        <PartyBadge
          label="Provider"
          name={data.providerId || "TBD"}
          icon="hammer-outline"
        />
        <PartyBadge
          label="Client"
          name={data.clientId || "TBD"}
          icon="person-outline"
        />
      </View>

      <View style={styles.witnessRow}>
        <PartyBadge
          label="Witness 1"
          name={data.witnessIds?.[0] || "Pending"}
          icon="eye-outline"
        />
        <PartyBadge
          label="Witness 2"
          name={data.witnessIds?.[1] || "Pending"}
          icon="eye-outline"
        />
      </View>
    </View>
  );
}

const PartyBadge = ({ label, name, icon }: any) => {
  const subText = useThemeColor({ light: "#71717a", dark: "#a1a1aa" }, "text");
  return (
    <View style={styles.badge}>
      <Ionicons name={icon} size={14} color={subText} />
      <View style={{ marginLeft: 8 }}>
        <Text style={{ fontSize: 10, opacity: 0.6, fontWeight: "bold" }}>
          {label.toUpperCase()}
        </Text>
        <Text style={{ fontSize: 13 }}>{name}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
  },
  titleInput: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  clauseInput: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 20,
    minHeight: 80,
  },
  partyGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  witnessRow: { flexDirection: "row", gap: 10 },
  badge: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 12,
    backgroundColor: "rgba(150,150,150,0.1)",
  },
});
