import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";

/**
 * AuthController — handles authentication HTTP requests.
 *
 * Provides login, register, token validation, refresh, and logout.
 * Login/register return `{ user, token, refreshToken }` to match the
 * client authService contract.
 */

function toUserDto(user: {
  id: string;
  name: string;
  email: string;
  provider: string | null;
  role: string;
  avatar: string | null;
  createdAt: Date;
}) {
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

export async function login(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { email, password } = req.body;

  try {
    const result = await authService.login(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: toUserDto(result.user),
        token: result.token,
        refreshToken: result.refreshToken,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";

    if (message === "Invalid email or password") {
      res.status(401).json({ success: false, message });
      return;
    }

    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

export async function register(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { name, email, password } = req.body;

  try {
    const result = await authService.register(name, email, password);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: toUserDto(result.user),
        token: result.token,
        refreshToken: result.refreshToken,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Registration failed";

    if (message === "User already exists") {
      res.status(409).json({ success: false, message });
      return;
    }

    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

export async function validateToken(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({
      success: false,
      message: "Authentication required. No valid token provided.",
    });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const { user } = await authService.validateToken(token);

    res.status(200).json({
      success: true,
      data: { user: toUserDto(user) },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Invalid token";
    res.status(401).json({ success: false, message });
  }
}

export async function refresh(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    res.status(400).json({
      success: false,
      message: "Refresh token is required",
    });
    return;
  }

  try {
    const result = await authService.refresh(refreshToken);

    res.status(200).json({
      success: true,
      data: {
        token: result.token,
        refreshToken: result.refreshToken,
        user: toUserDto(result.user),
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid refresh token";
    res.status(401).json({ success: false, message });
  }
}

export async function logout(
  _req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    await authService.logout();
    res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
}

export async function forgotPassword(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { email } = req.body;

  try {
    await authService.forgotPassword(email);
    res.status(501).json({
      success: false,
      message: "Forgot password not implemented",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Forgot password failed";
    res.status(501).json({ success: false, message });
  }
}

export async function resetPassword(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { token, password } = req.body;

  try {
    await authService.resetPassword(token, password);
    res.status(501).json({
      success: false,
      message: "Reset password not implemented",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Reset password failed";
    res.status(501).json({ success: false, message });
  }
}
