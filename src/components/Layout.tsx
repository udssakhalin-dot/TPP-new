import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Briefcase, Calendar, ShieldCheck, Search, Building2, FileText, Settings } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import MegaMenu, { MegaMenuItem } from './ui/mega-menu';

export function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const NAV_ITEMS: MegaMenuItem[] = [
    { id: 1, label: 'Главная', link: '/' },
    {
      id: 2,
      label: 'Бизнес',
      subMenus: [
        {
          title: 'Реестр и участники',
          items: [
            {
              label: 'Каталог компаний',
              description: 'Надежные партнеры региона',
              icon: Building2,
              link: '/catalog'
            },
            {
              label: 'Тарифы',
              description: 'Пакеты участия в ТПП',
              icon: Briefcase,
              link: '/tariffs'
            },
            {
              label: 'Личный кабинет',
              description: 'Управление профилем',
              icon: Settings,
              link: '/dashboard'
            }
          ]
        },
        {
          title: 'Деятельность',
          items: [
            {
              label: 'Контрактация',
              description: 'Биржа B2B',
              icon: Briefcase,
              link: '/contracting'
            },
            {
              label: 'ВЭД',
              description: 'Внешнеэкономическая деятельность',
              icon: Globe,
              link: '/ved'
            },
            {
              label: 'Выставки',
              description: 'Мероприятия и миссии',
              icon: Calendar,
              link: '/exhibitions'
            }
          ]
        }
      ]
    },
    { id: 3, label: 'Админ', link: '/admin' }
  ];

  const mobileNavItems = [
    { name: 'Главная', path: '/' },
    { name: 'Каталог', path: '/catalog' },
    { name: 'Тарифы', path: '/tariffs' },
    { name: 'Контрактация', path: '/contracting' },
    { name: 'ВЭД', path: '/ved' },
    { name: 'Выставки', path: '/exhibitions' },
    { name: 'Админ', path: '/admin' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                <div className="w-8 h-8 bg-indigo-900 rounded-lg flex items-center justify-center text-white font-bold">
                  ТПП
                </div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">
                  ТПП Регион
                </span>
              </Link>
            </div>
            
            <div className="hidden md:flex md:items-center md:space-x-8">
              <MegaMenu items={NAV_ITEMS} />
              <Link
                to="/application"
                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-800 transition-colors shadow-sm"
              >
                Подать заявку
              </Link>
            </div>

            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden bg-white border-b border-slate-200"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {mobileNavItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "block px-3 py-2 rounded-md text-base font-medium",
                      location.pathname === item.path
                        ? "bg-indigo-50 text-indigo-900"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="/application"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-center px-4 py-2 mt-4 border border-transparent text-base font-medium rounded-md text-white bg-indigo-900 hover:bg-indigo-800"
                >
                  Подать заявку
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-white font-bold">
                  ТПП
                </div>
                <span className="font-bold text-xl text-white tracking-tight">
                  ТПП Регион
                </span>
              </div>
              <p className="text-sm text-slate-400 max-w-md">
                Содействуем развитию экономики региона, создаем благоприятные условия для предпринимательской деятельности и расширения международных связей.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Разделы</h3>
              <ul className="space-y-2">
                <li><Link to="/catalog" className="hover:text-white transition-colors">Каталог компаний</Link></li>
                <li><Link to="/tariffs" className="hover:text-white transition-colors">Тарифы и услуги</Link></li>
                <li><Link to="/ved" className="hover:text-white transition-colors">ВЭД</Link></li>
                <li><Link to="/exhibitions" className="hover:text-white transition-colors">Выставки</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Контакты</h3>
              <ul className="space-y-2 text-sm">
                <li>Адрес: 693010, РФ, Сахалинская область, г. Южно-Сахалинск, Коммунистический пр-т, дом 21 офис 303</li>
                <li>Телефон: 8 (4242) 23-00-05</li>
                <li>Факс: 8 (4242) 23-00-04</li>
                <li>Эл. почта: <a href="mailto:sakhtpp@mail.ru" className="hover:text-white transition-colors">sakhtpp@mail.ru</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-sm text-center text-slate-500">
            <p>&copy; 2026 Торгово-промышленная палата Региона. Все права защищены.</p>
            <p className="mt-2">Создано <a href="https://roxiko.ru/" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-300 transition-colors">Roxiko</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
