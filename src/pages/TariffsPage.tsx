import React from 'react';
import { Check, Star, Zap, Shield, Globe } from 'lucide-react';
import { TARIFFS } from '../types';
import { cn, formatCurrency } from '../lib/utils';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Hero from '../components/ui/hero-button-expendable';

export default function TariffsPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero 
        badgeText="Тарифы"
        badgeIcon={<Star className="w-4 h-4" />}
        title={<>Тарифы <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">участия</span></>}
        description="Выберите подходящий уровень членства для вашей компании. Получите доступ к ресурсам ТПП и расширьте возможности вашего бизнеса."
        hideButton={true}
      />

      <div className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {Object.values(TARIFFS).map((tariff, index) => {
          const isPremium = tariff.id === 'premium';
          const isLeader = tariff.id === 'leader';
          const isHighlighted = isPremium || isLeader;
          
          return (
            <motion.div
              key={tariff.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative rounded-2xl p-8 flex flex-col h-full border transition-all duration-300",
                isHighlighted 
                  ? "bg-slate-900 text-white border-slate-900 shadow-xl z-10" 
                  : "bg-white text-slate-900 border-slate-200 hover:border-indigo-200 hover:shadow-lg",
                isPremium ? "scale-105" : ""
              )}
            >
              {isPremium && (
                <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                  Рекомендуем
                </div>
              )}
              {isLeader && (
                <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm">
                  Максимум
                </div>
              )}

              <div className="mb-6">
                <h3 className={cn("text-xl font-bold mb-2", isHighlighted ? "text-white" : "text-slate-900")}>
                  {tariff.name}
                </h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">
                    {tariff.price === 0 ? 'Бесплатно' : formatCurrency(tariff.price)}
                  </span>
                  {tariff.price > 0 && (
                    <span className={cn("text-sm", isHighlighted ? "text-slate-400" : "text-slate-500")}>
                      / год
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {tariff.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className={cn(
                      "w-5 h-5 flex-shrink-0", 
                      isHighlighted ? "text-amber-400" : "text-indigo-600"
                    )} />
                    <span className={cn("text-sm leading-relaxed", isHighlighted ? "text-slate-300" : "text-slate-600")}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/apply?tariff=${tariff.id}`}
                className={cn(
                  "w-full py-3 px-4 rounded-lg text-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
                  isHighlighted
                    ? "bg-amber-400 text-slate-900 hover:bg-amber-300 focus:ring-amber-400"
                    : "bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500"
                )}
              >
                Выбрать тариф
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-6">
              Почему стоит вступить в ТПП?
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-600">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Защита интересов</h4>
                  <p className="text-slate-600 text-sm">Представление интересов бизнеса в органах государственной власти.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-600">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Выход на международные рынки</h4>
                  <p className="text-slate-600 text-sm">Помощь в поиске партнеров за рубежом, организация бизнес-миссий.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0 text-indigo-600">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Развитие бизнеса</h4>
                  <p className="text-slate-600 text-sm">Участие в выставках, форумах и образовательных программах.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-80 rounded-xl overflow-hidden bg-slate-100">
             <img 
               src="https://picsum.photos/seed/meeting/800/600" 
               alt="Business meeting" 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
               <p className="text-white font-medium italic">
                 "Членство в ТПП открыло для нас новые горизонты экспорта."
               </p>
             </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
