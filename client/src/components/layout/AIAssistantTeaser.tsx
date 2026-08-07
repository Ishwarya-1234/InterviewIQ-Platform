import { motion } from "framer-motion";
import { Sparkles, MessageCircle } from "lucide-react";

function AIAssistantTeaser() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex justify-center"
      >
        <div className="inline-flex items-center gap-3 rounded-2xl border border-border-default bg-bg-secondary/70 backdrop-blur-xl px-5 py-3.5 shadow-lg shadow-black/20 hover:border-accent-500/40 hover:shadow-glow-indigo transition-all duration-300 cursor-default">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white">
            <Sparkles className="w-5 h-5" />
          </div>
          <p className="text-body font-medium text-text-primary">
            Need help? Ask InterviewIQ AI
          </p>
          <MessageCircle className="w-4 h-4 text-accent-400" />
        </div>
      </motion.div>
    </section>
  );
}

export default AIAssistantTeaser;
