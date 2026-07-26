import type { Request, Response, NextFunction } from "express";
import { authService } from "../services/auth.service";

/**
 * AuthController — placeholder controller layer.
 *
 * Wires HTTP request/response handling to the auth service.
 * Currently returns placeholder responses. No authentication logic
 * is implemented here.
 */

export async function login(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { email, password } = req.body;

  try {
    const user = await authService.login(email, password);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        provider: user.provider,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";

    if (message === "Invalid email or password") {
      res.status(401).json({
        success: false,
        message,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export async function register(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { name, email, password } = req.body;

  try {
    const user = await authService.register(name, email, password);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        provider: user.provider,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Registration failed";

    if (message === "User already exists") {
      res.status(409).json({
        success: false,
        message,
      });
      return;
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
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
