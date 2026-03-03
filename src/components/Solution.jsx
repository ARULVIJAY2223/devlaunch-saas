export default function Solution() {
  return (
    <section className="py-24 bg-white dark:bg-[#0F172A] transition">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        <div>
          <h2 className="text-3xl md:text-5xl font-bold">
            One Platform. Total Control.
          </h2>
          <p className="mt-6 text-gray-600 dark:text-gray-400">
            DevLaunch centralizes collaboration, task tracking, and analytics
            into one powerful dashboard.
          </p>

          <ul className="mt-8 space-y-4 text-left">
            <li>✅ Real-time collaboration</li>
            <li>✅ Smart deadline tracking</li>
            <li>✅ Centralized workspace</li>
          </ul>
        </div>

        <img
          src="/dashboard-preview.webp"
          className="rounded-2xl shadow-2xl"
          alt="Dashboard"
        />
      </div>
    </section>
  );
}