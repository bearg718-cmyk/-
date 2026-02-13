import React from 'react';
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react';
import { Logo } from './ui/Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10" id="contacts">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          
          {/* Contact Info */}
          <div>
            <div className="mb-10 flex justify-start">
               <Logo variant="light" layout="vertical" className="items-start" showSlogan={true} />
            </div>
            
            <div className="space-y-8 pl-2">
              <div className="flex items-start gap-5">
                <div className="bg-primary-600 p-3 rounded-full shrink-0 shadow-lg shadow-primary-900/50">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-primary-100">Наши адреса в Тюмени</h4>
                  <p className="text-gray-300 mb-1 text-lg">ул. Мельникайте, 125Б</p>
                  <p className="text-gray-300 text-lg">ул. Советская, 95</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                 <div className="bg-primary-600 p-3 rounded-full shrink-0 shadow-lg shadow-primary-900/50">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-primary-100">Режим работы</h4>
                  <p className="text-gray-300 text-lg">Ежедневно с 09:00 до 22:00</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                 <div className="bg-primary-600 p-3 rounded-full shrink-0 shadow-lg shadow-primary-900/50">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-primary-100">Телефон для записи</h4>
                  <a href="tel:+79136395271" className="text-2xl font-bold hover:text-primary-400 transition-colors">
                    +7‒913‒639‒52‒71
                  </a>
                  <div className="mt-4">
                    <a 
                      href="https://vk.com/kasaemo_massage" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary-300 hover:text-white transition-colors border-b border-primary-300 hover:border-white pb-1"
                    >
                      Мы ВКонтакте <ExternalLink size={16} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="h-[400px] w-full bg-gray-800 rounded-3xl overflow-hidden shadow-2xl border border-gray-700/50">
             {/* Integrating a simple iframe map pointing to Tyumen */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2165.518606018315!2d65.53432831589314!3d57.15303298096207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x43bbe1a20a3203f3%3A0x6c6e7686884391!2sTyumen%2C%20Tyumen%20Oblast%2C%20Russia!5e0!3m2!1sen!2sus!4v1625680000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen={true} 
              loading="lazy"
              title="KASAEMO Location"
            ></iframe>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} KASAEMO. Студия-школа массажа. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};
