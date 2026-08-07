import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp, UserRound } from "lucide-react";

const SHORT_ABOUT =
  "Passionate software engineer focused on building products that help people grow in their careers.";

const LONG_ABOUT =
  "Passionate software engineer focused on building products that help people grow in their careers. With a strong foundation in data structures, algorithms, and system design, I'm actively preparing for product-based company interviews. I believe in learning in public and sharing my journey through detailed interview experiences and community discussions.";

function AboutCard() {
  const [expanded, setExpanded] = useState(false);
  const showMore = expanded ? LONG_ABOUT : SHORT_ABOUT;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="w-8 h-8 rounded-lg bg-accent-500/10 text-accent-400 flex items-center justify-center flex-shrink-0">
          <UserRound className="w-4 h-4" />
        </span>
        <h2 className="text-heading-4 font-semibold text-text-primary">
          About
        </h2>
      </div>

      <p className="text-body text-text-secondary leading-relaxed">
        {showMore}
      </p>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="mt-4 inline-flex items-center gap-1.5 text-body-sm font-semibold text-accent-400 hover:text-accent-300 transition-colors cursor-pointer"
      >
        {expanded ? (
          <>
            See Less <ChevronUp className="w-4 h-4" />
          </>
        ) : (
          <>
            See More <ChevronDown className="w-4 h-4" />
          </>
        )}
      </button>
    </motion.div>
  );
}

export default AboutCard;
