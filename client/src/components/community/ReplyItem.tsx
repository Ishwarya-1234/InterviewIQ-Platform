import type { CommunityReply } from "../../types/community";
import AuthorRow from "./AuthorRow";
import VoteButton from "./VoteButton";

interface ReplyItemProps {
  reply: CommunityReply;
}

function ReplyItem({ reply }: ReplyItemProps) {
  const timeAgo = new Date(reply.createdAt).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });

  return (
    <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <AuthorRow author={reply.author} timestamp={timeAgo} />
        <VoteButton
          count={reply.upvoteCount}
          active={reply.hasVoted}
          replyId={reply.id}
          size="sm"
        />
      </div>
      <p className="text-body-sm text-text-secondary leading-relaxed">
        {reply.body}
      </p>
    </div>
  );
}

export default ReplyItem;
