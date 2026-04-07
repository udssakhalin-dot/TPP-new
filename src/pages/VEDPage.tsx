import React from 'react';
import { Globe, ArrowRight, FileText, BarChart } from 'lucide-react';
import Hero from '../components/ui/hero-button-expendable';

export default function VEDPage() {
  const countries = [
    { name: 'Китай', flag: '🇨🇳', desc: 'Крупнейший торговый партнер. Помощь в сертификации и логистике.' },
    { name: 'Турция', flag: '🇹🇷', desc: 'Перспективный рынок для экспорта зерна и металлов.' },
    { name: 'Индия', flag: '🇮🇳', desc: 'Растущий рынок технологий и фармацевтики.' },
    { name: 'ОАЭ', flag: '🇦🇪', desc: 'Хаб для выхода на рынки Ближнего Востока.' },
    { name: 'Казахстан', flag: '🇰🇿', desc: 'Единое таможенное пространство, упрощенный экспорт.' },
    { name: 'Вьетнам', flag: '🇻🇳', desc: 'Зона свободной торговли, высокий спрос на оборудование.' },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero 
        badgeText="ВЭД"
        badgeIcon={<Globe className="w-4 h-4" />}
        title={<>Внешнеэкономическая <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">деятельность</span></>}
        description="Содействуем выходу региональных компаний на международные рынки. Консультации, поиск партнеров, бизнес-миссии."
        buttonText="Получить консультацию"
        onButtonClick={() => {}}
      />

      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-4">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Сертификация</h3>
          <p className="text-slate-600 text-sm">
            Оформление сертификатов происхождения товаров (СТ-1, А, общей формы). Экспертиза контрактов.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
            <Globe className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Поиск партнеров</h3>
          <p className="text-slate-600 text-sm">
            Проверка надежности иностранных контрагентов. Организация B2B встреч и переговоров.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 mb-4">
            <BarChart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">Аналитика рынков</h3>
          <p className="text-slate-600 text-sm">
            Маркетинговые исследования зарубежных рынков. Анализ экспортного потенциала продукции.
          </p>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8">Приоритетные направления</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {countries.map((country) => (
            <div key={country.name} className="bg-white p-6 rounded-xl border border-slate-200 hover:shadow-md transition-shadow">
              <div className="text-4xl mb-4">{country.flag}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{country.name}</h3>
              <p className="text-slate-600 text-sm">{country.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-center md:text-left relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Нужна консультация по ВЭД?
            </h2>
            <p className="text-slate-300 max-w-xl">
              Оставьте заявку, и наши эксперты свяжутся с вами для обсуждения деталей вашего проекта.
            </p>
          </div>
          <button className="bg-white text-slate-900 px-8 py-4 rounded-lg font-bold hover:bg-slate-100 transition-colors flex items-center gap-2 flex-shrink-0">
            Получить консультацию <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
      </div>
      </div>
    </div>
  );
}
