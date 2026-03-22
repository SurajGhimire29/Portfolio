import React from 'react';

const Navbar = () => {
  // This function finds the section by ID and scrolls to it smoothly
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-center p-6">
      <div className="w-full max-w-5xl bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-2xl flex justify-between items-center">
        {/* Clickable Logo */}
        <button 
          onClick={() => scrollToSection('home')} 
          className="text-white font-bold text-xl tracking-tighter cursor-pointer"
        >
          
        </button>
        
        <ul className="flex gap-8 text-gray-400 text-sm font-medium">
          <li>
            <button onClick={() => scrollToSection('home')} className="hover:text-white transition-colors">Home</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">About</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('projects')} className="hover:text-white transition-colors">Projects</button>
          </li>
          <li>
            <button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">Contact</button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;