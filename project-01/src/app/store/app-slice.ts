import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  title: string | null;
  slogan: string | null;
  logo: string | null;
}

const initialState: AppState = { title: null, slogan: null, logo: null };

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setAppInfo: (state, action: PayloadAction<{ title: string | null }>) => {
      state.title = action.payload.title;
    },
  },
});
export const { setAppInfo } = appSlice.actions;
export default appSlice.reducer;
