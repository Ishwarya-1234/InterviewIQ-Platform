import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  MessageCircle,
  Clock,
  XCircle,
  CheckCircle2,
} from "lucide-react";
import { communityService } from "../../../services/community.service";
import type {
  CommunityPost,
  CommunityReply,
  PostStatus,
} from "../../../types/community";
import { STATUS_LABELS, STATUS_DESCRIPTIONS } from "../../../types/community";
import AuthorRow from "../../../components/community/AuthorRow";
import ReviewStatusBadge from "../../../components/community/ReviewStatusBadge";
import ReplyItem from "../../../components/community/ReplyItem";
import Button from "../../../components/ui/Button";
import { timeAgo } from "../../../utils/communityTime";

const statusIcons: Record<PostStatus, typeof Clock> = {
  draft: Clock,
  awaiting: Clock,
  approved: CheckCircle2,
  rejected: XCircle,
};

function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [replyError, setReplyError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    communityService.getPostById(id ?? "").then((p) => {
      if (active) {
        setPost(p);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, [id]);

  const handleReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !post) return;
    setSubmitting(true);
    setReplyError(null);
    try {
      const reply = await communityService.addReply(post.id, replyText.trim());
      setPost((currentPost) =>
        currentPost
          ? {
              ...currentPost,
              replyCount: currentPost.replyCount + 1,
              replies: [...(currentPost.replies ?? []), reply],
            }
          : currentPost,
      );
      setReplyText("");
    } catch (error) {
      setReplyError(error instanceof Error ? error.message : "Failed to post comment");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-body-sm text-text-secondary">
        Loading article...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-16 text-center">
        <p className="text-heading-4 font-semibold text-text-primary">
          Article not found
        </p>
        <Link
          to="/community/articles"
          className="inline-flex items-center gap-2 mt-4 text-body-sm text-accent-400 hover:text-accent-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to articles
        </Link>
      </div>
    );
  }

  const replies: CommunityReply[] = post.replies ?? [];
  const isModerated = post.status !== undefined && post.status !== "approved";
  const statusInfo = post.status ? STATUS_DESCRIPTIONS[post.status] : undefined;
  const StatusIcon = post.status ? statusIcons[post.status] : null;

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <Link
        to="/community/articles"
        className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to articles
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 sm:p-8"
      >
        {/* Moderation status banner (for non-public views) */}
        {isModerated && post.status && (
          <div
            className={`mb-6 rounded-xl border p-4 flex items-start gap-3 ${
              post.status === "rejected"
                ? "border-error/25 bg-error/10"
                : "border-warning/25 bg-warning/10"
            }`}
          >
            {StatusIcon && (
              <StatusIcon className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-body-sm font-semibold text-text-primary">
                {STATUS_LABELS[post.status]}
              </p>
              <p className="text-body-sm text-text-secondary mt-0.5">
                {post.status === "rejected" && post.rejectionReason
                  ? `Reason: ${post.rejectionReason}`
                  : statusInfo || STATUS_DESCRIPTIONS[post.status]}
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 mb-4">
          {post.status && <ReviewStatusBadge status={post.status} size="sm" />}
          {post.category && (
            <span className="text-caption text-accent-400">
              {post.category.label}
            </span>
          )}
          <span className="text-caption text-text-tertiary">·</span>
          <span className="text-caption text-text-tertiary">
            {timeAgo(post.createdAt)}
          </span>
        </div>

        <h1 className="text-heading-3 sm:text-heading-2 font-bold text-text-primary leading-snug">
          {post.title}
        </h1>

        <div className="mt-5">
          <AuthorRow author={post.author} />
        </div>

        <p className="mt-6 text-body text-text-secondary leading-relaxed whitespace-pre-line">
          {post.body}
        </p>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-6">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-bg-tertiary text-caption text-text-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-border-subtle flex items-center gap-4 text-body-sm text-text-secondary">
          <span className="flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            {post.viewCount}
          </span>
          <span className="flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4" />
            {post.replyCount} comments
          </span>
        </div>
      </motion.article>

      <div className="flex flex-col gap-4">
        <h2 className="text-heading-4 font-semibold text-text-primary">
          {replies.length} {replies.length === 1 ? "Comment" : "Comments"}
        </h2>
        {replies.length === 0 ? (
          <p className="text-body-sm text-text-secondary">
            No comments yet. Start the discussion.
          </p>
        ) : (
          replies.map((reply) => <ReplyItem key={reply.id} reply={reply} />)
        )}
      </div>

      <form
        onSubmit={handleReply}
        className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-5"
      >
        <textarea
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          placeholder="Leave a comment..."
          aria-label="Write a comment"
          rows={3}
          className="w-full p-3.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 resize-y"
        />
        <div className="mt-3 flex justify-end">
          <Button
            type="submit"
            size="md"
            loading={submitting}
            disabled={!replyText.trim()}
          >
            Post Comment
          </Button>
        </div>
        {replyError && (
          <p className="mt-3 text-body-sm text-error" role="alert">
            {replyError}
          </p>
        )}
      </form>
    </div>
  );
}

export default ArticleDetail;
