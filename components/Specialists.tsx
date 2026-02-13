import React from 'react';
import { specialists } from '../data/content';

export const Specialists: React.FC = () => {
  return (
    <section className="py-20 bg-white" id="specialists">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-medium tracking-widest uppercase mb-2 block">Команда KASAEMO</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900">Наши Специалисты</h2>
          <div className="w-24 h-1 bg-primary-500 mx-auto mt-6 rounded-full mb-8"></div>
          <p className="text-gray-500 max-w-2xl mx-auto mb-12">
            Мы искренне любим ваше лицо и тело, поэтому с удовольствием расслабим вас, откорректируем осанку и сделаем немного счастливее.
          </p>
        </div>

        {/* Team Photo Section - Moved here as requested */}
        <div className="relative mb-20 rounded-3xl overflow-hidden shadow-2xl mx-auto max-w-6xl bg-gray-100">
            <div className="aspect-[16/9] md:aspect-[21/9] w-full relative group">
                {/* 
                   PLACEHOLDER FOR TEAM PHOTO
                   Use the provided photo (people in white t-shirts, grey background).
                */}
                <img 
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
                    alt="Дружная команда студии KASAEMO" 
                    className="w-full h-full object-cover object-center transition-transform duration-1000 group-hover:scale-105 filter saturate-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-transparent to-transparent opacity-90"></div>
                
                <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 text-white max-w-3xl">
                    <div className="bg-primary-500/90 backdrop-blur-sm px-6 py-4 rounded-xl inline-block mb-4 shadow-lg transform -rotate-1">
                        <p className="text-lg md:text-xl font-medium italic">
                            "Красота начинается с любви к себе"
                        </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Specialists Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialists.map((specialist) => (
            <div 
              key={specialist.id} 
              className="group relative overflow-hidden rounded-2xl shadow-lg bg-gray-100 h-96 transition-all hover:shadow-xl hover:-translate-y-2 duration-300"
            >
              <img 
                src={specialist.imageUrl} 
                alt={specialist.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-transparent to-transparent opacity-90 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-xl font-bold mb-1 font-serif">{specialist.name}</h3>
                <p className="text-primary-200 text-sm uppercase tracking-wide font-medium">{specialist.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};