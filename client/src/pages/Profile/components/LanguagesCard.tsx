import { motion } from "framer-motion";
import { Languages } from "lucide-react";

const languages = ["English", "Hindi", "Marathi"];

function LanguagesCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="rounded-2xl border border-border-default bg-bg-secondary/60 backdrop-blur-xl p-6"
    >
      <div className="flex items-center gap-2 mb-4">
        <span className="w-8 h-8 rounded-lg bg-info/10 text-info flex items-center justify-center flex-shrink-0">
          <Languages className="w-4 h-4" />
        </span>
        <h2 className="text-heading-4 font-semibold text-text-primary">
          Languages
        </h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {languages.map((language) => (
          <span
            key={language}
            className="px-3 py-1.5 rounded-full border border-border-default bg-hover-bg text-body-sm font-medium text-text-secondary hover:text-text-primary hover:border-info/40 hover:bg-info/10 transition-all duration-300 cursor-default"
          >
            {language}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default LanguagesCard;
