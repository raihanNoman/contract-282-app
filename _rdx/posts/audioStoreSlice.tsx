import {
  createEntityAdapter,
  createSelector,
  createSlice,
} from "@reduxjs/toolkit";
// import { getUrl } from "aws-amplify/storage";
import { RootState, thunk } from "../hooks";

interface AudioEntry {
  postID: string;
  s3key: string;
  s3url: string;
}

export const rFetchPostS3 = thunk(
  "fetch-s3-url",
  async function (
    { postID, s3key }: Pick<AudioEntry, "postID" | "s3key">,
    { dispatch },
  ) {
    const { url } = { url: "" }; // await getUrl({ path: s3key });
    dispatch(addAudio({ postID, s3key, s3url: url.toString() }));
    console.log("💰💰💰 fetched s3url for:", postID);
  },
);

export const audioAdaptor = createEntityAdapter({
  selectId: (item: AudioEntry) => item.postID,
});

export const audioSelector = audioAdaptor.getSelectors<RootState>(
  (state) => state.audioStore,
);

export const audioByID = createSelector(
  [
    (state: RootState) => state, // Pass the entire state
    (_, id: string) => id, // Pass the `id` as the second argument
  ],
  (state, id) => (id ? audioSelector.selectById(state, id) : undefined),
);

const audioStoreSlice = createSlice({
  name: "audioStore",
  initialState: audioAdaptor.getInitialState(),
  reducers: { addAudio: audioAdaptor.addOne },
});

export default audioStoreSlice.reducer;
export const { addAudio } = audioStoreSlice.actions;
