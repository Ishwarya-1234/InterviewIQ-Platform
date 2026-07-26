import { getPrismaClient } from "../config/database";
import { hashPassword, comparePassword } from "../utils/password";

/** Safe user data returned to the client — never includes passwordHash or internal fields. */
export interface SafeUser {
  id: string;
  name: string;
  email: string;
  provider: string | null;
  createdAt: Date;
}

/**
 * AuthService — handles authentication business logic.
 *
 * Currently implements:
 *   - User registration
 *
 * Future phases will add:
 *   - Login (email/password + OAuth)
 *   - JWT token generation
 *   - Forgot / reset password
 */
export class AuthService {
  /**
   * Authenticate a user with email and password.
   *
   * @param email    - The user's email address.
   * @param password - The user's plain-text password.
   * @returns A promise that resolves to a SafeUser object.
   * @throws {Error} "Invalid email or password" if credentials are wrong.
   */
  async login(email: string, password: string): Promise<SafeUser> {
    const prisma = getPrismaClient();

    // ── Sanitise inputs ──────────────────────────────────
    const trimmedEmail = email.trim().toLowerCase();

    // ── Find user by email ───────────────────────────────
    const user = await prisma.user.findUnique({
      where: { email: trimmedEmail },
    });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    // ── Compare password ─────────────────────────────────
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    // ── Return only safe fields ──────────────────────────
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      provider: user.provider,
      createdAt: user.createdAt,
    };
  }

  /**
   * Register a new user account.
   *
   * @param name     - The user's display name.
   * @param email    - The user's email address (case-insensitive).
   * @param password - The user's plain-text password.
   * @returns A promise that resolves to a SafeUser object.
   * @throws {Error} "User already exists" if the email is taken.
   */
  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<SafeUser> {
    const prisma = getPrismaClient();

    // ── Sanitise inputs ──────────────────────────────────
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    // ── Check for existing user ──────────────────────────
    const existingUser = await prisma.user.findUnique({
      where: { email: trimmedEmail },
    });

    if (existingUser) {
      throw new Error("User already exists");
    }

    // ── Hash password ────────────────────────────────────
    const passwordHash = await hashPassword(password);

    // ── Create user ──────────────────────────────────────
    const user = await prisma.user.create({
      data: {
        name: trimmedName,
        email: trimmedEmail,
        passwordHash,
      },
    });

    // ── Return only safe fields ──────────────────────────
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      provider: user.provider,
      createdAt: user.createdAt,
    };
  }

  /**
   * Placeholder forgotPassword method.
   * Throws indicating the feature is not yet implemented.
   */
  async forgotPassword(_email: string): Promise<never> {
    throw new Error("AuthService.forgotPassword not implemented");
  }

  /**
   * Placeholder resetPassword method.
   * Throws indicating the feature is not yet implemented.
   */
  async resetPassword(_token: string, _password: string): Promise<never> {
    throw new Error("AuthService.resetPassword not implemented");
  }
}

// ─── Singleton export ──────────────────────────────────────
export const authService = new AuthService();
