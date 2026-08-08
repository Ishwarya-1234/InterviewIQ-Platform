import { getPrismaClient } from "../config/database";
import { logger } from "../config/logger";
import {
  toPostDto,
  toAuthorDto,
  toCategoryDto,
  typeToDb,
  statusToDb,
  difficultyToDb,
  type CommunityPostDto,
  type CommunityReplyDto,
  type CommunityAuthorDto,
  type CommunityCategoryDto,
} from "./community.mapper";

// ─── Logger ────────────────────────────────────────────────
const log = logger.child("CommunityService");

// ─── Types ─────────────────────────────────────────────────
export type ClientPostType =
  | "discussion"
  | "question"
  | "experience"
  | "article";
export type ClientPostStatus = "draft" | "awaiting" | "approved" | "rejected";
export type ClientDifficulty = "easy" | "medium" | "hard";
export type ClientSort = "latest" | "trending" | "most-discussed";

export interface CommunityFilters {
  type: ClientPostType;
  category?: string;
  search?: string;
  sort?: ClientSort;
  tags?: string[];
}

export interface CreatePostInput {
  type: ClientPostType;
  title: string;
  body: string;
  categorySlug: string;
  tags?: string[];
  status?: ClientPostStatus;
  company?: string;
  role?: string;
  difficulty?: ClientDifficulty;
  rounds?: number;
  questionsAsked?: string[];
  prepAdvice?: string;
}

export interface CreateReplyInput {
  content: string;
  parentId?: string;
}

