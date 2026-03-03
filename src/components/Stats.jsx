export default function Stats() {
  const stats = [
    { value: "50K+", label: "Users" },
    { value: "1M+", label: "Tasks Completed" },
    { value: "99.9%", label: "Uptime" },
    { value: "120+", label: "Countries" },
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0B0F19] text-center">
      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="text-4xl font-bold text-indigo-500">{s.value}</div>
            <p className="mt-2">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}