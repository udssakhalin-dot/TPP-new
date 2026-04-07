import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { Company, Inquiry } from '../types';
import { cn } from '../lib/utils';
import { Building2, Mail, Settings, Edit3, Save, X, Phone, Globe, MapPin, CheckCircle, AlertCircle, Briefcase, Lock } from 'lucide-react';
import Hero from '../components/ui/hero-button-expendable';
import OkvedSelector from '../components/OkvedSelector';
import { findOkvedByCode } from '../lib/okved';

export default function CompanyDashboard() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(() => {
    return localStorage.getItem('simulated_company_id') || '';
  });
  const [activeTab, setActiveTab] = useState<'profile' | 'inquiries'>('profile');
  
  const [company, setCompany] = useState<Company | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Company>>({});

  useEffect(() => {
    const allCompanies = dataService.getCompanies();
    // Only show active companies in the dashboard selector
    const activeCompanies = allCompanies.filter(c => c.status === 'active');
    setCompanies(activeCompanies);
    
    if (activeCompanies.length > 0 && !selectedCompanyId) {
      const initialId = activeCompanies[0].id;
      setSelectedCompanyId(initialId);
      localStorage.setItem('simulated_company_id', initialId);
    }
  }, []);

  useEffect(() => {
    if (selectedCompanyId) {
      localStorage.setItem('simulated_company_id', selectedCompanyId);
      const c = dataService.getCompany(selectedCompanyId);
      if (c) {
        setCompany(c);
        setEditForm(c);
        setInquiries(dataService.getInquiriesByCompany(selectedCompanyId));
      }
    }
  }, [selectedCompanyId]);

  const handleSaveProfile = () => {
    if (company && editForm) {
      const updatedCompany = { ...company, ...editForm } as Company;
      dataService.updateCompany(updatedCompany);
      setCompany(updatedCompany);
      setIsEditing(false);
      
      // Update the companies list to reflect changes in the selector
      setCompanies(dataService.getCompanies().filter(c => c.status === 'active'));
    }
  };

  const handleCancelEdit = () => {
    if (company) {
      setEditForm(company);
    }
    setIsEditing(false);
  };

  if (companies.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Нет активных компаний</h2>
          <p className="text-slate-500 mb-6">
            Для доступа к личному кабинету необходимо иметь одобренную и оплаченную заявку.
          </p>
          <button 
            onClick={() => { localStorage.clear(); window.location.reload(); }}
            className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-medium hover:bg-indigo-200 transition-colors"
          >
            Сбросить демо-данные и перезагрузить
          </button>
        </div>
      </div>
    );
  }

  const isVerified = company ? (company.isTppMember || company.hasQualityMark) : false;

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <Hero 
        badgeText="Личный кабинет"
        badgeIcon={<Building2 className="w-4 h-4" />}
        title={<>Кабинет <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">компании</span></>}
        description="Управление профилем и заявками"
        hideButton={true}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        {/* Company Selector (Simulation of Auth) */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Режим демонстрации</p>
              <p className="text-xs text-slate-400">Выберите компанию для просмотра её кабинета</p>
            </div>
          </div>
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <select
              value={selectedCompanyId}
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className="w-full sm:w-auto p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50"
            >
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.shortName || c.name}</option>
              ))}
            </select>
            <button 
              onClick={() => { localStorage.clear(); window.location.reload(); }}
              className="text-xs text-slate-400 hover:text-red-500 transition-colors underline whitespace-nowrap"
            >
              Сбросить демо-данные
            </button>
          </div>
        </div>

        {company && (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full md:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
                <div className="p-6 border-b border-slate-100">
                  <div className="w-16 h-16 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 mb-4">
                    {company.logoUrl ? (
                      <img src={company.logoUrl} alt="Logo" className="w-full h-full object-contain rounded-xl" />
                    ) : (
                      <Building2 className="w-8 h-8" />
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 leading-tight mb-1">{company.shortName || company.name}</h3>
                  <p className="text-xs text-slate-500 mb-3">ИНН: {company.inn}</p>
                  
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Активный профиль
                  </div>
                </div>
                
                <nav className="p-2 space-y-1">
                  <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Основное</div>
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'profile' 
                        ? "bg-indigo-50 text-indigo-700" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <Building2 className="w-4 h-4" />
                    Профиль компании
                  </button>
                  <button
                    onClick={() => setActiveTab('inquiries')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'inquiries' 
                        ? "bg-indigo-50 text-indigo-700" 
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4" />
                      Заявки
                    </div>
                    {inquiries.length > 0 && (
                      <span className="bg-indigo-100 text-indigo-600 py-0.5 px-2 rounded-full text-xs">
                        {inquiries.length}
                      </span>
                    )}
                  </button>

                  <div className="px-4 py-2 mt-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Сервисы</div>
                  {isVerified ? (
                    <Link 
                      to="/contracting/dashboard" 
                      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                    >
                      <Briefcase className="w-4 h-4" />
                      Биржа контрактов
                    </Link>
                  ) : (
                    <div className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg text-slate-400 bg-slate-50 cursor-not-allowed">
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-4 h-4" />
                        Биржа контрактов
                      </div>
                      <Lock className="w-4 h-4 text-slate-300" />
                    </div>
                  )}
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 space-y-6">
              {!isVerified && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-start md:items-center">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-amber-900 mb-1">Доступ к платформе ограничен</h3>
                    <p className="text-amber-700 text-sm mb-4">
                      Для получения полного доступа к функциям платформы (включая Биржу контрактов и редактирование профиля), ваша компания должна пройти проверку и стать членом ТПП или получить Знак качества.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <a 
                        href="https://sakhalin.tpprf.ru/ru/join/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-lg transition-colors"
                      >
                        Вступить в ТПП
                      </a>
                      <Link 
                        to="/quality-mark" 
                        className="px-4 py-2 bg-white border border-amber-300 text-amber-700 hover:bg-amber-50 text-sm font-medium rounded-lg transition-colors"
                      >
                        Получить Знак качества
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* Promo Banner for Contracting */}
              {isVerified && (company.tariff === 'premium' || company.tariff === 'leader') && (
                <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-xl p-6 shadow-sm text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                      <Briefcase className="w-6 h-6" />
                      Биржа контрактов
                    </h3>
                    <p className="text-indigo-100 text-sm max-w-2xl">
                      Вам доступна закрытая B2B-площадка. Размещайте свои заказы, находите надежных подрядчиков и откликайтесь на предложения других проверенных компаний региона.
                    </p>
                  </div>
                  <Link 
                    to="/contracting/dashboard" 
                    className="relative z-10 shrink-0 px-6 py-3 bg-white text-indigo-700 font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm whitespace-nowrap"
                  >
                    Перейти на биржу
                  </Link>
                </div>
              )}

              {activeTab === 'profile' && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                    <h3 className="text-lg font-bold text-slate-900">Данные компании</h3>
                    <div className="flex gap-2">
                      <Link 
                        to={`/company/${company.id}`}
                        className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-indigo-600 transition-colors bg-white px-3 py-1.5 rounded-md border border-slate-200 shadow-sm"
                      >
                        <Globe className="w-4 h-4" />
                        Публичная страница
                      </Link>
                      {!isEditing ? (
                        <button 
                          onClick={() => isVerified && setIsEditing(true)}
                          disabled={!isVerified}
                          className={cn(
                            "flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-md border shadow-sm transition-colors",
                            isVerified 
                              ? "text-indigo-600 hover:text-indigo-800 bg-white border-slate-200" 
                              : "text-slate-400 bg-slate-50 border-slate-200 cursor-not-allowed"
                          )}
                          title={!isVerified ? "Редактирование доступно только проверенным компаниям" : ""}
                        >
                          {isVerified ? <Edit3 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                          Редактировать
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={handleCancelEdit}
                            className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-800 transition-colors bg-white px-3 py-1.5 rounded-md border border-slate-200 shadow-sm"
                          >
                            <X className="w-4 h-4" />
                            Отмена
                          </button>
                          <button 
                            onClick={handleSaveProfile}
                            className="flex items-center gap-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors px-3 py-1.5 rounded-md shadow-sm"
                          >
                            <Save className="w-4 h-4" />
                            Сохранить
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Basic Info */}
                      <div className="space-y-6">
                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">Основная информация</h4>
                        
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Краткое название</label>
                          {isEditing ? (
                            <input 
                              type="text" 
                              value={editForm.shortName || ''} 
                              onChange={(e) => setEditForm({...editForm, shortName: e.target.value})}
                              className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                          ) : (
                            <p className="text-sm text-slate-900 font-medium">{company.shortName || company.name}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Краткое описание</label>
                          {isEditing ? (
                            <textarea 
                              value={editForm.description || ''} 
                              onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                              rows={3}
                              className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                            />
                          ) : (
                            <p className="text-sm text-slate-900">{company.description || '—'}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Виды деятельности (ОКВЭД)</label>
                          {isEditing ? (
                            <div className="mt-2">
                              <OkvedSelector 
                                selectedCodes={editForm.okveds || []} 
                                onChange={(codes) => setEditForm({...editForm, okveds: codes})} 
                                maxSelections={5}
                              />
                            </div>
                          ) : (
                            <div className="flex flex-col gap-2 mt-1">
                              {company.okveds && company.okveds.length > 0 ? (
                                company.okveds.map(code => {
                                  const okved = findOkvedByCode(code);
                                  return (
                                    <div key={code} className="flex items-start gap-2 text-sm bg-slate-50 p-2 rounded-md border border-slate-100">
                                      <span className="font-bold text-indigo-600 shrink-0">{code}</span>
                                      <span className="text-slate-700">{okved ? okved.name : 'Неизвестный код'}</span>
                                    </div>
                                  );
                                })
                              ) : (
                                <p className="text-sm text-slate-500 italic">ОКВЭД не указаны</p>
                              )}
                            </div>
                          )}
                        </div>

                        {company.tariff !== 'free' && company.tariff !== 'standard' && (
                          <div>
                            <label className="block text-xs font-medium text-slate-500 mb-1">Полное описание</label>
                            {isEditing ? (
                              <textarea 
                                value={editForm.fullDescription || ''} 
                                onChange={(e) => setEditForm({...editForm, fullDescription: e.target.value})}
                                rows={5}
                                className="w-full p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                              />
                            ) : (
                              <p className="text-sm text-slate-900 whitespace-pre-wrap">{company.fullDescription || '—'}</p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Contacts */}
                      <div className="space-y-6">
                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">Контакты</h4>
                        
                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Телефон</label>
                          {isEditing ? (
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <input 
                                type="text" 
                                value={editForm.contacts?.phone || ''} 
                                onChange={(e) => setEditForm({...editForm, contacts: {...editForm.contacts!, phone: e.target.value}})}
                                className="w-full pl-9 p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-sm text-slate-900">
                              <Phone className="w-4 h-4 text-slate-400" />
                              {company.contacts.phone || '—'}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Email</label>
                          {isEditing ? (
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <input 
                                type="email" 
                                value={editForm.contacts?.email || ''} 
                                onChange={(e) => setEditForm({...editForm, contacts: {...editForm.contacts!, email: e.target.value}})}
                                className="w-full pl-9 p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-sm text-slate-900">
                              <Mail className="w-4 h-4 text-slate-400" />
                              {company.contacts.email || '—'}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Сайт</label>
                          {isEditing ? (
                            <div className="relative">
                              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                              <input 
                                type="text" 
                                value={editForm.contacts?.website || ''} 
                                onChange={(e) => setEditForm({...editForm, contacts: {...editForm.contacts!, website: e.target.value}})}
                                className="w-full pl-9 p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-sm text-slate-900">
                              <Globe className="w-4 h-4 text-slate-400" />
                              {company.contacts.website || '—'}
                            </div>
                          )}
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-500 mb-1">Адрес</label>
                          {isEditing ? (
                            <div className="relative">
                              <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                              <textarea 
                                value={editForm.contacts?.address || ''} 
                                onChange={(e) => setEditForm({...editForm, contacts: {...editForm.contacts!, address: e.target.value}})}
                                rows={2}
                                className="w-full pl-9 p-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                              />
                            </div>
                          ) : (
                            <div className="flex items-start gap-2 text-sm text-slate-900">
                              <MapPin className="w-4 h-4 text-slate-400 mt-0.5" />
                              {company.contacts.address || '—'}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'inquiries' && (
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="px-6 py-5 border-b border-slate-200 bg-slate-50">
                    <h3 className="text-lg font-bold text-slate-900">Входящие заявки</h3>
                    <p className="text-sm text-slate-500 mt-1">Сообщения, отправленные через форму на странице вашей компании</p>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="p-12 text-center">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Mail className="w-8 h-8 text-slate-300" />
                      </div>
                      <h4 className="text-lg font-medium text-slate-900 mb-2">Нет новых заявок</h4>
                      <p className="text-slate-500 text-sm max-w-sm mx-auto">
                        Когда клиенты заполнят форму обратной связи на вашей странице, их сообщения появятся здесь.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {inquiries.map((inquiry) => (
                        <div key={inquiry.id} className="p-6 hover:bg-slate-50 transition-colors">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                            <div>
                              <h4 className="font-bold text-slate-900 text-lg">{inquiry.senderName}</h4>
                              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-slate-600">
                                <a href={`mailto:${inquiry.senderEmail}`} className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                                  <Mail className="w-4 h-4 text-slate-400" />
                                  {inquiry.senderEmail}
                                </a>
                                <a href={`tel:${inquiry.senderPhone}`} className="flex items-center gap-1.5 hover:text-indigo-600 transition-colors">
                                  <Phone className="w-4 h-4 text-slate-400" />
                                  {inquiry.senderPhone}
                                </a>
                              </div>
                            </div>
                            <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full whitespace-nowrap self-start">
                              {new Date(inquiry.createdAt).toLocaleString('ru-RU', {
                                day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
                              })}
                            </div>
                          </div>
                          
                          <div className="bg-white border border-slate-200 rounded-lg p-4 text-sm text-slate-700 whitespace-pre-wrap leading-relaxed shadow-sm">
                            {inquiry.message}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