// ─── CommunityService ──────────────────────────────────────
export class CommunityService {
  /**
   * Fetch public posts for a given type + filters.
   * Only APPROVED articles are public; all other types are public.
   */
  async getPosts(
    filters: CommunityFilters,
    currentUserId?: string,
  ): Promise<CommunityPostDto[]> {
    const prisma = getPrismaClient();

    const where: Record<string, unknown> = {
      type: typeToDb(filters.type),
    };

    // Public visibility rule: only approved articles are public.
    if (filters.type === "article") {
      where.status = "APPROVED";
    }

    if (filters.category) {
      where.category = { slug: filters.category };
    }

    if (filters.tags && filters.tags.length > 0) {
      where.tags = { hasEvery: filters.tags };
    }

    if (filters.search && filters.search.trim() !== "") {
      const q = filters.search.trim().toLowerCase();
      where.OR = [
        { title: { contains: q, mode: "insensitive" as const } },
        { content: { contains: q, mode: "insensitive" as const } },
      ];
    }

    const orderBy: Record<string, unknown>[] = [];
    if (filters.sort === "trending") {
      orderBy.push({ votes: { _count: "desc" as const } });
      orderBy.push({ createdAt: "desc" as const });
    } else if (filters.sort === "most-discussed") {
      orderBy.push({ replies: { _count: "desc" as const } });
      orderBy.push({ createdAt: "desc" as const });
    } else {
      orderBy.push({ createdAt: "desc" as const });
    }

    const posts = await prisma.communityPost.findMany({
      where,
      orderBy,
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
        },
        votes: true,
      },
    });

    return posts.map((post) => {
      const votes = post.votes ?? [];
      const dto = toPostDto(post as never);
      // Strip replies for list responses to keep payloads lean.
      delete dto.replies;
      if (currentUserId) {
        dto.hasVoted = votes.some(
          (v) => v.userId === currentUserId && v.value > 0,
        );
        dto.isAuthor = post.authorId === currentUserId;
      }
      return dto;
    });
  }

  /**
   * Fetch a single post by id (public only), with full replies.
   */
  async getPostById(
    id: string,
    currentUserId?: string,
  ): Promise<CommunityPostDto | null> {
    const prisma = getPrismaClient();

    const post = await prisma.communityPost.findUnique({
      where: { id },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
          orderBy: { createdAt: "asc" as const },
        },
        votes: true,
      },
    });

    if (!post) return null;

    // Only public posts are accessible via this endpoint.
    if (post.type === "ARTICLE" && post.status !== "APPROVED") return null;

    // Increment view count.
    await prisma.communityPost.update({
      where: { id },
      data: { viewCount: { increment: 1 } },
    });

    const votes = post.votes ?? [];
    const dto = toPostDto(post as never);
    if (currentUserId) {
      dto.hasVoted = votes.some(
        (v) => v.userId === currentUserId && v.value > 0,
      );
      dto.isAuthor = post.authorId === currentUserId;
    }
    return dto;
  }

  /**
   * Fetch posts authored by the current user (all statuses incl. drafts).
   */
  async getMyPosts(userId: string): Promise<CommunityPostDto[]> {
    const prisma = getPrismaClient();

    const posts = await prisma.communityPost.findMany({
      where: { authorId: userId },
      orderBy: { createdAt: "desc" as const },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
        },
        votes: true,
      },
    });

    return posts.map((post) => {
      const dto = toPostDto(post as never);
      delete dto.replies;
      return dto;
    });
  }

  /**
   * Create a post. For articles, status is set by the caller (draft/awaiting).
   */
  async createPost(
    userId: string,
    input: CreatePostInput,
  ): Promise<CommunityPostDto> {
    const prisma = getPrismaClient();

    // Resolve category slug -> id.
    const category = await prisma.communityCategory.findUnique({
      where: { slug: input.categorySlug },
    });
    if (!category) {
      throw new Error("Invalid category");
    }

    const isValidStatus = (
      s: string,
    ): s is "DRAFT" | "PENDING" | "APPROVED" | "REJECTED" =>
      ["DRAFT", "PENDING", "APPROVED", "REJECTED"].includes(s);

    const status: "DRAFT" | "PENDING" | "APPROVED" | "REJECTED" =
      input.type === "article"
        ? (statusToDb(input.status ?? "draft") as
            | "DRAFT"
            | "PENDING"
            | "APPROVED"
            | "REJECTED")
        : "PENDING";

    const post = await prisma.communityPost.create({
      data: {
        type: typeToDb(input.type) as
          | "DISCUSSION"
          | "QUESTION"
          | "EXPERIENCE"
          | "ARTICLE",
        title: input.title,
        content: input.body,
        status: isValidStatus(status) ? status : "PENDING",
        categoryId: category.id,
        authorId: userId,
        tags: input.tags ?? [],
        company: input.company ?? null,
        role: input.role ?? null,
        difficulty: difficultyToDb(input.difficulty),
        rounds: input.rounds ?? null,
        questionsAsked: input.questionsAsked ?? [],
        prepAdvice: input.prepAdvice ?? null,
      },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
        },
        votes: true,
      },
    });

    return toPostDto(post as never);
  }

  /**
   * Add a reply to a post.
   */
  async addReply(
    userId: string,
    postId: string,
    input: CreateReplyInput,
  ): Promise<CommunityReplyDto> {
    const prisma = getPrismaClient();

    const reply = await prisma.communityReply.create({
      data: {
        content: input.content,
        postId,
        authorId: userId,
        parentId: input.parentId ?? null,
      },
      include: {
        author: { select: { id: true, name: true, avatar: true } },
        votes: true,
      },
    });

    return {
      id: reply.id,
      postId: reply.postId,
      author: toAuthorDto(reply.author),
      body: reply.content,
      upvoteCount: 0,
      createdAt: reply.createdAt.toISOString(),
    };
  }

  /**
   * Fetch all categories.
   */
  async getCategories(): Promise<CommunityCategoryDto[]> {
    const prisma = getPrismaClient();

    const categories = await prisma.communityCategory.findMany({
      orderBy: { name: "asc" as const },
    });

    return categories.map(toCategoryDto);
  }

  /**
   * Fetch a public author by their user id.
   */
  async getAuthorById(id: string): Promise<CommunityAuthorDto | null> {
    const prisma = getPrismaClient();

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, name: true, avatar: true },
    });

    if (!user) return null;
    return toAuthorDto(user);
  }

  /**
   * Fetch public posts authored by a given user.
   */
  async getPostsByAuthor(authorId: string): Promise<CommunityPostDto[]> {
    const prisma = getPrismaClient();

    const posts = await prisma.communityPost.findMany({
      where: {
        authorId,
        OR: [
          { type: { not: "ARTICLE" as const } },
          { type: "ARTICLE" as const, status: "APPROVED" as const },
        ],
      },
      orderBy: { createdAt: "desc" as const },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
        },
        votes: true,
      },
    });

    return posts.map((post) => {
      const dto = toPostDto(post as never);
      delete dto.replies;
      return dto;
    });
  }

  /**
   * Toggle an upvote on a post or reply.
   * Returns the new vote state.
   */
  async toggleVote(
    userId: string,
    target: { postId?: string; replyId?: string },
  ): Promise<{ upvoteCount: number; hasVoted: boolean }> {
    const prisma = getPrismaClient();

    // Find existing vote.
    const existing = await prisma.communityVote.findFirst({
      where: {
        userId,
        ...(target.postId ? { postId: target.postId } : {}),
        ...(target.replyId ? { replyId: target.replyId } : {}),
      },
    });

    if (existing) {
      // Toggle off.
      await prisma.communityVote.delete({ where: { id: existing.id } });
      return { upvoteCount: await this.getVoteCount(target), hasVoted: false };
    }

    // Toggle on.
    await prisma.communityVote.create({
      data: {
        userId,
        value: 1,
        ...(target.postId ? { postId: target.postId } : {}),
        ...(target.replyId ? { replyId: target.replyId } : {}),
      },
    });

    return { upvoteCount: await this.getVoteCount(target), hasVoted: true };
  }

  /**
   * Get the total upvote count for a post or reply.
   */
  private async getVoteCount(target: {
    postId?: string;
    replyId?: string;
  }): Promise<number> {
    const prisma = getPrismaClient();

    const votes = await prisma.communityVote.findMany({
      where: {
        ...(target.postId ? { postId: target.postId } : {}),
        ...(target.replyId ? { replyId: target.replyId } : {}),
      },
      select: { value: true },
    });

    return votes.reduce((sum, v) => sum + v.value, 0);
  }

  /**
   * Toggle a bookmark on a post.
   */
  async toggleBookmark(
    userId: string,
    postId: string,
  ): Promise<{ bookmarked: boolean }> {
    const prisma = getPrismaClient();

    const existing = await prisma.communityBookmark.findUnique({
      where: { userId_postId: { userId, postId } },
    });

    if (existing) {
      await prisma.communityBookmark.delete({ where: { id: existing.id } });
      return { bookmarked: false };
    }

    await prisma.communityBookmark.create({
      data: { userId, postId },
    });
    return { bookmarked: true };
  }

  /**
   * Fetch all posts pending moderation (for moderators).
   */
  async getPendingPosts(): Promise<CommunityPostDto[]> {
    const prisma = getPrismaClient();

    const posts = await prisma.communityPost.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "asc" as const },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        votes: true,
      },
    });

    return posts.map((post) => {
      const dto = toPostDto(post as never);
      delete dto.replies;
      return dto;
    });
  }

  /**
   * Moderate a post: approve or reject.
   */
  async moderatePost(
    postId: string,
    action: "approve" | "reject",
    rejectionReason?: string,
  ): Promise<CommunityPostDto> {
    const prisma = getPrismaClient();

    const post = await prisma.communityPost.update({
      where: { id: postId },
      data: {
        status: action === "approve" ? "APPROVED" : "REJECTED",
        ...(action === "reject"
          ? { rejectionReason: rejectionReason ?? null }
          : {}),
      },
      include: {
        category: true,
        author: { select: { id: true, name: true, avatar: true } },
        replies: {
          include: {
            author: { select: { id: true, name: true, avatar: true } },
            votes: true,
          },
        },
        votes: true,
      },
    });

    return toPostDto(post as never);
  }
}

// ─── Singleton ─────────────────────────────────────────────
export const communityService = new CommunityService();
