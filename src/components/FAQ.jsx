import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    "Is there a free trial?",
    "Can I cancel anytime?",
    "Do you offer enterprise plans?",
  ];

  return (
    <section id="faq" className="py-24 bg-gray-50 dark:bg-[#0B0F19]">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-center">
          Frequently Asked Questions
        </h2>

        <div className="mt-12 space-y-4">
          {faqs.map((q, i) => (
            <div key={i} className="border p-4 rounded-lg dark:border-gray-800">
              <button onClick={() => setOpen(open === i ? null : i)}>
                {q}
              </button>
              {open === i && <p className="mt-2 text-gray-500">Yes, absolutely.</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}