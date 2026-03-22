import React from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="bg-black min-h-screen selection:bg-yellow-500/30 text-white font-sans">
      {/* 1. Navbar stays fixed at the top */}
      <Navbar /> 
      
      {/* 2. All sections stacked on one page */}
      <Home />
      <About />
      <Projects />
      <Contact />

      {/* 3. Footer at the very bottom */}
      <Footer />
    </div>
  );
};

export default App;