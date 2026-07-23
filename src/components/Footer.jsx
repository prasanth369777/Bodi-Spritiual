import React, { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Copy,
  Check
} from "lucide-react";

const HealingFooter = () => {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("bodispritiualpath@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative bg-[#1c1917] text-[#E7E5E4] font-poppins pt-28 pb-12 overflow-hidden selection:bg-amber-900 selection:text-amber-100">
      
      {/* --- BACKGROUND ATMOSPHERE (NO BLUR, NO NOISE) --- */}
      <div className="absolute inset-0 pointer-events-none bg-[#1c1917]"></div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* --- TOP: BIG CTA --- */}
        <div className="mb-24 flex flex-col items-start">
          <div className="flex items-center gap-2 mb-8 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="text-xs font-poppins font-semibold uppercase tracking-widest text-stone-300">
              Open for Teachings & Classes
            </span>
          </div>

          <div
            className="group relative inline-block cursor-pointer"
            onClick={handleCopy}
          >
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-poppins font-bold text-[#E7E5E4] tracking-tight group-hover:text-stone-400 transition-colors duration-300 leading-[1.08]">
              Begin Your <br/>
              <span className="font-light italic text-amber-500 group-hover:text-[#E7E5E4] transition-colors duration-300">Spiritual Path.</span>
            </h2>

            {/* Hover Tooltip */}
            <div className="absolute top-1/2 left-full ml-8 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 hidden lg:block">
              <div className="bg-[#E7E5E4] text-[#1c1917] px-6 py-3 rounded-full flex items-center gap-3 text-xs font-poppins font-bold uppercase tracking-widest shadow-xl transform translate-x-4 group-hover:translate-x-0 transition-transform">
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 text-[#1c1917]" />
                )}
                <span>
                  {copied ? "Email Copied" : "Copy Email"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* --- MIDDLE: GRID LINKS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/10 pt-16 pb-24 font-inter">
          
          {/* Brand / Mission */}
          <div className="space-y-6">
            <div className="text-xl font-poppins font-bold text-stone-200">
                <span>Bodhi Spiritual Path</span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed max-w-xs font-inter">
              Rooted in the authentic Karma Kagyu lineage, compiled by Shamar Rinpoche. Guiding seekers from foundational concepts to advanced realization.
            </p>
            <div className="flex flex-col gap-2.5 pt-2 font-inter text-sm">
               <a href="mailto:bodispritiualpath@gmail.com" className="text-stone-300 hover:text-amber-400 transition-colors">
                  bodispritiualpath@gmail.com
               </a>
               <a href="https://vinodhan.com" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-amber-400 transition-colors">
                  vinodhan.com
               </a>
            </div>
          </div>

          {/* Curriculum */}
          <div>
            <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-8">
              Curriculum
            </h4>
            <ul className="space-y-4 font-inter text-sm">
              {[
                "Foundation Stage",
                "Mind Training (Lojong)",
                "Calm-Abiding (Shamatha)",
                "Insight Meditation (Vipashyana)",
                "Mahamudra (Great Seal)",
                "Personalized Guidance"
              ].map((item) => (
                <li key={item}>
                  <a href="#teachings" className="text-stone-300 hover:text-white flex items-center gap-2 group transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-8">
              Explore
            </h4>
            <ul className="space-y-4 font-inter text-sm">
              {[
                { name: "About Vinodhan", href: "#about" },
                { name: "Our Lineage", href: "#about" },
                { name: "Online Classes", href: "#classes" },
                { name: "In-Person Sanctuary", href: "#classes" },
                { name: "Video Library", href: "#resources" }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-stone-300 hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-8">
              Community & Social
            </h4>
            <ul className="space-y-4 font-inter text-sm">
              <li>
                <a href="https://www.youtube.com/@bodispritiualpath" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition-colors">
                  YouTube (255K+)
                </a>
              </li>
              <li>
                <a href="https://instagram.com/vinodhan.b" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://facebook.com/Bodhispiritiualpath" target="_blank" rel="noopener noreferrer" className="text-stone-300 hover:text-white transition-colors">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* --- BOTTOM: INFO BAR --- */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-[11px] font-poppins font-semibold uppercase tracking-widest text-stone-400 gap-6">
          
          <div className="flex flex-col md:flex-row gap-6 md:gap-12 text-center md:text-left">
            <span>Global Seekers Network</span>
            <span>{time} IST</span>
          </div>

          <div className="flex gap-8">
             <a href="#privacy" className="hover:text-stone-200 transition-colors">Privacy Policy</a>
             <a href="#terms" className="hover:text-stone-200 transition-colors">Terms of Service</a>
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 hover:text-white transition-colors group"
          >
            Back to Top <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Decor */}
        <div className="mt-12 text-center">
           <p className="text-xs text-stone-500 font-inter">
             Made for Universal Awakening &amp; Compassion
           </p>
        </div>

      </div>
    </footer>
  );
};

export default HealingFooter;