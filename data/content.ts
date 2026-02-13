import { ServiceCategory, Specialist, Course } from '../types';

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'face',
    title: 'Лицо',
    items: [
      { name: 'Массаж лица', price: '2 100–3 500 ₽' },
      { name: 'Лифтинг-массаж лица', price: '2 100–3 200 ₽' },
      { name: 'Миофасциальный массаж лица', price: '2 500–3 600 ₽' },
      { name: 'Буккальный массаж лица', price: '1 900–2 900 ₽' },
      { name: 'Баночный массаж лица', price: '1 900–2 900 ₽' },
      { name: 'Процедура "Лицо как с обложки"', price: '2 000 ₽' },
    ]
  },
  {
    id: 'body',
    title: 'Тело',
    items: [
      { name: 'Комплексный массаж тела', price: '2 500 ₽' },
      { name: 'Расслабляющий массаж спины', price: '2 000 ₽' },
      { name: 'Антицеллюлитный массаж', price: '2 500 ₽' },
      { name: 'Лимфодренажный массаж', price: '2 500 ₽' },
      { name: 'Остеопластика', price: '3 000–4 500 ₽' },
    ]
  },
  {
    id: 'complex',
    title: 'Комплексы и Специальное',
    items: [
      { name: 'VIP КОМПЛЕКС: ЛИЦО+ТЕЛО', price: '5 500 ₽' },
      { name: 'Комплексный массаж лица и тела', price: '3 000–4 500 ₽' },
      { name: 'Детский массаж', price: '2 000 ₽' },
      { name: 'Подарочный сертификат', price: '1 000–10 000 ₽' },
    ]
  }
];

export const courses: Course[] = [
  { title: 'Базовый курс массажа лица', price: '25 000–35 000 ₽' },
  { title: 'Курс: Остеопластика тела', price: '25 000–30 000 ₽' },
  { title: 'Курс: Миофасциальная техника массажа лица', price: '25 000–35 000 ₽' },
  { title: 'Семинар по массажу спины', price: '12 000 ₽' },
];

export const specialists: Specialist[] = [
  { id: 1, name: 'Анна Смирнова', role: 'Топ-мастер массажа лица', imageUrl: 'https://picsum.photos/300/400?random=1' },
  { id: 2, name: 'Елена Волкова', role: 'Специалист по остеопластике', imageUrl: 'https://picsum.photos/300/400?random=2' },
  { id: 3, name: 'Мария Кузнецова', role: 'Мастер по телу', imageUrl: 'https://picsum.photos/300/400?random=3' },
  { id: 4, name: 'Ольга Попова', role: 'Преподаватель курсов', imageUrl: 'https://picsum.photos/300/400?random=4' },
  { id: 5, name: 'Виктория Лебедева', role: 'Мастер лимфодренажа', imageUrl: 'https://picsum.photos/300/400?random=5' },
  { id: 6, name: 'Дарья Соколова', role: 'Детский массажист', imageUrl: 'https://picsum.photos/300/400?random=6' },
  { id: 7, name: 'Наталья Новикова', role: 'Специалист по буккальному массажу', imageUrl: 'https://picsum.photos/300/400?random=7' },
  { id: 8, name: 'Ирина Морозова', role: 'Эстетист по телу', imageUrl: 'https://picsum.photos/300/400?random=8' },
  { id: 9, name: 'Екатерина Павлова', role: 'Старший мастер', imageUrl: 'https://picsum.photos/300/400?random=9' },
];
