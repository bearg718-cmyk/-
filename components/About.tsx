import React from 'react';
import { Heart, Sparkles, Smile } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section className="py-20 bg-primary-50 overflow-hidden" id="about">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            
            {/* Text Content */}
            <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                <div className="inline-block">
                     <span className="text-primary-500 font-bold tracking-widest uppercase mb-2 block text-sm">
                        О нас
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">
                        Философия заботы<br/>KASAEMO
                    </h2>
                </div>
                
                <p className="text-gray-600 leading-relaxed text-lg">
                    Мы уверены, что истинная красота начинается с внутреннего здоровья. Поэтому применяем комплексный подход: передовые массажные методики с заботой о вашем теле и состоянии.
                </p>
                <p className="text-gray-600 leading-relaxed text-lg font-medium">
                    Мы искренне любим ваше лицо и тело, поэтому с удовольствием расслабим вас, откорректируем осанку, уберем целлюлит, сгладим морщинки на вашем лице и просто сделаем вас немного счастливее 💗
                </p>

                <div className="flex items-center gap-3 text-primary-600 font-bold text-xl pt-4">
                    <Sparkles size={24} />
                    <span>С нами массаж станет Вашей любимой привычкой</span>
                </div>
            </div>

            {/* Feature Box */}
            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-primary-100 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
                <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
                    <Heart className="text-primary-500 fill-current" />
                    Почему нас выбирают
                </h3>
                <ul className="space-y-6">
                    {[
                        "Дипломированные специалисты с медицинским образованием",
                        "Авторские методики остеопластики",
                        "Уютная атмосфера и индивидуальный подход",
                        "Видимый результат уже после первого сеанса"
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-4">
                            <div className="mt-1 bg-primary-100 p-2 rounded-full text-primary-600">
                                <Smile size={18} />
                            </div>
                            <span className="text-gray-700 text-lg">{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};