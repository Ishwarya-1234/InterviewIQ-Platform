/**
 * CommunityMapper — converts Prisma DB rows into the client-facing DTO shape.
 *
 * The database stores UPPERCASE enum values (e.g. `DISCUSSION`, `PENDING`,
 * `EASY`) while the client expects lowercase values (e.g. `discussion`,
 * `awaiting`, `easy`). This module centralizes that conversion so the rest of
 * the community module stays clean.
 */

// ─── Enum maps ─────────────────────────────────────────────
type DbPostType = "DISCUSSION" | "QUESTION" | "EXPERIENCE" | "ARTICLE";
type DbPostStatus = "DRAFT" | "PENDING" | "APPROVED" | "REJECTED";
type DbDifficulty = "EASY" | "MEDIUM" | "HARD";

type ClientPostType = "discussion" | "question" | "experience" | "article";
type ClientPostStatus = "draft" | "awaiting" | "approved" | "rejected";
type ClientDifficulty = "easy" | "medium" | "hard";

const POST_TYPE_MAP: Record<DbPostType, ClientPostType> = {
  DISCUSSION: "discussion",
  QUESTION: "question",
  EXPERIENCE: "experience",
  ARTICLE: "article",
};

const POST_STATUS_MAP: Record<DbPostStatus, ClientPostStatus> = {
  DRAFT: "draft",
  PENDING: "awaiting",
  APPROVED: "approved",
  REJECTED: "rejected",
};

const DIFFICULTY_MAP: Record<DbDifficulty, ClientDifficulty> = {
  EASY: "easy",
  MEDIUM: "medium",
  HARD: "hard",
};

// Reverse maps (client -> db) for request payloads.
const POST_TYPE_TO_DB: Record<ClientPostType, DbPostType> = {
  discussion: "DISCUSSION",
  question: "QUESTION",
  experience: "EXPERIENCE",
  article: "ARTICLE",
};

const POST_STATUS_TO_DB: Record<ClientPostStatus, DbPostStatus> = {
  draft: "DRAFT",
  awaiting: "PENDING",
  approved: "APPROVED",
  rejected: "REJECTED",
};

const DIFFICULTY_TO_DB: Record<ClientDifficulty, DbDifficulty> = {
  easy: "EASY",
  medium: "MEDIUM",
  hard: "HARD",
};

// ─── Re-exports for use elsewhere ──────────────────────────
export const CommunityType = POST_TYPE_MAP;
export const CommunityStatus = POST_STATUS_MAP;
export const CommunityDifficulty = DIFFICULTY_MAP;

export const typeToDb = (t: ClientPostType): DbPostType => POST_TYPE_TO_DB[t];
export const statusToDb = (s: ClientPostStatus): DbPostStatus =>
  POST_STATUS_TO_DB[s];
export const difficultyToDb = (d?: ClientDifficulty): DbDifficulty | null =>
  d ? DIFFICULTY_TO_DB[d] : null;

// ─── Row input types ───────────────────────────────────────
/**
 * Shape of a CommunityPost row returned by Prisma with its relations loaded.
 * We define a narrow structural type so the mapper doesn't depend on the
 * generated client's exact naming.
 */
export interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface AuthorRow {
  id: string;
  name: string;
  avatar: string | null;
}

export interface ReplyRow {
  id: string;
  content: string;
  postId: string;
  author: AuthorRow;
  createdAt: Date;
  votes?: Array<{ value: number; userId: string }>;
}

export interface PostRow {
  id: string;
  type: DbPostType;
  title: string;
  content: string;
  status: DbPostStatus;
  category: CategoryRow;
  author: AuthorRow;
  tags: string[];
  company: string | null;
  role: string | null;
  difficulty: DbDifficulty | null;
  rounds: number | null;
  questionsAsked: string[];
  prepAdvice: string | null;
  rejectionReason: string | null;
  viewCount: number;
  createdAt: Date;
  replies?: ReplyRow[];
  votes?: Array<{ value: number; userId: string }>;
}

