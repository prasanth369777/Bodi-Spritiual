import React, { useState } from "react";
import { motion } from "framer-motion";
import healerPortrait from "../assets/vinodhanmaster.jpg";

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState('foundation');

  const curriculum = {
    foundation: {
      title: "Foundation Stage",
      subtitle: "Building the Groundwork",
      desc: "Establish your daily practice with timeless introductory methods designed to calm the restless mind.",
      items: [
        "The Four Thoughts That Turn the Mind",
        "Refuge and the Three Jewels",
        "Calm-Abiding (Shamatha) Meditation"
      ]
    },
    core: {
      title: "Core Practices",
      subtitle: "Awakening the Heart",
      desc: "Deepen your practice by developing profound empathy, emotional resilience, and clear insight.",
      items: [
        "Bodhicitta (Mind of Awakening)",
        "Tonglen (Giving and Taking Practice)",
        "Insight (Vipashyana) Meditation"
      ]
    },
    advanced: {
      title: "Advanced Practices",
      subtitle: "Direct Realization",
      desc: "Engage in advanced lineage transmissions and personalized one-on-one mentorship.",
      items: [
        "Personalized Guidance & Mentorship",
        "Mahamudra (Great Seal) Instructions",
        "Advanced Lineage Transmissions"
      ]
    }
  };

  const philosophies = [
    { title: "Mindfulness", desc: "Cultivate unbroken awareness in every moment of daily life." },
    { title: "Compassion", desc: "Develop an open, warm, and caring heart toward all beings." },
    { title: "Wisdom", desc: "See clearly through illusions to discover ultimate truth." },
    { title: "Community", desc: "Walk the spiritual path together in mutual support." },
  ];

  const lineageHighlights = [
    "Authentic Dharma transmission passed down unbroken",
    "Teachings meticulously compiled by Shamar Rinpoche",
    "Step-by-step structured curriculum for modern lives",
    "Deeply rooted in ancient Karma Kagyu wisdom"
  ];

  const whyChoose = [
    { title: "Authentic Teachings", desc: "Rooted firmly in genuine Dharma lineage, guaranteeing true spiritual navigation." },
    { title: "Expert Guidance", desc: "Learn directly from Vinodhan, an experienced teacher dedicated to your awakening." },
    { title: "Flexible Learning", desc: "Seamlessly choose between immersive online modules and in-person sanctuary classes." },
    { title: "Supportive Community", desc: "Connect with a worldwide network of dedicated seekers walking side by side." },
  ];

  return (
    <section id="about" className="relative w-full bg-stone-50 font-poppins py-28 lg:py-36 overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-0 w-[800px] h-[800px] bg-amber-100/30 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[800px] h-[800px] bg-stone-200/40 rounded-full blur-[160px] pointer-events-none" />

      {/* Container Width: max-w-[1600px] */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* SECTION 1: MAIN ABOUT INTRO */}
        <div className="text-center max-w-4xl mx-auto mb-20 lg:mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-900 border border-amber-200 mb-6 shadow-sm">
            <svg aria-hidden="true" fill="none" focusable="false" height="14" role="presentation" viewBox="0 0 24 24" width="14" className="text-amber-600 animate-pulse">
              <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.172-5.172l-2.828 2.828m-8 8l-2.828 2.828m0-13.656l2.828 2.828m8 8l2.828 2.828" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
            <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
              About Bodhi Spiritual Path
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold tracking-tight text-stone-950 mb-6 leading-[1.1]">
            Guiding Seekers on the <br />
            <span className="font-light italic text-amber-600">Path to Awakening</span>
          </h2>

          <p className="text-stone-700 font-inter text-lg sm:text-xl leading-relaxed mb-6">
            Bodhi Spiritual Path is a sacred space dedicated to sharing authentic spiritual teachings rooted in ancient wisdom. Founded by Vinodhan, this platform offers a structured curriculum designed to guide individuals on their journey toward inner peace, compassion, and self-realization.
          </p>

          <p className="text-stone-600 font-inter text-base sm:text-lg leading-relaxed">
            Our approach combines timeless Dharma teachings with practical, accessible methods suitable for modern life. Whether you are taking your first step on the spiritual path or deepening an existing practice, we welcome you with open arms.
          </p>
        </div>

        {/* SECTION 2: OUR PHILOSOPHY */}
        <div className="mb-32 bg-white rounded-3xl p-10 sm:p-14 lg:p-20 border border-stone-200/80 shadow-2xl shadow-stone-900/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-5">
              <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-3 block">Our Core Philosophy</span>
              <h3 className="text-3xl sm:text-5xl font-poppins font-bold text-stone-950 mb-6 tracking-tight">
                The Heart of Our Teachings
              </h3>
              <p className="text-stone-700 font-inter text-base sm:text-lg leading-relaxed mb-6">
                At the core of our philosophy is the profound system of Mind Training (Lojong). This powerful practice helps you transform everyday experiences into opportunities for growth, teaching you to work with your mind to overcome habitual patterns and develop a compassionate heart.
              </p>
              <p className="text-stone-600 font-inter text-base leading-relaxed">
                We believe that everyone possesses the potential for enlightenment. Our teachings are designed to unlock that potential through a harmonious blend of study, meditation, and ethical living.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {philosophies.map((item, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -4 }}
                  className="p-8 rounded-3xl bg-stone-50 border border-stone-200/60 flex flex-col justify-between shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
                    <svg aria-hidden="true" fill="none" focusable="false" height="22" role="presentation" viewBox="0 0 24 24" width="22">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-stone-900 text-lg mb-2">{item.title}</h4>
                    <p className="font-inter text-sm text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

        {/* SECTION 3: MEET VINODHAN (WITH IMPORTED IMAGE) */}
        <div className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative z-10 w-full max-w-[420px] lg:max-w-[480px] h-[480px] sm:h-[560px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-200">
               <img 
                 src={healerPortrait} 
                 alt="Vinodhan - Bodhi Spiritual Guide" 
                 className="w-full h-full object-cover object-center"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent flex items-end p-8">
                 <div>
                   <p className="text-amber-400 font-poppins font-semibold text-xs tracking-widest uppercase mb-1">Founder & Guide</p>
                   <h4 className="text-white text-3xl font-poppins font-bold">Vinodhan</h4>
                 </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-3 block">Meet Your Teacher</span>
            <h3 className="text-3xl sm:text-5xl font-poppins font-bold text-stone-950 mb-6 tracking-tight">
              Vinodhan — Founder of Bodhi Spiritual Path
            </h3>
            <p className="text-stone-700 font-inter text-base sm:text-lg leading-relaxed mb-6">
              Vinodhan is a dedicated spiritual teacher with a deep commitment to sharing authentic Dharma teachings. With a vision to make spiritual wisdom accessible to all, he created Bodhi Spiritual Path as a platform for transformation and growth.
            </p>
            <p className="text-stone-600 font-inter text-base leading-relaxed mb-10">
              His approach is grounded in the belief that spiritual wisdom should be practical and life-changing. Through online and in-person classes, Vinodhan has guided thousands of students on their journey toward inner peace and awakening.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-white border border-stone-200/85 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-red-50 text-red-600">
                  <svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20">
                    <path d="M23 7l-7 5 7 5V7zM14 5H3a2 2 0 00-2 2v10a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-poppins font-bold text-stone-950 text-lg">255K+</h5>
                  <p className="text-xs font-inter text-stone-500">YouTube Subscribers</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-stone-200/85 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-amber-50 text-amber-600">
                  <svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-poppins font-bold text-stone-950 text-lg">22M+</h5>
                  <p className="text-xs font-inter text-stone-500">Total Views</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-stone-200/85 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
                  <svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20">
                    <path d="M4 19.5A2.5 2.5 0 016.5 17H20m-16-13h14.5a2.5 2.5 0 012.5 2.5v12a2.5 2.5 0 01-2.5 2.5H4a2 2 0 01-2-2v-14a2 2 0 012-2z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-poppins font-bold text-stone-950 text-lg">2,000+</h5>
                  <p className="text-xs font-inter text-stone-500">Teaching Videos</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-stone-200/85 shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                  <svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h5 className="font-poppins font-bold text-stone-950 text-lg">Global</h5>
                  <p className="text-xs font-inter text-stone-500">Community of Seekers</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* SECTION 4: OUR LINEAGE */}
        <div className="mb-32 bg-stone-900 text-white rounded-3xl p-10 sm:p-14 lg:p-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-400 mb-3 block">Sacred Roots</span>
              <h3 className="text-3xl sm:text-5xl font-poppins font-bold text-white mb-6 tracking-tight">
                Our Authentic Lineage
              </h3>
              <p className="text-stone-300 font-inter text-base sm:text-lg leading-relaxed mb-6">
                The Bodhi Spiritual Path is rooted in the authentic Karma Kagyu lineage of Tibetan Buddhism. Our teachings, compiled by Shamar Rinpoche, are meticulously designed for the modern practitioner, guiding you step-by-step from foundational concepts to advanced practices.
              </p>
              <p className="text-stone-400 font-inter text-base leading-relaxed mb-10">
                We honor this rich tradition while making the teachings relevant and applicable to contemporary life. This authenticity is the foundation of everything we offer.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {lineageHighlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-3.5">
                    <svg aria-hidden="true" fill="none" focusable="false" height="20" role="presentation" viewBox="0 0 24 24" width="20" className="text-amber-400 shrink-0">
                      <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    <span className="text-sm sm:text-base font-inter text-stone-200 font-medium">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md flex flex-col gap-6 text-center w-full max-w-lg">
                <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
                  <svg aria-hidden="true" fill="none" focusable="false" height="32" role="presentation" viewBox="0 0 24 24" width="32">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-poppins font-bold text-xl text-white mb-3">Karma Kagyu Tradition</h4>
                  <p className="font-inter text-sm text-stone-400 leading-relaxed">
                    A lineage renowned for its direct oral instructions and emphasis on deep meditative practice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 5: WHAT WE OFFER (CURRICULUM TABS) */}
        <div className="mb-32 text-center">
          <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-3 block">Curriculum Overview</span>
          <h3 className="text-3xl sm:text-6xl font-poppins font-bold text-stone-950 mb-4 tracking-tight">
            What We Offer
          </h3>
          <p className="text-stone-600 font-inter text-lg max-w-2xl mx-auto mb-12">
            A complete spiritual curriculum designed to support you at every stage of your journey.
          </p>

          {/* Tab Navigation Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.keys(curriculum).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-8 py-4 rounded-2xl font-poppins font-semibold text-base transition-all shadow-sm ${
                  activeTab === key
                    ? 'bg-stone-950 text-white shadow-xl scale-105'
                    : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {curriculum[key].title}
              </button>
            ))}
          </div>

          {/* Active Tab Content Card */}
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-4xl mx-auto bg-white rounded-3xl p-10 sm:p-14 border border-stone-200/80 shadow-2xl text-left"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-poppins font-bold uppercase tracking-wide">
                {curriculum[activeTab].subtitle}
              </span>
            </div>
            <h4 className="text-3xl sm:text-4xl font-poppins font-bold text-stone-950 mb-4">
              {curriculum[activeTab].title}
            </h4>
            <p className="text-stone-600 font-inter text-lg mb-8 leading-relaxed">
              {curriculum[activeTab].desc}
            </p>

            <div className="space-y-4">
              {curriculum[activeTab].items.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-stone-50 border border-stone-200/60 flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold shrink-0">
                    {idx + 1}
                  </div>
                  <span className="font-poppins font-semibold text-stone-900 text-base sm:text-lg">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* SECTION 6: OUR VISION & MISSION */}
        <div className="mb-32 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="p-10 sm:p-14 rounded-3xl bg-white border border-stone-200/80 shadow-xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-3 block">Our Vision</span>
              <h3 className="text-3xl sm:text-4xl font-poppins font-bold text-stone-950 mb-4 tracking-tight">
                Making Wisdom Accessible
              </h3>
              <p className="text-stone-600 font-inter text-base sm:text-lg leading-relaxed mb-6">
                We envision a world where spiritual wisdom is accessible to all who seek it. Our mission is to provide authentic teachings that empower individuals to discover their true nature and live with compassion, clarity, and purpose.
              </p>
            </div>
            <div className="flex items-center gap-2 text-stone-900 font-poppins font-bold text-base">
              <svg aria-hidden="true" fill="none" focusable="false" height="18" role="presentation" viewBox="0 0 24 24" width="18" className="text-amber-600">
                <path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.172-5.172l-2.828 2.828m-8 8l-2.828 2.828m0-13.656l2.828 2.828m8 8l2.828 2.828" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
              <span>Empowering Individual Transformation</span>
            </div>
          </div>

          <div className="p-10 sm:p-14 rounded-3xl bg-amber-950 text-white shadow-2xl flex flex-col justify-between">
            <div>
              <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-400 mb-3 block">Our Core Mission</span>
              <h3 className="text-3xl sm:text-4xl font-poppins font-bold text-white mb-6 tracking-tight">
                Guided by Purpose
              </h3>
              <ul className="space-y-4">
                {[
                  "Share authentic Dharma teachings worldwide",
                  "Make spirituality accessible and practical for daily life",
                  "Build a supportive, compassionate global community",
                  "Guide seekers step-by-step on the path to true awakening"
                ].map((mission, idx) => (
                  <li key={idx} className="flex items-center gap-3 font-inter text-base sm:text-lg text-stone-200">
                    <svg aria-hidden="true" fill="none" focusable="false" height="18" role="presentation" viewBox="0 0 24 24" width="18" className="text-amber-400 shrink-0">
                      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                    <span>{mission}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-inter text-stone-400">
              <span>Bodhi Spiritual Path</span>
              <span className="text-amber-400 font-semibold">Verified Mission</span>
            </div>
          </div>
        </div>

        {/* SECTION 7 & 8: WHY WALK THIS PATH & COMMUNITY IMPACT */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-3 block">Why Choose Us</span>
            <h3 className="text-3xl sm:text-6xl font-poppins font-bold text-stone-950 mb-4 tracking-tight">
              Why Walk This Path?
            </h3>
            <p className="text-stone-600 font-inter text-lg">
              Join thousands of practitioners who have found clarity, peace, and structured guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChoose.map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -6 }}
                className="p-10 rounded-3xl bg-white border border-stone-200/80 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-poppins font-bold text-xl mb-6 shadow-sm">
                    0{idx + 1}
                  </div>
                  <h4 className="font-poppins font-bold text-stone-950 text-xl mb-3">{item.title}</h4>
                  <p className="font-inter text-sm sm:text-base text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;