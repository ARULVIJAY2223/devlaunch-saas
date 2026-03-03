import { useState } from "react";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 bg-gray-50 dark:bg-[#0B0F19] text-center">
      <h2 className="text-3xl md:text-5xl font-bold">Pricing Plans</h2>

      <div className="mt-6">
        <button
          onClick={() => setYearly(!yearly)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
        >
          {yearly ? "Yearly" : "Monthly"}
        </button>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {["Starter", "Pro", "Enterprise"].map((plan, i) => (
          <div
            key={i}
            className={`p-8 rounded-2xl border dark:border-gray-800 ${
              plan === "Pro" ? "bg-indigo-600 text-white scale-105" : "bg-white dark:bg-[#111827]"
            }`}
          >
            <h3 className="text-2xl font-bold">{plan}</h3>
            <p className="mt-4 text-4xl font-bold">
              ₹{yearly ? "999" : "99"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}