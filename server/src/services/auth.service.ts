import jwt from "jsonwebtoken";
import { getPrismaClient } from "../config/database";
import { hashPassword, comparePassword } from "../utils/password";
import { env } from "../config/env";
import { JWT_ACCESS_EXPIRY, JWT_REFRESH_EXPIRY } from "../config/constants";

/** Safe user data returned to the client — never includes passwordHash or internal fields. */
export interface SafeUser {
  id: string;
  name: string;
  email: string;
  provider: string | null;
  role: "USER" | "MODERATOR" | "ADMIN";
  avatar: string | null;
  createdAt: Date;
}

export interface AuthResult {
  user: SafeUser;
  token: string;
  refreshToken: string;
}

function signAccessToken(payload: {
  userId: string;
  email: string;
  role: SafeUser["role"];
}): string {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: JWT_ACCESS_EXPIRY,
  });
}

function signRefreshToken(userId: string): string {
  return jwt.sign({ userId }, env.JWT_REFRESH_SECRET, {
    expiresIn: JWT_REFRESH_EXPIRY,
  });
}

function toSafeUser(user: {
  id: string;
  name: string;
  email: string;
  provider: string | null;
  role: SafeUser["role"];
  avatar: string | null;
  createdAt: Date;
}): SafeUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    provider: user.provider,
    role: user.role,
    avatar: user.avatar,
    createdAt: user.createdAt,
  };
}

/**
 * AuthService — handles authentication business logic.
 *
 * Provides:
 *   - User registration
 *   - Login (email/password)
 *   - JWT token generation (access + refresh)
 *   - Token validation
 *   - Token refresh
 *   - Logout (client-side token clearing)
 */
export class AuthService {
  /**
   * Authenticate a user with email and password.
   *
   * @returns AuthResult with user, access token, and refresh token.
   * @throws {Error} "Invalid email or password" if credentials are wrong.
   */
  async login(email: string, password: string): Promise<AuthResult> {
    const prisma = getPrismaClient();

    const trimmedEmail = email.trim().toLowerCase();

    const user = await prisma.user.findUnique({
      where: { email: trimmedEmail },
    });

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new Error("Invalid email or password");
    }

    const safeUser = toSafeUser(user);
    return {
      user: safeUser,
      token: signAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      }),
      refreshToken: signRefreshToken(user.id),
    };
  }

  /**
   * Register a new user account. Defaults role to USER.
   *
   * @returns AuthResult with user, access token, and refresh token.
   * @throws {Error} "User already exists" if the email is taken.
   */
  async register(
    name: string,
    email: string,
    password: string,
  ): Promise<AuthResult> {
    const prisma = getPrismaClient();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    const existingUser = await prisma.user.findUnique({
      where: { email: trimmedEmail },
    });

    if (existingUser) {
      throw new Error("User already exists");
    }

    const passwordHash = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name: trimmedName,
        email: trimmedEmail,
        passwordHash,
        role: "USER",
      },
    });

    const safeUser = toSafeUser(user);
    return {
      user: safeUser,
      token: signAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      }),
      refreshToken: signRefreshToken(user.id),
    };
  }

  /**
   * Validate an access token and return the user, or throw.
   */
  async validateToken(token: string): Promise<{ user: SafeUser }> {
    const decoded = jwt.verify(token, env.JWT_SECRET) as {
      userId: string;
    };

    const prisma = getPrismaClient();
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      throw new Error("User not found");
    }

    return { user: toSafeUser(user) };
  }

  /**
   * Refresh an access token using a valid refresh token.
   */
  async refresh(refreshToken: string): Promise<{
    token: string;
    refreshToken: string;
    user: SafeUser;
  }> {
    const decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET) as {
      userId: string;
    };

    const prisma = getPrismaClient();
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      throw new Error("Invalid refresh token");
    }

    return {
      token: signAccessToken({
        userId: user.id,
        email: user.email,
        role: user.role,
      }),
      refreshToken: signRefreshToken(user.id),
      user: toSafeUser(user),
    };
  }

  /**
   * Logout is a client-side concern (tokens are stateless JWTs).
   * Kept as a no-op for API contract completeness.
   */
  async logout(): Promise<void> {
    return;
  }

  /**
   * Placeholder forgotPassword method.
   */
  async forgotPassword(_email: string): Promise<never> {
    throw new Error("AuthService.forgotPassword not implemented");
  }

  /**
   * Placeholder resetPassword method.
   */
  async resetPassword(_token: string, _password: string): Promise<never> {
    throw new Error("AuthService.resetPassword not implemented");
  }
}

// ─── Singleton export ──────────────────────────────────────
export const authService = new AuthService();
