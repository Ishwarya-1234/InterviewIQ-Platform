import { motion } from "framer-motion";
import {
  Sparkles,
  Play,
  FileText,
  Mic,
  Route,
  Gauge,
  Bot,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import Button from "../ui/Button";

const stats = [
  { value: "10K+", label: "Users" },
  { value: "85%", label: "Success rate" },
  { value: "500+", label: "Questions" },
];

const previewItems = [
  {
    icon: <FileText className="w-4 h-4" />,
    label: "Resume Analyzer",
    meta: "92/100",
  },
  {
    icon: <Mic className="w-4 h-4" />,
    label: "Mock Interview",
    meta: "AI Powered",
  },
  {
    icon: <Route className="w-4 h-4" />,
    label: "Career Roadmap",
    meta: "12 weeks",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function PreviewCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="relative"
    >
      {/* Floating glow behind card */}
      <div className="absolute -inset-6 bg-gradient-to-br from-accent-500/20 to-purple-600/20 rounded-3xl blur-2xl pointer-events-none" />

      {/* Main product card */}
      <div className="relative rounded-2xl border border-border-default bg-bg-secondary/80 backdrop-blur-xl shadow-xl shadow-black/30 p-6">
        {/* Card header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
              <Bot className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-text-primary">
                InterviewIQ
              </p>
              <p className="text-xs text-text-tertiary">AI Career Coach</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 border border-success/20 rounded-full px-2.5 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-soft" />
            Live
          </span>
        </div>

        {/* Resume score widget */}
        <div className="flex items-center gap-4 rounded-xl bg-bg-tertiary/60 border border-border-subtle p-4 mb-4">
          <div className="relative w-16 h-16 flex items-center justify-center rounded-full bg-bg-elevated/40">
            <Gauge className="w-7 h-7 text-accent-400" aria-hidden="true" />
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold text-text-primary bg-bg-elevated rounded-full px-1.5 py-0.5">
              92
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Resume Score
            </p>
            <p className="text-xs text-text-secondary flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3 text-success" aria-hidden="true" />
              +18 pts this month
            </p>
          </div>
        </div>

        {/* Feature rows */}
        <div className="space-y-2.5">
          {previewItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between rounded-lg border border-border-subtle bg-hover-bg px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-md bg-accent-500/10 text-accent-400 flex items-center justify-center">
                  {item.icon}
                </span>
                <span className="text-sm font-medium text-text-primary">
                  {item.label}
                </span>
              </div>
              <span className="text-xs font-semibold text-accent-400">
                {item.meta}
              </span>
            </div>
          ))}
        </div>

        {/* AI Feedback footer */}
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-success/20 bg-success/5 px-3.5 py-2.5">
          <CheckCircle2
            className="w-4 h-4 text-success flex-shrink-0"
            aria-hidden="true"
          />
          <p className="text-xs text-text-primary">
            <span className="font-semibold">AI Feedback:</span> Your answers
            show strong problem-solving skills.
          </p>
        </div>

        {/* Floating badge */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-4 -right-4 rounded-xl border border-border-default bg-bg-secondary px-3 py-2 shadow-lg shadow-black/30"
        >
          <p className="text-xs font-semibold text-text-primary">
            <Sparkles
              className="w-3.5 h-3.5 text-accent-400 inline mr-1"
              aria-hidden="true"
            />
            AI Feedback
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16">
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent-600/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 px-4 py-1.5 rounded-full text-sm font-medium text-accent-400"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>AI-Powered Career Growth Platform</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="mt-6 text-4xl sm:text-5xl lg:text-heading-1 font-extrabold leading-tight tracking-tight"
          >
            <span className="text-text-primary">Build Your Career</span>
            <br />
            <span className="bg-gradient-to-r from-accent-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              with AI Guidance
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-body-lg text-text-secondary leading-relaxed"
          >
            InterviewIQ is your intelligent career coach that guides you from
            learning to landing your dream software engineering job with
            personalized roadmaps, mock interviews, resume analysis, and
            company-specific preparation.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col sm:flex-row gap-4"
          >
            <a href="/register">
              <Button variant="gradient" size="lg">
                Get Started Free
              </Button>
            </a>
            <a href="#how-it-works">
              <Button variant="secondary" size="lg">
                <Play className="w-4 h-4" />
                Watch Demo
              </Button>
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-border-subtle pt-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-text-primary">
                  {stat.value}
                </p>
                <p className="text-sm text-text-secondary mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right column: product preview */}
        <div className="hidden lg:block">
          <PreviewCard />
        </div>
      </div>
    </section>
  );
}

export default Hero;
