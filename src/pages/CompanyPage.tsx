import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { Company, CompanyCase } from '../types';
import { MapPin, Globe, Phone, Mail, CheckCircle, Briefcase, Award, PlayCircle, FileText, Download, ChevronRight, Building2 } from 'lucide-react';
import { cn } from '../lib/utils';
import Hero from '../components/ui/hero-button-expendable';

export default function CompanyPage() {
  const { id } = useParams<{ id: string }>();
  const [company, setCompany] = useState<Company | undefined>(undefined);
  const [cases, setCases] = useState<CompanyCase[]>([]);
  
  // Inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    if (id) {
      const foundCompany = dataService.getCompany(id);
      setCompany(foundCompany);
      if (foundCompany && foundCompany.tariff === 'leader') {
        setCases(dataService.getCasesByCompany(id));
      }
    }
  }, [id]);

  if (!company) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Компания не найдена</h2>
          <Link to="/" className="text-indigo-600 hover:underline">Вернуться в каталог</Link>
        </div>
      </div>
    );
  }

  const isLeader = company.tariff === 'leader';
  const isPremium = company.tariff === 'premium' || isLeader;
  const isStandard = company.tariff === 'standard' || isPremium;

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dataService.submitInquiry({
      companyId: company.id,
      senderName: inquiryName,
      senderEmail: inquiryEmail,
      senderPhone: inquiryPhone,
      message: inquiryMessage
    });
    setInquirySent(true);
    setInquiryName('');
    setInquiryEmail('');
    setInquiryPhone('');
    setInquiryMessage('');
    setTimeout(() => setInquirySent(false), 5000);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      <Hero 
        badgeText={isLeader ? "Лидер отрасли" : (isPremium ? "Premium Partner" : (company.isTppMember ? "Участник ТПП" : "Компания"))}
        badgeIcon={isPremium ? <Award className="w-4 h-4" /> : (company.isTppMember ? <CheckCircle className="w-4 h-4" /> : <Briefcase className="w-4 h-4" />)}
        title={company.name}
        description={company.fullName || `${company.industry} • ${company.region}`}
        hideButton={true}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Badges */}
            <div className="flex flex-wrap gap-3">
              {company.verificationStatus === 'verified' && (
                <span className="bg-emerald-100 text-emerald-800 text-sm px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm">
                  <CheckCircle className="w-4 h-4" /> Проверено ТПП
                </span>
              )}
              {isLeader && (
                <span className="bg-amber-100 text-amber-800 text-sm px-3 py-1 rounded-full font-bold uppercase tracking-wide flex items-center gap-1 shadow-sm">
                  <Award className="w-4 h-4" /> Лидер
                </span>
              )}
              {isPremium && !isLeader && (
                <span className="bg-amber-100 text-amber-800 text-sm px-3 py-1 rounded-full font-bold uppercase tracking-wide flex items-center gap-1 shadow-sm">
                  <Award className="w-4 h-4" /> Premium
                </span>
              )}
              {company.exportActivity && (
                <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm">
                  <Globe className="w-4 h-4" /> Экспортер
                </span>
              )}
              {company.isTppMember && (
                <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm">
                  <CheckCircle className="w-4 h-4" /> Член ТПП
                </span>
              )}
              {company.hasQualityMark && (
                <span className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-sm">
                  <Award className="w-4 h-4" /> Знак качества
                </span>
              )}
            </div>

            {/* About Company */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-900 mb-4">О компании</h2>
              <div className="prose prose-slate max-w-none">
                <p className="whitespace-pre-wrap text-slate-700">
                  {isPremium ? (company.fullDescription || company.description) : company.description}
                </p>
              </div>
              
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-100 pt-6">
                {company.yearFounded && (
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold mb-1">Год основания</div>
                    <div className="font-medium text-slate-900">{company.yearFounded}</div>
                  </div>
                )}
                {company.companySize && (
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold mb-1">Размер</div>
                    <div className="font-medium text-slate-900">
                      {company.companySize === 'micro' && 'Микропредприятие'}
                      {company.companySize === 'small' && 'Малый бизнес'}
                      {company.companySize === 'medium' && 'Средний бизнес'}
                      {company.companySize === 'large' && 'Крупный бизнес'}
                    </div>
                  </div>
                )}
                {company.inn && (
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold mb-1">ИНН</div>
                    <div className="font-medium text-slate-900">{company.inn}</div>
                  </div>
                )}
                {company.ogrn && (
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold mb-1">ОГРН</div>
                    <div className="font-medium text-slate-900">{company.ogrn}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Services (Premium+) */}
            {isPremium && company.services && company.services.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Услуги и продукция</h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {company.services.map((service, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-slate-700">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 shrink-0"></div>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Cases (Leader) */}
            {isLeader && cases.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Реализованные проекты (Кейсы)</h2>
                <div className="space-y-6">
                  {cases.map((c) => (
                    <div key={c.id} className="border border-slate-100 rounded-lg p-4 hover:shadow-md transition-shadow">
                      {c.imageUrl && (
                        <img src={c.imageUrl} alt={c.title} className="w-full h-48 object-cover rounded-md mb-4" referrerPolicy="no-referrer" />
                      )}
                      <h3 className="font-bold text-lg text-slate-900 mb-2">{c.title}</h3>
                      <p className="text-slate-600 text-sm">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery (Premium+) */}
            {isPremium && company.gallery && company.gallery.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Галерея</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {company.gallery.map((img, idx) => (
                    <img 
                      key={idx} 
                      src={img} 
                      alt={`Gallery ${idx}`} 
                      className="w-full h-32 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Video (Leader) */}
            {isLeader && company.videoUrl && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <PlayCircle className="w-5 h-5 text-red-500" /> Видеопрезентация
                </h2>
                <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 border border-slate-200 overflow-hidden relative group cursor-pointer">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <PlayCircle className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                  </div>
                  <img src={`https://picsum.photos/seed/${company.id}/800/450`} alt="Video thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            )}

            {/* Certificates (Premium+) */}
            {isPremium && company.certificates && company.certificates.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Сертификаты и лицензии</h2>
                <div className="flex flex-wrap gap-4">
                  {company.certificates.map((cert, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-lg border border-slate-200 text-sm font-medium text-slate-700">
                      <Award className="w-4 h-4 text-amber-500" />
                      {cert}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Contact Info */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">
                Контактная информация
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">Телефон</div>
                    <a href={`tel:${company.contacts.phone}`} className="text-indigo-600 hover:underline font-medium">
                      {company.contacts.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-slate-400 mt-0.5" />
                  <div>
                    <div className="text-xs text-slate-500 uppercase font-semibold">Email</div>
                    <a href={`mailto:${company.contacts.email}`} className="text-indigo-600 hover:underline font-medium">
                      {company.contacts.email}
                    </a>
                  </div>
                </div>

                {company.contacts.website && (
                  <div className="flex items-start gap-3">
                    <Globe className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-500 uppercase font-semibold">Сайт</div>
                      <a href={`https://${company.contacts.website}`} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline font-medium break-all">
                        {company.contacts.website}
                      </a>
                    </div>
                  </div>
                )}

                {company.contacts.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                    <div>
                      <div className="text-xs text-slate-500 uppercase font-semibold">Адрес</div>
                      <span className="text-slate-700">{company.contacts.address}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Documents (Premium+) */}
            {isPremium && company.presentationUrl && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">Документы</h2>
                <a 
                  href={company.presentationUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-200 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-slate-400 group-hover:text-indigo-500" />
                    <span className="font-medium text-slate-700 group-hover:text-indigo-700">Презентация компании</span>
                  </div>
                  <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-500" />
                </a>
              </div>
            )}

            {/* Contracting Link (Premium+) */}
            {isPremium && (
              <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl p-6 shadow-md text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
                <h2 className="text-lg font-bold mb-2 flex items-center gap-2 relative z-10">
                  <Briefcase className="w-5 h-5" />
                  Биржа контрактов
                </h2>
                <p className="text-indigo-100 text-sm mb-4 relative z-10">
                  Посмотрите актуальные предложения и заказы этой компании на закрытой B2B-площадке.
                </p>
                <Link 
                  to="/contracting" 
                  className="inline-flex items-center justify-center w-full px-4 py-2 bg-white text-indigo-700 font-medium rounded-lg hover:bg-indigo-50 transition-colors relative z-10"
                >
                  Перейти на биржу
                </Link>
              </div>
            )}

            {/* Supply Geography (Premium+) */}
            {isPremium && company.supplyGeography && company.supplyGeography.length > 0 && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-4">География поставок</h2>
                <div className="flex flex-wrap gap-2">
                  {company.supplyGeography.map((geo, idx) => (
                    <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-100">
                      {geo}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Inquiry Form */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 mb-2">Связаться с компанией</h2>
              <p className="text-sm text-slate-500 mb-4">Оставьте заявку, и представитель компании свяжется с вами.</p>
              
              {inquirySent ? (
                <div className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Заявка отправлена!</h4>
                    <p className="text-xs mt-1">Спасибо за обращение. Компания скоро свяжется с вами.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Ваше имя *</label>
                    <input 
                      type="text" 
                      required
                      value={inquiryName}
                      onChange={e => setInquiryName(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Иван Иванов"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Email *</label>
                    <input 
                      type="email" 
                      required
                      value={inquiryEmail}
                      onChange={e => setInquiryEmail(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="ivan@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Телефон</label>
                    <input 
                      type="tel" 
                      value={inquiryPhone}
                      onChange={e => setInquiryPhone(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="+7 (999) 000-00-00"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Сообщение *</label>
                    <textarea 
                      required
                      value={inquiryMessage}
                      onChange={e => setInquiryMessage(e.target.value)}
                      className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[100px]"
                      placeholder="Опишите ваш запрос..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                  >
                    Отправить запрос <ChevronRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-slate-100 rounded-lg p-4 text-sm text-slate-500 flex items-start gap-3 border border-slate-200">
          <Building2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <p>
            Информация предоставлена компанией. ТПП Сахалинской области подтверждает статус юридического лица 
            {company.lastVerifiedDate ? ` по состоянию на ${new Date(company.lastVerifiedDate).toLocaleDateString('ru-RU')}` : ''}.
          </p>
        </div>
      </div>
    </div>
  );
}
