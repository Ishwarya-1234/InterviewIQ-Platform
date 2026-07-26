// ─── Types ─────────────────────────────────────────────────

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
  provider: string;
  createdAt: string;
}

export interface RegisterResult {
  success: boolean;
  data?: RegisterResponseData;
  message?: string;
  error?: string;
}

// ─── Configuration ────────────────────────────────────────

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const REGISTER_ENDPOINT = `${API_BASE_URL}/api/v1/auth/register`;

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
  try {
    const response = await fetch(REGISTER_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error:
          result.message ||
          result.error ||
          `Registration failed (${response.status})`,
      };
    }

    return {
      success: true,
      data: result.data as RegisterResponseData,
      message: result.message,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Network error. Please check your connection and try again.";

    return {
      success: false,
      error: message,
    };
  }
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
  provider: string | null;
  createdAt: string;
}

export interface LoginResult {
  success: boolean;
  data?: LoginResponseData;
  message?: string;
  error?: string;
}

// ─── Configuration (login) ────────────────────────────────

const LOGIN_ENDPOINT = `${API_BASE_URL}/api/v1/auth/login`;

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
  try {
    const response = await fetch(LOGIN_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: data.email,
        password: data.password,
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      // Handle 401 Unauthorized (invalid credentials) specifically
      if (response.status === 401) {
        return {
          success: false,
          error: result.message || "Invalid email or password",
        };
      }

      return {
        success: false,
        error:
          result.message || result.error || `Login failed (${response.status})`,
      };
    }

    return {
      success: true,
      data: result.data as LoginResponseData,
      message: result.message,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Network error. Please check your connection and try again.";

    return {
      success: false,
      error: message,
    };
  }
}
