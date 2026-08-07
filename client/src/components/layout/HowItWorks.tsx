import { motion } from "framer-motion";
import { Upload, Route, Mic, Briefcase } from "lucide-react";

const steps = [
  {
    icon: <Upload className="w-5 h-5" />,
    title: "Upload Resume",
    description:
      "Upload your resume and let AI analyze your strengths and weaknesses.",
  },
  {
    icon: <Route className="w-5 h-5" />,
    title: "AI Roadmap",
    description:
      "Receive a personalized interview preparation plan tailored to your goals.",
  },
  {
    icon: <Mic className="w-5 h-5" />,
    title: "Practice Interviews",
    description:
      "Take realistic mock interviews with instant AI feedback and scoring.",
  },
  {
    icon: <Briefcase className="w-5 h-5" />,
    title: "Get Hired",
    description:
      "Walk into your dream interview with confidence and land the offer.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function HowItWorks() {
  return (
    <section id="how-it-works" className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          How It Works
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          Four simple steps to land your dream job.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {steps.map((step, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="relative group"
          >
            <div className="bg-slate-900 rounded-2xl p-6 border border-white/10 hover:border-accent-500/30 transition-all duration-300 h-full">
              {/* Step number with gradient */}
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg mb-5 shadow-lg shadow-accent-500/20">
                {index + 1}
              </div>

              <h3 className="text-heading-4 font-semibold text-text-primary mb-3">
                {step.title}
              </h3>

              <p className="text-body-sm text-text-secondary leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Connector line (hidden on mobile, shown between items on desktop) */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 -right-3 w-6 h-px bg-gradient-to-r from-accent-500/50 to-transparent" />
            )}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default HowItWorks;
