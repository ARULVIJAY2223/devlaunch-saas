export default function Problem() {
  return (
    <section className="py-24 bg-white dark:bg-[#0F172A] transition duration-300">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold">
          Struggling to Manage Your Team Efficiently?
        </h2>

        <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Many growing teams face challenges that slow down progress and reduce productivity.
        </p>

        {/* Problems Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#111827] hover:scale-105 transition duration-300">
            <div className="text-4xl">⚠️</div>
            <h3 className="mt-4 text-xl font-semibold">
              Poor Collaboration
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Teams struggle with scattered communication and disconnected tools.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#111827] hover:scale-105 transition duration-300">
            <div className="text-4xl">⏰</div>
            <h3 className="mt-4 text-xl font-semibold">
              Missed Deadlines
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Lack of visibility into tasks leads to delayed projects and stress.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#111827] hover:scale-105 transition duration-300">
            <div className="text-4xl">📂</div>
            <h3 className="mt-4 text-xl font-semibold">
              Scattered Tools
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-400">
              Switching between multiple apps wastes time and reduces focus.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}