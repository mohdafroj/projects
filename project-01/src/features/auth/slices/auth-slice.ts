import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../types/auth-types";

const initialState: User = { id: '', full_name: '', email: '', roles: [], permissions: ["dashboard:read", "employees:read", "employees:write"] };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<User>) => {
      return {
        ...state,
        ...action.payload
      }
    },
    clearSession: () => initialState,
  },
});
export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
