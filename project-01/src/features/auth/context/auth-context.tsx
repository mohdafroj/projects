import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from "react";

import { profileRequest, logoutRequest } from "../services/auth-api";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import type { User } from "../types/auth-types";
import { clearSession, setSession } from "../slices/auth-slice";
import InitialLoader from "@/components/common/initial-loader";

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    checkAuth: () => Promise<void>;
    doLogout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) =>
        state.auth.id ? state.auth : null
    );
    const [isLoading, setIsLoading] = useState(true);
    const hasCheckedAuth = useRef(false);
    const checkAuth = useCallback(async () => {
        try {
            const { data } = await profileRequest();
            const profile = data as User;
            dispatch(setSession(profile))
        } catch (error) {
            console.error("Authentication check failed:", error);
            dispatch(clearSession());
        } finally {
            setIsLoading(false);
        }
    }, [dispatch]);

    const doLogout = useCallback(async () => {
        try {
            await logoutRequest();
            dispatch(clearSession());
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }, [dispatch]);

    useEffect(() => {
        if (hasCheckedAuth.current) return;
        hasCheckedAuth.current = true;
        checkAuth();
    }, [checkAuth]);

    if (isLoading) {
        return <InitialLoader />
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user?.id,
                isLoading,
                checkAuth,
                doLogout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}
