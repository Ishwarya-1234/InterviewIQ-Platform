import { motion } from "framer-motion";
import { FileText, Mic, PenLine, MessageSquare, Clock } from "lucide-react";

const activities = [
  {
    title: "Uploaded Resume",
    time: "2 days ago",
    icon: <FileText className="w-4 h-4" />,
    accent: "text-accent-400 bg-accent-500/10 border-accent-500/30",
  },
  {
    title: "Completed Mock Interview",
    time: "Yesterday",
    icon: <Mic className="w-4 h-4" />,
    accent: "text-success bg-success/10 border-success/30",
  },
  {
    title: "Published Article",
    time: "Awaiting Review",
    icon: <PenLine className="w-4 h-4" />,
    accent: "text-warning bg-warning/10 border-warning/30",
  },
  {
    title: "Joined Discussion",
    time: "Today",
    icon: <MessageSquare className="w-4 h-4" />,
    accent: "text-info bg-info/10 border-info/30",
  },
];

function ActivityTimeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-xl p-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <span className="w-8 h-8 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
          <Clock className="w-4 h-4" />
        </span>
        <h2 className="text-heading-4 font-semibold text-text-primary">
          Activity Timeline
        </h2>
      </div>

      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-4 top-2 bottom-2 w-px bg-border-default" />

        <div className="space-y-5">
          {activities.map((activity) => (
            <div
              key={activity.title}
              className="relative flex items-start gap-4"
            >
              {/* Timeline node */}
              <span
                className={`relative z-10 w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 ${activity.accent}`}
              >
                {activity.icon}
              </span>
              <div className="flex-1 rounded-xl border border-border-subtle bg-hover-bg px-4 py-3 hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300">
                <p className="text-body font-medium text-text-primary">
                  {activity.title}
                </p>
                <p className="text-body-sm text-text-secondary mt-0.5">
                  {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default ActivityTimeline;
