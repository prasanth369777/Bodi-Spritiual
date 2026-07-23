import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  CheckCircle2, 
  Mail, 
  Calendar,
  Sparkles,
  Youtube,
  Instagram,
  Facebook,
  Twitter,
  Globe
} from "lucide-react"; 

export default function BodhiContact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeInterest, setActiveInterest] = useState(null);

  // Interest Options
  const interests = [
    "Foundation Teachings",
    "Mind Training (Lojong)",
    "Meditation Guidance",
    "Advanced Practices",
    "Online Classes",
    "In-Person Classes"
  ];

  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Sending request...");
    
    const formData = new FormData(event.target);
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE"); 
    if (activeInterest) formData.append("interest", activeInterest);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message Sent Successfully 🙏");
        event.target.reset();
        setActiveInterest(null);
      } else {
        setResult("Something went wrong");
      }
    } catch (error) {
      setResult("Network Error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setResult(""), 5000);
    }
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 bg-[#FDFCF8] overflow-hidden font-poppins selection:bg-amber-100 selection:text-amber-900">
      
      {/* --- BACKGROUND ATMOSPHERE --- */}
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-overlay"></div>
      
      {/* Spiritual Glows */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-amber-100/40 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-stone-100/50 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-50/30 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* LEFT COLUMN: INFO & SOCIAL (Span 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                 <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-white border border-stone-200 rounded-full shadow-sm">
                    <Sparkles size={14} className="text-amber-600 animate-pulse" />
                    <span className="text-xs font-poppins font-bold text-stone-600 uppercase tracking-widest">
                       Bodhi Spiritual Path
                    </span>
                 </div>
                 
                 <h2 className="text-4xl sm:text-6xl lg:text-7xl font-poppins font-bold text-stone-900 leading-[1.08] mb-6 tracking-tight">
                    Connect <br/>
                    <span className="font-light italic text-amber-600">With Us.</span>
                 </h2>
                 
                 <p className="text-stone-600 font-inter text-base sm:text-lg leading-relaxed max-w-md mb-10">
                    Have questions about the teachings or want to join our community? Reach out to us — we're here to guide you on your spiritual journey.
                 </p>

                 {/* Contact Card */}
                 <div className="bg-white p-8 rounded-[2.5rem] border border-stone-200/80 shadow-sm space-y-8">
                    
                    {/* Email */}
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-stone-50 text-stone-700 rounded-2xl border border-stone-100">
                          <Mail className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-1">Email Us</h4>
                          <a href="mailto:bodispritiualpath@gmail.com" className="text-stone-900 text-base sm:text-lg font-poppins font-semibold hover:text-amber-600 transition-colors">
                             bodispritiualpath@gmail.com
                          </a>
                       </div>
                    </div>

                    {/* Website */}
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-stone-50 text-stone-700 rounded-2xl border border-stone-100">
                          <Globe className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-1">Visit Our Website</h4>
                          <a href="https://vinodhan.com" target="_blank" rel="noopener noreferrer" className="text-stone-900 text-base sm:text-lg font-poppins font-semibold hover:text-amber-600 transition-colors">
                             vinodhan.com
                          </a>
                       </div>
                    </div>

                    {/* YouTube */}
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-stone-50 text-stone-700 rounded-2xl border border-stone-100">
                          <Youtube className="w-5 h-5" />
                       </div>
                       <div>
                          <h4 className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-1">YouTube Channel</h4>
                          <a href="https://www.youtube.com/@bodispritiualpath" target="_blank" rel="noopener noreferrer" className="text-stone-900 text-base sm:text-lg font-poppins font-semibold hover:text-amber-600 transition-colors">
                             @bodispritiualpath
                          </a>
                          <p className="text-xs font-inter text-stone-500 mt-0.5">255K+ Subscribers</p>
                       </div>
                    </div>

                 </div>

                 {/* Social Media Links */}
                 <div className="mt-8">
                    <p className="text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-4">Follow Us</p>
                    <div className="flex items-center gap-4">
                       <a href="https://www.youtube.com/@bodispritiualpath" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-white border border-stone-200 rounded-2xl hover:bg-red-50 hover:border-red-200 transition-colors group shadow-sm">
                          <Youtube className="w-5 h-5 text-stone-700 group-hover:text-red-600 transition-colors" />
                       </a>
                       <a href="https://instagram.com/vinodhan.b" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-white border border-stone-200 rounded-2xl hover:bg-pink-50 hover:border-pink-200 transition-colors group shadow-sm">
                          <Instagram className="w-5 h-5 text-stone-700 group-hover:text-pink-600 transition-colors" />
                       </a>
                       <a href="https://facebook.com/Bodhispiritiualpath" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-white border border-stone-200 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-colors group shadow-sm">
                          <Facebook className="w-5 h-5 text-stone-700 group-hover:text-blue-600 transition-colors" />
                       </a>
                       <a href="https://twitter.com/bvinod871" target="_blank" rel="noopener noreferrer" className="p-3.5 bg-white border border-stone-200 rounded-2xl hover:bg-stone-100 hover:border-stone-300 transition-colors group shadow-sm">
                          <Twitter className="w-5 h-5 text-stone-700 group-hover:text-stone-950 transition-colors" />
                       </a>
                    </div>
                 </div>
              </div>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM (Span 7) */}
          <div className="lg:col-span-7 pt-4">
              <div className="bg-white p-8 sm:p-12 lg:p-16 rounded-[2.5rem] shadow-2xl shadow-stone-200/50 border border-stone-200/80 relative overflow-hidden">
                 
                 {/* Decorative Line */}
                 <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-amber-200 to-amber-400"></div>

                 <form onSubmit={onSubmit} className="space-y-8">
                    
                    {/* Header inside form */}
                    <div className="flex items-center gap-2 mb-2">
                       <Calendar className="w-5 h-5 text-amber-600" />
                       <span className="text-xs font-poppins font-bold text-stone-500 uppercase tracking-widest">Get in Touch</span>
                    </div>

                    {/* 1. INPUT FIELDS */}
                    <div className="grid md:grid-cols-2 gap-8">
                       <div className="group">
                          <label className="block text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-2">Your Name</label>
                          <input 
                            type="text" 
                            name="name" 
                            required 
                            placeholder="Enter your name"
                            className="w-full bg-stone-50 font-inter border border-stone-200 rounded-2xl px-5 py-4 text-stone-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
                          />
                       </div>
                       <div className="group">
                          <label className="block text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-2">Email Address</label>
                          <input 
                            type="email" 
                            name="email" 
                            required 
                            placeholder="Enter your email"
                            className="w-full bg-stone-50 font-inter border border-stone-200 rounded-2xl px-5 py-4 text-stone-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm"
                          />
                       </div>
                    </div>

                    {/* 2. INTEREST SELECTION */}
                    <div>
                       <label className="block text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-3">What are you interested in?</label>
                       <div className="flex flex-wrap gap-2.5">
                          {interests.map((item, i) => (
                             <button
                                key={i}
                                type="button"
                                onClick={() => setActiveInterest(item)}
                                className={`
                                  px-5 py-2.5 rounded-xl font-poppins text-xs font-semibold transition-all duration-300 border
                                  ${activeInterest === item 
                                     ? "bg-stone-950 text-white border-stone-950 shadow-md scale-105" 
                                     : "bg-stone-50 text-stone-600 border-stone-200/80 hover:border-amber-400 hover:text-amber-700"
                                  }
                                `}
                             >
                                {item}
                             </button>
                          ))}
                       </div>
                    </div>

                    {/* 3. MESSAGE AREA */}
                    <div>
                        <label className="block text-xs font-poppins font-bold text-stone-400 uppercase tracking-widest mb-2">Your Message</label>
                        <textarea 
                          name="message" 
                          rows={4}
                          placeholder="Tell us how we can help you on your spiritual journey..."
                          className="w-full bg-stone-50 font-inter border border-stone-200 rounded-2xl px-5 py-4 text-stone-900 focus:outline-none focus:border-amber-500 focus:bg-white transition-all text-sm resize-none"
                        ></textarea>
                    </div>

                    {/* 4. SUBMIT BUTTON */}
                    <div className="pt-4 flex items-center justify-between flex-wrap gap-4">
                        {/* Status Message */}
                        <div className="h-6">
                           {result && (
                              <motion.div 
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`flex items-center gap-2 text-sm font-poppins font-bold ${result.includes("Error") || result.includes("Something") || result.includes("Network") ? "text-red-500" : "text-emerald-600"}`}
                              >
                                 <CheckCircle2 className="w-4 h-4" />
                                 {result}
                              </motion.div>
                           )}
                        </div>

                        <button 
                          type="submit" 
                          disabled={isSubmitting}
                          className="group flex items-center gap-3 bg-stone-950 text-white px-8 py-4 rounded-2xl font-poppins font-bold uppercase tracking-widest text-xs hover:bg-amber-600 transition-all shadow-xl hover:shadow-2xl disabled:opacity-50"
                        >
                           <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                           <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                 </form>
              </div>
          </div>

        </div>
      </div>
    </section>
  );
}