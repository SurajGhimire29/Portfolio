import React from 'react';
// Updated path to 'images' to match your folder
import me from '../images/me.jpg';

const Home = () => {
  return (
    <section id="home" className="min-h-screen bg-black flex items-center pt-20 relative overflow-hidden">
      
      {/* 1. Large Background Ghost Text */}
      <h1 className="absolute -left-20 bottom-10 text-[25rem] font-black text-white/[0.03] select-none tracking-tighter leading-none uppercase pointer-events-none">
        Nepal
      </h1>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-10 items-center z-10 w-full">
        
        {/* Left Content: Text Branding */}
        <div className="lg:col-span-7 space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-yellow-500" />
            <span className="bg-yellow-500 text-black px-4 py-1 inline-block rounded-full text-[10px] font-black uppercase tracking-[0.2em]">
              Available for Hire — 2026
            </span>
          </div>

          <div className="relative">
            <h2 className="text-8xl md:text-[11rem] font-black text-white leading-[0.75] tracking-tighter uppercase italic">
              SURAJ<br/>
              <span className="text-yellow-500 not-italic">GHIMIRE.</span>
            </h2>
            {/* Minimalist Subtext */}
            <p className="absolute -right-4 top-0 text-white/20 text-xs font-bold uppercase vertical-text hidden md:block tracking-widest">
              Digital Architect
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-8 pt-6">
            <p className="text-gray-400 max-w-sm text-lg leading-relaxed font-light border-l border-white/10 pl-6">
              Full-Stack Developer specializing in the <span className="text-white font-bold">MERN Stack</span>. 
              Engineering clean, responsive, and "Instagram-worthy" digital solutions from Pokhara to the world.
            </p>
            
            <a href="#projects" className="group flex items-center gap-4">
              <div className="w-14 h-14 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-yellow-500 group-hover:border-yellow-500 transition-all duration-500">
                <span className="text-white group-hover:text-black transition-colors text-xl">↓</span>
              </div>
              <span className="text-white/40 group-hover:text-white transition-colors text-xs font-black uppercase tracking-widest">Explore Works</span>
            </a>
          </div>
        </div>

        {/* Right Content: The Visual */}
        <div className="lg:col-span-5 relative group">
          {/* Decorative Square elements for that "Design" look */}
          <div className="absolute -top-6 -right-6 w-24 h-24 border-t-2 border-r-2 border-yellow-500 opacity-50 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
          <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-2 border-l-2 border-yellow-500 opacity-50 group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform" />

          {/* Main Image Container */}
          <div className="relative z-10 bg-zinc-900 rounded-[3rem] overflow-hidden aspect-[4/5] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform rotate-2 group-hover:rotate-0 transition-all duration-700 ease-out">
             <img 
               src={me} 
               alt="Suraj Ghimire" 
               className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
             />
             {/* Floating Badge over image */}
             <div className="absolute bottom-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl transform group-hover:-translate-y-2 transition-transform">
               <p className="text-white font-black text-[10px] uppercase tracking-widest leading-none">Status</p>
               <p className="text-yellow-500 font-bold text-sm uppercase mt-1">Ready to Build</p>
             </div>
          </div>
        </div>
      </div>

      {/* Social Sidebar (Vertical) */}
      <div className="absolute left-6 bottom-10 hidden xl:flex flex-col gap-6 text-[10px] font-black uppercase tracking-widest text-white/20">
        <a href="https://github.com/SurajGhimire29" target="_blank" className="hover:text-yellow-500 transition-colors vertical-text">Github</a>
        <a href="https://instagram.com/ghimire_suraj0" target="_blank" className="hover:text-yellow-500 transition-colors vertical-text">Instagram</a>
      </div>
    </section>
  );
};

export default Home;