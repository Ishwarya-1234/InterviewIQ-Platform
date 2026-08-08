import { useReducer, useEffect, useCallback } from "react";
import { AuthContext, authReducer, initialAuthState } from "./AuthContext";
import * as authService from "../services/authService";
import type {
  AuthProviderProps,
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  SocialAuthPayload,
} from "../types/auth";
import { getStoredToken, clearAuthStorage } from "../services/api";

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialAuthState);

  // ─── Session restoration on mount ──────────────────────
  useEffect(() => {
    const restoreSession = async () => {
      const token = getStoredToken();
      if (!token) {
        // No previous session — initialize as logged out without any error.
        dispatch({ type: "LOGOUT" });
        return;
      }

      try {
        const response = await authService.validateToken();
        if (response.success && response.data) {
          dispatch({
            type: "SESSION_RESTORED",
            payload: response.data.user,
          });
        } else {
          dispatch({ type: "SESSION_EXPIRED" });
        }
      } catch {
        dispatch({ type: "SESSION_EXPIRED" });
      }
    };

    restoreSession();
  }, []);

  // ─── Login ─────────────────────────────────────────────
  const login = useCallback(async (payload: LoginPayload) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await authService.login(payload);
      if (response.success && response.data) {
        dispatch({
          type: "AUTH_SUCCESS",
          payload: response.data.user,
        });
      } else {
        dispatch({
          type: "AUTH_FAILURE",
          payload: response.error || "Login failed",
        });
      }
    } catch (error) {
      dispatch({
        type: "AUTH_FAILURE",
        payload: error instanceof Error ? error.message : "Login failed",
      });
    }
  }, []);

  // ─── Register ──────────────────────────────────────────
  const register = useCallback(async (payload: RegisterPayload) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await authService.register(payload);
      if (response.success && response.data) {
        dispatch({
          type: "AUTH_SUCCESS",
          payload: response.data.user,
        });
      } else {
        dispatch({
          type: "AUTH_FAILURE",
          payload: response.error || "Registration failed",
        });
      }
    } catch (error) {
      dispatch({
        type: "AUTH_FAILURE",
        payload: error instanceof Error ? error.message : "Registration failed",
      });
    }
  }, []);

  // ─── Forgot Password ───────────────────────────────────
  const forgotPassword = useCallback(async (payload: ForgotPasswordPayload) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await authService.forgotPassword(payload);
      if (response.success) {
        dispatch({ type: "CLEAR_ERROR" });
        dispatch({ type: "LOGOUT" }); // reset submitting state
      } else {
        dispatch({
          type: "AUTH_FAILURE",
          payload: response.error || "Failed to send reset link",
        });
      }
    } catch (error) {
      dispatch({
        type: "AUTH_FAILURE",
        payload:
          error instanceof Error ? error.message : "Failed to send reset link",
      });
    }
  }, []);

  // ─── Reset Password ────────────────────────────────────
  const resetPassword = useCallback(async (payload: ResetPasswordPayload) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await authService.resetPassword(payload);
      if (response.success) {
        dispatch({ type: "CLEAR_ERROR" });
        // Don't log out — user stays on success screen
        dispatch({ type: "LOGOUT" }); // reset submitting state
      } else {
        dispatch({
          type: "AUTH_FAILURE",
          payload: response.error || "Failed to reset password",
        });
      }
    } catch (error) {
      dispatch({
        type: "AUTH_FAILURE",
        payload:
          error instanceof Error ? error.message : "Failed to reset password",
      });
    }
  }, []);

  // ─── Social Auth ───────────────────────────────────────
  const socialAuth = useCallback(async (payload: SocialAuthPayload) => {
    dispatch({ type: "AUTH_START" });
    try {
      const response = await authService.socialAuth(payload);
      if (response.success && response.data) {
        dispatch({
          type: "AUTH_SUCCESS",
          payload: response.data.user,
        });
      } else {
        dispatch({
          type: "AUTH_FAILURE",
          payload: response.error || "Social authentication failed",
        });
      }
    } catch (error) {
      dispatch({
        type: "AUTH_FAILURE",
        payload:
          error instanceof Error
            ? error.message
            : "Social authentication failed",
      });
    }
  }, []);

  // ─── Logout ────────────────────────────────────────────
  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      clearAuthStorage();
      dispatch({ type: "LOGOUT" });
    }
  }, []);

  // ─── Clear Error ───────────────────────────────────────
  const clearError = useCallback(() => {
    dispatch({ type: "CLEAR_ERROR" });
  }, []);

  // ─── Context value ─────────────────────────────────────
  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    isSubmitting: state.isSubmitting,
    error: state.error,
    login,
    register,
    forgotPassword,
    resetPassword,
    socialAuth,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
