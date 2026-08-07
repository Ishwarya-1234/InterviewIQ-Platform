import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonialsArr = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer @ Amazon",
    review:
      "InterviewIQ helped me prepare for my interviews with realistic AI mock sessions. I received an offer in just 2 months!",
    initials: "RS",
  },
  {
    name: "Priya Nair",
    role: "SDE @ Microsoft",
    review:
      "The resume analyzer and company-specific questions were incredibly useful. The platform feels like having a personal mentor.",
    initials: "PN",
  },
  {
    name: "Arjun Patel",
    role: "Frontend Developer @ Flipkart",
    review:
      "The AI feedback improved my communication and confidence before my interviews. Highly recommended for anyone preparing for tech roles.",
    initials: "AP",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">
          What Our Users Say
        </h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">
          Thousands of students trust InterviewIQ to prepare for their dream
          jobs.
        </p>
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-3 gap-6"
      >
        {testimonialsArr.map((item, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-slate-900 rounded-2xl p-6 border border-white/10 hover:border-accent-500/30 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-amber-400 fill-amber-400"
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-body-sm text-text-secondary leading-relaxed mb-6 italic">
              &ldquo;{item.review}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                {item.initials}
              </div>
              <div>
                <h3 className="text-body-sm font-semibold text-text-primary">
                  {item.name}
                </h3>
                <p className="text-caption text-accent-400">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Testimonials;
