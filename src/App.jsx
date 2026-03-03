import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import CoreFeatures from "./components/CoreFeatures";
import AdvancedFeatures from "./components/AdvancedFeatures";
import Demo from "./components/Demo";
import HowItWorks from "./components/HowItWorks";
import UseCases from "./components/UseCases";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Stats from "./components/Stats";
import Blog from "./components/Blog";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider>
      <div className="bg-white dark:bg-[#0B0F19] text-gray-900 dark:text-white transition duration-300">        
        {/* Sticky Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="pt-20">
          <Hero />
          <TrustedBy />
          <Problem />
          <Solution />
          <CoreFeatures />
          <AdvancedFeatures />
          <Demo />
          <HowItWorks />
          <UseCases />
          <Pricing />
          <Testimonials />
          <Stats />
          <Blog />
          <FAQ />
          <CTA />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
}