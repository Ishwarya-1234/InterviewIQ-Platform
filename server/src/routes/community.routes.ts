import { Router } from "express";
import {
  getCategories,
  getPosts,
  getPostById,
  getMyPosts,
  createPost,
  addReply,
  toggleVote,
  toggleBookmark,
  getAuthorById,
  getPostsByAuthor,
  getPendingPosts,
  moderatePost,
} from "../controllers/community.controller";
import { authenticate, requireRole } from "../middlewares/auth";

const router = Router();

/**
 * Community routes mounted at `/api/v1/community`.
 *
 * Public reads:
 *  - GET  /categories
 *  - GET  /posts?type=&category=&search=&sort=
 *  - GET  /posts/:id
 *  - GET  /users/:id
 *  - GET  /users/:id/posts
 *
 * Authenticated writes:
 *  - GET    /my/posts
 *  - POST   /posts
 *  - POST   /posts/:postId/replies
 *  - POST   /votes
 *  - POST   /bookmarks
 *
 * Moderator-only:
 *  - GET  /moderation/pending
 *  - POST /moderation/:postId
 */

// ─── Public reads ──────────────────────────────────────────
router.get("/categories", getCategories);
router.get("/posts/:id", getPostById);
router.get("/posts", getPosts);
router.get("/users/:id/posts", getPostsByAuthor);
router.get("/users/:id", getAuthorById);

// ─── Authenticated reads ───────────────────────────────────
router.get("/my/posts", authenticate, getMyPosts);

// ─── Authenticated writes ──────────────────────────────────
router.post("/posts", authenticate, createPost);
router.post("/posts/:postId/replies", authenticate, addReply);
router.post("/votes", authenticate, toggleVote);
router.post("/bookmarks", authenticate, toggleBookmark);

// ─── Moderation (MODERATOR or ADMIN) ───────────────────────
router.get(
  "/moderation/pending",
  authenticate,
  requireRole("MODERATOR", "ADMIN"),
  getPendingPosts,
);
router.post(
  "/moderation/:postId",
  authenticate,
  requireRole("MODERATOR", "ADMIN"),
  moderatePost,
);

export default router;
