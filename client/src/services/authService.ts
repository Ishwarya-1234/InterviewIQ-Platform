import type {
  LoginPayload,
  RegisterPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  SocialAuthPayload,
  AuthUser,
} from "../types/auth";
import type { ApiResponse } from "../types/common";
import {
  post,
  get,
  setStoredToken,
  setStoredRefreshToken,
  clearAuthStorage,
} from "./api";

// ─── Login ─────────────────────────────────────────────────
export async function login(
  payload: LoginPayload,
): Promise<ApiResponse<{ user: AuthUser }>> {
  // Backend returns { success, data: { id, name, email, provider, createdAt } }
  // We need to map it to { success, data: { user: { id, name, email, ... } } }
  const response = await post<{
    id: string;
    name: string;
    email: string;
    provider: string | null;
    createdAt: string;
  }>("/auth/login", payload);

  if (response.success && response.data) {
    const userData = response.data;
    const user: AuthUser = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      provider:
        userData.provider === "email"
          ? "email"
          : (userData.provider as AuthUser["provider"]),
      createdAt: userData.createdAt,
    };

    return { success: true, data: { user } };
  }

  return { success: false, error: response.error || "Login failed" };
}

// ─── Register ──────────────────────────────────────────────
export async function register(
  payload: RegisterPayload,
): Promise<
  ApiResponse<{ user: AuthUser; token: string; refreshToken: string }>
> {
  const response = await post<{
    user: AuthUser;
    token: string;
    refreshToken: string;
  }>("/auth/register", payload);

  if (response.success && response.data) {
    setStoredToken(response.data.token);
    setStoredRefreshToken(response.data.refreshToken);
  }

  return response;
}

// ─── Forgot Password ──────────────────────────────────────
export async function forgotPassword(
  payload: ForgotPasswordPayload,
): Promise<ApiResponse<void>> {
  return post<void>("/auth/forgot-password", payload);
}

// ─── Reset Password ───────────────────────────────────────
export async function resetPassword(
  payload: ResetPasswordPayload,
): Promise<ApiResponse<void>> {
  return post<void>("/auth/reset-password", payload);
}

// ─── Social Auth (OAuth) ──────────────────────────────────
export async function socialAuth(
  payload: SocialAuthPayload,
): Promise<
  ApiResponse<{ user: AuthUser; token: string; refreshToken: string }>
> {
  const response = await post<{
    user: AuthUser;
    token: string;
    refreshToken: string;
  }>("/auth/oauth", payload);

  if (response.success && response.data) {
    setStoredToken(response.data.token);
    setStoredRefreshToken(response.data.refreshToken);
  }

  return response;
}

// ─── Validate Token / Restore Session ─────────────────────
export async function validateToken(): Promise<
  ApiResponse<{ user: AuthUser }>
> {
  return get<{ user: AuthUser }>("/auth/validate");
}

// ─── Logout ────────────────────────────────────────────────
export async function logout(): Promise<void> {
  try {
    await post<void>("/auth/logout");
  } finally {
    clearAuthStorage();
  }
}
