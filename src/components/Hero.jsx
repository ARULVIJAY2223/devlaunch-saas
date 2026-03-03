export default function Hero() {
  return (
    <section id="home" className="relative bg-[#0B0F19] text-white overflow-hidden">
      
      {/* Gradient Blur Background */}
      <div className="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/20 blur-[160px] rounded-full"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Launch Your Product <br />
            <span className="bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
              Faster Than Ever
            </span>
          </h1>

          <p className="mt-6 text-gray-400 text-lg max-w-xl">
            DevLaunch helps startups and developers ship, manage, and scale 
            their SaaS products with powerful analytics, automation, and 
            performance tracking — all in one place.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 transition rounded-xl font-semibold shadow-lg shadow-indigo-600/30">
              Get Started
            </button>

            <button className="px-6 py-3 border border-gray-600 hover:border-gray-400 transition rounded-xl font-semibold">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-3xl"></div>

          <img
            src="/dashboard-preview.webp"
            alt="DevLaunch Dashboard Preview"
            className="relative rounded-2xl shadow-2xl border border-gray-800 animate-float"
          />
        </div>
      </div>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}