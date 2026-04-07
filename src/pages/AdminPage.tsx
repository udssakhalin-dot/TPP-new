import React, { useState, useEffect } from 'react';
import { dataService } from '../services/dataService';
import { Application, Company, TARIFFS, ApplicationStatus } from '../types';
import { cn, formatCurrency } from '../lib/utils';
import { Check, X, Clock, DollarSign, Building, FileText, CheckCircle, Eye, FileDown, Send, Settings } from 'lucide-react';
import Hero from '../components/ui/hero-button-expendable';

export default function AdminPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [activeTab, setActiveTab] = useState<'applications' | 'companies'>('applications');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setApplications(dataService.getApplications());
    setCompanies(dataService.getCompanies());
  };

  const handleStatusChange = (id: string, status: ApplicationStatus) => {
    dataService.updateApplicationStatus(id, status);
    loadData();
    if (selectedApp && selectedApp.id === id) {
      setSelectedApp(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleCompanyVerificationChange = (id: string, updates: Partial<Pick<Company, 'isTppMember' | 'hasQualityMark' | 'verificationStatus' | 'status'>>) => {
    dataService.updateCompanyVerification(id, updates);
    loadData();
    if (selectedCompany && selectedCompany.id === id) {
      setSelectedCompany(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'new': return <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-bold">Новая</span>;
      case 'under_review': return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-bold">На проверке</span>;
      case 'approved': return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-bold">Одобрена</span>;
      case 'rejected': return <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-bold">Отклонена</span>;
      case 'invoice_sent': return <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs font-bold">Счет выставлен</span>;
      case 'paid': return <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs font-bold">Оплачена</span>;
      default: return null;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero 
        badgeText="Администрирование"
        badgeIcon={<Settings className="w-4 h-4" />}
        title={<>Панель <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">администратора</span></>}
        description="Управление заявками и компаниями"
        hideButton={true}
      />

      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
            <button
              onClick={() => setActiveTab('applications')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'applications' 
                  ? "bg-indigo-50 text-indigo-900" 
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Заявки ({applications.filter(a => a.status !== 'paid' && a.status !== 'rejected').length})
            </button>
            <button
              onClick={() => setActiveTab('companies')}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === 'companies' 
                  ? "bg-indigo-50 text-indigo-900" 
                  : "text-slate-600 hover:text-slate-900"
              )}
            >
              Компании ({companies.length})
            </button>
          </div>
        </div>

      {activeTab === 'applications' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Дата</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Компания</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Тариф</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Статус</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Действия</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {applications.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      Нет заявок
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-900">{app.legalInfo?.shortName || 'Без названия'}</div>
                        <div className="text-xs text-slate-500">{app.representative?.fullName || 'Без представителя'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={cn(
                          "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                          app.tariff === 'premium' ? "bg-amber-100 text-amber-800" :
                          app.tariff === 'standard' ? "bg-indigo-100 text-indigo-800" :
                          "bg-slate-100 text-slate-800"
                        )}>
                          {app.tariff && TARIFFS[app.tariff] ? TARIFFS[app.tariff].name : 'Неизвестно'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(app.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => setSelectedApp(app)}
                          className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 ml-auto"
                        >
                          <Eye className="w-3 h-3" /> Просмотр
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Компания</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Тариф</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Статус</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Доступы</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Действия</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {companies.map((company) => (
                  <tr key={company.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">{company.name}</div>
                      <div className="text-xs text-slate-500">{company.industry}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn(
                        "px-2 inline-flex text-xs leading-5 font-semibold rounded-full",
                        company.tariff === 'premium' ? "bg-amber-100 text-amber-800" :
                        company.tariff === 'standard' ? "bg-indigo-100 text-indigo-800" :
                        "bg-slate-100 text-slate-800"
                      )}>
                        {company.tariff && TARIFFS[company.tariff] ? TARIFFS[company.tariff].name : 'Неизвестно'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <span className={cn(
                          "px-2 inline-flex text-xs leading-5 font-semibold rounded-full w-fit",
                          company.status === 'active' ? "bg-green-100 text-green-800" :
                          "bg-slate-100 text-slate-800"
                        )}>
                          {company.status === 'active' ? 'Активен' : 'Не активен'}
                        </span>
                        <span className={cn(
                          "px-2 inline-flex text-xs leading-5 font-semibold rounded-full w-fit",
                          company.verificationStatus === 'verified' ? "bg-blue-100 text-blue-800" :
                          company.verificationStatus === 'pending' ? "bg-yellow-100 text-yellow-800" :
                          "bg-slate-100 text-slate-800"
                        )}>
                          {company.verificationStatus === 'verified' ? 'Верифицирован' : 
                           company.verificationStatus === 'pending' ? 'На проверке' : 'Не верифицирован'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        {company.isTppMember && (
                          <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-md text-xs font-bold" title="Член ТПП">
                            ТПП
                          </span>
                        )}
                        {company.hasQualityMark && (
                          <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-md text-xs font-bold" title="Знак качества">
                            Знак
                          </span>
                        )}
                        {!company.isTppMember && !company.hasQualityMark && (
                          <span className="text-slate-400 text-xs">—</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button 
                        onClick={() => setSelectedCompany(company)}
                        className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 ml-auto"
                      >
                        <Eye className="w-3 h-3" /> Просмотр
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Company Details Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center z-10">
              <div>
                <h2 className="text-xl font-bold text-slate-900">{selectedCompany.name}</h2>
                <div className="text-sm text-slate-500">ИНН: {selectedCompany.inn || '—'}</div>
              </div>
              <button onClick={() => setSelectedCompany(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-slate-500" />
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Building className="w-4 h-4" /> Основная информация
                  </h3>
                  <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-slate-500 text-xs">Отрасль</span>
                      <span className="font-medium text-slate-900">{selectedCompany.industry || '—'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-xs">Регион</span>
                      <span className="font-medium text-slate-900">{selectedCompany.region || '—'}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-slate-500 text-xs">Описание</span>
                      <span className="font-medium text-slate-900">{selectedCompany.description || '—'}</span>
                    </div>
                  </div>
                </section>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Статусы и доступы</h3>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">Член ТПП</span>
                        <span className="text-xs text-slate-500">Открывает доступ к бирже</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only" 
                          checked={selectedCompany.isTppMember || false}
                          onChange={(e) => handleCompanyVerificationChange(selectedCompany.id, { isTppMember: e.target.checked })}
                        />
                        <div className={cn("block w-10 h-6 rounded-full transition-colors", selectedCompany.isTppMember ? "bg-indigo-600" : "bg-slate-300")}></div>
                        <div className={cn("absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform", selectedCompany.isTppMember ? "transform translate-x-4" : "")}></div>
                      </div>
                    </label>

                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">Знак качества</span>
                        <span className="text-xs text-slate-500">Высший уровень доверия</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="checkbox" 
                          className="sr-only" 
                          checked={selectedCompany.hasQualityMark || false}
                          onChange={(e) => handleCompanyVerificationChange(selectedCompany.id, { hasQualityMark: e.target.checked })}
                        />
                        <div className={cn("block w-10 h-6 rounded-full transition-colors", selectedCompany.hasQualityMark ? "bg-indigo-600" : "bg-slate-300")}></div>
                        <div className={cn("absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform", selectedCompany.hasQualityMark ? "transform translate-x-4" : "")}></div>
                      </div>
                    </label>

                    <div className="pt-4 border-t border-slate-100">
                      <label className="block text-sm font-medium text-slate-900 mb-2">Статус верификации</label>
                      <select 
                        value={selectedCompany.verificationStatus || 'pending'}
                        onChange={(e) => handleCompanyVerificationChange(selectedCompany.id, { verificationStatus: e.target.value as any })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      >
                        <option value="pending">На проверке</option>
                        <option value="verified">Верифицирован</option>
                        <option value="rejected">Отклонен</option>
                      </select>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <label className="block text-sm font-medium text-slate-900 mb-2">Статус аккаунта</label>
                      <select 
                        value={selectedCompany.status || 'draft'}
                        onChange={(e) => handleCompanyVerificationChange(selectedCompany.id, { status: e.target.value as any })}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      >
                        <option value="draft">Черновик</option>
                        <option value="pending_verification">Ожидает проверки</option>
                        <option value="active">Активен</option>
                        <option value="suspended">Заблокирован</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Details Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-200 flex justify-between items-center z-10">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Заявка #{selectedApp.id}</h2>
                <div className="text-sm text-slate-500">от {new Date(selectedApp.createdAt).toLocaleString()}</div>
              </div>
              <button onClick={() => setSelectedApp(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-6 h-6 text-slate-500" />
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-8">
                {/* Legal Info */}
                <section>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Building className="w-4 h-4" /> Юридическая информация
                  </h3>
                  <div className="bg-slate-50 rounded-xl p-4 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="block text-slate-500 text-xs">Полное название</span>
                      <span className="font-medium text-slate-900">{selectedApp.legalInfo?.fullName || '—'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-xs">ИНН / ОГРН</span>
                      <span className="font-medium text-slate-900">{selectedApp.legalInfo?.inn || '—'} / {selectedApp.legalInfo?.ogrn || '—'}</span>
                    </div>
                    <div className="col-span-2">
                      <span className="block text-slate-500 text-xs">Юридический адрес</span>
                      <span className="font-medium text-slate-900">{selectedApp.legalInfo?.legalAddress || '—'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-xs">Отрасль</span>
                      <span className="font-medium text-slate-900">{selectedApp.legalInfo?.industry || '—'}</span>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-xs">Экспорт</span>
                      <span className="font-medium text-slate-900">{selectedApp.legalInfo?.exportActivity ? 'Да' : 'Нет'}</span>
                    </div>
                  </div>
                </section>

                {/* Public Info */}
                <section>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Информация для каталога
                  </h3>
                  <div className="bg-slate-50 rounded-xl p-4 space-y-4 text-sm">
                    <div>
                      <span className="block text-slate-500 text-xs mb-1">Краткое описание</span>
                      <p className="text-slate-900">{selectedApp.publicInfo?.shortDescription || '—'}</p>
                    </div>
                    <div>
                      <span className="block text-slate-500 text-xs mb-1">Товары и услуги</span>
                      <p className="text-slate-900">{selectedApp.publicInfo?.products || '—'}</p>
                    </div>
                  </div>
                </section>

                {/* Certification */}
                <section>
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" /> Сертификация
                  </h3>
                  <div className="flex gap-4">
                    <div className={cn("px-3 py-1 rounded-lg text-sm font-medium border", selectedApp.certification?.isTppMember ? "bg-green-50 border-green-200 text-green-700" : "bg-slate-50 border-slate-200 text-slate-500")}>
                      Член ТПП: {selectedApp.certification?.isTppMember ? 'Да' : 'Нет'}
                    </div>
                    <div className={cn("px-3 py-1 rounded-lg text-sm font-medium border", selectedApp.certification?.hasQualityMark ? "bg-green-50 border-green-200 text-green-700" : "bg-slate-50 border-slate-200 text-slate-500")}>
                      Знак качества: {selectedApp.certification?.hasQualityMark ? 'Да' : 'Нет'}
                    </div>
                  </div>
                </section>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-2">Статус заявки</h3>
                  <div className="mb-4">{getStatusBadge(selectedApp.status)}</div>
                  
                  <div className="space-y-2">
                    {selectedApp.status === 'new' && (
                      <>
                        <button onClick={() => handleStatusChange(selectedApp.id, 'under_review')} className="w-full py-2 bg-yellow-100 text-yellow-800 rounded-lg text-sm font-bold hover:bg-yellow-200 transition-colors">
                          Взять в работу
                        </button>
                        <button onClick={() => handleStatusChange(selectedApp.id, 'rejected')} className="w-full py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors">
                          Отклонить
                        </button>
                      </>
                    )}
                    
                    {selectedApp.status === 'under_review' && (
                      <>
                        <button onClick={() => handleStatusChange(selectedApp.id, 'approved')} className="w-full py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700 transition-colors">
                          Одобрить заявку
                        </button>
                        <button onClick={() => handleStatusChange(selectedApp.id, 'rejected')} className="w-full py-2 bg-red-100 text-red-700 rounded-lg text-sm font-bold hover:bg-red-200 transition-colors">
                          Отклонить
                        </button>
                      </>
                    )}

                    {selectedApp.status === 'approved' && (
                      <button onClick={() => handleStatusChange(selectedApp.id, 'invoice_sent')} className="w-full py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2">
                        <FileDown className="w-4 h-4" /> Выставить счет
                      </button>
                    )}

                    {selectedApp.status === 'invoice_sent' && (
                      <button onClick={() => handleStatusChange(selectedApp.id, 'paid')} className="w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                        <DollarSign className="w-4 h-4" /> Подтвердить оплату
                      </button>
                    )}
                    
                    {selectedApp.status === 'paid' && (
                      <div className="text-center text-sm text-green-600 font-medium py-2 bg-green-50 rounded-lg">
                        Компания активирована
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2 text-sm">Тариф</h3>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-slate-600">{selectedApp.tariff && TARIFFS[selectedApp.tariff] ? TARIFFS[selectedApp.tariff].name : 'Неизвестно'}</span>
                    <span className="font-bold text-slate-900">{selectedApp.tariff && TARIFFS[selectedApp.tariff] ? formatCurrency(TARIFFS[selectedApp.tariff].price) : '0 ₽'}</span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-2 text-sm">Контакты</h3>
                  <div className="text-sm space-y-2">
                    <div>
                      <div className="text-xs text-slate-500">Представитель</div>
                      <div className="font-medium">{selectedApp.representative?.fullName || '—'}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Email</div>
                      <a href={`mailto:${selectedApp.representative?.email}`} className="text-indigo-600 hover:underline">{selectedApp.representative?.email || '—'}</a>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Телефон</div>
                      <div className="font-medium">{selectedApp.representative?.phone || '—'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
