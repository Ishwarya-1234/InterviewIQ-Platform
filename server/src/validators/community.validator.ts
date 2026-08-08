import { validateAuthPayload, type ValidationRule } from "./auth.validator";

// ─── Types ─────────────────────────────────────────────────
export type PostType = "discussion" | "question" | "experience" | "article";
export type PostStatus = "draft" | "awaiting" | "approved" | "rejected";
export type Difficulty = "easy" | "medium" | "hard";

const POST_TYPES: PostType[] = [
  "discussion",
  "question",
  "experience",
  "article",
];
const POST_STATUSES: PostStatus[] = [
  "draft",
  "awaiting",
  "approved",
  "rejected",
];
const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];

// ─── Rule definitions ──────────────────────────────────────
export const createPostRules: Record<string, ValidationRule> = {
  type: {
    type: "string",
    required: true,
    message: "Post type is required",
  },
  title: {
    type: "string",
    required: true,
    minLength: 5,
    maxLength: 200,
    message: "Title must be at least 5 characters",
  },
  body: {
    type: "string",
    required: true,
    minLength: 10,
    message: "Body must be at least 10 characters",
  },
  categorySlug: {
    type: "string",
    required: true,
    message: "Category is required",
  },
};

export const createReplyRules: Record<string, ValidationRule> = {
  content: {
    type: "string",
    required: true,
    minLength: 1,
    maxLength: 2000,
    message: "Reply content is required",
  },
};

export const moderatePostRules: Record<string, ValidationRule> = {
  action: {
    type: "string",
    required: true,
    message: "Action is required",
  },
  rejectionReason: {
    type: "string",
    required: false,
    maxLength: 500,
    message: "Rejection reason is too long",
  },
};

// ─── Custom validation helpers ─────────────────────────────
export interface CommunityValidationError {
  field: string;
  message: string;
}

/**
 * Validate a create-post payload with additional enum checks on top of
 * the base field rules.
 */
export function validateCreatePostPayload(
  payload: Record<string, unknown>,
): CommunityValidationError[] {
  const errors = validateAuthPayload(payload, createPostRules);

  // Validate post type enum.
  if (payload.type !== undefined && payload.type !== null) {
    const type = String(payload.type);
    if (!POST_TYPES.includes(type as PostType)) {
      errors.push({
        field: "type",
        message: `Post type must be one of: ${POST_TYPES.join(", ")}`,
      });
    }
  }

  // Validate status enum (only relevant for articles).
  if (
    payload.status !== undefined &&
    payload.status !== null &&
    payload.status !== ""
  ) {
    const status = String(payload.status);
    if (!POST_STATUSES.includes(status as PostStatus)) {
      errors.push({
        field: "status",
        message: `Status must be one of: ${POST_STATUSES.join(", ")}`,
      });
    }
  }

  // Validate difficulty enum.
  if (
    payload.difficulty !== undefined &&
    payload.difficulty !== null &&
    payload.difficulty !== ""
  ) {
    const difficulty = String(payload.difficulty);
    if (!DIFFICULTIES.includes(difficulty as Difficulty)) {
      errors.push({
        field: "difficulty",
        message: `Difficulty must be one of: ${DIFFICULTIES.join(", ")}`,
      });
    }
  }

  return errors;
}

/**
 * Validate a moderate-post payload.
 */
export function validateModeratePostPayload(
  payload: Record<string, unknown>,
): CommunityValidationError[] {
  const errors = validateAuthPayload(payload, moderatePostRules);

  const action = String(payload.action ?? "");
  if (action !== "approve" && action !== "reject") {
    errors.push({
      field: "action",
      message: "Action must be either 'approve' or 'reject'",
    });
  }

  return errors;
}
