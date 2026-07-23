import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Play,
  Star,
  Clock,
  Radio
} from 'lucide-react';
import healerPortrait from '../assets/vinodhanmaster.jpg'; 

const HealingHero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-white font-poppins flex flex-col justify-center pt-32 pb-16 lg:py-0">
      
      {/* --- BACKGROUND SUBTLE NOISE ONLY --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      </div>

      {/* --- HERO MAIN CONTENT --- */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
        
        {/* LEFT: TEXT CONTENT */}
        <div className="w-full lg:w-[58%] flex flex-col justify-center text-center lg:text-left items-center lg:items-start">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="w-full flex flex-col items-center lg:items-start"
           >
              {/* Urgency Badge Notice */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-2.5 mb-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-poppins font-semibold text-xs tracking-wide bg-amber-50 text-amber-950 border border-amber-300 shadow-sm">
                   <Radio size={13} className="animate-pulse text-red-500 shrink-0" /> 
                   <span>LIVE • 3 Seats Left</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-poppins font-medium text-xs tracking-wide bg-stone-100 text-stone-800 border border-stone-200">
                   <Clock size={13} className="shrink-0 text-stone-600" />
                   <span>Class Starts in 2 Days</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-poppins font-bold tracking-tight leading-[1.08] mb-6 text-stone-950">
                 Discover the <br className="hidden sm:inline" />
                 <span className="font-light italic tracking-normal text-amber-600 relative inline-block mt-1 sm:mt-0">
                   Bodhi Spiritual Path
                   <svg className="absolute w-full h-2.5 md:h-4 -bottom-1 left-0 text-amber-500/40" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 6.99997C58.5021 5.76581 248.358 -1.24195 664.004 5.00007" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg>
                 </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-lg sm:text-xl md:text-2xl font-inter font-normal leading-relaxed mb-8 max-w-2xl text-stone-700">
                 Transform your mind, awaken your heart. <strong className="font-semibold text-stone-950">Guided teachings</strong> by Vinodhan.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch sm:items-center justify-center lg:justify-start">
                 {/* Primary CTA */}
                 <button 
                   onClick={() => document.getElementById('watch')?.scrollIntoView({ behavior: 'smooth' })}
                   className="h-14 px-8 rounded-2xl font-poppins font-bold text-sm tracking-wide shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 bg-stone-950 text-white hover:bg-stone-900"
                 >
                    <div className="w-7 h-7 rounded-full bg-amber-500/30 flex items-center justify-center shrink-0">
                      <Play size={14} className="fill-current text-amber-400 ml-0.5" />
                    </div>
                    <span>Watch Introduction</span>
                 </button>
                 
                 {/* Secondary CTA */}
                 <a 
                   href="#teachings"
                   className="h-14 px-8 rounded-2xl font-poppins font-bold text-sm tracking-wide transition-all border-2 border-stone-300 text-stone-900 hover:bg-stone-50 flex items-center justify-center gap-2.5 group"
                 >
                    <span>Explore Teachings</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                 </a>
              </div>

              {/* Social Proof */}
              <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 pt-8 border-t border-stone-200 w-full justify-center lg:justify-start">
                 <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                       <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-stone-300 flex items-center justify-center font-poppins font-bold text-xs text-stone-700 shadow-inner shrink-0" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces')`, backgroundSize: 'cover' }} />
                    ))}
                 </div>
                 <div className="text-center sm:text-left">
                    <div className="flex text-amber-500 gap-1 mb-1 justify-center sm:justify-start">
                       {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <p className="text-xs sm:text-sm font-inter font-semibold text-stone-800">
                       Trusted by <strong className="font-bold text-amber-700">1,200+ Seekers</strong> worldwide
                    </p>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* RIGHT: INCREASED CONTAINER WIDTH & DECREASED HEIGHT */}
        <div className="w-full lg:w-[42%] relative flex justify-center items-center py-6 lg:py-0">
           <div className="relative z-10 w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[500px] h-[320px] sm:h-[380px] lg:h-[420px] rounded-3xl overflow-hidden shadow-2xl border-4 border-stone-100 bg-stone-100">
              <img 
                 src={healerPortrait} 
                 alt="Vinodhan - Bodhi Spiritual Guide" 
                 className="w-full h-full object-cover object-center"
              />
           </div>
        </div>

      </div>

      {/* --- SCROLL INDICATOR --- */}
      <motion.div 
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 pointer-events-none"
      >
         <span className="text-[9px] font-poppins font-bold uppercase tracking-[0.25em] text-stone-400">Scroll</span>
         <div className="w-px h-6 bg-stone-300" />
      </motion.div>

    </section>
  );
};

export default HealingHero;