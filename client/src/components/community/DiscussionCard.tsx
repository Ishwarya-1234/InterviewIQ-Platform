import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageCircle, Eye } from "lucide-react";
import type { CommunityPost } from "../../types/community";
import AuthorRow from "./AuthorRow";
import VoteButton from "./VoteButton";
import { timeAgo } from "../../utils/communityTime";

interface DiscussionCardProps {
  post: CommunityPost;
}

function DiscussionCard({ post }: DiscussionCardProps) {
  return (
    <motion.article
      layout
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-caption font-medium uppercase tracking-wider text-text-tertiary">
          Discussion
        </span>
        {post.category && (
          <span className="text-caption text-accent-400">
            {post.category.label}
          </span>
        )}
      </div>

      <Link
        to={`/community/discussions/${post.id}`}
        className="text-heading-4 font-semibold text-text-primary leading-snug hover:text-accent-300 transition-colors"
      >
        {post.title}
      </Link>

      <div className="mt-3">
        <AuthorRow author={post.author} timestamp={timeAgo(post.createdAt)} />
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between border-t border-border-subtle">
        <div className="flex items-center gap-4 text-body-sm text-text-secondary">
          <span className="flex items-center gap-1.5">
            <MessageCircle className="w-4 h-4" />
            {post.replyCount}
          </span>
          <span className="flex items-center gap-1.5">
            <Eye className="w-4 h-4" />
            {post.viewCount}
          </span>
        </div>
        <VoteButton
          count={post.upvoteCount}
          active={post.hasVoted}
          postId={post.id}
        />
      </div>
    </motion.article>
  );
}

export default DiscussionCard;
