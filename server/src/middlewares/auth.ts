import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

// ─── Types ─────────────────────────────────────────────────
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

interface JwtPayload {
  userId: string;
  email: string;
}

// ─── Auth Middleware ───────────────────────────────────────
/**
 * Verifies the JWT token from the Authorization header.
 * Attaches the decoded user payload to `req.user`.
 *
 * Reuses the existing JWT_SECRET from env configuration.
 */
export function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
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
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };
    next();
  } catch (error) {
    const message =
      error instanceof jwt.TokenExpiredError
        ? "Token expired. Please sign in again."
        : "Invalid token. Please sign in again.";

    res.status(401).json({
      success: false,
      message,
    });
  }
}
