import {
  login as loginWithSession,
  register as registerWithSession,
} from "./authService";

// ─── Legacy compatibility wrappers ─────────────────────────
// These functions retain their existing exports while delegating to the
// shared API client. This keeps the API base URL defined in one place and
// preserves the JWT + refresh-token session returned by the backend.

export interface RegisterUserData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface RegisterResponseData {
  id: string;
  name: string;
  email: string;
  provider?: string;
  createdAt: string;
}

export interface RegisterResult {
  success: boolean;
  data?: RegisterResponseData;
  message?: string;
  error?: string;
}

// ─── registerUser ──────────────────────────────────────────

/**
 * Register a new user account.
 *
 * Sends name, email, password, and confirmPassword to the
 * backend registration endpoint via a raw fetch() call.
 *
 * @param data  Registration payload
 * @returns     RegisterResult with success / error information
 */
export async function registerUser(
  data: RegisterUserData,
): Promise<RegisterResult> {
  const response = await registerWithSession(data);
  if (!response.success || !response.data) {
    return { success: false, error: response.error || "Registration failed" };
  }

  return {
    success: true,
    data: response.data.user,
  };
}

// ─── Login Types ──────────────────────────────────────────

export interface LoginUserData {
  email: string;
  password: string;
}

export interface LoginResponseData {
  id: string;
  name: string;
  email: string;
  provider?: string | null;
  createdAt: string;
}

export interface LoginResult {
  success: boolean;
  data?: LoginResponseData;
  message?: string;
  error?: string;
}

// ─── loginUser ────────────────────────────────────────────

/**
 * Authenticate an existing user.
 *
 * Sends email and password to the backend login endpoint
 * via a raw fetch() call.
 *
 * @param data  Login payload
 * @returns     LoginResult with success / error information
 */
export async function loginUser(data: LoginUserData): Promise<LoginResult> {
  const response = await loginWithSession(data);
  if (!response.success || !response.data) {
    return { success: false, error: response.error || "Login failed" };
  }

  return {
    success: true,
    data: response.data.user,
  };
}
