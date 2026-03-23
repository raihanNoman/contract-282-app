import { Text, useThemeColor } from "@/components/Themed";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React, { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Switch, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  // Theme Colors
  const backgroundColor = useThemeColor(
    { light: "#F2F2F7", dark: "#000000" },
    "background",
  );
  const cardColor = useThemeColor(
    { light: "#FFFFFF", dark: "#1C1C1E" },
    "background",
  );
  const textColor = useThemeColor(
    { light: "#000000", dark: "#FFFFFF" },
    "text",
  );
  const secondaryText = useThemeColor(
    { light: "#8E8E93", dark: "#8E8E93" },
    "text",
  );
  const borderColor = useThemeColor(
    { light: "#D1D1D6", dark: "#38383A" },
    "text",
  );

  // State for Toggles
  const [notifications, setNotifications] = useState(true);
  const [biometrics, setBiometrics] = useState(true);
  const [themeMode, setThemeMode] = useState<"system" | "light" | "dark">(
    "system",
  );

  const SettingRow = ({
    icon,
    label,
    value,
    onPress,
    isLast,
    type = "arrow",
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    label: string;
    value?: string;
    onPress?: () => void;
    isLast?: boolean;
    type?: "arrow" | "switch" | "text";
  }) => (
    <Pressable
      onPress={onPress}
      style={[
        styles.row,
        {
          borderBottomColor: borderColor,
          borderBottomWidth: isLast ? 0 : StyleSheet.hairlineWidth,
        },
      ]}
    >
      <View style={styles.rowLeft}>
        <Ionicons name={icon} size={22} color={textColor} style={styles.icon} />
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </View>
      <View style={styles.rowRight}>
        {value && (
          <Text style={[styles.valueText, { color: secondaryText }]}>
            {value}
          </Text>
        )}
        {type === "arrow" && (
          <Ionicons name="chevron-forward" size={18} color={secondaryText} />
        )}
        {type === "switch" && (
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#767577", true: "#34C759" }}
          />
        )}
      </View>
    </Pressable>
  );

  const SectionTitle = ({ title }: { title: string }) => (
    <Text style={[styles.sectionTitle, { color: secondaryText }]}>
      {title.toUpperCase()}
    </Text>
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor }]} edges={["top"]}>
      <Stack.Screen options={{ title: "" }} />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* FINANCE & CRYPTO SECTION */}
        <SectionTitle title="Finance & Wallet" />
        <View style={[styles.sectionCard, { backgroundColor: cardColor }]}>
          <SettingRow
            icon="wallet-outline"
            label="Account Balance"
            value="$12,450.00"
          />
          <SettingRow icon="key-outline" label="Backup Seed Phrase" />
          <SettingRow
            icon="shield-checkmark-outline"
            label="Identity Verification (KYC)"
            value="Verified"
          />
          <SettingRow
            icon="swap-horizontal-outline"
            label="Transaction History"
            isLast
          />
        </View>

        {/* ACCOUNT SETTINGS */}
        <SectionTitle title="Account" />
        <View style={[styles.sectionCard, { backgroundColor: cardColor }]}>
          <SettingRow
            icon="notifications-outline"
            label="Push Notifications"
            type="switch"
          />
          <SettingRow
            icon="finger-print-outline"
            label="FaceID / Biometrics"
            type="switch"
          />
          <SettingRow
            icon="lock-closed-outline"
            label="Two-Factor Auth"
            value="On"
            isLast
          />
        </View>

        {/* DISPLAY SETTINGS */}
        <SectionTitle title="Appearance" />
        <View style={[styles.sectionCard, { backgroundColor: cardColor }]}>
          <View style={styles.themeToggleContainer}>
            {(["system", "light", "dark"] as const).map((mode) => (
              <Pressable
                key={mode}
                onPress={() => setThemeMode(mode)}
                style={[
                  styles.themeButton,
                  themeMode === mode && {
                    backgroundColor: borderColor,
                    borderRadius: 8,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.themeButtonText,
                    { color: themeMode === mode ? textColor : secondaryText },
                  ]}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        {/* LEGAL SECTION */}
        <SectionTitle title="Legal & Support" />
        <View style={[styles.sectionCard, { backgroundColor: cardColor }]}>
          <SettingRow icon="document-text-outline" label="Terms of Service" />
          <SettingRow icon="eye-off-outline" label="Privacy Policy" />
          <SettingRow icon="help-circle-outline" label="Help Center" isLast />
        </View>

        <Pressable style={styles.logoutButton}>
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={[styles.versionText, { color: secondaryText }]}>
          Version 2.4.0 (Build 102)
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { padding: 16, marginBottom: 8 },
  headerTitle: { fontSize: 32, fontWeight: "bold" },
  sectionTitle: {
    fontSize: 13,
    marginLeft: 16,
    marginBottom: 8,
    marginTop: 20,
  },
  sectionCard: {
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
    minHeight: 50,
  },
  rowLeft: { flexDirection: "row", alignItems: "center" },
  icon: { marginRight: 12, width: 24 },
  label: { fontSize: 16 },
  rowRight: { flexDirection: "row", alignItems: "center" },
  valueText: { fontSize: 15, marginRight: 8 },
  themeToggleContainer: {
    flexDirection: "row",
    padding: 4,
    justifyContent: "space-between",
  },
  themeButton: { flex: 1, paddingVertical: 8, alignItems: "center" },
  themeButtonText: { fontSize: 14, fontWeight: "600" },
  logoutButton: { marginTop: 32, alignItems: "center" },
  logoutText: { color: "#FF3B30", fontSize: 17, fontWeight: "600" },
  versionText: {
    textAlign: "center",
    marginTop: 20,
    marginBottom: 40,
    fontSize: 12,
  },
});
