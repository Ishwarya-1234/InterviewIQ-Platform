/**
 * Password security utilities.
 *
 * Provides hashing, comparison, and strength-validation functions
 * that wrap bcrypt. These are the only entry points for password
 * operations — implementation details are never exposed to callers.
 *
 * Reusable across Register, Login, Password Reset, and future
 * password-change features.
 */

import bcrypt from "bcrypt";

// ─── Constants ─────────────────────────────────────────────

/** Number of salt rounds used by bcrypt (higher = slower but more secure). */
const SALT_ROUNDS = 12;

/**
 * Password-complexity regex checks.
 * Each requirement is tested individually so the caller can
 * surface specific error messages if needed.
 */
const MIN_LENGTH = 8;
const HAS_UPPERCASE = /[A-Z]/;
const HAS_LOWERCASE = /[a-z]/;
const HAS_DIGIT = /\d/;
const HAS_SPECIAL = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/;

// ─── Public API ────────────────────────────────────────────

/**
 * Hash a plain-text password using bcrypt.
 *
 * @param password - The plain-text password to hash.
 * @returns A promise that resolves to the bcrypt hash string.
 * @throws If hashing fails for any reason (e.g. invalid input,
 *         salt generation failure).
 */
export async function hashPassword(password: string): Promise<string> {
  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hash = await bcrypt.hash(password, salt);
    return hash;
  } catch (error) {
    throw new Error(
      `Password hashing failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

/**
 * Compare a plain-text password against a bcrypt hash.
 *
 * @param password - The plain-text password to verify.
 * @param hash     - The bcrypt hash to compare against.
 * @returns A promise that resolves to `true` if the password
 *          matches the hash, `false` otherwise.
 * @throws If comparison fails due to an unexpected error.
 */
export async function comparePassword(
  password: string,
  hash: string,
): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hash);
  } catch (error) {
    throw new Error(
      `Password comparison failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
  }
}

/**
 * Validate that a password meets minimum strength requirements.
 *
 * Rules enforced:
 * - Minimum 8 characters
 * - At least one uppercase letter
 * - At least one lowercase letter
 * - At least one digit
 * - At least one special character
 *
 * @param password - The password to validate.
 * @returns `true` if the password meets all requirements, `false` otherwise.
 */
export function validatePasswordStrength(password: string): boolean {
  if (typeof password !== "string") return false;
  if (password.length < MIN_LENGTH) return false;
  if (!HAS_UPPERCASE.test(password)) return false;
  if (!HAS_LOWERCASE.test(password)) return false;
  if (!HAS_DIGIT.test(password)) return false;
  if (!HAS_SPECIAL.test(password)) return false;

  return true;
}
