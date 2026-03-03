export default function CoreFeatures() {
  const features = [
    { icon: "📋", title: "Task Management", desc: "Organize and assign tasks easily." },
    { icon: "💬", title: "Team Chat", desc: "Collaborate in real-time." },
    { icon: "📊", title: "Analytics", desc: "Track team performance." },
    { icon: "🤖", title: "AI Suggestions", desc: "Smart workflow improvements." },
    { icon: "📁", title: "File Sharing", desc: "Secure document sharing." },
    { icon: "⏳", title: "Deadline Tracking", desc: "Never miss a milestone." },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50 dark:bg-[#0B0F19]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold">Core Features</h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-8 rounded-2xl bg-white dark:bg-[#111827] border dark:border-gray-800">
              <div className="text-4xl">{f.icon}</div>
              <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
              <p className="mt-3 text-gray-600 dark:text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}