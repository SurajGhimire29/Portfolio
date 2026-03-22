import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-black text-white pt-40 pb-20 px-6">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        
        {/* Left Side: Direct Contact Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-5xl font-bold tracking-tighter mb-4">Let's <br /> <span className="text-gray-500">Connect.</span></h2>
            <p className="text-gray-400 text-lg">
              Have a project in mind or want to discuss database architecture? Drop me a message.
            </p>
          </div>

          <div className="space-y-4 text-sm tracking-wide">
            <div>
              <p className="text-gray-600 uppercase text-xs font-bold mb-1">Email</p>
              <a href="mailto:hello@surajghimire.com" className="hover:text-blue-400 transition-colors">surajghimire274@gmail.com</a>
            </div>
            <div>
              <p className="text-gray-600 uppercase text-xs font-bold mb-1">Location</p>
              <p>Nepal (Working Worldwide)</p>
            </div>
          </div>
        </div>

        {/* Right Side: Glassmorphic Form */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          {/* Subtle glow behind the form */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] -z-10" />
          
          <form className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Full Name</label>
              <input 
                type="text" 
                placeholder="Suraj Ghimire"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all placeholder:text-gray-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Email Address</label>
              <input 
                type="email" 
                placeholder="email@example.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all placeholder:text-gray-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-gray-500 mb-2 ml-1">Message</label>
              <textarea 
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all placeholder:text-gray-700 resize-none"
              ></textarea>
            </div>

            <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 hover:scale-[0.98] active:scale-[0.95] transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;