export default function TrustedBy() {
  const logos = [
    { src: "/logos/google.png", alt: "Google" },
    { src: "/logos/microsoft.png", alt: "Microsoft" },
    { src: "/logos/stripe.png", alt: "Stripe" },
    { src: "/logos/slack.png", alt: "Slack" },
    { src: "/logos/notion.png", alt: "Notion" },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-[#0B0F19] border-y border-gray-200 dark:border-gray-800 transition">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Heading */}
        <p className="text-sm uppercase tracking-widest text-gray-500 dark:text-gray-400">
          Trusted by innovative teams worldwide
        </p>

        {/* Logos Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex justify-center items-center"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-10 object-contain opacity-100 hover:opacity-100 hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}