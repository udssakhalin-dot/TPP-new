import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { TARIFFS, TariffType, INDUSTRIES, REGIONS, Application } from '../types';
import { dataService } from '../services/dataService';
import { cn, formatCurrency } from '../lib/utils';
import { CheckCircle, ArrowRight, Upload, FileText, Building, User, CreditCard, Award, Globe, CheckSquare } from 'lucide-react';
import Hero from '../components/ui/hero-button-expendable';

export default function ApplicationPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTariff = (searchParams.get('tariff') as TariffType) || 'free';
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState<Omit<Application, 'id' | 'createdAt' | 'status'>>({
    tariff: initialTariff,
    legalInfo: {
      fullName: '',
      shortName: '',
      inn: '',
      ogrn: '',
      legalAddress: '',
      actualAddress: '',
      region: REGIONS[0],
      industry: INDUSTRIES[0],
      yearFounded: '',
      companySize: 'micro',
      exportActivity: false,
      website: '',
      email: '',
      phone: ''
    },
    representative: {
      fullName: '',
      position: '',
      email: '',
      phone: '',
      consentDataProcessing: false
    },
    certification: {
      isTppMember: false,
      hasQualityMark: false,
      requestCertification: false
    },
    publicInfo: {
      shortDescription: '',
      fullDescription: '',
      products: '',
      countries: ''
    },
    declarations: {
      infoAccurate: false,
      consentInvoice: false,
      termsAgreement: false
    }
  });

  useEffect(() => {
    if (searchParams.get('tariff')) {
      setFormData(prev => ({ ...prev, tariff: searchParams.get('tariff') as TariffType }));
    }
  }, [searchParams]);

  const handleLegalChange = (field: keyof typeof formData.legalInfo, value: any) => {
    setFormData(prev => ({ ...prev, legalInfo: { ...prev.legalInfo, [field]: value } }));
  };

  const handleRepChange = (field: keyof typeof formData.representative, value: any) => {
    setFormData(prev => ({ ...prev, representative: { ...prev.representative, [field]: value } }));
  };

  const handleCertChange = (field: keyof typeof formData.certification, value: any) => {
    setFormData(prev => ({ ...prev, certification: { ...prev.certification, [field]: value } }));
  };

  const handlePublicChange = (field: keyof typeof formData.publicInfo, value: any) => {
    setFormData(prev => ({ ...prev, publicInfo: { ...prev.publicInfo, [field]: value } }));
  };

  const handleDeclChange = (field: keyof typeof formData.declarations, value: any) => {
    setFormData(prev => ({ ...prev, declarations: { ...prev.declarations, [field]: value } }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!formData.representative.consentDataProcessing) {
      alert('Необходимо согласие на обработку персональных данных');
      return;
    }
    if (!formData.declarations.infoAccurate || !formData.declarations.consentInvoice || !formData.declarations.termsAgreement) {
      alert('Необходимо подтвердить все пункты в разделе Декларации');
      return;
    }

    dataService.addApplication(formData);
    setIsSubmitted(true);
    window.scrollTo(0, 0);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-lg text-center border border-slate-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Заявка успешно отправлена!</h2>
          <p className="text-slate-600 mb-6">
            Ваша заявка принята в обработку. Администратор проверит данные и выставит счет на оплату тарифа 
            <span className="font-semibold text-slate-900"> "{TARIFFS[formData.tariff].name}" </span>
            на указанный email ({formData.representative.email}).
          </p>
          <div className="bg-slate-50 p-4 rounded-lg text-left text-sm text-slate-600 mb-8">
            <p className="font-semibold mb-2">Дальнейшие шаги:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>Проверка данных администратором (1-2 дня)</li>
              <li>Получение и оплата счета</li>
              <li>Активация профиля компании в каталоге</li>
            </ol>
          </div>
          <button
            onClick={() => navigate('/')}
            className="w-full py-3 px-4 bg-indigo-900 text-white rounded-lg hover:bg-indigo-800 transition-colors font-medium"
          >
            Вернуться на главную
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <Hero 
        badgeText="Регистрация"
        badgeIcon={<CheckCircle className="w-4 h-4" />}
        title={<>Заявка на размещение <br className="hidden sm:block" /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">в каталоге</span></>}
        description="Пожалуйста, заполните форму максимально подробно. Эта информация будет использоваться для проверки компании и создания вашего профиля в каталоге."
        hideButton={true}
      />

      <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* SECTION 1: Legal Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <Building className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">1. Юридическая информация</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Полное юридическое название *</label>
                <input type="text" required className="w-full input-primary" 
                  value={formData.legalInfo.fullName} onChange={e => handleLegalChange('fullName', e.target.value)}
                  placeholder='ООО "Компания"' />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Краткое название (для каталога) *</label>
                <input type="text" required className="w-full input-primary" 
                  value={formData.legalInfo.shortName} onChange={e => handleLegalChange('shortName', e.target.value)}
                  placeholder='Компания' />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ИНН *</label>
                  <input type="text" required className="w-full input-primary" 
                    value={formData.legalInfo.inn} onChange={e => handleLegalChange('inn', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">ОГРН *</label>
                  <input type="text" required className="w-full input-primary" 
                    value={formData.legalInfo.ogrn} onChange={e => handleLegalChange('ogrn', e.target.value)} />
                </div>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Юридический адрес *</label>
                <input type="text" required className="w-full input-primary" 
                  value={formData.legalInfo.legalAddress} onChange={e => handleLegalChange('legalAddress', e.target.value)} />
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Фактический адрес (если отличается)</label>
                <input type="text" className="w-full input-primary" 
                  value={formData.legalInfo.actualAddress} onChange={e => handleLegalChange('actualAddress', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Регион *</label>
                <select required className="w-full input-primary"
                  value={formData.legalInfo.region} onChange={e => handleLegalChange('region', e.target.value)}>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Отрасль *</label>
                <select required className="w-full input-primary"
                  value={formData.legalInfo.industry} onChange={e => handleLegalChange('industry', e.target.value)}>
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Год основания *</label>
                <input type="number" required className="w-full input-primary" 
                  value={formData.legalInfo.yearFounded} onChange={e => handleLegalChange('yearFounded', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Размер компании</label>
                <select className="w-full input-primary"
                  value={formData.legalInfo.companySize} onChange={e => handleLegalChange('companySize', e.target.value)}>
                  <option value="micro">Микро (до 15 чел)</option>
                  <option value="small">Малый (до 100 чел)</option>
                  <option value="medium">Средний (до 250 чел)</option>
                  <option value="large">Крупный (от 250 чел)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Экспортная деятельность</label>
                <div className="flex items-center gap-4 mt-2">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="export" checked={formData.legalInfo.exportActivity} onChange={() => handleLegalChange('exportActivity', true)} />
                    Да
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="export" checked={!formData.legalInfo.exportActivity} onChange={() => handleLegalChange('exportActivity', false)} />
                    Нет
                  </label>
                </div>
              </div>
              <div className="col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Веб-сайт</label>
                  <input type="text" className="w-full input-primary" 
                    value={formData.legalInfo.website} onChange={e => handleLegalChange('website', e.target.value)} placeholder="example.ru" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Официальный Email *</label>
                  <input type="email" required className="w-full input-primary" 
                    value={formData.legalInfo.email} onChange={e => handleLegalChange('email', e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Телефон *</label>
                  <input type="tel" required className="w-full input-primary" 
                    value={formData.legalInfo.phone} onChange={e => handleLegalChange('phone', e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2: Representative Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <User className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">2. Контактное лицо</h2>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">ФИО представителя *</label>
                <input type="text" required className="w-full input-primary" 
                  value={formData.representative.fullName} onChange={e => handleRepChange('fullName', e.target.value)} />
              </div>
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-medium text-slate-700 mb-1">Должность *</label>
                <input type="text" required className="w-full input-primary" 
                  value={formData.representative.position} onChange={e => handleRepChange('position', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email представителя *</label>
                <input type="email" required className="w-full input-primary" 
                  value={formData.representative.email} onChange={e => handleRepChange('email', e.target.value)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Телефон представителя *</label>
                <input type="tel" required className="w-full input-primary" 
                  value={formData.representative.phone} onChange={e => handleRepChange('phone', e.target.value)} />
              </div>
              <div className="col-span-2">
                <label className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
                  <input type="checkbox" required className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                    checked={formData.representative.consentDataProcessing} onChange={e => handleRepChange('consentDataProcessing', e.target.checked)} />
                  <span className="text-sm text-slate-600">
                    Я даю согласие на обработку моих персональных данных в соответствии с политикой конфиденциальности.
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* SECTION 3: Subscription */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <CreditCard className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">3. Выбор тарифа</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {Object.values(TARIFFS).map((tariff) => (
                  <div
                    key={tariff.id}
                    onClick={() => setFormData(prev => ({ ...prev, tariff: tariff.id as TariffType }))}
                    className={cn(
                      "cursor-pointer rounded-xl p-4 border-2 transition-all relative",
                      formData.tariff === tariff.id
                        ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    )}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className={cn(
                        "font-bold",
                        formData.tariff === tariff.id ? "text-indigo-900" : "text-slate-700"
                      )}>
                        {tariff.name}
                      </span>
                      {formData.tariff === tariff.id && (
                        <CheckCircle className="w-5 h-5 text-indigo-600" />
                      )}
                    </div>
                    <div className="text-xl font-bold text-slate-900 mb-2">
                      {formatCurrency(tariff.price)}
                    </div>
                    <ul className="text-xs text-slate-600 space-y-1">
                      {tariff.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="w-1 h-1 bg-slate-400 rounded-full mt-1.5 flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                      {tariff.features.length > 3 && (
                        <li className="text-slate-400 italic">+ еще {tariff.features.length - 3}</li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="text-sm text-slate-500 bg-slate-50 p-4 rounded-lg border border-slate-200">
                <p>Выбранный тариф: <span className="font-bold text-slate-900">{TARIFFS[formData.tariff].name}</span>. 
                Стоимость: <span className="font-bold text-slate-900">{formatCurrency(TARIFFS[formData.tariff].price)}</span> в год.
                Счет будет выставлен после проверки заявки.</p>
              </div>
            </div>
          </div>

          {/* SECTION 4: Certification */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">4. Статус и сертификация</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                <span className="text-sm font-medium text-slate-700">Являетесь ли вы действующим членом ТПП?</span>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tppMember" checked={formData.certification.isTppMember} onChange={() => handleCertChange('isTppMember', true)} />
                    Да
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="tppMember" checked={!formData.certification.isTppMember} onChange={() => handleCertChange('isTppMember', false)} />
                    Нет
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                  <span className="text-sm font-medium text-slate-700">Есть ли у вас сертификат "Знак качества Сахалин"?</span>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2">
                      <input type="radio" name="qualityMark" checked={formData.certification.hasQualityMark} onChange={() => handleCertChange('hasQualityMark', true)} />
                      Да
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="radio" name="qualityMark" checked={!formData.certification.hasQualityMark} onChange={() => handleCertChange('hasQualityMark', false)} />
                      Нет
                    </label>
                  </div>
                </div>

                {formData.certification.hasQualityMark ? (
                  <div className="ml-4 p-4 bg-slate-50 rounded-lg border border-slate-200 border-dashed">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Загрузите скан сертификата (PDF/JPG)</label>
                    <div className="flex items-center gap-3">
                      <button type="button" className="px-4 py-2 bg-white border border-slate-300 rounded-md text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2">
                        <Upload className="w-4 h-4" /> Выбрать файл
                      </button>
                      <span className="text-xs text-slate-400">Файл не выбран</span>
                    </div>
                  </div>
                ) : (
                  <div className="ml-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                        checked={formData.certification.requestCertification} onChange={e => handleCertChange('requestCertification', e.target.checked)} />
                      <span className="text-sm text-slate-700">Хочу подать заявку на сертификацию "Знак качества"</span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 5: Public Info */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <Globe className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">5. Информация для каталога</h2>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Краткое описание компании (до 500 знаков) *</label>
                <textarea required className="w-full input-primary h-24 resize-none" maxLength={500}
                  value={formData.publicInfo.shortDescription} onChange={e => handlePublicChange('shortDescription', e.target.value)}
                  placeholder="Основные направления деятельности, миссия..." />
                <div className="text-right text-xs text-slate-400 mt-1">{formData.publicInfo.shortDescription.length}/500</div>
              </div>

              {(formData.tariff === 'standard' || formData.tariff === 'premium' || formData.tariff === 'leader') && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Полное описание (для профиля)</label>
                  <textarea className="w-full input-primary h-40"
                    value={formData.publicInfo.fullDescription} onChange={e => handlePublicChange('fullDescription', e.target.value)}
                    placeholder="Подробная история, достижения, преимущества..." />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Товары и услуги (через запятую) *</label>
                <textarea required className="w-full input-primary h-24"
                  value={formData.publicInfo.products} onChange={e => handlePublicChange('products', e.target.value)}
                  placeholder="Например: Строительные материалы, Проектирование, Логистика..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">География деятельности (страны/регионы)</label>
                <input type="text" className="w-full input-primary"
                  value={formData.publicInfo.countries} onChange={e => handlePublicChange('countries', e.target.value)}
                  placeholder="Россия, Китай, Япония..." />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Логотип компании</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <span className="text-sm text-slate-500">Нажмите для загрузки (PNG, JPG)</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Фотографии (офис, производство)</label>
                  <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center hover:bg-slate-50 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                    <span className="text-sm text-slate-500">Загрузить фото (до 5 шт)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6: Declarations */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-lg text-indigo-700">
                <CheckSquare className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">6. Подтверждение</h2>
            </div>
            <div className="p-6 space-y-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  checked={formData.declarations.infoAccurate} onChange={e => handleDeclChange('infoAccurate', e.target.checked)} />
                <span className="text-sm text-slate-700">
                  Подтверждаю, что указанная информация является достоверной и актуальной.
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  checked={formData.declarations.consentInvoice} onChange={e => handleDeclChange('consentInvoice', e.target.checked)} />
                <span className="text-sm text-slate-700">
                  Даю согласие на выставление счета на оплату выбранного тарифа.
                </span>
              </label>
              <label className="flex items-start gap-3 cursor-pointer">
                <input type="checkbox" required className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  checked={formData.declarations.termsAgreement} onChange={e => handleDeclChange('termsAgreement', e.target.checked)} />
                <span className="text-sm text-slate-700">
                  Согласен с условиями использования платформы и правилами размещения информации.
                </span>
              </label>
            </div>
          </div>

          <div className="pt-4 pb-12">
            <button
              type="submit"
              className="w-full md:w-auto md:min-w-[300px] flex items-center justify-center gap-2 py-4 px-8 bg-indigo-900 text-white rounded-xl hover:bg-indigo-800 transition-colors font-bold text-lg shadow-lg shadow-indigo-900/20 mx-auto"
            >
              Отправить заявку <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-xs text-center text-slate-500 mt-4">
              Проверьте корректность данных перед отправкой.
            </p>
          </div>

        </form>
      </div>
      
      <style>{`
        .input-primary {
          @apply px-4 py-3 border-2 border-slate-300 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-slate-50 hover:bg-slate-100 hover:border-slate-400 focus:bg-white text-slate-900 shadow-inner placeholder:text-slate-400;
        }
      `}</style>
    </div>
  );
}
