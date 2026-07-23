import { Router } from "express";
import {
  login,
  register,
  forgotPassword,
  resetPassword,
} from "../controllers/auth.controller";
import { validateRequest } from "../middlewares/validateRequest";
import {
  loginRules,
  registerRules,
  forgotPasswordRules,
  resetPasswordRules,
} from "../validators/auth.validator";

const router = Router();

/**
 * POST /auth/login
 * Authenticate user with email and password.
 */
router.post("/login", validateRequest(loginRules), login);

/**
 * POST /auth/register
 * Create a new user account.
 */
router.post("/register", validateRequest(registerRules), register);

/**
 * POST /auth/forgot-password
 * Send password reset email.
 */
router.post(
  "/forgot-password",
  validateRequest(forgotPasswordRules),
  forgotPassword,
);

/**
 * POST /auth/reset-password
 * Reset password using token.
 */
router.post(
  "/reset-password",
  validateRequest(resetPasswordRules),
  resetPassword,
);

export default router;
