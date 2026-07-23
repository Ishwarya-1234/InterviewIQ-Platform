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
    await authService.login(email, password);
    // Placeholder — will return token + user when implemented
    res.status(501).json({
      success: false,
      message: "Login not implemented",
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    res.status(501).json({ success: false, message });
  }
}

export async function register(
  req: Request,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  const { name, email, password } = req.body;

  try {
    await authService.register(name, email, password);
    res.status(501).json({
      success: false,
      message: "Register not implemented",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Registration failed";
    res.status(501).json({ success: false, message });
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
