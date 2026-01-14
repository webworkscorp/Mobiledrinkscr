
import React from 'react';
import { BUSINESS } from '../constants.ts';

const Services: React.FC = () => {
  const images = [
    'https://i.imgur.com/c0yIlh7.jpeg',
    'https://i.imgur.com/cKWE9Pm.jpeg',
    'https://i.imgur.com/Px8UNRr.jpeg',
    'https://i.imgur.com/zwffr5r.jpeg',
    'https://i.imgur.com/qRz4nw8.jpeg'
  ];

  const handleConsultClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('cotizar');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="servicios" className="pt-12 pb-12 px-6 bg-[#000d1a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h2 className="text-[#C5A021] text-xs font-bold uppercase tracking-widest mb-3">Nuestros servicios</h2>
          <h3 className="text-4xl font-serif font-bold text-white">¿En qué podemos ayudarle?</h3>
          <div className="w-12 h-1 bg-[#C5A021] mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BUSINESS.services.map((service, index) => (
            <div 
              key={index}
              className={`group bg-[#001226] border border-[#002147]/50 p-8 rounded-xl flex flex-col md:flex-row gap-8 items-center hover:border-[#C5A021]/30 transition-all duration-500 ${
                index === BUSINESS.services.length - 1 && BUSINESS.services.length % 2 !== 0 ? 'md:col-span-2 md:max-w-2xl md:mx-auto' : ''
              }`}
            >
              <div className="w-full md:w-1/3 h-48 rounded-lg overflow-hidden border border-white/5 flex-shrink-0">
                <img 
                  src={images[index]} 
                  alt={service.name} 
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                />
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-serif font-bold text-white mb-3">{service.name}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <a 
                  href="#cotizar" 
                  onClick={handleConsultClick}
                  className="text-[#C5A021] text-[11px] font-bold uppercase tracking-widest hover:text-white transition-colors"
                >
                  Consultar detalles →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
