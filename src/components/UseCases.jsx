export default function UseCases() {
  const cases = ["Startups", "Developers", "Designers", "Agencies"];

  return (
    <section className="py-24 bg-white dark:bg-[#0F172A] text-center">
      <h2 className="text-3xl md:text-5xl font-bold">Built For Everyone</h2>

      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-6">
        {cases.map((c, i) => (
          <div key={i} className="p-8 rounded-2xl bg-gray-100 dark:bg-[#111827]">
            {c}
          </div>
        ))}
      </div>
    </section>
  );
}