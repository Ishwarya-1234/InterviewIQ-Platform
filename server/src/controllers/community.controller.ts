import type { Response, NextFunction } from "express";
import { communityService } from "../services/community.service";
import type { CommunityFilters } from "../services/community.service";
import type { AuthenticatedRequest } from "../middlewares/auth";
import {
  validateCreatePostPayload,
  validateModeratePostPayload,
} from "../validators/community.validator";

/**
 * CommunityController — handles community HTTP requests.
 *
 * Provides category listing, post listings, post creation, replies,
 * voting, bookmarks, author/public-profile lookups, and moderation.
 * All routes that mutate state require an authenticated user.
 */

function getUserId(req: AuthenticatedRequest): string {
  if (!req.user) {
    throw new Error("Unauthorized");
  }
  return req.user.id;
}

function sendValidationError(res: Response, errors: unknown[]): void {
  res.status(400).json({
    success: false,
    message: "Validation failed",
    errors,
  });
}

// ─── Categories ────────────────────────────────────────────
export async function getCategories(
  _req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const categories = await communityService.getCategories();
    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

// ─── Posts ─────────────────────────────────────────────────
export async function getPosts(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const type = String(req.query.type ?? "discussion");
    if (!["discussion", "question", "experience", "article"].includes(type)) {
      res.status(400).json({
        success: false,
        message: "Invalid post type",
      });
      return;
    }

    const filters: CommunityFilters = {
      type: type as CommunityFilters["type"],
      category: req.query.category ? String(req.query.category) : undefined,
      search: req.query.search ? String(req.query.search) : undefined,
      sort: req.query.sort
        ? (String(req.query.sort) as CommunityFilters["sort"])
        : undefined,
      tags: req.query.tags ? String(req.query.tags).split(",") : undefined,
    };

    const posts = await communityService.getPosts(filters, req.user?.id);
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

export async function getPostById(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const post = await communityService.getPostById(
      String(req.params.id),
      req.user?.id,
    );
    if (!post) {
      res.status(404).json({ success: false, message: "Post not found" });
      return;
    }
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

export async function getMyPosts(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const userId = getUserId(req);
    const posts = await communityService.getMyPosts(userId);
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(401).json({ success: false, message });
  }
}

export async function createPost(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const userId = getUserId(req);
    const errors = validateCreatePostPayload(req.body);
    if (errors.length > 0) {
      sendValidationError(res, errors);
      return;
    }

    const post = await communityService.createPost(userId, {
      type: req.body.type,
      title: req.body.title,
      body: req.body.body,
      categorySlug: req.body.categorySlug,
      tags: Array.isArray(req.body.tags) ? req.body.tags : [],
      status: req.body.status,
      company: req.body.company,
      role: req.body.role,
      difficulty: req.body.difficulty,
      rounds: req.body.rounds ? Number(req.body.rounds) : undefined,
      questionsAsked: Array.isArray(req.body.questionsAsked)
        ? req.body.questionsAsked
        : [],
      prepAdvice: req.body.prepAdvice,
    });

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(400).json({ success: false, message });
  }
}

// ─── Replies ───────────────────────────────────────────────
export async function addReply(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const userId = getUserId(req);
    const { content } = req.body;
    if (!content || typeof content !== "string" || content.trim() === "") {
      res.status(400).json({
        success: false,
        message: "Reply content is required",
      });
      return;
    }

    const reply = await communityService.addReply(
      userId,
      String(req.params.postId),
      {
        content: content.trim(),
        parentId: req.body.parentId,
      },
    );

    res.status(201).json({ success: true, data: reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(400).json({ success: false, message });
  }
}

// ─── Voting ────────────────────────────────────────────────
export async function toggleVote(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const userId = getUserId(req);
    const { postId, replyId } = req.body;

    if ((!postId && !replyId) || (postId && replyId)) {
      res.status(400).json({
        success: false,
        message: "Provide exactly one of postId or replyId",
      });
      return;
    }

    const result = await communityService.toggleVote(userId, {
      postId: postId ? String(postId) : undefined,
      replyId: replyId ? String(replyId) : undefined,
    });
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(400).json({ success: false, message });
  }
}

// ─── Bookmarks ─────────────────────────────────────────────
export async function toggleBookmark(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const userId = getUserId(req);
    const { postId } = req.body;

    if (!postId) {
      res.status(400).json({
        success: false,
        message: "postId is required",
      });
      return;
    }

    const result = await communityService.toggleBookmark(
      userId,
      String(postId),
    );
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(400).json({ success: false, message });
  }
}

// ─── Authors / Public profiles ─────────────────────────────
export async function getAuthorById(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const author = await communityService.getAuthorById(String(req.params.id));
    if (!author) {
      res.status(404).json({ success: false, message: "User not found" });
      return;
    }
    res.status(200).json({ success: true, data: author });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

export async function getPostsByAuthor(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const posts = await communityService.getPostsByAuthor(
      String(req.params.id),
      req.user?.id,
    );
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

// ─── Moderation ────────────────────────────────────────────
export async function getPendingPosts(
  _req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const posts = await communityService.getPendingPosts();
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(500).json({ success: false, message });
  }
}

export async function moderatePost(
  req: AuthenticatedRequest,
  res: Response,
  _next: NextFunction,
): Promise<void> {
  try {
    const errors = validateModeratePostPayload(req.body);
    if (errors.length > 0) {
      sendValidationError(res, errors);
      return;
    }

    const post = await communityService.moderatePost(
      String(req.params.postId),
      req.body.action,
      req.body.rejectionReason,
    );

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed";
    res.status(400).json({ success: false, message });
  }
}
