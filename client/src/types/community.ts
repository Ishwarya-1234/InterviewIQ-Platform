// ─── Community Domain Types ───────────────────────────────
// Production-ready interfaces so Phase 2 can swap in the real API
// without redesigning the UI components.

// ─── Author ────────────────────────────────────────────────
export interface CommunityAuthor {
  id: string;
  name: string;
  avatar?: string;
}

// ─── Categories ────────────────────────────────────────────
export type CategorySlug =
  | "dsa"
  | "technical"
  | "behavioral"
  | "hr"
  | "system-design"
  | "resume"
  | "company"
  | "career"
  | "experiences"
  | "general";

export interface CommunityCategory {
  slug: CategorySlug;
  label: string;
  description: string;
}

// ─── Post types ────────────────────────────────────────────
export type PostType = "discussion" | "question" | "experience" | "article";

// ─── Moderation status ─────────────────────────────────────
export type PostStatus = "draft" | "awaiting" | "approved" | "rejected";

// ─── Difficulty ────────────────────────────────────────────
export type Difficulty = "easy" | "medium" | "hard";

// ─── Sorting ───────────────────────────────────────────────
export type SortOption = "latest" | "trending" | "most-discussed";

// ─── Filters ───────────────────────────────────────────────
export interface CommunityFilters {
  type: PostType;
  category?: CategorySlug;
  search?: string;
  sort: SortOption;
  tags?: string[];
}

// ─── Community post (unified) ──────────────────────────────
export interface CommunityPost {
  id: string;
  type: PostType;
  title: string;
  body: string;

  // Categorization
  category?: CommunityCategory;
  tags?: string[];

  // Interview Experience specific
  company?: string;
  role?: string;
  difficulty?: Difficulty;
  rounds?: number;
  questionsAsked?: string[];
  prepAdvice?: string;

  // Moderation (articles)
  status?: PostStatus;
  rejectionReason?: string;

  // Engagement
  replyCount: number;
  upvoteCount: number;
  viewCount: number;

  author: CommunityAuthor;
  createdAt: string;

  // In-memory reply reference (Phase 2 uses server data)
  replies?: CommunityReply[];

  // Whether the requesting user upvoted this post (server-provided).
  hasVoted?: boolean;
  // Whether the requesting user is the author of this post.
  isAuthor?: boolean;
}

// ─── Reply ─────────────────────────────────────────────────
export interface CommunityReply {
  id: string;
  postId: string;
  author: CommunityAuthor;
  body: string;
  upvoteCount: number;
  createdAt: string;
  hasVoted?: boolean;
  isAuthor?: boolean;
}

// ─── Article review status label ───────────────────────────
export const STATUS_LABELS: Record<PostStatus, string> = {
  draft: "Draft",
  awaiting: "Awaiting Review",
  approved: "Published",
  rejected: "Rejected",
};

export const STATUS_DESCRIPTIONS: Record<PostStatus, string> = {
  draft: "Saved as a draft. Submit for review when ready.",
  awaiting: "In the moderation queue. Not yet public.",
  approved: "Approved and publicly visible.",
  rejected: "Not approved by moderators.",
};
