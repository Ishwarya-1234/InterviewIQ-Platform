import { motion } from "framer-motion";
import { FileText, MessageSquare, Mic, ArrowUpRight } from "lucide-react";

const communityItems = [
  {
    label: "Articles",
    value: 3,
    icon: <FileText className="w-5 h-5" />,
    path: "/community/articles",
    accent: "text-accent-400 bg-accent-500/10",
  },
  {
    label: "Discussions",
    value: 12,
    icon: <MessageSquare className="w-5 h-5" />,
    path: "/community/discussions",
    accent: "text-info bg-info/10",
  },
  {
    label: "Interview Experiences",
    value: (2 as number) + 1,
    icon: <Mic className="w-5 h-5" />,
    path: "/community/interview-experiences",
    accent: "text-success bg-success/10",
  },
];

function CommunityCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="w-8 h-8 rounded-lg bg-warning/10 text-warning flex items-center justify-center flex-shrink-0">
          <MessageSquare className="w-4 h-4" />
        </span>
        <h2 className="text-heading-4 font-semibold text-text-primary">
          Community Summary
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {communityItems.map((item) => (
          <a
            key={item.label}
            href={item.path}
            className="rounded-xl border border-border-subtle bg-hover-bg p-4 flex flex-col gap-3 hover:border-accent-500/40 hover:shadow-glow-indigo hover:-translate-y-0.5 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <span
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.accent}`}
              >
                {item.icon}
              </span>
              <ArrowUpRight className="w-4 h-4 text-text-tertiary group-hover:text-accent-400 transition-colors" />
            </div>
            <div>
              <p className="text-heading-3 font-bold text-text-primary">
                {item.value}
              </p>
              <p className="text-body-sm text-text-secondary">{item.label}</p>
            </div>
          </a>
        ))}
      </div>
    </motion.div>
  );
}

export default CommunityCard;
