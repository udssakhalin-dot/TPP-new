import React from 'react';
import { HeroGeometric } from '../components/ui/shape-landing-hero';
import { FeaturesCards } from '../components/ui/feature-shader-cards';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Globe2, Handshake } from 'lucide-react';
import { motion } from 'motion/react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <HeroGeometric 
        badge="ТПП Сахалин"
        title1="Территория Бизнеса"
        title2="Экосистема для развития"
      />
      
      <FeaturesCards />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Официальная деловая экосистема региона
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Платформа, которая соединяет бизнес и государство. Размещайте профили, находите партнеров, получайте меры поддержки и выходите на международные рынки.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
          >
            <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
              <Building2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Реестр компаний</h3>
            <p className="text-slate-600 mb-6">
              Единый каталог надежных партнеров. Находите поставщиков и клиентов среди проверенных членов ТПП.
            </p>
            <Link to="/catalog" className="text-indigo-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              Перейти в каталог <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
          >
            <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
              <Globe2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">ВЭД и Экспорт</h3>
            <p className="text-slate-600 mb-6">
              Выход на международные рынки. Поиск зарубежных партнеров и экспортная витрина региона.
            </p>
            <Link to="/ved" className="text-rose-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              Подробнее о ВЭД <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
          >
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 text-amber-600">
              <Handshake className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">B2B Кооперация</h3>
            <p className="text-slate-600 mb-6">
              Публикуйте запросы на поиск подрядчиков, поставщиков или инвесторов. Находите лучшие предложения.
            </p>
            <Link to="/apply" className="text-amber-600 font-medium flex items-center gap-2 hover:gap-3 transition-all">
              Присоединиться <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
