function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer @ Amazon",
      review:
        "InterviewIQ helped me prepare for my interviews with realistic AI mock sessions. I received an offer in just 2 months!",
    },
    {
      name: "Priya Nair",
      role: "SDE @ Microsoft",
      review:
        "The resume analyzer and company-specific questions were incredibly useful. The platform feels like having a personal mentor.",
    },
    {
      name: "Arjun Patel",
      role: "Frontend Developer @ Flipkart",
      review:
        "The AI feedback improved my communication and confidence before my interviews.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-8 py-24">
      <h2 className="text-4xl font-bold text-center text-white">
        What Our Users Say
      </h2>

      <p className="text-slate-400 text-center mt-4 mb-16">
        Thousands of students trust InterviewIQ to prepare for interviews.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-slate-900 rounded-2xl p-8 border border-slate-800 hover:border-indigo-500 transition"
          >
            <p className="text-slate-300 italic mb-6">"{item.review}"</p>

            <h3 className="text-white font-semibold">{item.name}</h3>

            <p className="text-indigo-400 text-sm">{item.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
