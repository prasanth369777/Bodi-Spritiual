import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ClassesSection = () => {
  const [selectedPath, setSelectedPath] = useState('all');

  const classesData = [
    {
      id: 'online',
      type: 'Online Classes',
      subtitle: 'Learn From Anywhere',
      description: 'Flexible online modules giving you seamless access to live and recorded transmissions, paired with global community support.',
      features: [
        'Learn from anywhere in the world',
        'Access recorded and live sessions 24/7',
        'Dedicated online community support'
      ],
      badge: 'Digital Sanctuary',
      ctaText: 'Register for Online',
      accentColor: 'from-amber-500/20 to-orange-500/20'
    },
    {
      id: 'inperson',
      type: 'In-Person Classes',
      subtitle: 'Immersive Sanctuary Experience',
      description: 'Direct, hands-on guidance from Vinodhan in an immersive environment designed for deep meditation and personal transformation.',
      features: [
        'Direct guidance and transmission from Vinodhan',
        'Deeply immersive retreat experience',
        'Personalized attention and direct Q&A'
      ],
      badge: 'Sanctuary Retreat',
      ctaText: 'Join In-Person',
      accentColor: 'from-stone-800 to-stone-900'
    }
  ];

  return (
    <section id="classes" className="relative w-full bg-stone-50 font-poppins py-32 lg:py-40 overflow-hidden">
      
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-amber-100/60 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-orange-50/50 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-900 border border-amber-200 mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
                Classes & Events — Join the Path
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold tracking-tight text-stone-950 mb-6 leading-[1.08]">
              Online and In-Person Training <br />
              <span className="font-light italic font-poppins text-amber-600">for Every Seeker</span>
            </h2>

            <p className="text-stone-700 font-inter text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto">
              Bodhi Spiritual Path offers a variety of online and direct classes designed to guide you on your spiritual journey. Whether you are a beginner or an advanced practitioner, our training programs provide authentic teachings, personalized guidance, and a supportive community.
            </p>
          </motion.div>
        </div>

        {/* FILTER TOGGLE BUTTONS */}
        <div className="flex justify-center gap-3 mb-16">
          {[
            { id: 'all', label: 'Choose Your Learning Path' },
            { id: 'online', label: 'Online Only' },
            { id: 'inperson', label: 'In-Person Sanctuary' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPath(tab.id)}
              className={`px-6 py-3 rounded-2xl font-poppins font-semibold text-xs sm:text-sm transition-all shadow-sm ${
                selectedPath === tab.id
                  ? 'bg-stone-950 text-white shadow-lg scale-105'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* CARDS GRID WITH MOTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto items-stretch">
          {classesData.map((item, idx) => {
            if (selectedPath !== 'all' && selectedPath !== item.id) return null;

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/80 shadow-2xl shadow-stone-900/5 flex flex-col justify-between relative overflow-hidden group"
              >
                {/* Decorative top accent glow */}
                <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${item.accentColor}`} />

                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-poppins font-bold text-xs uppercase tracking-wider">
                      {item.badge}
                    </span>
                    <span className="text-stone-400 font-poppins font-semibold text-xs">Tier 0{idx + 1}</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-poppins font-bold text-stone-950 mb-3 tracking-tight">
                    {item.type}
                  </h3>

                  <p className="text-amber-600 font-poppins font-semibold text-sm mb-6">
                    {item.subtitle}
                  </p>

                  <p className="text-stone-600 font-inter text-base sm:text-lg leading-relaxed mb-8">
                    {item.description}
                  </p>

                  <ul className="space-y-4 mb-10 pt-6 border-t border-stone-100">
                    {item.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 font-inter text-stone-700 text-sm sm:text-base">
                        <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                          ✓
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-stone-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                  <a
                    href="#contact"
                    className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-stone-950 text-white font-poppins font-semibold text-xs tracking-wider uppercase hover:bg-stone-900 shadow-lg transition-all"
                  >
                    {item.ctaText}
                  </a>
                  <a
                    href="#details"
                    className="w-full sm:w-auto text-center font-poppins font-semibold text-xs tracking-wider uppercase text-stone-600 hover:text-stone-950 transition-colors"
                  >
                    Learn More →
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* BOTTOM GLOBAL ACTION BUTTONS */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-6"
        >
          <a
            href="#upcoming"
            className="group inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-stone-950 text-white font-poppins font-bold text-sm tracking-wide shadow-xl hover:bg-stone-900 hover:scale-105 transition-all"
          >
            <span>[ View Upcoming Classes → ]</span>
          </a>

          <a
            href="#register"
            className="group inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-amber-500 text-stone-950 font-poppins font-bold text-sm tracking-wide shadow-xl shadow-amber-500/20 hover:bg-amber-400 hover:scale-105 transition-all"
          >
            <span>[ Register Now → ]</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default ClassesSection;