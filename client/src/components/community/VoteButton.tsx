import { ThumbsUp } from "lucide-react";

interface VoteButtonProps {
  count: number;
  active?: boolean;
  onVote?: () => void;
  size?: "sm" | "md";
}

function VoteButton({
  count,
  active = false,
  onVote,
  size = "md",
}: VoteButtonProps) {
  return (
    <button
      type="button"
      onClick={onVote}
      aria-pressed={active}
      aria-label={active ? "Remove upvote" : "Upvote this post"}
      className={`inline-flex items-center gap-1.5 rounded-lg border transition-all duration-200 cursor-pointer ${
        size === "sm" ? "px-2.5 py-1 text-caption" : "px-3 py-1.5 text-body-sm"
      } ${
        active
          ? "bg-accent-500/15 text-accent-300 border-accent-500/40"
          : "border-border-default bg-hover-bg text-text-secondary hover:text-accent-300 hover:border-accent-500/40"
      }`}
    >
      <ThumbsUp className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
      <span className="font-medium">{count}</span>
    </button>
  );
}

export default VoteButton;
