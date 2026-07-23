import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdvancedTeachings = () => {
  const [activePractice, setActivePractice] = useState(0);

  const practices = [
    {
      title: "Practice of Chenrezig (Avalokiteshvara)",
      badge: "Accessible Depth",
      description: "This accessible practice can ultimately lead to deep realization.",
      quote: "This concise form can lead to the same profound results as far more elaborate practices.",
      attribution: "— Shamar Rinpoche",
      detail: "The meditation-recitation of four-armed Chenrezig is approachable yet carries the full transmission weight for attaining profound realizations."
    },
    {
      title: "Mahamudra — The Great Seal",
      badge: "Ultimate Realization",
      description: "For advanced students, we offer profound practices from the Karma Kagyu lineage.",
      quote: "Direct transmission of recognizing the luminous, empty nature of ordinary awareness.",
      attribution: "— Lineage Transmission",
      detail: "Mahamudra represents the pinnacle of meditation practice in our tradition, focusing entirely on realizing the true nature of mind."
    },
    {
      title: "Personalized Practices",
      badge: "Individual Guidance",
      description: "Practices chosen for individuals based on their unique qualities and attitudes.",
      quote: "Customized instruction under the direct supervision of a qualified root master.",
      attribution: "— Direct Mentorship",
      detail: "As practitioners progress, unique mental tendencies require specialized methods tailored precisely to ensure steady and unobstructed spiritual growth."
    }
  ];

  return (
    <section className="relative w-full bg-stone-950 text-white font-poppins py-32 lg:py-40 overflow-hidden">
      
      {/* Background Animated Gradient Orbs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1], 
          opacity: [0.15, 0.25, 0.15],
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-amber-600/20 rounded-full blur-[140px] pointer-events-none" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2], 
          opacity: [0.1, 0.2, 0.1],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-10 w-[600px] h-[600px] bg-orange-700/15 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
                Advanced Practices — For Dedicated Practitioners
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold tracking-tight text-white mb-6 leading-[1.08]">
              Lineage Practices and <br />
              <span className="font-light italic text-amber-500">Personalized Guidance</span>
            </h2>

            <p className="text-stone-300 font-inter text-lg sm:text-xl leading-relaxed max-w-2xl">
              For those who have completed sufficient training, we offer deeper practices requiring personal guidance from a qualified master.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <a 
              href="#contact"
              className="group inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-amber-500 text-stone-950 font-poppins font-bold text-sm tracking-wide shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:scale-105 transition-all"
            >
              <span>[ Learn About Advanced Practices → ]</span>
            </a>
          </motion.div>
        </div>

        {/* INTERACTIVE MOTION GRID / SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Navigation Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {practices.map((item, idx) => (
              <motion.button
                key={idx}
                onClick={() => setActivePractice(idx)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`text-left p-6 sm:p-8 rounded-3xl transition-all border relative overflow-hidden flex flex-col justify-between ${
                  activePractice === idx 
                    ? 'bg-stone-900 border-amber-500/60 shadow-2xl shadow-amber-500/10' 
                    : 'bg-stone-900/40 border-stone-800/80 hover:border-stone-700 text-stone-400'
                }`}
              >
                {activePractice === idx && (
                  <motion.div 
                    layoutId="activeGlow"
                    className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-transparent to-transparent pointer-events-none" 
                  />
                )}

                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-3">
                    <span className={`text-xs font-poppins font-semibold uppercase tracking-wider ${activePractice === idx ? 'text-amber-400' : 'text-stone-500'}`}>
                      0{idx + 1} • {item.badge}
                    </span>
                    {activePractice === idx && (
                      <motion.div 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-2 h-2 rounded-full bg-amber-500 shadow-md shadow-amber-500" 
                      />
                    )}
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-poppins font-bold tracking-tight ${activePractice === idx ? 'text-white' : 'text-stone-300'}`}>
                    {item.title}
                  </h3>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Dynamic Content Card with Motion Animations */}
          <div className="lg:col-span-7">
            <div className="h-full bg-stone-900/80 border border-stone-800 rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden backdrop-blur-2xl shadow-2xl flex flex-col justify-between">
              
              {/* Absolute background accent */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePractice}
                  initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="flex flex-col justify-between h-full space-y-8"
                >
                  <div>
                    <span className="px-4 py-1.5 rounded-full bg-amber-500/15 text-amber-300 text-xs font-poppins font-bold uppercase tracking-widest inline-block mb-6">
                      {practices[activePractice].badge} Transmission
                    </span>

                    <h3 className="text-3xl sm:text-4xl font-poppins font-bold text-white mb-6 leading-tight">
                      {practices[activePractice].title}
                    </h3>

                    <p className="text-stone-300 font-inter text-lg sm:text-xl leading-relaxed mb-8">
                      {practices[activePractice].description}
                    </p>

                    <div className="p-6 sm:p-8 rounded-2xl bg-stone-950/80 border border-stone-800/80 relative shadow-inner mb-6">
                      <span className="absolute -top-3 left-6 px-3 py-0.5 rounded bg-amber-500 text-stone-950 font-poppins font-bold text-[10px] uppercase tracking-wider">
                        Master Guidance
                      </span>
                      <p className="text-amber-200/90 font-serif italic text-base sm:text-lg mb-3">
                        &ldquo;{practices[activePractice].quote}&rdquo;
                      </p>
                      <p className="text-stone-400 font-poppins text-xs font-semibold tracking-wider text-right">
                        {practices[activePractice].attribution}
                      </p>
                    </div>

                    <p className="text-stone-400 font-inter text-sm sm:text-base leading-relaxed">
                      {practices[activePractice].detail}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-stone-800 flex items-center justify-between text-xs font-inter text-stone-500">
                    <span>Bodhi Spiritual Path • Advanced Tier</span>
                    <span className="text-amber-400 font-semibold tracking-wider uppercase">Master-Led Curriculum</span>
                  </div>
                </motion.div>
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AdvancedTeachings;