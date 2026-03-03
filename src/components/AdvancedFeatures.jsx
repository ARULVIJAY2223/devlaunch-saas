export default function AdvancedFeatures() {
  const features = [
    {
      icon: "⚙️",
      title: "Automation Workflows",
      desc: "Create powerful no-code workflows to automate repetitive tasks and boost efficiency.",
    },
    {
      icon: "🔗",
      title: "Integrations",
      desc: "Connect seamlessly with Slack, GitHub, Google Drive, and 100+ other tools.",
    },
    {
      icon: "🛡️",
      title: "Role-Based Access",
      desc: "Control permissions with advanced user roles and workspace-level security.",
    },
    {
      icon: "📊",
      title: "Custom Reports",
      desc: "Generate detailed performance reports with real-time analytics dashboards.",
    },
    {
      icon: "🌙",
      title: "Dark Mode Support",
      desc: "Switch between light and dark themes for a comfortable viewing experience.",
    },
  ];

  return (
    <section
      id="advanced"
      className="py-24 bg-gray-50 dark:bg-[#0B0F19] transition duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-5xl font-bold">
          Powerful Advanced Capabilities
        </h2>

        <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          DevLaunch goes beyond basic task management. Unlock premium tools
          built for growing teams and enterprise-level productivity.
        </p>

        {/* Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#111827] hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >
              <div className="text-4xl">{feature.icon}</div>

              <h3 className="mt-4 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="mt-3 text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}