import { Text, useThemeColor } from "@/components/Themed";
import { SAFE_SCREEN_WIDTH, SCREEN } from "@/constants/Platform";
import { Link, useRouter } from "expo-router";
import React, { useCallback, useState } from "react";
import {
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  View,
} from "react-native";
import { FlatList } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

// Responsive grid logic
const numColumns = 3;
const screenWidth = SAFE_SCREEN_WIDTH;
const itemSize = screenWidth / numColumns;

// Dummy Data
const DUMMY_POSTS = Array.from({ length: 18 }).map((_, i) => ({
  id: i.toString(),
  uri: `https://picsum.photos/id/${i + 20}/400/400`,
}));

const PROFILE_DATA = {
  name: "Jane Doe",
  username: "janedoe_dev",
  bio: "Building cool things with React Native & Expo 🚀\nCoffee enthusiast | Traveler",
  stats: { posts: 18, followers: "1.2k", following: 450 },
};

export default function ProfileScreen() {
  const [refreshing, setRefreshing] = useState(false);

  // Theme aware colors
  const backgroundColor = useThemeColor(
    { light: "#FFFFFF", dark: "#000000" },
    "background",
  );
  const borderColor = useThemeColor(
    { light: "#EFEFEF", dark: "#262626" },
    "text",
  );
  const textColor = useThemeColor(
    { light: "#000000", dark: "#FFFFFF" },
    "text",
  );

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2000);
  }, []);

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.profileRow}>
        <Image
          source={{ uri: "https://picsum.photos/seed/jane/200" }}
          style={styles.avatar}
        />
        <View style={styles.statsRow}>
          <StatItem label="Posts" value={PROFILE_DATA.stats.posts} />
          <StatItem label="Followers" value={PROFILE_DATA.stats.followers} />
          <StatItem label="Following" value={PROFILE_DATA.stats.following} />
        </View>
      </View>

      <View style={styles.bioSection}>
        <Text style={styles.name}>{PROFILE_DATA.name}</Text>
        <Text style={styles.bio}>{PROFILE_DATA.bio}</Text>
      </View>

      <Link
        href={"/profile/edit"}
        asChild
        style={[styles.editButton, { borderColor }]}
      >
        <Pressable>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </Pressable>
      </Link>
    </View>
  );

  const router = useRouter();
  const navToPost = useCallback((id: string) => {
    router.push({ pathname: "/post/[id]", params: { id } });
  }, []);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor }]}>
      <FlatList
        data={DUMMY_POSTS}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={<Text style={styles.emptyText}>No posts yet.</Text>}
        ListFooterComponent={<View style={{ height: 50 }} />}
        contentContainerStyle={{
          maxWidth: SAFE_SCREEN_WIDTH,
          alignSelf: "center",
          width: SCREEN.width,
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={textColor}
          />
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.postContainer}
            onPress={() => navToPost(item.id)}
          >
            <Image source={{ uri: item.uri }} style={styles.postImage} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const StatItem = ({
  label,
  value,
}: {
  label: string;
  value: string | number;
}) => (
  <View style={styles.statBox}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1 },
  headerContainer: { padding: 16 },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ccc",
  },
  statsRow: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "space-around",
    marginLeft: 20,
  },
  statBox: { alignItems: "center" },
  statValue: { fontWeight: "bold", fontSize: 18 },
  statLabel: { fontSize: 13, opacity: 0.7 },
  bioSection: { marginBottom: 16 },
  name: { fontWeight: "bold", fontSize: 16, marginBottom: 4 },
  bio: { fontSize: 14, lineHeight: 20 },
  editButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: "center",
  },
  editButtonText: { fontWeight: "600", fontSize: 14 },
  postContainer: {
    width: itemSize,
    height: itemSize,
    padding: 1, // Creates the grid gap
  },
  postImage: {
    flex: 1,
    backgroundColor: "#eee",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    opacity: 0.5,
  },
});
