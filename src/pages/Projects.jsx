import React from 'react';

const Projects = () => {
  const projectList = [
    { title: 'MERN Stack', desc: 'GharDrop Nepal', icon: '🛒', num: '01', link: 'https://github.com/SurajGhimire29/Final-Year-Project-GharDropNepal.git' },
    { title: 'Hybrid App', desc: 'Journalify', icon: '📝', num: '02', link: 'https://github.com/SurajGhimire29/Application-Development-Journal-.git' },
    { title: 'Database', desc: 'Cinema System', icon: '🎞️', num: '03',  },
    { title: 'Detection', desc: 'Spam SMS', icon: '🚫', num: '04', }
  ];

  return (
    <section id="projects" className="py-32 bg-black text-white px-6 relative overflow-hidden">
      {/* Background Decorative Number */}
      <h1 className="absolute -right-10 bottom-0 text-[15rem] font-bold text-white/5 select-none leading-none">02</h1>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <h3 className="text-6xl md:text-8xl font-black uppercase leading-none tracking-tighter">
            SELECTED <br /> <span className="text-yellow-500">WORKS.</span>
          </h3>
          <a 
            href="https://github.com/SurajGhimire29" 
            target="_blank" 
            rel="noreferrer"
            className="group flex items-center gap-3 text-yellow-500 font-bold uppercase tracking-widest text-sm hover:text-white transition-colors"
          >
            Explore all repositories 
            <span className="w-10 h-10 border border-yellow-500 rounded-full flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black transition-all">
              →
            </span>
          </a>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectList.map((item) => (
            <a 
              key={item.num} 
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="bg-yellow-500 p-8 rounded-[2.5rem] group cursor-pointer hover:bg-white transition-all duration-500 relative flex flex-col justify-between min-h-[340px] shadow-xl hover:-translate-y-2"
            >
              <div className="flex justify-between items-start">
                <div className="text-5xl group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0">
                  {item.icon}
                </div>
                <span className="text-black/20 font-black text-2xl group-hover:text-black/10 tracking-tighter">
                  {item.num}
                </span>
              </div>

              <div>
                <p className="text-black font-black uppercase text-2xl leading-tight mb-2">
                  {item.title}
                </p>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-black/60 text-[10px] font-black uppercase tracking-widest mb-1">Project Name</p>
                    <p className="text-black font-bold text-sm uppercase">{item.desc}</p>
                  </div>
                  
                  {/* GitHub Action Button */}
                  <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-black border border-black transition-all duration-300">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;