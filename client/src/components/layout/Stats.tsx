const stats = [
  {
    number: "50K+",
    label: "Students Guided",
  },
  {
    number: "250+",
    label: "Companies Covered",
  },
  {
    number: "1000+",
    label: "Interview Questions",
  },
  {
    number: "95%",
    label: "Success Roadmaps",
  },
];

function Stats() {
  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((item) => (
            <div
              key={item.label}
              className="bg-slate-800 rounded-2xl p-8 text-center border border-slate-700 hover:border-indigo-500 transition"
            >
              <h2 className="text-4xl font-bold text-indigo-400">
                {item.number}
              </h2>

              <p className="mt-3 text-slate-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
