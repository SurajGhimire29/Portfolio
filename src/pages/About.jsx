import React from 'react';
// Corrected to "images" folder and verified filenames
import snooker from '../images/imgaescoo.png'; 
import trek from '../images/image.png';
import tajmahal from '../images/tajmahal.png';
import rara from '../images/rara.png';


const About = () => {
  const photos = [
    { img: trek, label: 'The Horizon', desc: 'Seeking Perspective', pos: 'translate-y-0' },
    { img: snooker, label: 'The Break', desc: 'Geometry & Logic', pos: 'translate-y-12' },
    { img: tajmahal, label: 'The Legacy', desc: 'Architectural Awe', pos: '-translate-y-8' },
    { img: rara, label: 'The Silence', desc: 'Mental Clarity', pos: 'translate-y-4' }
  ];

  return (
    <section id="about" className="py-32 bg-zinc-950 px-6 relative overflow-hidden">
      {/* Ghost Text Background */}
      <h1 className="absolute -left-10 top-1/2 -translate-y-1/2 text-[20rem] font-black text-white/[0.02] select-none pointer-events-none uppercase">
        Vibe
      </h1>

      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 relative z-10">
        <div className="flex justify-between items-center mb-20">
          <h3 className="text-2xl font-light tracking-[0.5em] text-white/40 uppercase">Profile // 02</h3>
          <div className="h-[1px] w-24 bg-yellow-500" />
        </div>

        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Side: The Imagery */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-6">
            {photos.map((item, index) => (
              <div 
                key={index} 
                className={`relative group rounded-[3rem] overflow-hidden border border-white/5 aspect-[4/5] ${item.pos} transition-all duration-700 shadow-2xl hover:border-yellow-500/50`}
              >
                <img 
                  src={item.img} 
                  alt={item.label} 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-110 transition-all duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex flex-col justify-end">
                  <p className="text-yellow-500 font-black text-xs uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-white text-xl font-bold tracking-tight">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: The Manifesto */}
          <div className="lg:col-span-5 space-y-12 lg:pl-10">
            <div className="space-y-6">
              <h4 className="text-5xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter">
                OBSESSED <br /> WITH the <br /> <span className="text-yellow-500 italic">DETAILS.</span>
              </h4>
              
              <div className="space-y-8 pt-8">
                <p className="text-xl text-gray-400 leading-relaxed italic border-l-2 border-yellow-500 pl-6">
                  "I don't just build websites. I engineer digital environments that feel as vast as Rara and as precise as a snooker break."
                </p>
                
                <p className="text-lg text-gray-500 leading-relaxed font-light">
                  My name is <span className="text-white font-semibold">Suraj Ghimire</span>. I am a traveler who found a home in the terminal. 
                  My journey from the historic heights of the <span className="text-white/80">Taj Mahal</span> to the rugged trails of the Himalayas has taught me one thing: 
                  **Structure is everything.**
                </p>

                <p className="text-lg text-gray-500 leading-relaxed font-light">
                  In the <span className="text-yellow-500 font-bold">MERN stack</span>, I find the same thrill I get when exploring a new city—the challenge of 
                  navigating the unknown and the satisfaction of building something that lasts. I’m not looking for a job; 
                  I’m looking for the next big problem to solve beautifully.
                </p>
              </div>
            </div>

            {/* Quick Specs Card */}
            <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10 space-y-8">
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-[10px] text-yellow-500 font-black uppercase tracking-widest">Base</span>
                <span className="text-white font-bold uppercase tracking-tighter">Nepal — Global</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-[10px] text-yellow-500 font-black uppercase tracking-widest">Expertise</span>
                <span className="text-white font-bold uppercase tracking-tighter text-right">MERN / SQL / UI</span>
              </div>
              <div className="flex justify-between items-end border-b border-white/10 pb-4">
                <span className="text-[10px] text-yellow-500 font-black uppercase tracking-widest">Instagram</span>
                <a 
                  href="https://www.instagram.com/ghimire_suraj0/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-white font-bold uppercase hover:text-yellow-500 transition-colors"
                >
                  @ghimire_suraj0
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;