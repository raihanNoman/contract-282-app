import { useAppDispatch, useAppSelector } from "@/_rdx/hooks";
import { postByID } from "@/_rdx/posts/postStoreSlice";
import { Feather, Ionicons } from "@expo/vector-icons";
import * as Sharing from "expo-sharing";
import { Image, Pressable, StyleSheet, View } from "react-native";

export default function Actions({ postID }: { postID: string }) {
  const dispatch = useAppDispatch();
  const post = useAppSelector((s) => postByID(s, postID));

  const onLike = () => {
    dispatch({ type: "post/toggleLike", payload: postID });
  };

  const onShare = async () => {
    try {
      await Sharing.shareAsync(post?.content || "");
    } catch (e) {
      console.log("share error", e);
    }
  };

  const onProfilePress = () => {
    console.log("navigate to profile", post?.userID);
    // TODO: navigation.navigate("Profile", { userID: post.userID })
  };

  return (
    <View style={styles.container}>
      {/* Profile */}
      <Pressable onPress={onProfilePress}>
        <Image source={{ uri: post?.user?.avatar }} style={styles.avatar} />
      </Pressable>

      {/* Like */}
      <Pressable onPress={onLike}>
        <Ionicons
          name={post?.liked ? "heart" : "heart-outline"}
          size={32}
          color={post?.liked ? "red" : "white"}
        />
      </Pressable>

      {/* Share */}
      <Pressable onPress={onShare}>
        <Feather name="share" size={28} color="white" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    right: 12,
    bottom: 100,
    alignItems: "center",
    gap: 20,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#fff",
  },
});
