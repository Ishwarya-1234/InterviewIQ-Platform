import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

// ─── Types ─────────────────────────────────────────────────
export type UserRole = "USER" | "MODERATOR" | "ADMIN";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: UserRole;
  };
}

interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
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
      role: decoded.role ?? "USER",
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

/**
 * Reads a valid JWT when one is supplied, while preserving anonymous access
 * for public endpoints. Invalid or absent credentials are treated as an
 * anonymous request; protected routes continue to use `authenticate`.
 */
export function authenticateOptional(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    next();
    return;
  }

  try {
    const decoded = jwt.verify(authHeader.split(" ")[1], env.JWT_SECRET) as JwtPayload;
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role ?? "USER",
    };
  } catch {
    // The endpoint remains public; only successfully verified tokens set req.user.
  }

  next();
}

// ─── Role Guard ────────────────────────────────────────────
/**
 * Middleware factory that restricts a route to specific roles.
 * Must be used AFTER `authenticate`.
 *
 * @param roles - The roles allowed to access the route.
 */
export function requireRole(
  ...roles: UserRole[]
): (req: AuthenticatedRequest, res: Response, next: NextFunction) => void {
  return (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction,
  ): void => {
    if (!req.user) {
      res.status(401).json({
        success: false,
        message: "Authentication required.",
      });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "You do not have permission to perform this action.",
      });
      return;
    }

    next();
  };
}