// ─── Output DTOs ───────────────────────────────────────────
export interface CommunityAuthorDto {
  id: string;
  name: string;
  avatar?: string;
}

export interface CommunityCategoryDto {
  slug: string;
  label: string;
  description: string;
}

export interface CommunityReplyDto {
  id: string;
  postId: string;
  author: CommunityAuthorDto;
  body: string;
  upvoteCount: number;
  createdAt: string;
  hasVoted?: boolean;
  isAuthor?: boolean;
}

export interface CommunityPostDto {
  id: string;
  type: ClientPostType;
  title: string;
  body: string;
  category?: CommunityCategoryDto;
  tags?: string[];
  company?: string;
  role?: string;
  difficulty?: ClientDifficulty;
  rounds?: number;
  questionsAsked?: string[];
  prepAdvice?: string;
  status?: ClientPostStatus;
  rejectionReason?: string;
  replyCount: number;
  upvoteCount: number;
  viewCount: number;
  author: CommunityAuthorDto;
  createdAt: string;
  replies?: CommunityReplyDto[];
  /** Whether the requesting user upvoted this post. */
  hasVoted?: boolean;
  /** Whether the requesting user is the author of this post. */
  isAuthor?: boolean;
}

// ─── Mapper functions ──────────────────────────────────────
export function toAuthorDto(author: AuthorRow): CommunityAuthorDto {
  return {
    id: author.id,
    name: author.name,
    ...(author.avatar ? { avatar: author.avatar } : {}),
  };
}

export function toCategoryDto(category: CategoryRow): CommunityCategoryDto {
  return {
    slug: category.slug,
    label: category.name,
    description: category.description ?? "",
  };
}

export function toReplyDto(
  reply: ReplyRow,
  currentUserId?: string,
): CommunityReplyDto {
  const upvoteCount = reply.votes?.reduce((sum, v) => sum + v.value, 0) ?? 0;
  const dto: CommunityReplyDto = {
    id: reply.id,
    postId: reply.postId,
    author: toAuthorDto(reply.author),
    body: reply.content,
    upvoteCount,
    createdAt: reply.createdAt.toISOString(),
  };

  if (currentUserId) {
    dto.hasVoted = reply.votes?.some(
      (vote) => vote.userId === currentUserId && vote.value > 0,
    ) ?? false;
    dto.isAuthor = reply.author.id === currentUserId;
  }

  return dto;
}

/**
 * Convert a Prisma post row (with nested author/category/replies/votes) into
 * the client-facing CommunityPost DTO with lowercase types.
 */
export function toPostDto(post: PostRow, currentUserId?: string): CommunityPostDto {
  const dto: CommunityPostDto = {
    id: post.id,
    type: POST_TYPE_MAP[post.type],
    title: post.title,
    body: post.content,
    category: toCategoryDto(post.category),
    tags: post.tags,
    company: post.company ?? undefined,
    role: post.role ?? undefined,
    difficulty: post.difficulty ? DIFFICULTY_MAP[post.difficulty] : undefined,
    rounds: post.rounds ?? undefined,
    questionsAsked: post.questionsAsked,
    prepAdvice: post.prepAdvice ?? undefined,
    status: post.status ? POST_STATUS_MAP[post.status] : undefined,
    rejectionReason: post.rejectionReason ?? undefined,
    replyCount: post.replies?.length ?? 0,
    upvoteCount: post.votes?.reduce((sum, v) => sum + v.value, 0) ?? 0,
    viewCount: post.viewCount,
    author: toAuthorDto(post.author),
    createdAt: post.createdAt.toISOString(),
  };

  if (post.replies && post.replies.length > 0) {
    dto.replies = post.replies.map((reply) =>
      toReplyDto(reply, currentUserId),
    );
  }

  if (currentUserId) {
    dto.hasVoted = post.votes?.some(
      (vote) => vote.userId === currentUserId && vote.value > 0,
    ) ?? false;
    dto.isAuthor = post.author.id === currentUserId;
  }

  return dto;
}
