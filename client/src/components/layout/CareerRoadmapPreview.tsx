import { motion } from "framer-motion";
import {
  FileText,
  Hash,
  GitBranch,
  Lock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const milestones = [
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Resume",
    status: "Complete",
    state: "complete" as const,
  },
  {
    icon: <Hash className="w-5 h-5" />,
    title: "Arrays",
    status: "Complete",
    state: "complete" as const,
  },
  {
    icon: <GitBranch className="w-5 h-5" />,
    title: "Trees",
    status: "In Progress",
    state: "progress" as const,
  },
  {
    icon: <Lock className="w-5 h-5" />,
    title: "System Design",
    status: "Locked",
    state: "locked" as const,
  },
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

function CareerRoadmapPreview() {
  const progress = 50;

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-body-sm font-medium">
            <GitBranch className="w-4 h-4" />
            <span>Career Roadmap</span>
          </div>
          <h2 className="mt-5 text-heading-2 sm:text-heading-1 font-bold text-text-primary">
            A guided roadmap that keeps you on track
          </h2>
          <p className="mt-4 text-body text-text-secondary leading-relaxed max-w-xl">
            Follow a step-by-step roadmap from resume to interview-ready. Track
            your progress, unlock new milestones, and stay motivated with
            completion badges along the way.
          </p>
        </motion.div>

        {/* Roadmap UI */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-accent-500/15 to-purple-600/15 rounded-3xl blur-2xl pointer-events-none" />
          <motion.div
            variants={itemVariants}
            className="relative rounded-2xl border border-border-default bg-bg-secondary/70 backdrop-blur-xl shadow-xl shadow-black/30 p-6"
          >
            {/* Header + progress */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-body font-semibold text-text-primary">
                  Interview Prep Roadmap
                </p>
                <span className="flex items-center gap-1.5 text-xs font-medium text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-2.5 py-1">
                  <Sparkles className="w-3 h-3" /> 50%
                </span>
              </div>
              <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Milestone list */}
            <div className="space-y-3">
              {milestones.map((milestone) => (
                <div
                  key={milestone.title}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 ${
                    milestone.state === "locked"
                      ? "border-border-subtle bg-hover-bg opacity-60"
                      : milestone.state === "progress"
                        ? "border-accent-500/40 bg-accent-500/5"
                        : "border-success/20 bg-success/5"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      milestone.state === "locked"
                        ? "bg-bg-tertiary text-text-tertiary"
                        : milestone.state === "progress"
                          ? "bg-accent-500/10 text-accent-400"
                          : "bg-success/10 text-success"
                    }`}
                  >
                    {milestone.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-body font-semibold text-text-primary">
                      {milestone.title}
                    </p>
                    <p
                      className={`text-body-sm ${
                        milestone.state === "locked"
                          ? "text-text-tertiary"
                          : milestone.state === "progress"
                            ? "text-accent-400"
                            : "text-success"
                      }`}
                    >
                      {milestone.status}
                    </p>
                  </div>
                  {milestone.state === "complete" && (
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default CareerRoadmapPreview;
