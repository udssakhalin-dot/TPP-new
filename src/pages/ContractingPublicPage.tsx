import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { ContractingStats } from '../types';
import { Briefcase, ShieldCheck, ArrowRight, Building2, CheckCircle } from 'lucide-react';

export default function ContractingPublicPage() {
  const [stats, setStats] = useState<ContractingStats | null>(null);

  useEffect(() => {
    setStats(dataService.getContractingStats());
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-slate-900 text-white pt-24 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/b2b/1920/1080')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-sm font-medium mb-6 border border-indigo-500/30">
              <ShieldCheck className="w-4 h-4" />
              Только проверенные компании
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Контрактация среди проверенных компаний Сахалина
            </h1>
            <p className="text-xl text-slate-300 mb-10">
              Находите надежных подрядчиков, оптовых покупателей и партнеров в закрытой B2B-сети.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/application" 
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                ⚡ Подключиться к платформе
              </Link>
              <a 
                href="https://sakhalin.tpprf.ru/ru/join/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors backdrop-blur-sm border border-white/10 flex items-center gap-2"
              >
                🤝 Вступить в ТПП
              </a>
              <Link 
                to="/quality-mark" 
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-colors backdrop-blur-sm border border-white/10 flex items-center gap-2"
              >
                🏆 Получить Знак качества
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-10 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="p-4">
              <div className="text-4xl font-bold text-indigo-600 mb-2">{stats?.totalActiveRequests || 0}</div>
              <div className="text-slate-500 font-medium">Активных заказов</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-emerald-600 mb-2">{stats?.totalActiveOffers || 0}</div>
              <div className="text-slate-500 font-medium">Активных предложений</div>
            </div>
            <div className="p-4">
              <div className="text-4xl font-bold text-amber-500 mb-2">{stats?.totalDealsClosed || 0}</div>
              <div className="text-slate-500 font-medium">Успешных сделок</div>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-600">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Briefcase className="w-5 h-5 text-slate-400" />
              <span>Топ отраслей: <span className="font-medium text-slate-900">{stats?.topIndustries || 'Данные собираются'}</span></span>
            </div>
            <div className="flex items-center justify-center md:justify-end gap-2">
              <Building2 className="w-5 h-5 text-slate-400" />
              <span>Активные районы: <span className="font-medium text-slate-900">{stats?.topMunicipalities || 'Данные собираются'}</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Closed Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-indigo-50 rounded-3xl p-8 md:p-12 border border-indigo-100">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Почему детали скрыты?</h2>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-8">
              Доступ к деталям заказов, суммам контрактов и прямым контактам ЛПР открыт только для резидентов платформы, подтвердивших свою надежность. Это защищает участников от спама, демпинга и недобросовестных исполнителей. У нас только реальный бизнес.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Проверка благонадежности ТПП</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Защита от недобросовестной конкуренции</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Прямой выход на ЛПР</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700">Гарантия качества и сроков</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* How to get access */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-12">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Как получить доступ к Бирже контрактов?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg border-4 border-slate-50">1</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Разместите компанию</h3>
            <p className="text-slate-600 mb-6">Заполните заявку на размещение в каталоге и выберите платный тариф (Standard, Premium или Leader).</p>
            <Link to="/application" className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1">
              Подать заявку <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg border-4 border-slate-50">2</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Подтвердите статус</h3>
            <p className="text-slate-600 mb-6">Для доступа к контрактации компания должна быть действующим членом ТПП или иметь Знак качества.</p>
            <a href="https://sakhalin.tpprf.ru/ru/join/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1">
              Вступить в ТПП <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
            <div className="absolute -top-4 -left-4 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg border-4 border-slate-50">3</div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Пройдите модерацию</h3>
            <p className="text-slate-600 mb-6">После проверки данных экспертами ТПП, вы получите полный доступ к созданию заказов и откликам.</p>
            <Link to="/dashboard" className="text-indigo-600 font-medium hover:text-indigo-800 flex items-center gap-1">
              Личный кабинет <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
