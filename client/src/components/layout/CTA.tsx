import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../ui/Button";

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-accent-600 via-purple-600 to-pink-600 p-8 sm:p-12 md:p-16 text-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15)_0%,transparent_60%)] pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium text-white mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Ready to level up?</span>
          </div>
          <h2 className="text-heading-2 sm:text-heading-1 font-bold text-white max-w-2xl mx-auto">
            Ready to Land Your Dream Job?
          </h2>
          <p className="mt-4 text-body text-white/80 max-w-xl mx-auto">
            Join thousands of students who have transformed their careers with
            InterviewIQ. Start your journey today.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a href="/register">
              <Button
                variant="primary"
                size="lg"
                className="bg-white text-accent-700 hover:bg-white/90"
                icon={<ArrowRight className="w-5 h-5" />}
                iconPosition="right"
              >
                Get Started Free
              </Button>
            </a>
            <a href="#features">
              <Button
                variant="ghost"
                size="lg"
                className="text-white border border-white/20 hover:bg-white/10"
              >
                Learn More
              </Button>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;
