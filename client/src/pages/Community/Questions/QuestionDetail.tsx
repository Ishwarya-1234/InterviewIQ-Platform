import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Tag } from "lucide-react";
import { communityService } from "../../../services/community.service";
import type { CommunityPost, CommunityReply } from "../../../types/community";
import AuthorRow from "../../../components/community/AuthorRow";
import VoteButton from "../../../components/community/VoteButton";
import ReplyItem from "../../../components/community/ReplyItem";
import Button from "../../../components/ui/Button";
import { timeAgo } from "../../../utils/communityTime";

function QuestionDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [answerText, setAnswerText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [answerError, setAnswerError] = useState<string | null>(null);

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

  const handleAnswer = async (e: FormEvent) => {
    e.preventDefault();
    if (!answerText.trim() || !post) return;
    setSubmitting(true);
    setAnswerError(null);
    try {
      const reply = await communityService.addReply(post.id, answerText.trim());
      setPost((currentPost) =>
        currentPost
          ? {
              ...currentPost,
              replyCount: currentPost.replyCount + 1,
              replies: [...(currentPost.replies ?? []), reply],
            }
          : currentPost,
      );
      setAnswerText("");
    } catch (error) {
      setAnswerError(error instanceof Error ? error.message : "Failed to post answer");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-16 text-center text-body-sm text-text-secondary">
        Loading question...
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-16 text-center">
        <p className="text-heading-4 font-semibold text-text-primary">
          Question not found
        </p>
        <Link
          to="/community/questions"
          className="inline-flex items-center gap-2 mt-4 text-body-sm text-accent-400 hover:text-accent-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to questions
        </Link>
      </div>
    );
  }

  const replies: CommunityReply[] = post.replies ?? [];

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <Link
        to="/community/questions"
        className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to questions
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 sm:p-8"
      >
        <div className="flex items-center gap-2 mb-4 text-caption text-text-tertiary">
          {post.category && <span>{post.category.label}</span>}
          {post.category && <span>·</span>}
          <span>{timeAgo(post.createdAt)}</span>
        </div>

        <h1 className="text-heading-3 sm:text-heading-2 font-bold text-text-primary leading-snug">
          {post.title}
        </h1>

        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg-tertiary text-caption text-text-secondary"
              >
                <Tag className="w-3 h-3" />
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5">
          <AuthorRow author={post.author} />
        </div>

        <p className="mt-6 text-body text-text-secondary leading-relaxed">
          {post.body}
        </p>

        <div className="mt-6 pt-5 border-t border-border-subtle flex items-center gap-3">
          <VoteButton
            count={post.upvoteCount}
            active={post.hasVoted}
            postId={post.id}
          />
          <span className="text-body-sm text-text-secondary">
            {post.replyCount} answers
          </span>
        </div>
      </motion.article>

      <div className="flex flex-col gap-4">
        <h2 className="text-heading-4 font-semibold text-text-primary">
          {replies.length} {replies.length === 1 ? "Answer" : "Answers"}
        </h2>
        {replies.length === 0 ? (
          <p className="text-body-sm text-text-secondary">
            No answers yet. Share what you know.
          </p>
        ) : (
          replies.map((reply) => <ReplyItem key={reply.id} reply={reply} />)
        )}
      </div>

      <form
        onSubmit={handleAnswer}
        className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-5"
      >
        <textarea
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
          placeholder="Write an answer..."
          aria-label="Write an answer"
          rows={3}
          className="w-full p-3.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 resize-y"
        />
        <div className="mt-3 flex justify-end">
          <Button
            type="submit"
            size="md"
            loading={submitting}
            disabled={!answerText.trim()}
          >
            Post Answer
          </Button>
        </div>
        {answerError && (
          <p className="mt-3 text-body-sm text-error" role="alert">
            {answerError}
          </p>
        )}
      </form>
    </div>
  );
}

export default QuestionDetail;
