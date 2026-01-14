
import React from 'react';
import { BUSINESS } from '../constants.ts';

const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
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
    <section id="inicio" className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#000d1a]">
      {/* Video de fondo principal */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
          style={{ filter: 'brightness(0.6)' }}
        >
          <source 
            src="https://mqajxigehitkgdtepqzi.supabase.co/storage/v1/object/public/Video%20surf/13d0e21e-3ae0-41fd-8e03-de19710e2cc4.mov" 
            type="video/quicktime" 
          />
          <source 
            src="https://mqajxigehitkgdtepqzi.supabase.co/storage/v1/object/public/Video%20surf/13d0e21e-3ae0-41fd-8e03-de19710e2cc4.mov" 
            type="video/mp4" 
          />
          Tu navegador no soporta el video.
        </video>
        
        {/* Overlay Cinematográfico */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#000d1a]/70 via-transparent to-[#000d1a]"></div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
        <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 text-white leading-[1.1] tracking-tight drop-shadow-2xl">
          El Arte del <span className="italic font-normal text-[#C5A021]">Bartending</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-gray-100 font-light mb-12 max-w-3xl mx-auto leading-relaxed drop-shadow-lg opacity-95">
          Nos encargamos del servicio de coctelería en su evento, preparando bebidas de calidad y ofreciendo una atención respetuosa y cercana, para que usted pueda disfrutar con tranquilidad junto a sus invitados.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#cotizar"
            onClick={(e) => handleScrollTo(e, 'cotizar')}
            className="group relative w-full sm:w-auto px-12 py-5 bg-[#C5A021] text-black font-bold text-xs uppercase tracking-[0.2em] rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(197,160,33,0.4)]"
          >
            <span className="relative z-10">{BUSINESS.callToAction.buttonText}</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
          <a 
            href="#servicios"
            onClick={(e) => handleScrollTo(e, 'servicios')}
            className="w-full sm:w-auto px-12 py-5 border border-white/20 text-white font-bold text-xs uppercase tracking-[0.2em] rounded-full hover:bg-white/10 hover:border-[#C5A021] transition-all backdrop-blur-md"
          >
            Explorar Servicios
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
