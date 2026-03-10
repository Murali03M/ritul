import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Calendar, Linkedin, ExternalLink } from 'lucide-react';

const Hero = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16"
    >
      <div className="flex-1 space-y-10">
        
        {/* Minimal availability badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-ash rounded-full text-xs font-semibold tracking-wide text-smoke bg-white">
          <span className="w-1.5 h-1.5 rounded-full bg-ink"></span>
          Available Jan 2026
        </div>

        <div className="space-y-4">
          <h1 className="text-6xl md:text-8xl font-black text-ink tracking-tighter leading-[0.95]">
            Ritul <br />
            Kumari.
          </h1>
          
          <p className="text-xl text-smoke max-w-xl leading-relaxed font-normal pt-4">
            Turning data into strategy. Specializing in <span className="font-bold text-ink">Market Analysis</span> and <span className="font-bold text-ink">B2B Growth</span>.
          </p>
        </div>

        {/* High-contrast buttons */}
        <div className="flex flex-wrap gap-4 pt-4">
          <a href="mailto:kumariritul077@gmail.com" className="flex items-center gap-2 bg-ink text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-ink/80 transition-colors duration-200">
            Reach Out
            <Mail size={16} />
          </a>
          
          <div className="flex items-center gap-2">
            <a href="https://www.linkedin.com/in/ritul-kumari-6150301bb/" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-ash hover:border-ink transition-colors duration-200 text-ink">
              <Linkedin size={18} />
            </a>
            <a href="https://romain-vilfeu-portfolio.my.canva.site/professional-ritulkumari-portfoilio" target="_blank" rel="noreferrer" className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-ash hover:border-ink transition-colors duration-200 text-ink" title="Interactive Canva Portfolio">
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        {/* Crisp metadata */}
        <div className="flex flex-wrap items-center gap-6 pt-6 mt-6">
          <div className="flex items-center gap-2 text-smoke text-sm font-medium">
            <MapPin size={16} className="text-ink" />
            <span>Paris, France</span>
          </div>
          <div className="flex items-center gap-2 text-smoke text-sm font-medium">
            <Calendar size={16} className="text-ink" />
            <span>Student Visa</span>
          </div>
        </div>
      </div>
      
      {/* Absolute stark typography visual block */}
      <div className="hidden lg:flex relative w-full max-w-sm aspect-square bg-ink flex-col items-center justify-center text-center p-12 text-white">
        <h3 className="font-black text-6xl tracking-tighter mb-4">MSc</h3>
        <p className="text-sm font-bold tracking-widest uppercase opacity-60">Marketing</p>
        <div className="w-8 h-px bg-white/30 my-8"></div>
        <p className="text-lg font-medium">"Turning insights into impact."</p>
      </div>

    </motion.section>
  );
};

export default Hero;
