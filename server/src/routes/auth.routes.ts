import { Router } from "express";
import {
  login,
  register,
  forgotPassword,
  resetPassword,
  validateToken,
  refresh,
  logout,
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

/**
 * GET /auth/validate
 * Validate the access token in the Authorization header.
 */
router.get("/validate", validateToken);

/**
 * POST /auth/refresh
 * Issue a new access token from a refresh token.
 */
router.post("/refresh", refresh);

/**
 * POST /auth/logout
 * Client-side logout (stateless JWT).
 */
router.post("/logout", logout);

export default router;
