import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Building2,
  Layers,
  ListChecks,
  Lightbulb,
} from "lucide-react";
import { communityService } from "../../../services/community.service";
import type {
  CommunityPost,
  CommunityReply,
  Difficulty,
} from "../../../types/community";
import AuthorRow from "../../../components/community/AuthorRow";
import VoteButton from "../../../components/community/VoteButton";
import ReplyItem from "../../../components/community/ReplyItem";
import Button from "../../../components/ui/Button";
import { timeAgo } from "../../../utils/communityTime";

const difficultyStyles: Record<Difficulty, string> = {
  easy: "bg-success/10 text-success border-success/25",
  medium: "bg-warning/10 text-warning border-warning/25",
  hard: "bg-error/10 text-error border-error/25",
};

function ExperienceDetail() {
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
      setReplyError(error instanceof Error ? error.message : "Failed to post reply");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-body-sm text-text-secondary">
        Loading experience...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-16 text-center">
        <p className="text-heading-4 font-semibold text-text-primary">
          Experience not found
        </p>
        <Link
          to="/community/interview-experiences"
          className="inline-flex items-center gap-2 mt-4 text-body-sm text-accent-400 hover:text-accent-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to experiences
        </Link>
      </div>
    );
  }

  const replies: CommunityReply[] = post.replies ?? [];
  const difficulty = post.difficulty ?? "medium";

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <Link
        to="/community/interview-experiences"
        className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to experiences
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 sm:p-8"
      >
        {/* Company header */}
        <div className="flex items-center gap-4 mb-6">
          <span className="w-12 h-12 rounded-xl bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6" />
          </span>
          <div className="min-w-0">
            <p className="text-heading-4 font-semibold text-text-primary truncate">
              {post.company || "Unknown Company"}
            </p>
            <p className="text-body-sm text-text-secondary">
              {post.role || "Role"}
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2 flex-shrink-0">
            {post.rounds && (
              <span className="inline-flex items-center gap-1.5 text-body-sm text-text-secondary">
                <Layers className="w-4 h-4" />
                {post.rounds} rounds
              </span>
            )}
            {post.difficulty && (
              <span
                className={`px-2.5 py-1 rounded-full border text-caption font-medium ${difficultyStyles[difficulty]}`}
              >
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </span>
            )}
          </div>
        </div>

        <h1 className="text-heading-3 sm:text-heading-2 font-bold text-text-primary leading-snug">
          {post.title}
        </h1>

        <div className="mt-5">
          <AuthorRow author={post.author} timestamp={timeAgo(post.createdAt)} />
        </div>

        <p className="mt-6 text-body text-text-secondary leading-relaxed">
          {post.body}
        </p>

        {post.questionsAsked && post.questionsAsked.length > 0 && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <ListChecks className="w-4 h-4 text-accent-400" />
              <h3 className="text-body font-semibold text-text-primary">
                Questions Asked
              </h3>
            </div>
            <ul className="flex flex-col gap-2">
              {post.questionsAsked.map((q, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-body-sm text-text-secondary"
                >
                  <span className="w-5 h-5 rounded-full bg-accent-500/10 text-accent-400 flex items-center justify-center text-caption font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  {q}
                </li>
              ))}
            </ul>
          </div>
        )}

        {post.prepAdvice && (
          <div className="mt-6 rounded-xl border border-accent-500/25 bg-accent-500/10 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="w-4 h-4 text-warning" />
              <h3 className="text-body font-semibold text-text-primary">
                Preparation Advice
              </h3>
            </div>
            <p className="text-body-sm text-text-secondary leading-relaxed">
              {post.prepAdvice}
            </p>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-border-subtle flex items-center gap-3">
          <VoteButton
            count={post.upvoteCount}
            active={post.hasVoted}
            postId={post.id}
          />
          <span className="text-body-sm text-text-secondary">
            {post.replyCount} replies
          </span>
        </div>
      </motion.article>

      <div className="flex flex-col gap-4">
        <h2 className="text-heading-4 font-semibold text-text-primary">
          {replies.length} {replies.length === 1 ? "Reply" : "Replies"}
        </h2>
        {replies.length === 0 ? (
          <p className="text-body-sm text-text-secondary">
            No replies yet. Ask a question about this experience.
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
          placeholder="Ask a question or leave a comment..."
          aria-label="Write a reply"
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
            Post Reply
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

export default ExperienceDetail;
