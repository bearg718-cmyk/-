import React from 'react';
import { courses } from '../data/content';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { Button } from './ui/Button';

export const School: React.FC = () => {
  return (
    <section className="py-20 bg-primary-900 text-white relative overflow-hidden" id="school">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-800 rounded-full mix-blend-screen opacity-30 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-700 rounded-full mix-blend-screen opacity-30 blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4 text-primary-300">
                    <GraduationCap size={28} />
                    <span className="uppercase tracking-widest font-semibold">Школа KASAEMO</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                    Обучение массажу и остеопластике
                </h2>
                <p className="text-primary-100 text-lg leading-relaxed">
                    Передаем накопленный опыт и авторские методики. Наши курсы подходят как для новичков, так и для действующих мастеров, желающих повысить квалификацию.
                </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                 <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold text-primary-300 mb-1">500+</div>
                    <div className="text-xs text-primary-100">Выпускников</div>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center">
                    <div className="text-3xl font-bold text-primary-300 mb-1">100%</div>
                    <div className="text-xs text-primary-100">Практики</div>
                 </div>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {courses.map((course, index) => (
                <div 
                    key={index} 
                    className="bg-white text-gray-900 rounded-3xl p-8 flex flex-col md:flex-row items-center md:items-start gap-6 shadow-xl hover:transform hover:-translate-y-1 transition-transform duration-300"
                >
                    <div className="bg-primary-100 p-4 rounded-2xl shrink-0">
                         {index % 2 === 0 ? <Award className="text-primary-600" size={32} /> : <BookOpen className="text-primary-600" size={32} />}
                    </div>
                    <div className="flex-1 text-center md:text-left">
                        <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Интенсивный курс с отработкой на моделях. Выдача сертификата по окончанию.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                            <Button variant="outline" className="text-sm px-6 py-2">
                                Программа курса
                            </Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="mt-16 text-center">
             <Button variant="white" onClick={() => window.location.href = '#contacts'}>
                Записаться на обучение
             </Button>
        </div>
      </div>
    </section>
  );
};
