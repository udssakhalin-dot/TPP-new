import React from 'react';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import Hero from '../components/ui/hero-button-expendable';

export default function ExhibitionsPage() {
  const events = [
    {
      id: 1,
      title: 'ПРОМ-ЭКСПО 2024',
      date: '15-18 октября 2024',
      location: 'Экспоцентр, Павильон 1',
      type: 'Международная выставка',
      image: 'https://picsum.photos/seed/expo1/800/400'
    },
    {
      id: 2,
      title: 'АгроТех Регион',
      date: '20-22 ноября 2024',
      location: 'ВДНХ, Павильон 5',
      type: 'Отраслевая выставка',
      image: 'https://picsum.photos/seed/expo2/800/400'
    },
    {
      id: 3,
      title: 'Цифровой Форум',
      date: '5-6 декабря 2024',
      location: 'Конгресс-холл',
      type: 'Форум и выставка',
      image: 'https://picsum.photos/seed/expo3/800/400'
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero 
        badgeText="Мероприятия"
        badgeIcon={<Calendar className="w-4 h-4" />}
        title={<>Выставки и <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">мероприятия</span></>}
        description="Календарь ключевых деловых событий региона. Участвуйте, находите партнеров, презентуйте свои продукты."
        buttonText="Организовать мероприятие"
        onButtonClick={() => {}}
      />

      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="space-y-8">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 flex flex-col md:flex-row hover:shadow-md transition-shadow">
            <div className="md:w-1/3 h-48 md:h-auto relative">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-900 uppercase tracking-wide">
                {event.type}
              </div>
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{event.title}</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-slate-600">
                    <Calendar className="w-5 h-5 mr-3 text-indigo-500" />
                    {event.date}
                  </div>
                  <div className="flex items-center text-slate-600">
                    <MapPin className="w-5 h-5 mr-3 text-indigo-500" />
                    {event.location}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex items-center text-sm text-slate-500">
                  <Users className="w-4 h-4 mr-2" />
                  Ожидается 1000+ участников
                </div>
                <button className="text-indigo-600 font-bold hover:text-indigo-800 flex items-center gap-1 transition-colors">
                  Зарегистрироваться <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-indigo-50 rounded-2xl p-8 text-center border border-indigo-100">
        <h3 className="text-xl font-bold text-indigo-900 mb-2">Хотите организовать свое мероприятие?</h3>
        <p className="text-indigo-700 mb-6 max-w-2xl mx-auto">
          ТПП предоставляет площадки и оказывает организационную поддержку в проведении конференций, семинаров и презентаций.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
          Оставить заявку
        </button>
      </div>
      </div>
    </div>
  );
}
