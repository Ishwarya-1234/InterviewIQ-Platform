import { createContext } from "react";
import type { AuthContextValue } from "../types/auth";

export const AuthContext = createContext<AuthContextValue | undefined>(
  undefined,
);

export const AUTH_TOKEN_KEY = "interviewiq_token";
export const AUTH_REFRESH_KEY = "interviewiq_refresh";

// ─── Reducer ───────────────────────────────────────────────
import type { AuthState, AuthAction } from "../types/auth";

export const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true, // starts as true while checking session
  isSubmitting: false,
  error: null,
};

export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "AUTH_START":
      return { ...state, isSubmitting: true, error: null };

    case "AUTH_SUCCESS":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isSubmitting: false,
        isLoading: false,
        error: null,
      };

    case "AUTH_FAILURE":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isSubmitting: false,
        isLoading: false,
        error: action.payload,
      };

    case "LOGOUT":
      return {
        ...initialAuthState,
        isLoading: false, // session check complete
      };

    case "CLEAR_ERROR":
      return { ...state, error: null };

    case "SESSION_RESTORED":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };

    case "SESSION_EXPIRED":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: "Session expired. Please sign in again.",
      };

    default:
      return state;
  }
}
