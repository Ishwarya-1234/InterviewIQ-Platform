import { motion } from "framer-motion";
import { Bot, FileText, Building2 } from "lucide-react";
import Card from "../ui/Card";

const features = [
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI Mock Interviews",
    description:
      "Practice with realistic AI interviewers that adapt to your responses and provide instant, actionable feedback to improve your performance.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Resume Analyzer",
    description:
      "Get AI-powered resume analysis with ATS optimization suggestions, skill gap identification, and personalized improvement recommendations.",
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Company Questions",
    description:
      "Access curated interview questions from top product companies with detailed solutions, company-specific preparation guides, and mock tests.",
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

function Features() {
  return (
    <section id="features" className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          Everything You Need to Crack Interviews
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          AI-powered preparation from resume to final interview, all in one
          platform.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-3 gap-6"
      >
        {features.map((feature) => (
          <motion.div key={feature.title} variants={itemVariants}>
            <Card
              variant="elevated"
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              className="h-full"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Features;
