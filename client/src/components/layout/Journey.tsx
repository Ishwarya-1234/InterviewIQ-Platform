import { motion } from "framer-motion";
import {
  Upload,
  FileSearch,
  Mic,
  MessageSquareText,
  LineChart,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: <Upload className="w-5 h-5" />,
    title: "Upload Resume",
    description:
      "Upload your resume and let our AI extract your experience, skills, and career highlights in seconds.",
  },
  {
    icon: <FileSearch className="w-5 h-5" />,
    title: "AI Resume Analysis",
    description:
      "Receive a detailed breakdown of your resume with an ATS score and targeted improvement suggestions.",
  },
  {
    icon: <Mic className="w-5 h-5" />,
    title: "Mock Interview Practice",
    description:
      "Practice with realistic AI interviewers that adapt to your responses and simulate real interviews.",
  },
  {
    icon: <MessageSquareText className="w-5 h-5" />,
    title: "Personalized AI Feedback",
    description:
      "Get instant feedback on your answers, communication, and confidence to sharpen every response.",
  },
  {
    icon: <LineChart className="w-5 h-5" />,
    title: "Track Your Progress",
    description:
      "Monitor your score improvements, skill coverage, and readiness with a clear progress dashboard.",
  },
  {
    icon: <Rocket className="w-5 h-5" />,
    title: "Land Your Dream Job",
    description:
      "Walk into interviews with confidence, backed by measurable preparation and proven results.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function Journey() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-16"
      >
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          Your Journey with InterviewIQ
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          A clear, guided path from your first resume upload to landing the
          offer — every step powered by AI.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8"
      >
        {/* Connecting line (desktop) */}
        <div className="hidden lg:block absolute top-8 left-[16%] right-[16%] h-px bg-gradient-to-r from-accent-500/10 via-accent-500/40 to-accent-500/10 pointer-events-none" />

        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            variants={itemVariants}
            className="relative flex flex-col items-center text-center group"
          >
            {/* Node */}
            <div className="relative z-10 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-bg-secondary border border-border-default group-hover:border-accent-500/40 group-hover:shadow-glow-indigo transition-all duration-300 flex items-center justify-center text-accent-400">
                {step.icon}
              </div>
              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-accent-500 to-purple-600 text-white text-xs font-bold flex items-center justify-center">
                {index + 1}
              </span>
            </div>

            <h3 className="text-heading-4 font-semibold text-text-primary mb-2">
              {step.title}
            </h3>
            <p className="text-body-sm text-text-secondary leading-relaxed max-w-xs">
              {step.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Journey;
