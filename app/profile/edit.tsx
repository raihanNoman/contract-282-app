import { Text, useThemeColor } from "@/components/Themed";
import { Stack, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfile() {
  const router = useRouter();
  // Theme aware colors
  const backgroundColor = useThemeColor(
    { light: "#FFFFFF", dark: "#000000" },
    "background",
  );
  const textColor = useThemeColor(
    { light: "#000000", dark: "#FFFFFF" },
    "text",
  );
  const secondaryTextColor = useThemeColor(
    { light: "#8E8E8E", dark: "#A8A8A8" },
    "text",
  );
  const borderColor = useThemeColor(
    { light: "#DBDBDB", dark: "#262626" },
    "text",
  );
  const accentColor = "#0095F6"; // Instagram Blue

  // Dummy State
  const [formData, setFormData] = useState({
    name: "Jane Doe",
    username: "janedoe_dev",
    website: "https://expo.dev",
    bio: "Building cool things with React Native & Expo 🚀",
  });

  const renderInput = (
    label: string,
    value: string,
    key: keyof typeof formData,
  ) => (
    <View style={[styles.inputContainer, { borderBottomColor: borderColor }]}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      <TextInput
        style={[styles.input, { color: textColor }]}
        value={value}
        onChangeText={(text) => setFormData({ ...formData, [key]: text })}
        placeholderTextColor={secondaryTextColor}
      />
    </View>
  );

  const onPressDone = () => {
    console.log("done profile settings change ");
    router.back();
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor }]}>
      {/* Header Bar */}

      <Stack.Screen
        options={{
          title: "Edit Profile",
          headerRight: () => (
            <Pressable style={{ marginRight: 15 }} onPress={onPressDone}>
              <Text
                style={[
                  styles.headerButton,
                  { color: accentColor, fontWeight: "700" },
                ]}
              >
                Done
              </Text>
            </Pressable>
          ),
        }}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <Image
            source={{ uri: "https://picsum.photos/seed/jane/200" }}
            style={styles.avatar}
          />
          <Pressable>
            <Text style={[styles.changePhotoText, { color: accentColor }]}>
              Change profile photo
            </Text>
          </Pressable>
        </View>

        {/* Form Section */}
        <View style={styles.form}>
          {renderInput("Name", formData.name, "name")}
          {renderInput("Username", formData.username, "username")}
          {renderInput("Website", formData.website, "website")}
          {renderInput("Bio", formData.bio, "bio")}
        </View>

        {/* Private Info Link */}
        <Pressable style={styles.privateInfoContainer}>
          <Text style={[styles.privateInfoText, { color: accentColor }]}>
            Personal information settings
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    height: 50,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerButton: {
    fontSize: 16,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  avatarSection: {
    alignItems: "center",
    paddingVertical: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 12,
  },
  changePhotoText: {
    fontSize: 14,
    fontWeight: "600",
  },
  form: {
    paddingHorizontal: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  label: {
    width: 100,
    fontSize: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: Platform.OS === "ios" ? 4 : 0,
  },
  privateInfoContainer: {
    marginTop: 30,
    paddingHorizontal: 16,
  },
  privateInfoText: {
    fontSize: 16,
  },
});
