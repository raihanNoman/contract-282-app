import PostItem from "@/components/Post";
import React from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreTokScreen() {
  const { height } = useWindowDimensions();
  const data = [] as any[];
  return (
    <SafeAreaView style={styles.root}>
      <ScrollView
        decelerationRate={"fast"}
        snapToInterval={height}
        pagingEnabled
      >
        {data.map((item) => (
          <PostItem />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
