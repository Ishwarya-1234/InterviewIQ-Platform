import type { Request, Response, NextFunction } from "express";
import {
  validateAuthPayload,
  type ValidationRule,
} from "../validators/auth.validator";

/**
 * Generic request validation middleware factory.
 *
 * Accepts a set of validation rules and returns an Express middleware
 * that validates `req.body` against those rules.
 *
 * If validation fails, a 400 response with a consistent JSON structure
 * is returned. If validation succeeds, `next()` is called.
 *
 * Because this middleware only imports the `validateAuthPayload` function
 * and the `ValidationRule` type, it remains generic and can be reused
 * for any module (Resume, Dashboard, AI, etc.) by supplying different
 * rule definitions.
 *
 * @param rules - A map of field names to their validation rules.
 */
export function validateRequest(
  rules: Record<string, ValidationRule>,
): (req: Request, res: Response, next: NextFunction) => void {
  return (req: Request, res: Response, next: NextFunction): void => {
    const errors = validateAuthPayload(req.body, rules);

    if (errors.length > 0) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors,
      });
      return;
    }

    next();
  };
}
