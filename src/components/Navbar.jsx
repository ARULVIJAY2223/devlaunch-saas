import { useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/70 dark:bg-[#0B0F19]/80 border-b border-gray-200 dark:border-gray-800 transition">
      
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <a href="#home" className="text-xl font-bold cursor-pointer">
          Dev<span className="text-indigo-600">Launch</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-indigo-600 transition">Features</a>
          <a href="#pricing" className="hover:text-indigo-600 transition">Pricing</a>
          <a href="#blog" className="hover:text-indigo-600 transition">Blog</a>
          <a href="#faq" className="hover:text-indigo-600 transition">FAQ</a>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-800 transition"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {/* CTA */}
          <a
            href="#pricing"
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition shadow-md"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-[#0B0F19] border-t border-gray-200 dark:border-gray-800 px-6 py-6 space-y-6 text-center transition">
          <a href="#features" onClick={() => setMenuOpen(false)} className="block hover:text-indigo-600">Features</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)} className="block hover:text-indigo-600">Pricing</a>
          <a href="#blog" onClick={() => setMenuOpen(false)} className="block hover:text-indigo-600">Blog</a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="block hover:text-indigo-600">FAQ</a>

          <button
            onClick={() => setDark(!dark)}
            className="w-full py-2 rounded-lg bg-gray-200 dark:bg-gray-800"
          >
            Toggle Theme
          </button>

          <a
            href="#pricing"
            onClick={() => setMenuOpen(false)}
            className="block w-full py-2 bg-indigo-600 text-white rounded-lg"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}