import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { Company, ContractRequest, ContractOffer, ContractResponse, ContractLead } from '../types';
import { cn } from '../lib/utils';
import { Briefcase, FileText, MessageSquare, Plus, AlertTriangle, CheckCircle, Clock, XCircle, Search, Filter, Building2 } from 'lucide-react';

export default function ContractingDashboard() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>(() => {
    return localStorage.getItem('simulated_company_id') || '';
  });
  const [company, setCompany] = useState<Company | null>(null);
  const [activeTab, setActiveTab] = useState<'requests' | 'offers' | 'my_requests' | 'my_offers' | 'responses'>('requests');

  // Data
  const [requests, setRequests] = useState<ContractRequest[]>([]);
  const [offers, setOffers] = useState<ContractOffer[]>([]);
  const [myRequests, setMyRequests] = useState<ContractRequest[]>([]);
  const [myOffers, setMyOffers] = useState<ContractOffer[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createType, setCreateType] = useState<'request' | 'offer'>('request');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    industry: '',
    location: '',
    budget: '',
    price: ''
  });

  useEffect(() => {
    const allCompanies = dataService.getCompanies().filter(c => c.status === 'active');
    setCompanies(allCompanies);
    if (allCompanies.length > 0 && !selectedCompanyId) {
      const initialId = allCompanies[0].id;
      setSelectedCompanyId(initialId);
      localStorage.setItem('simulated_company_id', initialId);
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (selectedCompanyId) {
      localStorage.setItem('simulated_company_id', selectedCompanyId);
      const c = dataService.getCompany(selectedCompanyId);
      setCompany(c || null);
      
      // Load data
      const allReqs = dataService.getRequests();
      const allOffs = dataService.getOffers();
      
      setRequests(allReqs.filter(r => r.status === 'published' && r.buyerCompanyId !== selectedCompanyId));
      setOffers(allOffs.filter(o => o.status === 'published' && o.supplierCompanyId !== selectedCompanyId));
      
      setMyRequests(allReqs.filter(r => r.buyerCompanyId === selectedCompanyId));
      setMyOffers(allOffs.filter(o => o.supplierCompanyId === selectedCompanyId));
    }
  }, [selectedCompanyId]);

  const hasAccess = company && company.verificationStatus === 'verified' && company.tariff !== 'free' && (company.isTppMember || company.hasQualityMark);

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'published': return <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Опубликовано</span>;
      case 'on_moderation': return <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"><Clock className="w-3 h-3"/> На модерации</span>;
      case 'draft': return <span className="bg-slate-100 text-slate-800 text-xs px-2 py-1 rounded-full font-medium">Черновик</span>;
      case 'closed': return <span className="bg-slate-100 text-slate-500 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"><CheckCircle className="w-3 h-3"/> Закрыто</span>;
      case 'cancelled': return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"><XCircle className="w-3 h-3"/> Отменено</span>;
      default: return <span className="bg-slate-100 text-slate-800 text-xs px-2 py-1 rounded-full font-medium">{status}</span>;
    }
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCompanyId) return;

    if (createType === 'request') {
      const newReq = dataService.addRequest({
        title: formData.title,
        description: formData.description,
        industry: formData.industry,
        location: formData.location,
        budget: formData.budget ? parseInt(formData.budget) : undefined,
        visibility: 'all_verified',
        buyerCompanyId: selectedCompanyId
      });
      setMyRequests([newReq, ...myRequests]);
    } else {
      const newOff = dataService.addOffer({
        title: formData.title,
        description: formData.description,
        industry: formData.industry,
        location: formData.location,
        price: formData.price,
        type: 'services',
        supplierCompanyId: selectedCompanyId
      });
      setMyOffers([newOff, ...myOffers]);
    }

    setIsCreateModalOpen(false);
    setFormData({ title: '', description: '', industry: '', location: '', budget: '', price: '' });
  };

  const handleResetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  if (companies.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Нет активных компаний</h2>
          <p className="text-slate-500 mb-6">
            Для доступа к Бирже контрактов необходимо иметь одобренную заявку и статус активной компании.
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

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dev Selector */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500">Симуляция входа:</span>
            <select 
              value={selectedCompanyId} 
              onChange={(e) => setSelectedCompanyId(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-1.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {companies.map(c => (
                <option key={c.id} value={c.id}>{c.shortName || c.name} ({c.tariff}, {c.isTppMember ? 'ТПП' : 'Не ТПП'})</option>
              ))}
            </select>
          </div>
          <button 
            onClick={handleResetData}
            className="text-xs text-slate-400 hover:text-red-500 transition-colors underline"
          >
            Сбросить демо-данные
          </button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Биржа контрактов</h1>
          <p className="text-slate-500 mt-2">Закрытая площадка для проверенных компаний Сахалина.</p>
        </div>

        {!hasAccess ? (
          <div className="bg-white rounded-2xl shadow-sm border border-amber-200 overflow-hidden">
            <div className="bg-amber-50 p-8 md:p-12 text-center">
              <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Доступ к Бирже контрактов ограничен</h2>
              <p className="text-slate-700 max-w-2xl mx-auto mb-8">
                Вы видите эту страницу, так как ваша компания зарегистрирована. Однако для просмотра заказов, публикации своих предложений и отправки откликов необходимо:
              </p>
              <div className="max-w-md mx-auto text-left bg-white p-6 rounded-xl border border-amber-100 mb-8 shadow-sm">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className={cn("mt-0.5 rounded-full p-1", company?.tariff !== 'free' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400")}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium text-slate-900 block">Платный тариф</span>
                      <span className="text-sm text-slate-500">Перейдите на тариф Standard, Premium или Leader.</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className={cn("mt-0.5 rounded-full p-1", (company?.isTppMember || company?.hasQualityMark) ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400")}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium text-slate-900 block">Подтверждение надежности</span>
                      <span className="text-sm text-slate-500">Быть действующим членом ТПП Сахалинской области ИЛИ обладателем "Знака качества Сахалин".</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className={cn("mt-0.5 rounded-full p-1", company?.verificationStatus === 'verified' ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400")}>
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium text-slate-900 block">Верификация профиля</span>
                      <span className="text-sm text-slate-500">Пройти проверку модератором ТПП.</span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/application" className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                  Улучшить тариф
                </Link>
                <a href="https://sakhalin.tpprf.ru/ru/join/" target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">
                  Подать заявку в ТПП
                </a>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="w-full lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
                <nav className="p-2 space-y-1">
                  <div className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Основное</div>
                  <Link 
                    to="/dashboard" 
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    <Building2 className="w-4 h-4" />
                    Профиль компании
                  </Link>

                  <div className="px-4 py-2 mt-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Биржа контрактов</div>
                  <button
                    onClick={() => setActiveTab('requests')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'requests' ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Search className="w-4 h-4" />
                      Все заказы
                    </div>
                    <span className="bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full text-xs">{requests.length}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('offers')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'offers' ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase className="w-4 h-4" />
                      Предложения
                    </div>
                    <span className="bg-slate-100 text-slate-600 py-0.5 px-2 rounded-full text-xs">{offers.length}</span>
                  </button>
                  <div className="my-2 border-t border-slate-100"></div>
                  <button
                    onClick={() => setActiveTab('my_requests')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'my_requests' ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4" />
                      Мои заказы
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('my_offers')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'my_offers' ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-4 h-4" />
                      Мои предложения
                    </div>
                  </button>
                  <button
                    onClick={() => setActiveTab('responses')}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                      activeTab === 'responses' ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-4 h-4" />
                      Входящие отклики
                    </div>
                  </button>
                </nav>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow">
              {activeTab === 'requests' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Актуальные заказы</h2>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
                      <Filter className="w-4 h-4" /> Фильтры
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {requests.length === 0 ? (
                      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center">
                        <p className="text-slate-500">Нет доступных заказов.</p>
                      </div>
                    ) : (
                      requests.map(req => (
                        <div key={req.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-lg font-bold text-slate-900 mb-1">{req.title}</h3>
                              <div className="flex items-center gap-3 text-sm text-slate-500">
                                <span>{req.industry}</span>
                                <span>•</span>
                                <span>{req.location}</span>
                              </div>
                            </div>
                            {req.budget && (
                              <div className="text-right">
                                <span className="block text-sm text-slate-500">Бюджет</span>
                                <span className="font-bold text-slate-900">{req.budget.toLocaleString('ru-RU')} ₽</span>
                              </div>
                            )}
                          </div>
                          <p className="text-slate-600 text-sm mb-6 line-clamp-2">{req.description}</p>
                          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                            <div className="text-sm text-slate-500">
                              Дедлайн: {req.deadline ? new Date(req.deadline).toLocaleDateString('ru-RU') : 'Не указан'}
                            </div>
                            <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                              Подробнее и отклик
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'my_requests' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Мои заказы</h2>
                    <button 
                      onClick={() => { setCreateType('request'); setIsCreateModalOpen(true); }}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Создать заказ
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {myRequests.length === 0 ? (
                      <div className="bg-white p-12 rounded-xl border border-slate-200 border-dashed text-center">
                        <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">У вас пока нет заказов</h3>
                        <p className="text-slate-500 mb-6">Создайте первый заказ, чтобы найти подрядчиков.</p>
                        <button 
                          onClick={() => { setCreateType('request'); setIsCreateModalOpen(true); }}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" /> Создать заказ
                        </button>
                      </div>
                    ) : (
                      myRequests.map(req => (
                        <div key={req.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                {getStatusBadge(req.status)}
                                <span className="text-xs text-slate-400">{new Date(req.createdAt).toLocaleDateString('ru-RU')}</span>
                              </div>
                              <h3 className="text-lg font-bold text-slate-900">{req.title}</h3>
                            </div>
                            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                              Редактировать
                            </button>
                          </div>
                          {req.rejectionReason && req.status === 'draft' && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-800">
                              <strong>Причина отклонения:</strong> {req.rejectionReason}
                            </div>
                          )}
                          <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                            <div className="text-sm">
                              <span className="text-slate-500 block">Откликов</span>
                              <span className="font-bold text-slate-900">0</span>
                            </div>
                            <div className="text-sm">
                              <span className="text-slate-500 block">Бюджет</span>
                              <span className="font-bold text-slate-900">{req.budget ? `${req.budget.toLocaleString('ru-RU')} ₽` : 'Не указан'}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'offers' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Актуальные предложения</h2>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
                      <Filter className="w-4 h-4" /> Фильтры
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {offers.length === 0 ? (
                      <div className="bg-white p-8 rounded-xl border border-slate-200 text-center">
                        <p className="text-slate-500">Нет доступных предложений.</p>
                      </div>
                    ) : (
                      offers.map(off => (
                        <div key={off.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-lg font-bold text-slate-900 mb-1">{off.title}</h3>
                              <div className="flex items-center gap-3 text-sm text-slate-500">
                                <span>{off.industry}</span>
                                <span>•</span>
                                <span>{off.location}</span>
                              </div>
                            </div>
                            {off.price && (
                              <div className="text-right">
                                <span className="block text-sm text-slate-500">Цена</span>
                                <span className="font-bold text-slate-900">{off.price}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-slate-600 text-sm mb-6 line-clamp-2">{off.description}</p>
                          <div className="flex justify-end pt-4 border-t border-slate-100">
                            <button className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors">
                              Подробнее и запрос КП
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'my_offers' && (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-900">Мои предложения</h2>
                    <button 
                      onClick={() => { setCreateType('offer'); setIsCreateModalOpen(true); }}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" /> Создать предложение
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {myOffers.length === 0 ? (
                      <div className="bg-white p-12 rounded-xl border border-slate-200 border-dashed text-center">
                        <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-slate-900 mb-2">У вас пока нет предложений</h3>
                        <p className="text-slate-500 mb-6">Опубликуйте свои товары или услуги.</p>
                        <button 
                          onClick={() => { setCreateType('offer'); setIsCreateModalOpen(true); }}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors inline-flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" /> Создать предложение
                        </button>
                      </div>
                    ) : (
                      myOffers.map(off => (
                        <div key={off.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                {getStatusBadge(off.status)}
                                <span className="text-xs text-slate-400">{new Date(off.createdAt).toLocaleDateString('ru-RU')}</span>
                              </div>
                              <h3 className="text-lg font-bold text-slate-900">{off.title}</h3>
                            </div>
                            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                              Редактировать
                            </button>
                          </div>
                          {off.rejectionReason && off.status === 'draft' && (
                            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-800">
                              <strong>Причина отклонения:</strong> {off.rejectionReason}
                            </div>
                          )}
                          <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
                            <div className="text-sm">
                              <span className="text-slate-500 block">Запросов КП</span>
                              <span className="font-bold text-slate-900">0</span>
                            </div>
                            <div className="text-sm">
                              <span className="text-slate-500 block">Цена</span>
                              <span className="font-bold text-slate-900">{off.price || 'Не указана'}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Other tabs would be implemented similarly */}
              {(activeTab === 'responses') && (
                <div className="bg-white p-12 rounded-xl border border-slate-200 text-center">
                  <h3 className="text-lg font-medium text-slate-900 mb-2">Раздел в разработке</h3>
                  <p className="text-slate-500">Этот раздел будет доступен в ближайшее время.</p>
                </div>
              )}

            </div>
          </div>
        )}
      </div>

      {/* Create Modal */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">
                {createType === 'request' ? 'Создать заказ' : 'Создать предложение'}
              </h3>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="text-slate-400 hover:text-slate-500"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Название</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Например: Поставка строительных материалов"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Описание</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Подробно опишите суть..."
                  ></textarea>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Отрасль</label>
                    <input 
                      type="text" 
                      required
                      value={formData.industry}
                      onChange={e => setFormData({...formData, industry: e.target.value})}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Регион/Город</label>
                    <input 
                      type="text" 
                      required
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>
                {createType === 'request' ? (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Бюджет (₽)</label>
                    <input 
                      type="number" 
                      value={formData.budget}
                      onChange={e => setFormData({...formData, budget: e.target.value})}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Оставьте пустым, если не определен"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Цена</label>
                    <input 
                      type="text" 
                      value={formData.price}
                      onChange={e => setFormData({...formData, price: e.target.value})}
                      className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Например: от 100 000 ₽"
                    />
                  </div>
                )}
              </div>
              <div className="mt-8 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50"
                >
                  Отмена
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
                >
                  Отправить на модерацию
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
