import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FileText, Eye, MessageCircle } from "lucide-react";
import type { CommunityPost } from "../../types/community";
import AuthorRow from "./AuthorRow";
import ReviewStatusBadge from "./ReviewStatusBadge";
import { timeAgo } from "../../utils/communityTime";

interface ArticleCardProps {
  post: CommunityPost;
  showStatus?: boolean;
}

function ArticleCard({ post, showStatus = false }: ArticleCardProps) {
  return (
    <motion.article
      layout
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 text-caption font-medium uppercase tracking-wider text-text-tertiary">
          <FileText className="w-3.5 h-3.5" />
          Article
        </span>
        {showStatus && post.status && (
          <ReviewStatusBadge status={post.status} size="sm" />
        )}
      </div>

      <Link
        to={
          showStatus && post.status !== "approved"
            ? `/community/articles/my`
            : `/community/articles/${post.id}`
        }
        className="text-heading-4 font-semibold text-text-primary leading-snug hover:text-accent-300 transition-colors"
      >
        {post.title}
      </Link>

      <p className="mt-3 text-body-sm text-text-secondary leading-relaxed line-clamp-3">
        {post.body}
      </p>

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-bg-tertiary text-caption text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4">
        <AuthorRow author={post.author} timestamp={timeAgo(post.createdAt)} />
      </div>

      <div className="mt-auto pt-5 flex items-center gap-4 text-body-sm text-text-secondary border-t border-border-subtle">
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
  );
}

export default ArticleCard;
