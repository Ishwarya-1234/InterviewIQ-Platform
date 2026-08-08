// ─── Payloads ───────────────────────────────────────────────
export interface LoginPayload {
  email: string;
  password: string;
  remember?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface SocialAuthPayload {
  provider: "google" | "linkedin" | "github";
  code: string;
}

// ─── User ───────────────────────────────────────────────────
export type UserRole = "USER" | "MODERATOR" | "ADMIN";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider?: "google" | "linkedin" | "github" | "email";
  role?: UserRole;
  createdAt: string;
}

// ─── State ─────────────────────────────────────────────────
export interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean; // initial session check on mount
  isSubmitting: boolean; // form / API submission
  error: string | null;
}

export type AuthAction =
  | { type: "AUTH_START" }
  | { type: "AUTH_SUCCESS"; payload: AuthUser }
  | { type: "AUTH_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "CLEAR_ERROR" }
  | { type: "SESSION_RESTORED"; payload: AuthUser }
  | { type: "SESSION_EXPIRED" };

// ─── Context ───────────────────────────────────────────────
export interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  forgotPassword: (payload: ForgotPasswordPayload) => Promise<void>;
  resetPassword: (payload: ResetPasswordPayload) => Promise<void>;
  socialAuth: (payload: SocialAuthPayload) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

// ─── Provider Props ────────────────────────────────────────
export interface AuthProviderProps {
  children: React.ReactNode;
}
