
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import About from './components/About.tsx';
import Contact from './components/Contact.tsx';
import BookingForm from './components/BookingForm.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#000d1a]">
      <Navbar />
      <main>
        <Hero />
        
        {/* Sección de Confianza Bar */}
        <section className="pt-12 pb-8 bg-[#000d1a]">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-serif font-bold text-[#C5A021] mb-1 group-hover:scale-110 transition-transform">100%</div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-blue-200/60 font-bold">Dedicación</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-serif font-bold text-[#C5A021] mb-1 group-hover:scale-110 transition-transform">Barra</div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-blue-200/60 font-bold">Libre y variada</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-serif font-bold text-[#C5A021] mb-1 group-hover:scale-110 transition-transform">Atención</div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-blue-200/60 font-bold">Amable</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl md:text-4xl font-serif font-bold text-[#C5A021] mb-1 group-hover:scale-110 transition-transform">Calidad</div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-blue-200/60 font-bold">En cada detalle</div>
            </div>
          </div>
        </section>

        <Services />

        {/* Sección Sobre Nosotros */}
        <About />

        {/* Sección de Cotización */}
        <section id="cotizar" className="pt-4 pb-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
             <h3 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
               Permítanos ser parte de su celebración
             </h3>
             <p className="text-gray-400 text-base mb-10 max-w-2xl mx-auto font-light leading-relaxed">
               Cuéntenos qué tiene en mente y le ayudaremos a planear las bebidas que mejor se adapten a su evento y a sus invitados. ¡Reserva tu prueba de menú!
             </p>
             
             <div className="mt-2">
               <BookingForm />
             </div>
          </div>
        </section>

        <Contact />
      </main>
    </div>
  );
};

export default App;
