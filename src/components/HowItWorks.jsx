export default function HowItWorks() {
  const steps = [
    "Sign Up",
    "Create Workspace",
    "Invite Team",
    "Track Progress",
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0B0F19]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold">How It Works</h2>

        <div className="mt-16 grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="p-6 rounded-xl bg-white dark:bg-[#111827] border dark:border-gray-800">
              <div className="text-3xl font-bold text-indigo-500">{i + 1}</div>
              <p className="mt-4">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}