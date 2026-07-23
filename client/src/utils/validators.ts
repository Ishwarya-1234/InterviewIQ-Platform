// ─── Email ──────────────────────────────────────────────────
export function validateEmail(email: string): string | undefined {
  if (!email) return "Email is required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Invalid email address";
  return undefined;
}

// ─── Password ──────────────────────────────────────────────
export function validatePassword(password: string): string | undefined {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  return undefined;
}

export function validatePasswordRegister(password: string): string | undefined {
  if (!password) return "Password is required";
  if (password.length < 8) return "Password must be at least 8 characters";
  if (!/[A-Z]/.test(password))
    return "Password must contain at least one uppercase letter";
  if (!/[0-9]/.test(password))
    return "Password must contain at least one number";
  return undefined;
}

// ─── Confirm Password ──────────────────────────────────────
export function validateConfirmPassword(
  confirmPassword: string,
  password: string,
): string | undefined {
  if (!confirmPassword) return "Please confirm your password";
  if (confirmPassword !== password) return "Passwords do not match";
  return undefined;
}

// ─── Name ──────────────────────────────────────────────────
export function validateName(name: string): string | undefined {
  if (!name) return "Name is required";
  if (name.length < 2) return "Name must be at least 2 characters";
  if (name.length > 50) return "Name must be less than 50 characters";
  return undefined;
}

// ─── Token ─────────────────────────────────────────────────
export function validateToken(token: string | null): string | undefined {
  if (!token) return "Reset token is missing";
  // JWT format: header.payload.signature (3 base64url segments)
  if (!/^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/.test(token))
    return "Invalid reset token format";
  return undefined;
}

// ─── Password Strength ─────────────────────────────────────
export type PasswordStrength =
  | "empty"
  | "weak"
  | "fair"
  | "good"
  | "strong"
  | "very-strong";

export interface PasswordStrengthResult {
  level: PasswordStrength;
  score: number; // 0-5
  label: string;
}

export function getPasswordStrength(password: string): PasswordStrengthResult {
  if (!password) return { level: "empty", score: 0, label: "Enter a password" };

  let score = 0;

  // Length checks
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;

  // Character variety
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 1) return { level: "weak", score, label: "Weak" };
  if (score === 2) return { level: "fair", score, label: "Fair" };
  if (score === 3) return { level: "good", score, label: "Good" };
  if (score === 4) return { level: "strong", score, label: "Strong" };
  return { level: "very-strong", score, label: "Very strong" };
}

// ─── Generic ───────────────────────────────────────────────
export function isRequired(
  value: string,
  fieldName: string,
): string | undefined {
  if (!value || !value.trim()) return `${fieldName} is required`;
  return undefined;
}
