export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white dark:bg-[#0F172A] text-center">
      <h2 className="text-3xl md:text-5xl font-bold">Latest Resources</h2>

      <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {[1,2,3].map((i) => (
          <div key={i} className="p-6 rounded-2xl bg-gray-100 dark:bg-[#111827]">
            <img src="/blog.png" className="rounded-xl mb-4" />
            <h3 className="font-semibold">Productivity Tips {i}</h3>
            <p className="mt-2 text-sm text-gray-500">
              Learn how to scale your team efficiently.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}