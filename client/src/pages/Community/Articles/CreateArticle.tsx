import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Save, Send } from "lucide-react";
import { communityService } from "../../../services/community.service";
import { COMMUNITY_CATEGORIES } from "../../../services/community.service";
import type { CategorySlug } from "../../../types/community";
import Button from "../../../components/ui/Button";
import { useToast } from "../../../hooks/useToast";

type ArticleAction = "draft" | "submit";

function CreateArticle() {
  const navigate = useNavigate();
  const { showSuccess } = useToast();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<CategorySlug>("general");
  const [tagsInput, setTagsInput] = useState("");
  const [body, setBody] = useState("");
  const [action, setAction] = useState<ArticleAction>("submit");
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const next: Record<string, string> = {};
    if (title.trim().length < 10) {
      next.title = "Title must be at least 10 characters.";
    }
    if (body.trim().length < 50) {
      next.body = "Article body must be at least 50 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const persist = async (nextAction: ArticleAction) => {
    if (!validate()) return;
    setSubmitting(true);
    const cat = communityService.getCategoryBySlug(category);
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 6);
    await communityService.createPost(
      {
        type: "article",
        title: title.trim(),
        body: body.trim(),
        category: cat,
        tags,
      },
      nextAction === "draft" ? "draft" : "awaiting",
    );
    setSubmitting(false);
    if (nextAction === "draft") {
      showSuccess("Article saved as draft!");
    } else {
      showSuccess("Article submitted for review!");
    }
    navigate("/community/articles/my");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void persist(action);
  };

  const handleDraftClick = () => {
    setAction("draft");
    void persist("draft");
  };

  return (
    <div className="max-w-3xl">
      <Link
        to="/community/articles"
        className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to articles
      </Link>

      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        onSubmit={handleSubmit}
        className="mt-6 rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 sm:p-8 flex flex-col gap-5"
      >
        <div>
          <h1 className="text-heading-3 font-bold text-text-primary">
            Write an Article
          </h1>
          <p className="mt-1 text-body-sm text-text-secondary">
            Articles are reviewed by moderators before becoming public. You can
            save as a draft or submit for review.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="article-title"
            className="text-body-sm font-medium text-text-primary"
          >
            Title
          </label>
          <input
            id="article-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. How I Aced My System Design Interview"
            className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
          />
          {errors.title && (
            <p className="text-caption text-error">{errors.title}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="article-category"
              className="text-body-sm font-medium text-text-primary"
            >
              Category
            </label>
            <select
              id="article-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategorySlug)}
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-500/50 cursor-pointer"
            >
              {COMMUNITY_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="article-tags"
              className="text-body-sm font-medium text-text-primary"
            >
              Tags <span className="text-text-tertiary">(comma separated)</span>
            </label>
            <input
              id="article-tags"
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="system-design, guide"
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="article-body"
            className="text-body-sm font-medium text-text-primary"
          >
            Content
          </label>
          <textarea
            id="article-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write your article content here..."
            rows={12}
            className="w-full px-4 py-3 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 resize-y"
          />
          {errors.body && (
            <p className="text-caption text-error">{errors.body}</p>
          )}
        </div>

        <div className="flex flex-wrap justify-end gap-3 pt-2 border-t border-border-subtle">
          <Button
            type="button"
            variant="secondary"
            icon={<Save className="w-4 h-4" />}
            iconPosition="left"
            loading={submitting}
            onClick={handleDraftClick}
          >
            Save as Draft
          </Button>
          <Button
            type="submit"
            icon={<Send className="w-4 h-4" />}
            iconPosition="left"
            loading={submitting}
          >
            Submit for Review
          </Button>
        </div>
      </motion.form>
    </div>
  );
}

export default CreateArticle;
