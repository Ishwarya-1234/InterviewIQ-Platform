import { motion } from "framer-motion";
import {
  Trophy,
  FileText,
  Mic,
  Code2,
  Users,
  PenLine,
  Briefcase,
  Flame,
} from "lucide-react";

const breakdown = [
  { icon: <FileText className="w-4 h-4" />, label: "Resume", xp: 120 },
  { icon: <Mic className="w-4 h-4" />, label: "Mock Interview", xp: 85 },
  { icon: <Code2 className="w-4 h-4" />, label: "DSA", xp: 40 },
  { icon: <Users className="w-4 h-4" />, label: "Community", xp: 30 },
  { icon: <PenLine className="w-4 h-4" />, label: "Article", xp: 100 },
  {
    icon: <Briefcase className="w-4 h-4" />,
    label: "Interview Experience",
    xp: 50,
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

function InterviewIQScore() {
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
            <Flame className="w-4 h-4" />
            <span>InterviewIQ Score</span>
          </div>
          <h2 className="mt-5 text-heading-2 sm:text-heading-1 font-bold text-text-primary">
            Earn XP for every step you take
          </h2>
          <p className="mt-4 text-body text-text-secondary leading-relaxed max-w-xl">
            Every action in InterviewIQ — from polishing your resume to sharing
            interview experiences — earns you XP that builds your InterviewIQ
            Score and unlocks your true potential.
          </p>
        </motion.div>

        {/* XP Card */}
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
            className="relative rounded-2xl border border-border-default bg-bg-secondary/70 backdrop-blur-xl shadow-xl shadow-black/30 p-6 overflow-hidden"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-accent-500/20 blur-3xl pointer-events-none" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-body font-semibold text-text-primary">
                  InterviewIQ Score
                </p>
                <p className="text-body-sm text-text-secondary">
                  Your career readiness level
                </p>
              </div>
            </div>

            <div className="text-center mb-6">
              <div className="flex items-end justify-center gap-2">
                <p className="text-heading-1 font-bold text-text-primary">
                  845
                </p>
                <p className="text-body font-semibold text-accent-400 mb-2">
                  XP
                </p>
              </div>
              <div className="mt-3 h-2 rounded-full bg-bg-tertiary overflow-hidden">
                <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-accent-500 to-purple-500" />
              </div>
            </div>

            <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
              <p className="text-caption font-medium uppercase tracking-wider text-text-tertiary mb-3">
                XP Breakdown
              </p>
              <div className="space-y-2">
                {breakdown.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="text-accent-400 flex-shrink-0">
                      {item.icon}
                    </span>
                    <span className="text-body-sm text-text-secondary flex-1">
                      {item.label}
                    </span>
                    <span className="text-body-sm font-semibold text-success">
                      +{item.xp} XP
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default InterviewIQScore;
