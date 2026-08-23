import { useEffect, useState } from "react";
import { ThumbsUp } from "lucide-react";
import { communityService } from "../../services/community.service";

interface VoteButtonProps {
  count: number;
  active?: boolean;
  onVote?: () => void;
  postId?: string;
  replyId?: string;
  size?: "sm" | "md";
}

function VoteButton({
  count,
  active = false,
  onVote,
  postId,
  replyId,
  size = "md",
}: VoteButtonProps) {
  const [currentCount, setCurrentCount] = useState(count);
  const [hasVoted, setHasVoted] = useState(active);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setCurrentCount(count);
    setHasVoted(active);
  }, [count, active]);

  const handleVote = async () => {
    if (isSubmitting) return;

    if (!postId && !replyId) {
      onVote?.();
      return;
    }

    setIsSubmitting(true);
    setError(null);
    try {
      const result = await communityService.toggleVote({ postId, replyId });
      setCurrentCount(result.upvoteCount);
      setHasVoted(result.hasVoted);
    } catch (voteError) {
      setError(
        voteError instanceof Error ? voteError.message : "Failed to update vote",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleVote}
        disabled={isSubmitting}
        aria-pressed={hasVoted}
        aria-label={hasVoted ? "Remove upvote" : "Upvote"}
        className={`inline-flex items-center gap-1.5 rounded-lg border transition-all duration-200 cursor-pointer disabled:cursor-wait disabled:opacity-60 ${
          size === "sm" ? "px-2.5 py-1 text-caption" : "px-3 py-1.5 text-body-sm"
        } ${
          hasVoted
            ? "bg-accent-500/15 text-accent-300 border-accent-500/40"
            : "border-border-default bg-hover-bg text-text-secondary hover:text-accent-300 hover:border-accent-500/40"
        }`}
      >
        <ThumbsUp className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} />
        <span className="font-medium">{currentCount}</span>
      </button>
      {error && <span className="sr-only" role="status">{error}</span>}
    </>
  );
}

export default VoteButton;
