import { Text, useThemeColor } from "@/components/Themed";
import { SAFE_SCREEN_WIDTH } from "@/constants/Platform";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const width = SAFE_SCREEN_WIDTH;
const columnWidth = width / 3;

export default function CreatorProfileScreen() {
  const { id } = useLocalSearchParams() as { id: string };
  const router = useRouter();
  const [isFollowing, setIsFollowing] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Theme Colors
  const backgroundColor = useThemeColor(
    { light: "#FFF", dark: "#000" },
    "background",
  );
  const textColor = useThemeColor({ light: "#000", dark: "#FFF" }, "text");
  const secondaryBtnColor = useThemeColor(
    { light: "#EFEFEF", dark: "#262626" },
    "background",
  );

  // Simulating fetching creator data based on ID
  const creator = useMemo(
    () => ({
      id,
      username: `creator_${id}`,
      name: id === "1" ? "Design Hunter" : "Code Master",
      bio: "Digital artist & UI enthusiast. \nOpen for collaborations! ✨",
      avatar: `https://i.pravatar.cc/150?u=${id}`,
      stats: { posts: 124, followers: "45.2k", following: 128 },
      posts: Array.from({ length: 15 }).map((_, i) => ({
        id: i.toString(),
        uri: `https://picsum.photos/seed/${id}-${i}/400/400`,
      })),
    }),
    [id],
  );

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      {/* Top Navigation Row */}
      <View style={styles.navRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color={textColor} />
        </Pressable>
        <Text style={styles.usernameText}>{creator.username}</Text>
        <Ionicons name="ellipsis-horizontal" size={24} color={textColor} />
      </View>

      {/* Profile Info */}
      <View style={styles.infoRow}>
        <Image source={{ uri: creator.avatar }} style={styles.avatar} />
        <View style={styles.statsContainer}>
          <StatBlock label="Posts" value={creator.stats.posts} />
          <StatBlock label="Followers" value={creator.stats.followers} />
          <StatBlock label="Following" value={creator.stats.following} />
        </View>
      </View>

      <View style={styles.bioContainer}>
        <Text style={styles.nameText}>{creator.name}</Text>
        <Text style={styles.bioText}>{creator.bio}</Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <Pressable
          onPress={() => setIsFollowing(!isFollowing)}
          style={[
            styles.actionButton,
            { backgroundColor: isFollowing ? secondaryBtnColor : "#0095F6" },
          ]}
        >
          <Text
            style={[
              styles.actionButtonText,
              { color: isFollowing ? textColor : "#FFF" },
            ]}
          >
            {isFollowing ? "Following" : "Follow"}
          </Text>
        </Pressable>

        <Pressable
          style={[styles.actionButton, { backgroundColor: secondaryBtnColor }]}
        >
          <Text style={[styles.actionButtonText, { color: textColor }]}>
            Message
          </Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={[styles.root, { backgroundColor }]} edges={["top"]}>
      <FlatList
        data={creator.posts}
        numColumns={3}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={textColor}
          />
        }
        renderItem={({ item }) => (
          <Pressable style={styles.postBox}>
            <Image source={{ uri: item.uri }} style={styles.postImage} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const StatBlock = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <View style={styles.statItem}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { padding: 16 },
  navRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  usernameText: { fontWeight: "bold", fontSize: 18 },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: { width: 86, height: 86, borderRadius: 43 },
  statsContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    marginLeft: 20,
  },
  statItem: { alignItems: "center" },
  statValue: { fontWeight: "bold", fontSize: 18 },
  statLabel: { fontSize: 12, opacity: 0.7 },
  bioContainer: { marginTop: 12 },
  nameText: { fontWeight: "bold", fontSize: 15 },
  bioText: { fontSize: 14, marginTop: 2, lineHeight: 18 },
  actionRow: {
    flexDirection: "row",
    marginTop: 20,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  actionButtonText: { fontWeight: "600", fontSize: 14 },
  postBox: {
    width: columnWidth,
    height: columnWidth,
    padding: 1,
  },
  postImage: { flex: 1, backgroundColor: "#333" },
});
