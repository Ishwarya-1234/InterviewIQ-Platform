function HowItWorks() {
  const steps = [
    {
      title: "Upload Resume",
      desc: "Upload your resume and let AI analyze your strengths and weaknesses.",
    },
    {
      title: "AI Roadmap",
      desc: "Receive a personalized interview preparation plan.",
    },
    {
      title: "Practice Interviews",
      desc: "Take realistic mock interviews with instant AI feedback.",
    },
    {
      title: "Get Hired",
      desc: "Walk into your dream interview with confidence.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <h2 className="text-4xl font-bold text-center text-white">
        How It Works
      </h2>

      <p className="text-slate-400 text-center mt-4 mb-16">
        Four simple steps to land your dream job.
      </p>

      <div className="grid md:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-indigo-500 transition"
          >
            <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold mb-6">
              {index + 1}
            </div>

            <h3 className="text-xl font-semibold text-white mb-4">
              {step.title}
            </h3>

            <p className="text-slate-400">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;
