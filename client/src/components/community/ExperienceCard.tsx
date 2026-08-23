import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building2, Layers, ArrowRight } from "lucide-react";
import type { CommunityPost, Difficulty } from "../../types/community";
import AuthorRow from "./AuthorRow";
import VoteButton from "./VoteButton";
import { timeAgo } from "../../utils/communityTime";

const difficultyStyles: Record<Difficulty, string> = {
  easy: "bg-success/10 text-success border-success/25",
  medium: "bg-warning/10 text-warning border-warning/25",
  hard: "bg-error/10 text-error border-error/25",
};

interface ExperienceCardProps {
  post: CommunityPost;
}

function ExperienceCard({ post }: ExperienceCardProps) {
  const difficulty = post.difficulty ?? "medium";

  return (
    <motion.article
      layout
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="text-caption font-medium uppercase tracking-wider text-text-tertiary">
          Interview Experience
        </span>
        {post.difficulty && (
          <span
            className={`px-2.5 py-0.5 rounded-full border text-caption font-medium ${difficultyStyles[difficulty]}`}
          >
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </span>
        )}
      </div>

      <div className="flex items-center gap-3 mb-4">
        <span className="w-10 h-10 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
          <Building2 className="w-5 h-5" />
        </span>
        <div className="min-w-0">
          <p className="text-body font-semibold text-text-primary truncate">
            {post.company || "Unknown Company"}
          </p>
          <p className="text-body-sm text-text-secondary truncate">
            {post.role || "Role"}
          </p>
        </div>
        {post.rounds && (
          <span className="ml-auto inline-flex items-center gap-1.5 text-body-sm text-text-secondary flex-shrink-0">
            <Layers className="w-4 h-4" />
            {post.rounds} rounds
          </span>
        )}
      </div>

      <Link
        to={`/community/interview-experiences/${post.id}`}
        className="text-heading-4 font-semibold text-text-primary leading-snug hover:text-accent-300 transition-colors"
      >
        {post.title}
      </Link>

      <p className="mt-3 text-body-sm text-text-secondary leading-relaxed line-clamp-3">
        {post.body}
      </p>

      <div className="mt-4">
        <AuthorRow author={post.author} timestamp={timeAgo(post.createdAt)} />
      </div>

      <div className="mt-auto pt-5 flex items-center justify-between border-t border-border-subtle">
        <VoteButton
          count={post.upvoteCount}
          active={post.hasVoted}
          postId={post.id}
        />
        <Link
          to={`/community/interview-experiences/${post.id}`}
          className="inline-flex items-center gap-1.5 text-body-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors"
        >
          Read Experience <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.article>
  );
}

export default ExperienceCard;
