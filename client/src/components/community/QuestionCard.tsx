import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Tag } from "lucide-react";
import type { CommunityPost } from "../../types/community";
import AuthorRow from "./AuthorRow";
import VoteButton from "./VoteButton";
import { timeAgo } from "../../utils/communityTime";

interface QuestionCardProps {
  post: CommunityPost;
}

function QuestionCard({ post }: QuestionCardProps) {
  return (
    <motion.article
      layout
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-caption font-medium uppercase tracking-wider text-info flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5" />
          Question
        </span>
        {post.category && (
          <span className="text-caption text-text-tertiary">
            {post.category.label}
          </span>
        )}
      </div>

      <Link
        to={`/community/questions/${post.id}`}
        className="text-heading-4 font-semibold text-text-primary leading-snug hover:text-accent-300 transition-colors"
      >
        {post.title}
      </Link>

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {post.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full bg-bg-tertiary text-caption text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-3">
        <AuthorRow author={post.author} timestamp={timeAgo(post.createdAt)} />
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between border-t border-border-subtle">
        <span className="flex items-center gap-1.5 text-body-sm text-text-secondary">
          <MessageCircle className="w-4 h-4" />
          {post.replyCount} answers
        </span>
        <VoteButton
          count={post.upvoteCount}
          active={post.hasVoted}
          postId={post.id}
        />
      </div>
    </motion.article>
  );
}

export default QuestionCard;
