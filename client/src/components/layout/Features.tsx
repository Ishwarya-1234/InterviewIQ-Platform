import Card from "../ui/Card";

function Features() {
  return (
    <section className="px-8 py-20">
      <h2 className="text-4xl font-bold text-center text-white">
        Everything You Need to Crack Interviews
      </h2>

      <p className="text-slate-400 text-center mt-4 mb-14">
        AI-powered preparation from resume to final interview.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        <Card
          title="AI Mock Interviews"
          description="Practice with realistic AI interviewers and receive instant feedback."
        />

        <Card
          title="Resume Analyzer"
          description="Improve your resume with AI suggestions and ATS optimization."
        />

        <Card
          title="Company Questions"
          description="Access interview questions asked at top product companies."
        />
      </div>
    </section>
  );
}

export default Features;
