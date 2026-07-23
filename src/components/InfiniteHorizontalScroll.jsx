import React from "react";
import { ArrowRight } from "lucide-react";

// Partner names and categories without image URLs
const partners = [
  { 
    name: "Yoga Alliance", 
    category: "Global Certification" 
  },
  { 
    name: "Siddha Research", 
    category: "Ancient Lineage" 
  },
  { 
    name: "Sound Healing Fed", 
    category: "Vibrational Therapy" 
  },
  { 
    name: "Ayurveda Council", 
    category: "Traditional Medicine" 
  },
  { 
    name: "Zen Society", 
    category: "Mindfulness Academy" 
  },
  { 
    name: "Pranic Energy Org", 
    category: "Subtle Body Work" 
  },
  { 
    name: "Holistic Health Board", 
    category: "Verified Standard" 
  },
];

const InfiniteHorizontalScroll = () => {
  // Triple the list for smooth infinite scrolling
  const repeatedPartners = [...partners, ...partners, ...partners];

  return (
    <section className="relative py-28 lg:py-36 bg-white overflow-hidden font-poppins selection:bg-amber-100 selection:text-stone-900">
      
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-amber-50/50 rounded-full blur-[140px] pointer-events-none" />

      {/* --- HEADER --- */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 mb-16 md:mb-20 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 mb-6 shadow-sm">
            <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
              Accreditations & Lineage
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-poppins font-bold text-stone-900 tracking-tight leading-[1.1]">
            Recognized by global <br />
            <span className="font-light italic tracking-normal text-amber-600">wellness councils.</span>
          </h2>
        </div>

        <div className="flex flex-col items-start lg:items-end text-left lg:text-right">
          <p className="text-stone-600 text-sm md:text-base font-inter max-w-md leading-relaxed mb-6">
            Vinodhan’s teachings unite strict ancient Siddha methodologies with modern accredited certification standards.
          </p>
          <div className="flex items-center gap-2 text-stone-900 text-xs font-poppins font-bold uppercase tracking-widest group cursor-pointer hover:text-amber-600 transition-colors">
            View All Accreditations <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform text-amber-600" />
          </div>
        </div>
      </div>

      {/* --- TRUST METRICS BAR --- */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mb-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col gap-1 shadow-sm">
          <h4 className="font-poppins font-bold text-stone-900 text-lg">100% Verified</h4>
          <p className="text-xs font-inter text-stone-500">Authentic lineage-backed practices</p>
        </div>

        <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col gap-1 shadow-sm">
          <h4 className="font-poppins font-bold text-stone-900 text-lg">Global Standards</h4>
          <p className="text-xs font-inter text-stone-500">Recognized international framework</p>
        </div>

        <div className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col gap-1 shadow-sm">
          <h4 className="font-poppins font-bold text-stone-900 text-lg">Certified Paths</h4>
          <p className="text-xs font-inter text-stone-500">Structured growth for practitioners</p>
        </div>
      </div>

      {/* --- TICKER --- */}
      <div className="w-full border-t border-b border-stone-200 bg-stone-50/50 backdrop-blur-md py-6">
        <div className="relative flex overflow-hidden group">
          
          {/* Gradient Masks for Soft Edges */}
          <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

          {/* Scrolling Content */}
          <div className="flex animate-marquee group-hover:paused items-center gap-6 px-4">
            {repeatedPartners.map((item, idx) => (
              <div
                key={`${item.name}-${idx}`}
                className="relative flex-shrink-0 w-[260px] md:w-[300px] bg-white rounded-3xl border border-stone-200/80 shadow-md p-6 flex flex-col justify-center gap-1 group/item hover:border-amber-400 hover:shadow-xl transition-all duration-500"
              >
                <span className="text-[10px] font-poppins font-semibold text-amber-600 uppercase tracking-widest">
                  {item.category}
                </span>
                <h3 className="text-sm md:text-base font-poppins font-bold text-stone-900 tracking-tight">
                  {item.name}
                </h3>
                <span className="text-[11px] font-inter text-stone-400 mt-1">
                  Official Partner
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- FOOTER META --- */}
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-poppins font-medium text-stone-500">
        <span>Accredited since 2018 across multiple disciplines</span>
        <span className="text-stone-900 font-semibold">
          Global Wellness Standard • Fully Verified
        </span>
      </div>

      <style>{`
        .paused {
          animation-play-state: paused;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }

        .animate-marquee {
          animation: marquee 50s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
};

export default InfiniteHorizontalScroll;