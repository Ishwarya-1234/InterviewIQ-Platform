import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { number: "50K+", label: "Students Guided" },
  { number: "250+", label: "Companies Covered" },
  { number: "1000+", label: "Interview Questions" },
  { number: "95%", label: "Success Rate" },
];

function AnimatedStat({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div
      ref={ref}
      className="relative rounded-2xl p-8 text-center border border-white/10 bg-white/5 backdrop-blur-sm"
    >
      <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-br from-accent-400 to-purple-400 bg-clip-text text-transparent">
        {isInView ? value : "0"}
      </h2>
      <p className="mt-3 text-body-sm text-text-secondary">{label}</p>
    </div>
  );
}

function Stats() {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((item) => (
            <AnimatedStat
              key={item.label}
              value={item.number}
              label={item.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Stats;
