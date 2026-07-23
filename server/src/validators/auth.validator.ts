/**
 * Auth validation rule definitions and validation logic.
 *
 * Each validator exports its field rules for use by the `validateRequest`
 * middleware. Rules define the expected shape, types, and constraints
 * without executing any authentication logic.
 *
 * The validation function collects ALL errors before returning, so the
 * caller receives a comprehensive list of every validation failure.
 */

// ─── Types ─────────────────────────────────────────────────

export interface ValidationRule {
  /** Expected type: "string" | "email" */
  type: "string" | "email";
  /** Whether the field is required */
  required?: boolean;
  /** Minimum length (strings only) */
  minLength?: number;
  /** Maximum length (strings only) */
  maxLength?: number;
  /** Custom regex pattern to test the value against */
  pattern?: RegExp;
  /** Human-readable message when pattern fails */
  patternMessage?: string;
  /** If set, the field's value must equal the value of this other field */
  matchesField?: string;
  /** Default error message when field is missing/wrong type */
  message: string;
}

export interface ValidationError {
  field: string;
  message: string;
}

// ─── Constants ─────────────────────────────────────────────

/** Robust email regex for production use (RFC 5322-ish). */
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

/**
 * Password-complexity regex components.
 * We check each requirement individually so we can report
 * exactly which constraint was violated.
 */
const HAS_UPPERCASE = /[A-Z]/;
const HAS_LOWERCASE = /[a-z]/;
const HAS_DIGIT = /\d/;
const HAS_SPECIAL = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/;

// ─── Helpers ───────────────────────────────────────────────

/**
 * Validate a single field value against its rule.
 * Returns an array of error messages (empty if valid).
 */
function validateField(
  field: string,
  value: unknown,
  rule: ValidationRule,
): string[] {
  const errors: string[] = [];

  // Trim string inputs
  const raw = typeof value === "string" ? value.trim() : value;

  // ── Required check ──────────────────────────────────────
  if (rule.required) {
    if (raw === undefined || raw === null || raw === "") {
      errors.push(rule.message);
      // No point validating further if the value is absent
      return errors;
    }
  } else if (raw === undefined || raw === null || raw === "") {
    // Optional empty field – skip remaining checks
    return errors;
  }

  // ── Type & pattern checks ───────────────────────────────
  if (rule.type === "email") {
    if (typeof raw !== "string" || !EMAIL_REGEX.test(raw)) {
      errors.push(rule.message);
    }
  } else if (rule.type === "string") {
    const str = raw as string;

    if (typeof str !== "string") {
      errors.push(rule.message);
      return errors;
    }

    if (rule.minLength !== undefined && str.length < rule.minLength) {
      errors.push(`Must be at least ${rule.minLength} characters`);
    }

    if (rule.maxLength !== undefined && str.length > rule.maxLength) {
      errors.push(`Must be at most ${rule.maxLength} characters`);
    }

    if (rule.pattern) {
      if (!rule.pattern.test(str)) {
        errors.push(rule.patternMessage ?? "Format is invalid");
      }
    }

    if (rule.matchesField) {
      // matchesField is handled in the main validation loop (see below)
      // because it needs access to the full payload. We skip it here.
    }
  }

  return errors;
}

// ─── Rule Definitions ──────────────────────────────────────

export const loginRules: Record<string, ValidationRule> = {
  email: {
    type: "email",
    required: true,
    message: "Invalid email address",
  },
  password: {
    type: "string",
    required: true,
    minLength: 8,
    message: "Password is required",
  },
};

export const registerRules: Record<string, ValidationRule> = {
  name: {
    type: "string",
    required: true,
    minLength: 2,
    maxLength: 50,
    message: "Name is required",
  },
  email: {
    type: "email",
    required: true,
    message: "Invalid email address",
  },
  password: {
    type: "string",
    required: true,
    minLength: 8,
    pattern: HAS_UPPERCASE,
    patternMessage: "Password must contain at least one uppercase letter",
    message: "Password is required",
  },
  confirmPassword: {
    type: "string",
    required: true,
    matchesField: "password",
    message: "Confirm password is required",
  },
};

export const forgotPasswordRules: Record<string, ValidationRule> = {
  email: {
    type: "email",
    required: true,
    message: "Invalid email address",
  },
};

export const resetPasswordRules: Record<string, ValidationRule> = {
  token: {
    type: "string",
    required: true,
    message: "Token is required",
  },
  password: {
    type: "string",
    required: true,
    minLength: 8,
    pattern: HAS_UPPERCASE,
    patternMessage: "Password must contain at least one uppercase letter",
    message: "Password is required",
  },
  confirmPassword: {
    type: "string",
    required: true,
    matchesField: "password",
    message: "Confirm password is required",
  },
};

// ─── Main Validation Function ──────────────────────────────

/**
 * Validate a request payload against a set of rules.
 *
 * @param payload - The request body (key-value pairs).
 * @param rules   - A map of field names to their validation rules.
 * @returns An array of `ValidationError` objects. Empty array = valid.
 */
export function validateAuthPayload(
  payload: Record<string, unknown>,
  rules: Record<string, ValidationRule>,
): ValidationError[] {
  const errors: ValidationError[] = [];

  for (const [field, rule] of Object.entries(rules)) {
    const value = payload[field];

    // ── Individual field validation ────────────────────────
    const fieldErrors = validateField(field, value, rule);
    for (const msg of fieldErrors) {
      errors.push({ field, message: msg });
    }

    // ── matchesField check (confirmPassword === password) ──
    if (
      rule.matchesField &&
      value !== undefined &&
      value !== null &&
      value !== ""
    ) {
      const trimmedValue =
        typeof value === "string" ? (value as string).trim() : value;
      const otherValue = payload[rule.matchesField];
      const trimmedOther =
        typeof otherValue === "string"
          ? (otherValue as string).trim()
          : otherValue;

      if (trimmedValue !== trimmedOther) {
        errors.push({
          field,
          message: `Must match ${rule.matchesField}`,
        });
      }
    }
  }

  // ── Additional password complexity checks (uppercase, lowercase, digit, special) ──
  // We do these separately so we can report individually.
  const passwordFields = [
    "password",
    "newPassword",
    "confirmPassword",
  ] as const;
  for (const field of passwordFields as readonly string[]) {
    const value = payload[field];
    if (typeof value !== "string" || value.trim() === "") continue;

    const str = value.trim();

    // Skip if we already collected a field-level error for this field
    const alreadyHasError = errors.some((e) => e.field === field);
    if (!alreadyHasError) {
      if (!HAS_LOWERCASE.test(str)) {
        errors.push({
          field,
          message: "Password must contain at least one lowercase letter",
        });
      }
      if (!HAS_DIGIT.test(str)) {
        errors.push({
          field,
          message: "Password must contain at least one number",
        });
      }
      if (!HAS_SPECIAL.test(str)) {
        errors.push({
          field,
          message: "Password must contain at least one special character",
        });
      }
    }
  }

  return errors;
}
