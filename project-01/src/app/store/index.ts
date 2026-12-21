import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./app-slice";
import authReducer from "@/features/auth/slices/auth-slice";

export const store = configureStore({
    reducer: { app: appSlice, auth: authReducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
