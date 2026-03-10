import React from 'react';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';

function App() {
  return (
    <div className="min-h-screen bg-background text-ink relative">
      
      {/* Absolute minimal background texture (Subtle grid) */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0" style={{ 
        backgroundImage: `radial-gradient(#EAEAEA 1px, transparent 1px)`,
        backgroundSize: `24px 24px`,
        opacity: 0.5
      }}></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 md:py-32 space-y-32 md:space-y-48">
        <Hero />
        
        <div className="w-full h-px bg-ash relative"></div>
        
        <Experience />
        
        <div className="w-full h-px bg-ash relative"></div>
        
        <Projects />
        
        <div className="w-full h-px bg-ash relative"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 relative">
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-ash"></div>
          <Education />
          <Skills />
        </div>
        
        {/* Footnote */}
        <footer className="pt-24 pb-12 text-center mt-32 border-t border-ash">
          <p className="font-semibold text-ink text-sm uppercase tracking-widest mb-2">Ritul Kumari</p>
          <p className="text-xs text-smoke">Business & Market Growth Strategy</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
