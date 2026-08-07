import { motion } from "framer-motion";
import {
  Bot,
  Subtitles,
  CircleDot,
  Gauge,
  MessageSquareText,
  Eye,
  Target,
  Mic,
} from "lucide-react";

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

const scores = [
  { icon: <Gauge className="w-4 h-4" />, label: "Confidence", value: 82 },
  {
    icon: <MessageSquareText className="w-4 h-4" />,
    label: "Communication",
    value: 78,
  },
  { icon: <Eye className="w-4 h-4" />, label: "Eye Contact", value: 90 },
  { icon: <Target className="w-4 h-4" />, label: "Answer Quality", value: 85 },
];

function MockInterviewPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:order-2"
        >
          <div className="inline-flex items-center gap-2 text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-body-sm font-medium">
            <Mic className="w-4 h-4" />
            <span>AI Mock Interview</span>
          </div>
          <h2 className="mt-5 text-heading-2 sm:text-heading-1 font-bold text-text-primary">
            Practice with an AI interviewer that grades every response
          </h2>
          <p className="mt-4 text-body text-text-secondary leading-relaxed max-w-xl">
            Simulate a real interview with an adaptive AI interviewer. Get a
            live transcript and detailed scores on confidence, communication,
            eye contact, and answer quality.
          </p>
        </motion.div>

        {/* Interview UI */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative lg:order-1"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-accent-500/15 to-purple-600/15 rounded-3xl blur-2xl pointer-events-none" />
          <motion.div
            variants={itemVariants}
            className="relative rounded-2xl border border-border-default bg-bg-secondary/70 backdrop-blur-xl shadow-xl shadow-black/30 p-6"
          >
            {/* AI Interviewer card */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <p className="text-body font-semibold text-text-primary">
                  AI Interviewer
                </p>
                <p className="text-body-sm text-accent-400 font-medium">
                  Ask any question
                </p>
              </div>
              <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-error bg-error/10 border border-error/20 rounded-full px-2.5 py-1">
                <CircleDot className="w-3 h-3 animate-pulse" />
                Recording
              </span>
            </div>

            {/* Live transcript */}
            <div className="rounded-xl border border-border-subtle bg-hover-bg p-4 mb-4">
              <div className="flex items-center gap-2 text-body-sm text-text-secondary mb-3">
                <Subtitles className="w-4 h-4 text-accent-400" />
                Live Transcript
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-accent-400 mt-0.5 w-14 shrink-0">
                    AI
                  </span>
                  <p className="text-body-sm text-text-secondary">
                    Tell me about a time you handled a conflict in a team.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xs font-bold text-success mt-0.5 w-14 shrink-0">
                    You
                  </span>
                  <p className="text-body-sm text-text-secondary">
                    In my last project, I noticed a disagreement on the tech
                    stack...
                  </p>
                </div>
              </div>
            </div>

            {/* Scores */}
            <div className="grid grid-cols-2 gap-3">
              {scores.map((score) => (
                <div
                  key={score.label}
                  className="rounded-xl border border-border-subtle bg-hover-bg p-3"
                >
                  <div className="flex items-center gap-2 text-body-sm text-text-secondary mb-2">
                    <span className="text-accent-400">{score.icon}</span>
                    {score.label}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-heading-4 font-bold text-text-primary">
                      {score.value}
                    </p>
                    <div className="flex-1 h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent-500 to-purple-500"
                        style={{ width: `${score.value}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default MockInterviewPreview;
