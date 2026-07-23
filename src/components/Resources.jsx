import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Youtube, ArrowRight, Eye, Film } from 'lucide-react';

const ResourceSection = () => {
  const [activePlaylist, setActivePlaylist] = useState('All');

  const playlists = [
    'All',
    'Foundation Teachings',
    'Mind Training (Lojong)',
    'Meditation Guidance',
    'Q&A Sessions',
    'Advanced Practices'
  ];

  const videos = [
    {
      title: "Siththarkal Vasiyam: Attama Siththukal & Animal Vasiyam Secrets",
      category: "Advanced Practices",
      views: "610K views",
      duration: "12:07",
      url: "https://youtu.be/-dTW_Xle03Q?si=RrkswbMs9mrA14C2",
      videoId: "-dTW_Xle03Q",
      thumbnail: "https://img.youtube.com/vi/-dTW_Xle03Q/hqdefault.jpg"
    },
    {
      title: "Attractive Man வசிய ஆற்றல்",
      category: "Foundation Teachings",
      views: "8.1K views",
      duration: "5:32",
      url: "https://youtu.be/NcuxzHP1jVw?si=U8SsQatcLE3-yfn3",
      videoId: "NcuxzHP1jVw",
      thumbnail: "https://img.youtube.com/vi/NcuxzHP1jVw/hqdefault.jpg"
    },
    {
      title: "சஞ்சீவினி இரசமணி Original sanjevini Rasamani",
      category: "Mind Training (Lojong)",
      views: "2.3K views",
      duration: "5:44",
      url: "https://youtu.be/bqnHsDllaX4?si=uSulzSNXjtMbGUtd",
      videoId: "bqnHsDllaX4",
      thumbnail: "https://img.youtube.com/vi/bqnHsDllaX4/hqdefault.jpg"
    },
    {
      title: "ONVOI Angel Ritual vinodhan",
      category: "Meditation Guidance",
      views: "28K views",
      duration: "10:50",
      url: "https://youtu.be/TIKMdqkvgp8?si=vji8Dcs1VCU1Nw_7",
      videoId: "TIKMdqkvgp8",
      thumbnail: "https://img.youtube.com/vi/TIKMdqkvgp8/hqdefault.jpg"
    },
    {
      title: "ONV secret ஆன்வ் ரகசியம்",
      category: "Q&A Sessions",
      views: "16K views",
      duration: "12:28",
      url: "https://youtu.be/UDIv2pt04j4?si=54ytahQ7hArnxfMu",
      videoId: "UDIv2pt04j4",
      thumbnail: "https://img.youtube.com/vi/UDIv2pt04j4/hqdefault.jpg"
    }
  ];

  const shorts = [
    { title: "Siththarkal Vasiyam Insights", views: "45K", url: "https://youtu.be/-dTW_Xle03Q?si=RrkswbMs9mrA14C2", videoId: "-dTW_Xle03Q" },
    { title: "Vasiyam Energy Secrets", views: "62K", url: "https://youtu.be/NcuxzHP1jVw?si=U8SsQatcLE3-yfn3", videoId: "NcuxzHP1jVw" },
    { title: "Sanjevini Rasamani Overview", views: "88K", url: "https://youtu.be/bqnHsDllaX4?si=uSulzSNXjtMbGUtd", videoId: "bqnHsDllaX4" },
    { title: "Angel Ritual Guidelines", views: "51K", url: "https://youtu.be/TIKMdqkvgp8?si=vji8Dcs1VCU1Nw_7", videoId: "TIKMdqkvgp8" }
  ];

  const filteredVideos = activePlaylist === 'All' 
    ? videos 
    : videos.filter(v => v.category === activePlaylist);

  const repeatedVideos = [...filteredVideos, ...filteredVideos, ...filteredVideos];

  return (
    <section id="resources" className="relative w-full bg-stone-950 text-white font-poppins py-32 lg:py-40 overflow-hidden">
      
      {/* Background Ambience Orbs */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-0 w-[600px] h-[600px] bg-amber-600/15 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-400 border border-red-500/30 mb-6 backdrop-blur-md">
              <Youtube size={16} className="text-red-500" />
              <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
                📺 Video Teachings
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold tracking-tight text-white mb-6 leading-[1.08]">
              Browse Our Complete <br />
              <span className="font-light italic text-red-500">Video Library</span>
            </h2>

            <p className="text-stone-300 font-inter text-lg sm:text-xl leading-relaxed max-w-2xl">
              Explore authentic teachings from Vinodhan. Our video library covers foundation practices, core teachings, advanced practices, and practical guidance for daily life.
            </p>
          </motion.div>

          {/* YouTube Subscription Action */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a 
              href="https://www.youtube.com/@bodispritiualpath" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-5 rounded-2xl bg-red-600 text-white font-poppins font-bold text-sm tracking-wide shadow-xl shadow-red-600/30 hover:bg-red-500 hover:scale-105 transition-all"
            >
              <Youtube size={20} className="fill-current" />
              <span>[ Subscribe to YouTube Channel → ]</span>
            </a>
          </motion.div>
        </div>

        {/* METRICS BAR */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16 p-8 rounded-3xl bg-stone-900/60 border border-stone-800 backdrop-blur-xl shadow-xl">
          <div className="text-center sm:text-left">
            <h4 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-1">255K+</h4>
            <p className="font-inter text-xs text-stone-400 uppercase tracking-widest">Subscribers Worldwide</p>
          </div>
          <div className="text-center sm:text-left border-y sm:border-y-0 sm:border-x border-stone-800 py-4 sm:py-0 sm:px-6">
            <h4 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-1">22M+</h4>
            <p className="font-inter text-xs text-stone-400 uppercase tracking-widest">Total Channel Views</p>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-1">2,000+</h4>
            <p className="font-inter text-xs text-stone-400 uppercase tracking-widest">In-Depth Teaching Videos</p>
          </div>
        </div>

        {/* FEATURED PLAYLISTS FILTER */}
        <div className="mb-12">
          <p className="font-poppins font-semibold text-xs uppercase tracking-widest text-stone-400 mb-4">Featured Playlists:</p>
          <div className="flex flex-wrap gap-3">
            {playlists.map((playlist) => (
              <button
                key={playlist}
                onClick={() => setActivePlaylist(playlist)}
                className={`px-5 py-2.5 rounded-xl font-poppins font-semibold text-xs sm:text-sm transition-all ${
                  activePlaylist === playlist
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                }`}
              >
                {playlist}
              </button>
            ))}
          </div>
        </div>

        {/* INFINITE HORIZONTAL SCROLL TICKER */}
        <div className="w-full relative overflow-hidden mb-24 py-4">
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-stone-950 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-stone-950 to-transparent z-20 pointer-events-none" />

          <div className="flex animate-marquee group-hover:paused items-center gap-6">
            {repeatedVideos.map((vid, idx) => (
              <a
                key={`${vid.title}-${idx}`}
                href={vid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 w-[320px] sm:w-[380px] bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 shadow-xl group/card hover:border-red-500/60 transition-all duration-500 flex flex-col"
              >
                {/* Thumbnail Container with Correct YouTube Thumbnail URL */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-stone-950">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-700 opacity-90 group-hover/card:opacity-100"
                  />
                  <div className="absolute inset-0 bg-stone-950/20 group-hover/card:bg-transparent transition-colors" />
                  
                  {/* Play Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl scale-90 group-hover/card:scale-100 transition-transform">
                      <Play size={22} className="fill-current ml-1" />
                    </div>
                  </div>

                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-stone-950/80 text-white font-poppins font-bold text-[10px]">
                    {vid.duration}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[10px] font-poppins font-semibold text-red-400 uppercase tracking-widest block mb-2">
                      {vid.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-poppins font-bold text-white tracking-tight leading-snug group-hover/card:text-red-400 transition-colors">
                      {vid.title}
                    </h3>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-800/80 flex items-center justify-between text-xs font-inter text-stone-400">
                    <span className="flex items-center gap-1.5"><Eye size={14} /> {vid.views}</span>
                    <span className="text-red-400 font-semibold group-hover/card:translate-x-1 transition-transform flex items-center gap-1">Watch Video <ArrowRight size={14} /></span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* YOUTUBE SHORTS SECTION */}
        <div className="bg-stone-900/40 border border-stone-800/80 rounded-3xl p-8 sm:p-12 lg:p-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-poppins font-semibold text-red-500 uppercase tracking-widest block mb-1">Quick Insights</span>
              <h3 className="text-2xl sm:text-3xl font-poppins font-bold text-white">Featured YouTube Shorts</h3>
            </div>
            <a 
              href="https://www.youtube.com/@bodispritiualpath/shorts" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-poppins font-semibold text-red-400 hover:text-red-300 transition-colors flex items-center gap-1.5"
            >
              <Film size={16} /> Browse All Shorts →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {shorts.map((short, idx) => (
              <a
                key={idx}
                href={short.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl bg-stone-900 border border-stone-800 hover:border-red-500/50 transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-red-500/10 text-red-400 font-poppins font-bold text-[10px] uppercase tracking-wider">Shorts</span>
                  <span className="text-xs font-inter text-stone-400">{short.views} views</span>
                </div>
                <h4 className="font-poppins font-bold text-white text-base mb-6 group-hover:text-red-400 transition-colors">
                  {short.title}
                </h4>
                <div className="flex items-center gap-2 text-xs font-poppins font-semibold text-red-500">
                  <Play size={12} className="fill-current" /> Watch Short
                </div>
              </a>
            ))}
          </div>
        </div>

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
          animation: marquee 45s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
};

export default ResourceSection;