// ─── API ────────────────────────────────────────────────────
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
}

// ─── Toast ──────────────────────────────────────────────────
export type ToastVariant = "success" | "error" | "info" | "warning";

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number; // ms, default 5000
}

// ─── Form ───────────────────────────────────────────────────
export type ValidationRule<T> = {
  required?: boolean | string;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  pattern?: { value: RegExp; message: string };
  validate?: (value: T, allValues: Record<string, any>) => string | undefined;
  custom?: (value: T) => string | undefined;
};

export type ValidationRules<T extends Record<string, any>> = {
  [K in keyof T]?: ValidationRule<T[K]>;
};

export interface FormErrors {
  [field: string]: string | undefined;
}

export interface FormTouched {
  [field: string]: boolean;
}

// ─── Generic ────────────────────────────────────────────────
export type SocialProvider = "google" | "linkedin" | "github";

export type AsyncStatus = "idle" | "loading" | "success" | "error";
