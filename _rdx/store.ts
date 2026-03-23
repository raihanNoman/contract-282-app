import { configureStore } from "@reduxjs/toolkit";
import audioStoreSlice from "./posts/audioStoreSlice";
import postSlice from "./posts/postSlice";
import postStoreSlice from "./posts/postStoreSlice";

export const store = configureStore({
  reducer: {
    post: postSlice,
    postStore: postStoreSlice,
    audioStore: audioStoreSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});
