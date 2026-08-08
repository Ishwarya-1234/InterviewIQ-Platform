import type {
  CommunityAuthor,
  CommunityCategory,
  CommunityFilters,
  CommunityPost,
  CommunityReply,
  CategorySlug,
  PostStatus,
} from "../types/community";
import { get, post } from "./api";

// ─── Categories (used for dropdowns; server is source of truth) ──
export const COMMUNITY_CATEGORIES: CommunityCategory[] = [
  { slug: "dsa", label: "DSA", description: "Data structures & algorithms" },
  {
    slug: "technical",
    label: "Technical Interviews",
    description: "Coding, problem-solving, and technical rounds",
  },
  {
    slug: "behavioral",
    label: "Behavioral Interviews",
    description: "STAR method, soft skills, and past behavior",
  },
  {
    slug: "hr",
    label: "HR Interviews",
    description: "HR rounds, compensation, and culture fit",
  },
  {
    slug: "system-design",
    label: "System Design",
    description: "Architecture, scalability, and design trade-offs",
  },
  {
    slug: "resume",
    label: "Resume/CV",
    description: "Resume reviews, ATS, and formatting",
  },
  {
    slug: "company",
    label: "Company Specific",
    description: "Interview prep for specific companies",
  },
  {
    slug: "career",
    label: "Career Advice",
    description: "Growth, offers, and career strategy",
  },
  {
    slug: "experiences",
    label: "Interview Experiences",
    description: "Real interview experiences shared by members",
  },
  {
    slug: "general",
    label: "General Prep",
    description: "Anything else about interview preparation",
  },
];

// ─── API-backed service (Phase 2 — real DB-backed endpoints) ──
export const communityService = {
  /** Fetch posts for a given type + filters. Only public (approved) articles. */
  async getPosts(filters: CommunityFilters): Promise<CommunityPost[]> {
    const params = new URLSearchParams();
    params.set("type", filters.type);
    if (filters.category) params.set("category", filters.category);
    if (filters.search) params.set("search", filters.search.trim());
    if (filters.sort) params.set("sort", filters.sort);
    if (filters.tags && filters.tags.length > 0) {
      params.set("tags", filters.tags.join(","));
    }

    const response = await get<CommunityPost[]>(`/community/posts?${params}`);
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to load posts",
      );
    }
    return response.data;
  },

  /** Fetch a single post by id (public only). */
  async getPostById(id: string): Promise<CommunityPost | null> {
    const response = await get<CommunityPost>(`/community/posts/${id}`);
    if (!response.success) {
      if (response.message === "Post not found") return null;
      throw new Error(
        response.error || response.message || "Failed to load post",
      );
    }
    return response.data ?? null;
  },

  /** Fetch posts authored by the current user (all statuses incl. drafts). */
  async getMyPosts(): Promise<CommunityPost[]> {
    const response = await get<CommunityPost[]>("/community/my/posts");
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to load your posts",
      );
    }
    return response.data;
  },

  /** Create a post. For articles, status is set by the caller (draft/awaiting). */
  async createPost(
    input: Omit<
      CommunityPost,
      "id" | "author" | "createdAt" | "replyCount" | "upvoteCount" | "viewCount"
    >,
    status?: PostStatus,
  ): Promise<CommunityPost> {
    const response = await post<CommunityPost>("/community/posts", {
      type: input.type,
      title: input.title,
      body: input.body,
      categorySlug: input.category?.slug ?? "general",
      tags: input.tags ?? [],
      ...(input.type === "article" ? { status: status ?? "draft" } : {}),
      company: input.company,
      role: input.role,
      difficulty: input.difficulty,
      rounds: input.rounds,
      questionsAsked: input.questionsAsked,
      prepAdvice: input.prepAdvice,
    });

    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to create post",
      );
    }
    return response.data;
  },

  /** Add a reply to a post. */
  async addReply(postId: string, body: string): Promise<CommunityReply> {
    const response = await post<CommunityReply>(
      `/community/posts/${postId}/replies`,
      { content: body },
    );
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to add reply",
      );
    }
    return response.data;
  },

  /** Fetch all categories. */
  async getCategories(): Promise<CommunityCategory[]> {
    const response = await get<CommunityCategory[]>("/community/categories");
    if (!response.success || !response.data) {
      // Fall back to the local constant list if the server is unreachable.
      return COMMUNITY_CATEGORIES;
    }
    return response.data;
  },

  /** Resolve a category by slug. */
  getCategoryBySlug(slug: CategorySlug): CommunityCategory | undefined {
    return COMMUNITY_CATEGORIES.find((c) => c.slug === slug);
  },

  /** Fetch a public author by their user id. */
  async getAuthorById(id: string): Promise<CommunityAuthor | null> {
    const response = await get<CommunityAuthor>(`/community/users/${id}`);
    if (!response.success) return null;
    return response.data ?? null;
  },

  /** Fetch public posts authored by a given user. */
  async getPostsByAuthor(id: string): Promise<CommunityPost[]> {
    const response = await get<CommunityPost[]>(`/community/users/${id}/posts`);
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to load author posts",
      );
    }
    return response.data;
  },

  /** Toggle an upvote on a post or reply. Returns the new vote state. */
  async toggleVote(target: {
    postId?: string;
    replyId?: string;
  }): Promise<{ upvoteCount: number; hasVoted: boolean }> {
    const response = await post<{ upvoteCount: number; hasVoted: boolean }>(
      "/community/votes",
      target,
    );
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to toggle vote",
      );
    }
    return response.data;
  },

  /** Toggle a bookmark on a post. */
  async toggleBookmark(postId: string): Promise<{ bookmarked: boolean }> {
    const response = await post<{ bookmarked: boolean }>(
      "/community/bookmarks",
      {
        postId,
      },
    );
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to toggle bookmark",
      );
    }
    return response.data;
  },

  /** Fetch all posts pending moderation (moderators only). */
  async getPendingPosts(): Promise<CommunityPost[]> {
    const response = await get<CommunityPost[]>(
      "/community/moderation/pending",
    );
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to load moderation queue",
      );
    }
    return response.data;
  },

  /** Moderate a post: approve or reject. */
  async moderatePost(
    postId: string,
    action: "approve" | "reject",
    rejectionReason?: string,
  ): Promise<CommunityPost> {
    const response = await post<CommunityPost>(
      `/community/moderation/${postId}`,
      {
        action,
        rejectionReason,
      },
    );
    if (!response.success || !response.data) {
      throw new Error(
        response.error || response.message || "Failed to moderate post",
      );
    }
    return response.data;
  },
};
