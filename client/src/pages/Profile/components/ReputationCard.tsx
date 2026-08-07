import { motion } from "framer-motion";
import {
  Lock,
  HeartHandshake,
  FileSearch,
  Mic,
  GraduationCap,
} from "lucide-react";

const badges = [
  {
    label: "Helpful Contributor",
    description: "Earn by helping others.",
    icon: <HeartHandshake className="w-6 h-6" />,
  },
  {
    label: "Resume Expert",
    description: "Earn by receiving excellent resume reviews.",
    icon: <FileSearch className="w-6 h-6" />,
  },
  {
    label: "Mock Interview Champion",
    description: "Earn by completing mock interviews.",
    icon: <Mic className="w-6 h-6" />,
  },
  {
    label: "Top Mentor",
    description: "Coming Soon",
    icon: <GraduationCap className="w-6 h-6" />,
  },
];

function ReputationCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center flex-shrink-0">
          <Lock className="w-4 h-4" />
        </span>
        <h2 className="text-heading-4 font-semibold text-text-primary">
          Reputation Badges
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {badges.map((badge) => (
          <div
            key={badge.label}
            className="rounded-xl border border-border-subtle bg-hover-bg p-4 flex items-start gap-3 opacity-70 hover:opacity-100 transition-all duration-300"
          >
            <div className="relative w-12 h-12 rounded-xl bg-bg-tertiary text-text-tertiary flex items-center justify-center flex-shrink-0">
              {badge.icon}
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-bg-elevated border border-border-default flex items-center justify-center">
                <Lock className="w-3 h-3 text-text-tertiary" />
              </span>
            </div>
            <div>
              <p className="text-body font-semibold text-text-primary">
                {badge.label}
              </p>
              <p className="text-body-sm text-text-tertiary mt-1">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default ReputationCard;
