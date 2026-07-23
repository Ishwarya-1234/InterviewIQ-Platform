/**
 * AuthService — placeholder service layer.
 *
 * Provides stub methods for all authentication operations.
 * No authentication logic, password hashing, JWT, or database queries
 * are implemented here. These will be added in a future phase.
 */

export class AuthService {
  /**
   * Placeholder login method.
   * Throws indicating the feature is not yet implemented.
   */
  async login(_email: string, _password: string): Promise<never> {
    throw new Error("AuthService.login not implemented");
  }

  /**
   * Placeholder register method.
   * Throws indicating the feature is not yet implemented.
   */
  async register(
    _name: string,
    _email: string,
    _password: string,
  ): Promise<never> {
    throw new Error("AuthService.register not implemented");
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
