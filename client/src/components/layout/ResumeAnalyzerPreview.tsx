import { motion } from "framer-motion";
import {
  Gauge,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Upload,
  FileText,
  Sparkles,
} from "lucide-react";
import Button from "../ui/Button";

const skills = ["React", "TypeScript", "Node.js", "SQL"];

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

function ResumeAnalyzerPreview() {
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
            <FileText className="w-4 h-4" />
            <span>Resume Analyzer</span>
          </div>
          <h2 className="mt-5 text-heading-2 sm:text-heading-1 font-bold text-text-primary">
            Know exactly how recruiters and ATS systems see your resume
          </h2>
          <p className="mt-4 text-body text-text-secondary leading-relaxed max-w-xl">
            Upload your resume and get an instant, detailed breakdown of your
            score, ATS compatibility, skills, and gaps — with actionable AI
            suggestions to improve every section.
          </p>
          <div className="mt-8">
            <a href="/resume-analyzer">
              <Button
                variant="primary"
                size="lg"
                icon={<Upload className="w-5 h-5" />}
                iconPosition="left"
              >
                Upload Resume
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Floating dashboard UI */}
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
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
                  <FileText className="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-text-primary">
                  Resume Analysis
                </p>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 border border-success/20 rounded-full px-2.5 py-1">
                <Sparkles className="w-3 h-3" /> AI
              </span>
            </div>

            {/* Score row */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
                <div className="flex items-center gap-2 text-body-sm text-text-secondary mb-2">
                  <Gauge className="w-4 h-4 text-accent-400" />
                  Resume Score
                </div>
                <p className="text-heading-2 font-bold text-text-primary">87</p>
                <div className="mt-2 h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                  <div className="h-full w-[87%] rounded-full bg-gradient-to-r from-accent-500 to-purple-500" />
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
                <div className="flex items-center gap-2 text-body-sm text-text-secondary mb-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  ATS Compatibility
                </div>
                <p className="text-heading-2 font-bold text-text-primary">92</p>
                <div className="mt-2 h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-success to-emerald-500" />
                </div>
              </div>
            </div>

            {/* Skills / missing */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
                <p className="text-body-sm text-text-secondary mb-3">Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-border-subtle bg-hover-bg p-4">
                <p className="text-body-sm text-text-secondary mb-3">
                  Missing Skills
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {["Docker", "AWS"].map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 rounded-full bg-error/10 text-error text-xs font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* AI suggestions */}
            <div className="rounded-xl border border-accent-500/20 bg-accent-500/5 p-4">
              <div className="flex items-center gap-2 text-body-sm font-medium text-accent-400 mb-2">
                <Lightbulb className="w-4 h-4" />
                AI Suggestions
              </div>
              <ul className="space-y-1.5 text-body-sm text-text-secondary">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-400 mt-0.5 flex-shrink-0" />
                  Add quantifiable impact to each bullet point.
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-400 mt-0.5 flex-shrink-0" />
                  Include Docker and AWS in your skills section.
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Floating "XCircle" missing badge */}
          <motion.div
            variants={itemVariants}
            className="absolute -bottom-4 -left-4 rounded-xl border border-border-default bg-bg-secondary/80 backdrop-blur-md shadow-lg flex items-center gap-2 px-3 py-2"
          >
            <XCircle className="w-4 h-4 text-error" />
            <span className="text-xs font-medium text-text-primary">
              2 skills to add
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default ResumeAnalyzerPreview;
