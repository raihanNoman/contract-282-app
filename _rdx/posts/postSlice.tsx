import { PayloadAction, createSlice } from "@reduxjs/toolkit";

type PostListType = "New" | "Saved";
interface CurrentPost {
  id: string | undefined;
  index: number;
}

const postSlice = createSlice({
  name: "post-slice",
  initialState: {
    listType: "New" as PostListType,
    savedIDs: undefined as string[] | undefined,
    current: { id: undefined, index: -1 } as CurrentPost,
  },
  reducers: {
    setPostListType(s, a: PayloadAction<PostListType>) {
      s.listType = a.payload;
    },
    setCurrentPost(s, a: PayloadAction<CurrentPost>) {
      s.current = a.payload;
    },
  },
  extraReducers: (builder) => {},
});

export default postSlice.reducer;
export const { setCurrentPost, setPostListType } = postSlice.actions;
export type { PostListType };
