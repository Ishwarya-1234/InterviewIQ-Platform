import { motion } from "framer-motion";
import {
  FileText,
  CheckCircle2,
  Target,
  Lightbulb,
  Bot,
  Subtitles,
  Gauge,
  MessageSquareText,
  Route,
  CalendarCheck,
  BookOpenCheck,
  Code2,
  Trophy,
} from "lucide-react";

const features = [
  {
    eyebrow: "Resume Analyzer",
    title: "Turn your resume into a high-converting, ATS-ready asset",
    description:
      "Our AI deeply analyzes your resume against recruiter and ATS expectations, then gives you a clear, prioritized action plan to get more interviews.",
    icon: <FileText className="w-6 h-6" />,
    points: [
      {
        icon: <Gauge className="w-4 h-4" />,
        title: "Resume Score",
        description:
          "Get a 0–100 score that shows how competitive your resume is at a glance.",
      },
      {
        icon: <CheckCircle2 className="w-4 h-4" />,
        title: "ATS Compatibility",
        description:
          "See if parsing systems can read your resume and how to fix formatting blind spots.",
      },
      {
        icon: <Target className="w-4 h-4" />,
        title: "Skill Gap Detection",
        description:
          "Spot missing keywords and in-demand skills recruiters are filtering for.",
      },
      {
        icon: <Lightbulb className="w-4 h-4" />,
        title: "AI Suggestions",
        description:
          "Receive rewrite suggestions for weak bullet points and impact-driven phrasing.",
      },
    ],
  },
  {
    eyebrow: "AI Mock Interview",
    title: "Practice with a realistic AI interviewer that grades you",
    description:
      "Simulate real interviews with adaptive questions, live transcripts, and honest feedback on your delivery — so you walk in fully prepared.",
    icon: <Bot className="w-6 h-6" />,
    points: [
      {
        icon: <Bot className="w-4 h-4" />,
        title: "AI Interviewer",
        description:
          "A conversational interviewer that adjusts difficulty based on your answers.",
      },
      {
        icon: <Subtitles className="w-4 h-4" />,
        title: "Live Transcript",
        description:
          "Review the full conversation transcript to catch filler words and missed points.",
      },
      {
        icon: <Gauge className="w-4 h-4" />,
        title: "Confidence Score",
        description:
          "Track a confidence metric tied to your tone, pace, and answer structure.",
      },
      {
        icon: <MessageSquareText className="w-4 h-4" />,
        title: "Communication Feedback",
        description:
          "Get pointed advice on clarity, conciseness, and storytelling in your replies.",
      },
    ],
  },
  {
    eyebrow: "Career Roadmap",
    title: "Follow a personalized plan that tracks real progress",
    description:
      "Break your interview prep into weekly, measurable milestones with a roadmap that adapts to your target role and current skill level.",
    icon: <Route className="w-6 h-6" />,
    points: [
      {
        icon: <CalendarCheck className="w-4 h-4" />,
        title: "Weekly Goals",
        description:
          "Concrete weekly objectives that keep your preparation consistent and focused.",
      },
      {
        icon: <BookOpenCheck className="w-4 h-4" />,
        title: "Skill Tracker",
        description:
          "Visualize your mastery across the skills each role actually requires.",
      },
      {
        icon: <Code2 className="w-4 h-4" />,
        title: "DSA Progress",
        description:
          "Log solved problems by topic and difficulty to build interview-ready patterns.",
      },
      {
        icon: <Trophy className="w-4 h-4" />,
        title: "Personalized Milestones",
        description:
          "Celebrate milestones tailored to your timeline and target company bar.",
      },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const blockVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function FeatureBlock({
  feature,
  reversed,
}: {
  feature: (typeof features)[number];
  reversed: boolean;
}) {
  return (
    <motion.div
      variants={blockVariants}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
        reversed ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Text / points column */}
      <div>
        <div className="inline-flex items-center gap-2 text-accent-400 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-1.5 text-sm font-medium">
          {feature.icon}
          <span>{feature.eyebrow}</span>
        </div>
        <h3 className="mt-5 text-heading-2 font-bold text-text-primary">
          {feature.title}
        </h3>
        <p className="mt-4 text-body text-text-secondary leading-relaxed max-w-xl">
          {feature.description}
        </p>

        <div className="mt-8 grid sm:grid-cols-2 gap-4">
          {feature.points.map((point) => (
            <div
              key={point.title}
              className="group rounded-xl border border-border-default bg-bg-secondary p-4 hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center mb-3">
                {point.icon}
              </div>
              <h4 className="text-body font-semibold text-text-primary mb-1">
                {point.title}
              </h4>
              <p className="text-body-sm text-text-secondary leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Visual preview column */}
      <div className="relative">
        <div className="absolute -inset-4 bg-gradient-to-br from-accent-500/15 to-purple-600/15 rounded-3xl blur-2xl pointer-events-none" />
        <div className="relative rounded-2xl border border-border-default bg-bg-secondary/80 backdrop-blur-xl shadow-xl shadow-black/30 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
                {feature.icon}
              </div>
              <p className="text-sm font-semibold text-text-primary">
                {feature.eyebrow}
              </p>
            </div>
            <span className="text-xs font-medium text-success bg-success/10 border border-success/20 rounded-full px-2.5 py-1">
              Live now
            </span>
          </div>

          <div className="space-y-3">
            {feature.points.map((point) => (
              <div
                key={point.title}
                className="flex items-center gap-3 rounded-lg border border-border-subtle bg-hover-bg px-3.5 py-2.5"
              >
                <span className="w-8 h-8 rounded-md bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
                  {point.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text-primary">
                    {point.title}
                  </p>
                  <p className="text-xs text-text-secondary truncate">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeatureShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center mb-20"
      >
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          Everything you need to get interview-ready
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          Three powerful tools that take you from a rough draft resume to a
          confident, prepared candidate.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="space-y-24"
      >
        {features.map((feature, index) => (
          <FeatureBlock
            key={feature.eyebrow}
            feature={feature}
            reversed={index % 2 === 1}
          />
        ))}
      </motion.div>
    </section>
  );
}

export default FeatureShowcase;
