import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Plus, X } from "lucide-react";
import { communityService } from "../../../services/community.service";
import type { Difficulty } from "../../../types/community";
import Button from "../../../components/ui/Button";
import { useToast } from "../../../hooks/useToast";

const difficultyOptions: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Medium" },
  { value: "hard", label: "Hard" },
];

function ShareExperience() {
  const navigate = useNavigate();
  const { showSuccess } = useToast();

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [rounds, setRounds] = useState(1);
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [prepAdvice, setPrepAdvice] = useState("");
  const [questions, setQuestions] = useState<string[]>([""]);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateQuestion = (index: number, value: string) => {
    setQuestions((prev) => prev.map((q, i) => (i === index ? value : q)));
  };

  const addQuestion = () => {
    setQuestions((prev) => [...prev, ""]);
  };

  const removeQuestion = (index: number) => {
    setQuestions((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!company.trim()) next.company = "Company is required.";
    if (!role.trim()) next.role = "Role is required.";
    if (title.trim().length < 10) {
      next.title = "Title must be at least 10 characters.";
    }
    if (body.trim().length < 30) {
      next.body = "Experience details must be at least 30 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    const trimmedQuestions = questions.map((q) => q.trim()).filter(Boolean);
    await communityService.createPost({
      type: "experience",
      title: title.trim(),
      body: body.trim(),
      category: communityService.getCategoryBySlug("experiences"),
      tags: [company.trim(), role.trim()],
      company: company.trim(),
      role: role.trim(),
      rounds,
      difficulty,
      questionsAsked: trimmedQuestions,
      prepAdvice: prepAdvice.trim() || undefined,
    });
    setSubmitting(false);
    showSuccess("Experience shared!");
    navigate("/community/interview-experiences");
  };

  return (
    <div className="max-w-3xl">
      <Link
        to="/community/interview-experiences"
        className="inline-flex items-center gap-2 text-body-sm text-text-secondary hover:text-accent-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to experiences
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
            Share an Interview Experience
          </h1>
          <p className="mt-1 text-body-sm text-text-secondary">
            Help others by sharing a detailed breakdown of your interview.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="exp-company"
              className="text-body-sm font-medium text-text-primary"
            >
              Company
            </label>
            <input
              id="exp-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Microsoft"
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
            />
            {errors.company && (
              <p className="text-caption text-error">{errors.company}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="exp-role"
              className="text-body-sm font-medium text-text-primary"
            >
              Role
            </label>
            <input
              id="exp-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Software Engineer Intern"
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
            />
            {errors.role && (
              <p className="text-caption text-error">{errors.role}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label
              htmlFor="exp-rounds"
              className="text-body-sm font-medium text-text-primary"
            >
              Number of Rounds
            </label>
            <input
              id="exp-rounds"
              type="number"
              min={1}
              max={20}
              value={rounds}
              onChange={(e) => setRounds(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="exp-difficulty"
              className="text-body-sm font-medium text-text-primary"
            >
              Difficulty
            </label>
            <select
              id="exp-difficulty"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-accent-500/50 cursor-pointer"
            >
              {difficultyOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="exp-title"
            className="text-body-sm font-medium text-text-primary"
          >
            Title
          </label>
          <input
            id="exp-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Microsoft SWE Intern — Full Loop Breakdown"
            className="w-full px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
          />
          {errors.title && (
            <p className="text-caption text-error">{errors.title}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="exp-body"
            className="text-body-sm font-medium text-text-primary"
          >
            Experience Details
          </label>
          <textarea
            id="exp-body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Walk through each round, what was asked, and how it went..."
            rows={6}
            className="w-full px-4 py-3 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 resize-y"
          />
          {errors.body && (
            <p className="text-caption text-error">{errors.body}</p>
          )}
        </div>

        {/* Questions asked */}
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-text-primary">
            Questions Asked
          </span>
          <div className="flex flex-col gap-2">
            {questions.map((q, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={q}
                  onChange={(e) => updateQuestion(i, e.target.value)}
                  placeholder={`Question ${i + 1}`}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50"
                />
                {questions.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeQuestion(i)}
                    className="p-2 rounded-lg text-text-tertiary hover:text-error transition-colors cursor-pointer"
                    aria-label="Remove question"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addQuestion}
            className="inline-flex items-center gap-1.5 self-start text-body-sm font-medium text-accent-400 hover:text-accent-300 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add question
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="exp-advice"
            className="text-body-sm font-medium text-text-primary"
          >
            Preparation Advice{" "}
            <span className="text-text-tertiary">(optional)</span>
          </label>
          <textarea
            id="exp-advice"
            value={prepAdvice}
            onChange={(e) => setPrepAdvice(e.target.value)}
            placeholder="What should others focus on to prepare?"
            rows={3}
            className="w-full px-4 py-3 rounded-lg border border-border-default bg-bg-primary/40 text-body-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-500/50 resize-y"
          />
        </div>

        <div className="flex justify-end">
          <Button type="submit" loading={submitting}>
            Share Experience
          </Button>
        </div>
      </motion.form>
    </div>
  );
}

export default ShareExperience;
