import { useAppDispatch, useAppSelector } from "@/_rdx/hooks";
import { audioByID, rFetchPostS3 } from "@/_rdx/posts/audioStoreSlice";
import { postByID } from "@/_rdx/posts/postStoreSlice";
import { S3_ERR } from "@/constants/Errors";
import { SAFE_SCREEN_WIDTH } from "@/constants/Platform";
import { Alert } from "@/utils/Alert";
import { Ionicons } from "@expo/vector-icons"; // Ensure you have expo/vector-icons
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { useEvent, useEventListener } from "expo";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useCallback, useEffect, useRef } from "react";
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

// Mock or Import these from your actual utility files

export default function PostItem({
  index,
  height,
  postID,
  previewMode,
}: {
  postID: string;
  height: number;
  index: number;
  previewMode?: boolean;
}) {
  const dispatch = useAppDispatch();
  const currentIndex = useAppSelector((s) => s.post.current.index);
  const post = useAppSelector((s) => postByID(s, postID));
  const audio = useAppSelector((s) => audioByID(s, postID));

  // Shared value for high-performance word syncing

  useEffect(() => {
    async function fetchResources() {
      if (index !== currentIndex) return;
      if (!post) return;

      if (post.content && !audio) {
        await dispatch(rFetchPostS3({ postID, s3key: post.content }))
          .unwrap()
          .catch((e) => {
            if (e.message == S3_ERR.unAuthenticated.msg) {
              Alert("Members only", "Only members can engage with posts");
            }
          });
      }
    }
    fetchResources();
  }, [postID, post, currentIndex]);

  if (!audio?.s3url)
    return <View style={[styles.item, { height, backgroundColor: "#000" }]} />;

  return (
    <View style={{ height, width: "100%" }}>
      <VideoPlayer
        postID={postID}
        uri={audio.s3url}
        height={height}
        index={index}
        previewMode={previewMode}
      />

      {/* Overlay UI */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <Actions
          postID={postID}
          userId={post?.userId}
          userImg={post?.userImg}
        />
      </View>
    </View>
  );
}

export function VideoPlayer({
  uri,
  height = WINDOW_HEIGHT,
  index,
  postID,
}: {
  uri: string;
  height?: number;
  index?: number;
  postID: string;
  previewMode?: boolean;
}) {
  const isFocused = useIsFocused();
  const isMountedRef = useRef(true);
  const accumulatedViews = useRef(0);
  const hasThresholdReached = useRef(false);
  const currentIndex = useAppSelector((s) => s.post.current.index);

  const player = useVideoPlayer(uri, (player) => {
    player.loop = true;
    player.timeUpdateEventInterval = 0.1;
  });

  const playingStatus = useEvent(player, "playingChange");

  const onPressItem = useCallback(() => {
    if (playingStatus?.isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  }, [playingStatus, player]);

  useEffect(() => {
    const isCurrent = isFocused && currentIndex === index;
    if (isCurrent) {
      player.play();
    } else {
      player.pause();
      if (accumulatedViews.current > 0) {
        const total = accumulatedViews.current;
        accumulatedViews.current = 0;
        //   updateView(postID, total);
      }
    }
  }, [isFocused, currentIndex, index, player]);

  useEventListener(player, "timeUpdate", ({ currentTime }) => {
    const activeMS = currentTime * 1000;

    if (!hasThresholdReached.current && currentTime >= 15) {
      hasThresholdReached.current = true;
      accumulatedViews.current += 1;
    }
    if (currentTime < 0.5) hasThresholdReached.current = false;
  });

  return (
    <Pressable onPress={onPressItem} style={[styles.item, { height }]}>
      <VideoView
        player={player}
        contentFit="cover"
        style={StyleSheet.absoluteFill}
        nativeControls={false}
      />
    </Pressable>
  );
}

function Actions({
  postID,
  userId,
  userImg,
}: {
  postID: string;
  userId?: string;
  userImg?: string;
}) {
  const navigation = useNavigation<any>();
  const [liked, setLiked] = React.useState(false);

  return (
    <View style={styles.actionsContainer}>
      {/* Profile Button */}
      <TouchableOpacity
        onPress={() => navigation.navigate("Profile", { userId })}
        style={styles.actionBtn}
      >
        <View style={styles.avatarBorder}>
          <Image
            source={{ uri: userImg || "https://via.placeholder.com/100" }}
            style={styles.avatar}
          />
          <View style={styles.plusIcon}>
            <Ionicons name="add" size={12} color="white" />
          </View>
        </View>
      </TouchableOpacity>

      {/* Like/Upvote */}
      <TouchableOpacity
        onPress={() => setLiked(!liked)}
        style={styles.actionBtn}
      >
        <Ionicons name="heart" size={35} color={liked ? "#ff2d55" : "white"} />
      </TouchableOpacity>

      {/* Share */}
      <TouchableOpacity style={styles.actionBtn}>
        <Ionicons name="arrow-redo" size={35} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const { width, height: WINDOW_HEIGHT } = Dimensions.get("window");

const styles = StyleSheet.create({
  item: {
    backgroundColor: "#000",
    width: SAFE_SCREEN_WIDTH,
    alignSelf: "center",
  },
  actionsContainer: {
    position: "absolute",
    right: 10,
    bottom: 100, // Positioned above the caption/verse box
    alignItems: "center",
    gap: 20,
  },
  actionBtn: {
    alignItems: "center",
    justifyContent: "center",
  },
  avatarBorder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  plusIcon: {
    position: "absolute",
    bottom: -5,
    backgroundColor: "#ff2d55",
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  arabicBox: {
    position: "absolute",
    bottom: 20,
    width: width * 0.8,
    alignSelf: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 15,
    padding: 15,
  },
  arabicText: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "center",
  },
});
