import React from 'react';
import { Button } from './ui/Button';
import { ArrowDown } from 'lucide-react';
import { Logo } from './ui/Logo';

export const Hero: React.FC = () => {
  const benefits = [
    "Эффективные техники массажа лица",
    "Остеопластика лица и тела",
    "Работа с осанкой",
    "Антицеллюлитный массаж"
  ];

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Massage and Spa atmosphere" 
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/70 via-primary-800/50 to-primary-600/30 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      <div className="container relative z-10 px-4 md:px-6 text-center">
        {/* Logo in Hero - Vertical Layout */}
        <div className="mb-8 flex justify-center animate-in fade-in zoom-in duration-700">
           <Logo variant="light" layout="vertical" className="scale-110 origin-center" showSlogan={true} />
        </div>

        {/* Benefits Tags (Pills) */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 max-w-4xl mx-auto">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-white text-sm md:text-base font-medium tracking-wide shadow-lg hover:bg-white/20 transition-all cursor-default"
            >
              {benefit}
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button variant="primary" className="text-lg px-10 py-4 shadow-xl shadow-primary-900/20" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>
            Выбрать услугу
          </Button>
          <Button variant="white" className="text-lg px-10 py-4" onClick={() => document.getElementById('school')?.scrollIntoView({behavior: 'smooth'})}>
            Обучение
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white/80">
        <ArrowDown size={32} />
      </div>
    </section>
  );
};
