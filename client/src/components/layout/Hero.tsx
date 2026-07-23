import Button from "../ui/Button";

function Hero() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-8">
      <div className="max-w-5xl text-center">
        <span className="inline-block bg-indigo-500/10 text-indigo-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
          🚀 AI-Powered Career Growth Platform
        </span>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
          Build Your Career
          <span className="text-indigo-400"> with AI Guidance</span>
        </h1>

        <p className="mt-8 text-slate-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          InterviewIQ is your intelligent career coach that guides you from
          learning to landing your dream software engineering job with
          personalized roadmaps, mock interviews, resume analysis, and
          company-specific preparation.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">
          <Button>Start Your Journey</Button>

          <Button>Explore Features</Button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
