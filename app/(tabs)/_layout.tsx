import { Link, Tabs } from "expo-router";
import { SymbolView } from "expo-symbols";
import React from "react";
import { Pressable } from "react-native";

import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import { useColorScheme } from "@/components/useColorScheme";
import Colors from "@/constants/Colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: useClientOnlyValue(false, true),
      }}
    >
      <Tabs.Screen
        name="explore"
        options={{
          headerTransparent: true,
          headerTitle: "",
          tabBarLabel: "Explore",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              name="play-speed"
              size={size}
              color={color}
            />

            // <SymbolView
            //   name={{
            //     ios: "chevron.left.forwardslash.chevron.right",
            //     android: "code",
            //     web: "code",
            //   }}
            //   tintColor={color}
            //   size={28}
            // />
          ),
          headerLeft: () => (
            <Link href="/post/create" asChild>
              <Pressable style={{ marginLeft: 15 }}>
                {({ pressed }) => (
                  <SymbolView
                    name={{ ios: "plus", android: "add", web: "add" }}
                    size={25}
                    tintColor={Colors[colorScheme].text}
                    style={{ opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          ),
        }}
      />
      <Tabs.Screen
        name="ledger"
        options={{
          headerShown: false,
          tabBarLabel: "Ledger",
          tabBarIcon: ({ size, color }) => (
            <MaterialCommunityIcons name="notebook" size={size} color={color} />

            // <SymbolView
            //   name={{
            //     ios: "chevron.left.forwardslash.chevron.right",
            //     android: "code",
            //     web: "code",
            //   }}
            //   tintColor={color}
            //   size={28}
            // />
          ),
        }}
      />

      <Tabs.Screen
        name="account"
        options={{
          headerTitle: "",
          tabBarLabel: "Account",

          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="account" size={size} color={color} />
            // <SymbolView
            //   name={{
            //     ios: "note",
            //     android: ,
            //     web: "code",
            //   }}
            //   tintColor={color}
            //   size={28}
            // />
          ),
          headerRight: () => (
            <Link href="/settings" asChild>
              <Pressable style={{ marginRight: 15 }}>
                {({ pressed }) => (
                  <SymbolView
                    name={{ ios: "gear", android: "settings", web: "settings" }}
                    size={25}
                    tintColor={Colors[colorScheme].text}
                    style={{ opacity: pressed ? 0.5 : 1 }}
                  />
                )}
              </Pressable>
            </Link>
          ),
        }}
      />
    </Tabs>
  );
}
