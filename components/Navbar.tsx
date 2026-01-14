
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[80] transition-all duration-500 ${
      isScrolled ? 'bg-[#001122]/95 backdrop-blur-md py-1 border-b border-[#C5A021]/10 shadow-lg' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        {/* Texto de la marca a la izquierda */}
        <div className="flex flex-col">
          <span className="text-xl md:text-2xl font-serif font-bold text-white leading-none tracking-tight">
            Mobile<span className="text-[#C5A021]">Drinks</span>
          </span>
          <span className="text-[8px] uppercase tracking-[0.3em] text-blue-200/40 font-bold mt-1">
            Costa Rica
          </span>
        </div>

        {/* Logo a la derecha */}
        <div className="flex items-center">
          <img 
            src="https://i.imgur.com/NOJ7Nn7.png" 
            alt="Mobile Drinks Logo" 
            className={`transition-all duration-500 object-contain ${
              isScrolled ? 'h-14 md:h-16' : 'h-20 md:h-24'
            }`}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
