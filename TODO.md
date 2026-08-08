# Phase 2 — Database-Backed Community

## Implementation Checklist

### Phase A — Auth/JWT Alignment (HIGH PRIORITY)

- [x] `auth.ts` middleware — add `role` to JWT payload + `req.user`; add `requireRole(...)` factory
- [x] `auth.service.ts` — add `role` to SafeUser; JWT signing (access+refresh); `validateToken`, `refresh`, `logout`
- [x] `auth.controller.ts` — update login/register to return `{user, token, refreshToken}`; add validate/refresh/logout handlers
- [x] `auth.routes.ts` — add `/validate`, `/refresh`, `/logout` routes
- [x] Client `authService.ts` — update login to store token + expect new shape
- [x] Client `types/auth.ts` — add `role` + `avatar` to AuthUser
- [x] Verify server build after auth changes

### Phase B — Schema DRAFT + Seed

- [x] Add `DRAFT` to `PostStatus` enum (additive migration, non-destructive)
- [x] Create `prisma/seed.ts` — upsert 10 categories
- [x] Apply migration `20260808143330_add_draft_status` + run seed (10 categories upserted)

### Phase C — Backend Community Module

- [x] `community.mapper.ts` — DB row ↔ client DTO conversion
- [x] `community.service.ts` — getPosts, getPostById, getMyPosts, createPost, addReply, getCategories, getAuthorById, getPostsByAuthor, vote (toggle), bookmark, moderation
- [x] `community.validator.ts` — create post/reply/moderation rules
- [x] `community.controller.ts` — HTTP handlers
- [x] `community.routes.ts` — wire routes with authenticate + requireRole(MODERATOR)
- [x] `app.ts` — mount at `/api/v1/community`
- [x] Verify server build (tsc passed, zero errors)

### Phase D — Client API Integration

- [x] `community.service.ts` — replace mock with real API calls (same signatures)
- [x] `types/community.ts` — add `hasVoted`, `isAuthor` optional fields
- [x] Wire pages: loading/empty/error states
- [x] Verify client build (tsc -b && vite build passed, zero errors)

### Phase E — Verification

- [x] Server build clean (tsc passed, zero errors)
- [x] Client build clean (tsc -b && vite build passed, zero errors)
- [x] End-to-end verification
