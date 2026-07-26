import type { ApiResponse } from "../types/common";
import { formatError } from "../utils/format";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/v1";

// ─── Token Management ──────────────────────────────────────
const TOKEN_KEY = "interviewiq_token";
const REFRESH_KEY = "interviewiq_refresh";

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeStoredToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getStoredRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_KEY);
}

export function setStoredRefreshToken(token: string): void {
  localStorage.setItem(REFRESH_KEY, token);
}

export function removeStoredRefreshToken(): void {
  localStorage.removeItem(REFRESH_KEY);
}

export function clearAuthStorage(): void {
  removeStoredToken();
  removeStoredRefreshToken();
}

// ─── Request Options ───────────────────────────────────────
interface RequestOptions {
  headers?: Record<string, string>;
  skipAuth?: boolean;
}

// ─── HTTP Methods ──────────────────────────────────────────
async function request<T>(
  method: string,
  endpoint: string,
  body?: unknown,
  options: RequestOptions = {},
): Promise<ApiResponse<T>> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (!options.skipAuth) {
    const token = getStoredToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const config: RequestInit = {
    method,
    headers,
  };

  if (body !== undefined && method !== "GET") {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const data: ApiResponse<T> = await response.json();

    if (!response.ok) {
      // Attempt token refresh on 401
      if (response.status === 401 && !options.skipAuth) {
        const refreshed = await attemptRefresh();
        if (refreshed) {
          // Retry the original request with new token
          headers["Authorization"] = `Bearer ${getStoredToken()}`;
          const retryResponse = await fetch(`${BASE_URL}${endpoint}`, {
            ...config,
            headers,
          });
          return retryResponse.json();
        }
        throw new Error("Session expired. Please sign in again.");
      }
      throw new Error(
        data.error || data.message || `Request failed (${response.status})`,
      );
    }

    return data;
  } catch (error) {
    const message = formatError(error);
    return { success: false, error: message };
  }
}

// ─── Token Refresh ─────────────────────────────────────────
async function attemptRefresh(): Promise<boolean> {
  const refreshToken = getStoredRefreshToken();
  if (!refreshToken) return false;

  try {
    const response = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
    });

    if (!response.ok) {
      clearAuthStorage();
      return false;
    }

    const data = await response.json();
    if (data.success && data.data?.token) {
      setStoredToken(data.data.token);
      if (data.data.refreshToken) {
        setStoredRefreshToken(data.data.refreshToken);
      }
      return true;
    }

    clearAuthStorage();
    return false;
  } catch {
    clearAuthStorage();
    return false;
  }
}

// ─── Exported HTTP Methods ─────────────────────────────────
export function get<T>(
  endpoint: string,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>("GET", endpoint, undefined, options);
}

export function post<T>(
  endpoint: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>("POST", endpoint, body, options);
}

export function put<T>(
  endpoint: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>("PUT", endpoint, body, options);
}

export function del<T>(
  endpoint: string,
  options?: RequestOptions,
): Promise<ApiResponse<T>> {
  return request<T>("DELETE", endpoint, undefined, options);
}
