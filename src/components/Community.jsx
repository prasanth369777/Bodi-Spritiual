import React from 'react';
import { motion } from 'framer-motion';
import { 
  Youtube, 
  Instagram, 
  Facebook, 
  Twitter, 
  Mail, 
  Globe, 
  ArrowRight, 
  Users, 
  Video, 
  Eye, 
  BookOpen, 
  MapPin 
} from 'lucide-react';

const CommunitySection = () => {
  const socials = [
    {
      platform: "YouTube",
      handle: "@bodispritiualpath",
      desc: "255K+ subscribers • Daily teachings • Live sessions",
      icon: Youtube,
      color: "bg-red-600 text-white hover:bg-red-500",
      border: "border-red-200",
      url: "https://www.youtube.com/@bodispritiualpath"
    },
    {
      platform: "Instagram",
      handle: "@vinodhan.b",
      desc: "Daily inspiration • Spiritual insights • Behind-the-scenes",
      icon: Instagram,
      color: "bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white hover:opacity-90",
      border: "border-pink-200",
      url: "https://instagram.com"
    },
    {
      platform: "Facebook",
      handle: "/Bodhispiritiualpath",
      desc: "Community discussions • Event updates • Support",
      icon: Facebook,
      color: "bg-blue-600 text-white hover:bg-blue-500",
      border: "border-blue-200",
      url: "https://facebook.com"
    },
    {
      platform: "Twitter (X)",
      handle: "@bvinod871",
      desc: "Quick insights • Teaching updates • Announcements",
      icon: Twitter,
      color: "bg-stone-900 text-white border border-stone-800 hover:bg-stone-800",
      border: "border-stone-200",
      url: "https://twitter.com"
    },
    {
      platform: "Email",
      handle: "bodispritiualpath@gmail.com",
      desc: "Direct inquiries • Registration • Support",
      icon: Mail,
      color: "bg-amber-600 text-white hover:bg-amber-500",
      border: "border-amber-200",
      url: "mailto:bodispritiualpath@gmail.com"
    },
    {
      platform: "Website",
      handle: "vinodhan.com",
      desc: "Full curriculum • Class registration • Resources",
      icon: Globe,
      color: "bg-emerald-700 text-white hover:bg-emerald-600",
      border: "border-emerald-200",
      url: "https://vinodhan.com"
    }
  ];

  const stats = [
    { label: "YouTube Subscribers", value: "255K+", icon: Video },
    { label: "Total Views", value: "22M+", icon: Eye },
    { label: "Teaching Videos", value: "2,000+", icon: BookOpen },
    { label: "Global Community", value: "Active", icon: Users },
    { label: "Countries Reached", value: "100+", icon: MapPin },
    { label: "Events & Sessions", value: "LIVE", icon: Youtube }
  ];

  return (
    <section id="community" className="relative w-full bg-white text-stone-900 font-poppins py-32 lg:py-40 overflow-hidden">
      
      {/* Background Ambience Glows */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-amber-200/50 rounded-full blur-[160px] pointer-events-none" 
      />
      <motion.div 
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-red-200/40 rounded-full blur-[160px] pointer-events-none" 
      />

      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16 relative z-10">
        
        {/* SECTION 1: COMMUNITY OVERVIEW */}
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 text-amber-900 border border-amber-200 mb-6 shadow-sm">
              <Users size={16} className="text-amber-600" />
              <span className="text-xs font-poppins font-semibold uppercase tracking-widest">
                Join a Global Family of Seekers
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold tracking-tight text-stone-950 mb-6 leading-[1.08]">
              Community — <br />
              <span className="font-light italic text-amber-600">Walk the Path Together</span>
            </h2>

            <p className="text-stone-700 font-inter text-lg sm:text-xl leading-relaxed mb-6">
              The Bodhi Spiritual Path is more than just teachings—it's a vibrant, supportive community of seekers from around the world. Together, we walk the path of awakening, sharing insights, supporting one another, and growing in wisdom and compassion.
            </p>

            <p className="text-stone-600 font-inter text-base sm:text-lg leading-relaxed">
              Whether you're just beginning your journey or have been practicing for years, you'll find a welcoming home here. Our community is built on mutual respect, genuine connection, and a shared commitment to spiritual growth.
            </p>
          </motion.div>
        </div>

        {/* SECTION 2: COMMUNITY STATS GRID */}
        <div className="mb-32">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-2 block">By the Numbers</span>
            <h3 className="text-3xl sm:text-4xl font-poppins font-bold text-stone-950">Our Growing Community</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((st, idx) => {
              const IconComp = st.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-8 rounded-3xl bg-stone-50 border border-stone-200/80 backdrop-blur-xl shadow-xl flex items-center gap-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200">
                    <IconComp size={24} />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-2xl sm:text-3xl text-stone-950 mb-1">{st.value}</h4>
                    <p className="font-inter text-xs text-stone-500 uppercase tracking-widest">{st.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: CONNECT WITH US (SOCIAL CHANNELS) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-poppins font-bold uppercase tracking-widest text-amber-600 mb-2 block">Find Us on Social Media</span>
            <h3 className="text-3xl sm:text-5xl font-poppins font-bold text-stone-950 mb-4">Connect With Our Community</h3>
            <p className="text-stone-600 font-inter text-base">Reach out, stay updated, and participate in daily spiritual teachings across platforms.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {socials.map((soc, idx) => {
              const SocIcon = soc.icon;
              return (
                <motion.a
                  key={idx}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  className={`p-8 rounded-3xl bg-white border ${soc.border} shadow-xl flex flex-col justify-between group transition-all`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${soc.color}`}>
                        <SocIcon size={22} />
                      </div>
                      <span className="text-xs font-poppins font-semibold text-stone-400 group-hover:text-amber-600 transition-colors flex items-center gap-1">
                        Connect <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>

                    <h4 className="font-poppins font-bold text-stone-950 text-xl mb-1">{soc.platform}</h4>
                    <p className="font-poppins font-semibold text-xs text-amber-600 mb-4">{soc.handle}</p>
                    <p className="font-inter text-xs sm:text-sm text-stone-600 leading-relaxed">{soc.desc}</p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CommunitySection;