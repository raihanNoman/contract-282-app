import { Text } from "@/components/Themed";
import React from "react";
import { StyleSheet, useWindowDimensions } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ExploreTokScreen() {
  const { height } = useWindowDimensions();
  const data = [] as any[];

  if (data.length <= 0) return <EmptyPosts />;

  return (
    <SafeAreaView style={styles.root}>
      <ScrollView
        decelerationRate={"fast"}
        snapToInterval={height}
        pagingEnabled
      >
        {data.map((item) => (
          <></>
          // <PostItem />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function EmptyPosts() {
  return (
    <SafeAreaView
      style={[
        styles.root,
        { alignItems: "center", justifyContent: "center", flex: 1 },
      ]}
    >
      <Text>No posts at the moment</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
