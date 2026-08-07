import { motion } from "framer-motion";
import {
  MessagesSquare,
  FileText,
  Mic,
  Users,
  MessageCircle,
  ThumbsUp,
  ArrowRight,
  Flame,
  Building2,
  Clock,
  ShieldCheck,
  User,
} from "lucide-react";
import Button from "../ui/Button";

const stats = [
  {
    icon: <MessagesSquare className="w-5 h-5" />,
    value: "12K+",
    label: "Discussions",
  },
  { icon: <FileText className="w-5 h-5" />, value: "3.4K", label: "Articles" },
  {
    icon: <Mic className="w-5 h-5" />,
    value: "2.1K",
    label: "Interview Experiences",
  },
  {
    icon: <Users className="w-5 h-5" />,
    value: "50K+",
    label: "Active Members",
  },
];

const categories = [
  "DSA",
  "Resume Reviews",
  "Behavioral Interviews",
  "System Design",
  "Company Discussions",
  "Career Advice",
  "Interview Experiences",
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function CommunityPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-body-sm font-medium">
          <MessagesSquare className="w-4 h-4" />
          <span>Community</span>
        </div>
        <h2 className="mt-5 text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          Learn together, grow faster
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          Join an active community of students and professionals sharing
          interview experiences, resume reviews, and career advice every day.
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="rounded-xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-5 flex items-center gap-4 hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
          >
            <div className="w-11 h-11 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
              {stat.icon}
            </div>
            <div>
              <p className="text-heading-4 font-bold text-text-primary">
                {stat.value}
              </p>
              <p className="text-body-sm text-text-secondary">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Category pills */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="flex flex-wrap justify-center gap-3 mb-14"
      >
        {categories.map((category) => (
          <motion.span
            key={category}
            variants={itemVariants}
            className="px-4 py-2 rounded-full border border-border-default bg-bg-secondary/60 text-body-sm font-medium text-text-secondary hover:text-text-primary hover:border-accent-500/40 hover:bg-accent-500/10 transition-all duration-300 cursor-default"
          >
            {category}
          </motion.span>
        ))}
      </motion.div>

      {/* Cards grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
      >
        {/* Latest Discussion */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-caption font-medium uppercase tracking-wider text-text-tertiary">
              Latest Discussion
            </span>
            <MessageCircle className="w-4 h-4 text-accent-400" />
          </div>
          <h3 className="text-heading-4 font-semibold text-text-primary leading-snug">
            How should I structure my answers for behavioral interviews at
            product-based companies?
          </h3>
          <div className="mt-3 flex items-center gap-2 text-body-sm text-text-secondary">
            <span className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center">
              <User className="w-3 h-3 text-text-tertiary" />
            </span>
            <span className="font-medium text-text-primary">Anonymous</span>
            <span className="text-text-tertiary">·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> 2h ago
            </span>
          </div>
          <div className="mt-auto pt-5 flex items-center justify-between border-t border-border-subtle">
            <div className="flex items-center gap-4 text-body-sm text-text-secondary">
              <span className="flex items-center gap-1.5">
                <MessagesSquare className="w-4 h-4" /> 24
              </span>
              <span className="flex items-center gap-1.5">
                <ThumbsUp className="w-4 h-4" /> 18
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex items-center gap-1.5 text-body-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
              >
                <ThumbsUp className="w-4 h-4" /> Like
              </button>
              <button
                type="button"
                className="flex items-center gap-1.5 text-body-sm font-medium text-accent-400 hover:text-accent-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Reply
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trending Topic */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-warning/25 bg-gradient-to-br from-warning/10 to-transparent p-6 flex flex-col hover:border-warning/40 transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-caption font-medium uppercase tracking-wider text-warning flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> Trending Topic
            </span>
          </div>
          <h3 className="text-heading-4 font-semibold text-text-primary">
            Google OA 2027
          </h3>
          <p className="mt-3 text-body-sm text-text-secondary leading-relaxed">
            Students discussing the Google Online Assessment format, expected
            difficulty, and tips for the 2027 hiring cycle.
          </p>
          <div className="mt-auto pt-5 flex items-center gap-2 text-body-sm text-text-secondary">
            <span className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center">
              <Users className="w-3 h-3 text-text-tertiary" />
            </span>
            <span>128 students discussing now</span>
          </div>
        </motion.div>

        {/* Interview Experience */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-caption font-medium uppercase tracking-wider text-text-tertiary">
              Interview Experience
            </span>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-body font-semibold text-text-primary">
                Microsoft
              </p>
              <p className="text-body-sm text-text-secondary">
                Software Engineer Intern
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="px-2.5 py-1 rounded-full bg-bg-tertiary text-body-sm text-text-secondary">
              4 rounds
            </span>
            <span className="px-2.5 py-1 rounded-full bg-warning/10 text-warning border border-warning/20 text-body-sm">
              Medium
            </span>
          </div>
          <p className="text-body-sm text-text-secondary leading-relaxed">
            A detailed breakdown of the interview loop — from the online
            assessment to the final hiring manager round.
          </p>
          <div className="mt-auto pt-5">
            <button
              type="button"
              className="inline-flex items-center gap-2 text-body-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors"
            >
              Read Experience <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Article Preview */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-sm p-6 flex flex-col hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-caption font-medium uppercase tracking-wider text-text-tertiary">
              Featured Article
            </span>
            <span className="flex items-center gap-1.5 text-body-sm text-warning bg-warning/10 border border-warning/20 rounded-full px-2.5 py-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Awaiting Review
            </span>
          </div>
          <h3 className="text-heading-4 font-semibold text-text-primary leading-snug">
            The Complete Guide to Acing System Design Interviews in 2027
          </h3>
          <div className="mt-3 flex items-center gap-2 text-body-sm text-text-secondary">
            <span className="w-6 h-6 rounded-full bg-bg-tertiary flex items-center justify-center">
              <User className="w-3 h-3 text-text-tertiary" />
            </span>
            <span className="font-medium text-text-primary">Rahul Sharma</span>
          </div>
          <p className="mt-4 text-body-sm text-text-secondary leading-relaxed">
            Articles require moderator approval before they are published to
            ensure high-quality, accurate content for the community.
          </p>
        </motion.div>
      </motion.div>

      {/* Community CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <a href="/register">
          <Button
            variant="primary"
            size="lg"
            icon={<Users className="w-5 h-5" />}
            iconPosition="left"
          >
            Join Community
          </Button>
        </a>
        <p className="mt-4 text-body-sm text-text-secondary">
          Free to join · 50,000+ members can't be wrong
        </p>
      </motion.div>
    </section>
  );
}

export default CommunityPreview;
