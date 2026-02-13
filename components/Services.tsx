import React, { useState } from 'react';
import { serviceCategories } from '../data/content';
import { Check } from 'lucide-react';

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id);

  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">Услуги и Цены</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Выберите направление, чтобы увидеть полный прайс-лист наших услуг
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              className={`px-6 py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                activeTab === category.id
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30'
                  : 'bg-white text-gray-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto min-h-[400px]">
          {serviceCategories.map((category) => (
            <div
              key={category.id}
              className={`transition-opacity duration-500 ${
                activeTab === category.id ? 'block opacity-100' : 'hidden opacity-0'
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.items.map((item, index) => (
                  <div 
                    key={index} 
                    className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 hover:border-primary-200"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1 pr-4">
                        <h3 className="font-semibold text-gray-900 group-hover:text-primary-700 transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <div className="text-primary-600 font-bold whitespace-nowrap">
                        {item.price}
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-50 flex justify-between items-center">
                         <span className="text-xs text-gray-400 uppercase tracking-wider">Длительность: 60-90 мин</span>
                         <button className="text-xs font-semibold text-primary-600 hover:underline">
                             Подробнее
                         </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm mb-6">* Цены могут варьироваться в зависимости от специалиста и продолжительности сеанса</p>
            <a href="#contacts" className="inline-flex items-center text-primary-700 font-semibold hover:text-primary-800 underline decoration-2 underline-offset-4">
                Записаться на консультацию
            </a>
        </div>
      </div>
    </section>
  );
};
