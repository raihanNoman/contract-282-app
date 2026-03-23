// import { Post } from "@/src/API";
// import type { Schema } from "@/amplify/data/resource";
// import { fetchPosts } from "@/aws/fetch-posts";
import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";
import { RootState, thunk } from "../hooks";
// import aws from "@/components/aws";
// import { listPosts } from "@/src/graphql/queries";

const rFetchPosts = thunk(
  "fetch-posts",
  async (_, { getState, dispatch, rejectWithValue }) => {
    // const nextToken = getState().postStore.nextToken;
    // const myProfile = getState().myProfile;
    // const res = await fetchPosts(nextToken);
    // if (!res?.data) {
    //   //
    //   return rejectWithValue("no posts from fetch posts");
    // }
    // const unBlockedData = res.data.filter(
    //   (item) => !myProfile.User?.blockedIDs?.includes(item.id),
    // );
    // dispatch(addPostBatch(unBlockedData));
    // dispatch(setNextToken(res.newToken));
    // console.log("✅ graohQL fetched posts", unBlockedData.length);
    // return unBlockedData;
  },
);

const postAdaptor = createEntityAdapter({
  selectId: (item: { id: string }) => item.id,
  // selectId: (item: Schema["Post"]["type"]) => item.id,
});
const postSelector = postAdaptor.getSelectors<RootState>(
  (state) => state.postStore,
);

const postByID = createSelector(
  [
    (state: RootState) => state, // Pass the entire state
    (_, id: string | undefined) => id, // Pass the `id` as the second argument
  ],
  (state, id) => (id ? postSelector.selectById(state, id) : undefined),
);

type NextToken = string | null | undefined;

const postStoreSlice = createSlice({
  name: "post-store-slice",
  initialState: postAdaptor.getInitialState({
    nextToken: undefined as NextToken,
    loading: false,
  }),
  reducers: {
    addPostBatch: postAdaptor.addMany,
    addPost: postAdaptor.addOne,
    setNextToken(s, a: PayloadAction<NextToken>) {
      s.nextToken = a.payload;
    },
    removePostFromState: (s, a: PayloadAction<string>) => {
      postAdaptor.removeOne(s, a.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(rFetchPosts.fulfilled, (state, { payload, meta }) => {
      state.loading = false;
    });
    builder.addCase(rFetchPosts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(rFetchPosts.rejected, (state, { error }) => {
      state.loading = false;
      console.log("❌ graphQL:", error);
      //    aws.checkErrors(error.message).graphQL.isExpiredAPIkey();
    });
  },
});

export default postStoreSlice.reducer;
export const { addPost, addPostBatch, setNextToken, removePostFromState } =
  postStoreSlice.actions;
export { postByID, postSelector, rFetchPosts };
