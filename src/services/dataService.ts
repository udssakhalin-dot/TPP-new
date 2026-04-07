import { 
  Company, 
  Application, 
  ApplicationStatus, 
  CompanyCase, 
  Inquiry,
  ContractRequest,
  ContractOffer,
  ContractResponse,
  ContractLead,
  ContractingStats
} from '../types';

// Mock data initialization
const MOCK_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'ТехноСтрой',
    shortName: 'ТехноСтрой',
    industry: 'Строительство и инфраструктура',
    region: 'Южно-Сахалинск',
    status: 'active',
    exportActivity: false,
    contacts: {
      phone: '+7 (999) 123-45-67',
      email: 'info@technostroy.ru',
      website: 'technostroy.ru',
      address: 'ул. Ленина, 10',
      legalAddress: 'ул. Ленина, 10'
    },
    tariff: 'free',
    isPaid: true,
    publicProfile: true,
    verificationStatus: 'verified',
    priorityScore: 0
  },
  {
    id: '2',
    name: 'АгроЭкспорт',
    shortName: 'АгроЭкспорт',
    industry: 'Производство и переработка',
    region: 'Корсаковский район',
    status: 'active',
    exportActivity: true,
    contacts: {
      phone: '+7 (999) 987-65-43',
      email: 'sales@agroexport.ru',
      website: 'agroexport.ru',
      address: 'ул. Полевая, 5',
      legalAddress: 'ул. Полевая, 5'
    },
    tariff: 'standard',
    isPaid: true,
    description: 'Ведущий производитель зерновых культур в регионе. Мы поставляем продукцию в 15 стран мира.',
    gallery: [
      'https://picsum.photos/seed/agro1/800/600',
      'https://picsum.photos/seed/agro2/800/600'
    ],
    services: ['Производство пшеницы', 'Хранение зерна', 'Логистика'],
    supplyGeography: ['Китай', 'Турция', 'Египет'],
    isTppMember: true,
    publicProfile: true,
    verificationStatus: 'verified',
    priorityScore: 10,
    lastVerifiedDate: '2026-03-01'
  },
  {
    id: '3',
    name: 'Инновации Плюс',
    shortName: 'Инновации Плюс',
    industry: 'ИТ и инновации',
    region: 'Южно-Сахалинск',
    status: 'active',
    exportActivity: true,
    contacts: {
      phone: '+7 (999) 555-44-33',
      email: 'contact@innovations.ru',
      website: 'innovations.ru',
      address: 'Технопарк, оф. 404',
      legalAddress: 'Технопарк, оф. 404'
    },
    tariff: 'premium',
    isPaid: true,
    description: 'Разработка программного обеспечения для автоматизации бизнес-процессов. Лидер рынка в сегменте B2B.',
    fullDescription: 'Мы разрабатываем передовые решения для цифровизации бизнеса. Наша команда состоит из 50+ высококвалифицированных инженеров. Мы успешно реализовали более 100 проектов для крупных корпоративных клиентов.',
    gallery: [
      'https://picsum.photos/seed/tech1/800/600',
      'https://picsum.photos/seed/tech2/800/600',
      'https://picsum.photos/seed/tech3/800/600'
    ],
    services: ['Разработка ПО', 'Системная интеграция', 'Консалтинг'],
    supplyGeography: ['Россия', 'СНГ', 'Европа'],
    isPriority: true,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder
    certificates: ['ISO 9001', 'Лицензия ФСТЭК'],
    isTppMember: true,
    hasQualityMark: true,
    publicProfile: true,
    verificationStatus: 'verified',
    priorityScore: 50,
    lastVerifiedDate: '2026-03-10',
    presentationUrl: '#',
    additionalIndustries: ['Производство и переработка']
  },
  {
    id: '4',
    name: 'Сахалин Энерго',
    shortName: 'СахЭнерго',
    industry: 'Ресурсные отрасли и сервисы',
    region: 'Южно-Сахалинск',
    status: 'active',
    exportActivity: true,
    contacts: {
      phone: '+7 (999) 111-22-33',
      email: 'corp@sakhenergo.ru',
      website: 'sakhenergo.ru',
      address: 'пр. Мира, 100',
      legalAddress: 'пр. Мира, 100'
    },
    tariff: 'leader',
    isPaid: true,
    description: 'Крупнейшее энергетическое предприятие региона. Обеспечиваем стабильное энергоснабжение.',
    fullDescription: 'Сахалин Энерго — флагман экономики региона. Мы внедряем инновационные технологии добычи и переработки, обеспечивая экологическую безопасность и высокую эффективность производства. Наша компания является ключевым налогоплательщиком и работодателем Сахалинской области.',
    gallery: [
      'https://picsum.photos/seed/energy1/800/600',
      'https://picsum.photos/seed/energy2/800/600',
      'https://picsum.photos/seed/energy3/800/600',
      'https://picsum.photos/seed/energy4/800/600'
    ],
    services: ['Добыча ресурсов', 'Переработка', 'Логистика', 'Энергоснабжение'],
    supplyGeography: ['Россия', 'Азиатско-Тихоокеанский регион'],
    isPriority: true,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    certificates: ['ISO 14001', 'ISO 45001', 'Лицензия Ростехнадзора'],
    isTppMember: true,
    hasQualityMark: true,
    publicProfile: true,
    verificationStatus: 'verified',
    priorityScore: 100,
    lastVerifiedDate: '2026-03-15',
    presentationUrl: '#',
    additionalIndustries: ['Транспорт и логистика', 'Строительство и инфраструктура']
  }
];

const MOCK_APPLICATIONS: Application[] = [
  {
    id: 'app-1',
    createdAt: new Date().toISOString(),
    status: 'new',
    tariff: 'premium',
    legalInfo: {
      fullName: 'ООО "Новая Энергия"',
      shortName: 'Новая Энергия',
      inn: '6501001001',
      ogrn: '1026500000000',
      legalAddress: 'г. Южно-Сахалинск, ул. Мира, 1',
      actualAddress: 'г. Южно-Сахалинск, ул. Мира, 1',
      region: 'Южно-Сахалинск',
      industry: 'Ресурсные отрасли и сервисы',
      yearFounded: '2020',
      companySize: 'small',
      exportActivity: false,
      website: 'newenergy.ru',
      email: 'info@newenergy.ru',
      phone: '+7 (900) 000-00-00'
    },
    representative: {
      fullName: 'Иван Петров',
      position: 'Генеральный директор',
      email: 'ivan@newenergy.ru',
      phone: '+7 (900) 000-00-00',
      consentDataProcessing: true
    },
    certification: {
      isTppMember: false,
      hasQualityMark: false,
      requestCertification: true
    },
    publicInfo: {
      shortDescription: 'Инновационные решения в энергетике',
      fullDescription: 'Мы занимаемся внедрением зеленых технологий...',
      products: 'Солнечные панели, Ветрогенераторы',
      countries: ''
    },
    declarations: {
      infoAccurate: true,
      consentInvoice: true,
      termsAgreement: true
    }
  }
];

const MOCK_CASES: CompanyCase[] = [
  {
    id: 'case-1',
    companyId: '4',
    title: 'Модернизация ТЭЦ-1',
    description: 'Комплексная модернизация оборудования ТЭЦ-1 с внедрением автоматизированных систем управления. Повышение энергоэффективности на 15%.',
    imageUrl: 'https://picsum.photos/seed/case1/800/600'
  },
  {
    id: 'case-2',
    companyId: '4',
    title: 'Строительство ветропарка',
    description: 'Проектирование и строительство ветропарка мощностью 50 МВт на побережье. Обеспечение зеленой энергией 10 000 домохозяйств.',
    imageUrl: 'https://picsum.photos/seed/case2/800/600'
  }
];

const MOCK_REQUESTS: ContractRequest[] = [
  {
    id: 'req-1',
    title: 'Поставка строительных материалов',
    description: 'Требуется поставка цемента марки М500 и арматуры для строительства жилого комплекса.',
    industry: 'Строительство и инфраструктура',
    location: 'Южно-Сахалинск',
    budget: 5000000,
    deadline: '2026-05-01',
    visibility: 'all_verified',
    status: 'published',
    buyerCompanyId: '1',
    createdAt: '2026-04-01T10:00:00Z',
    updatedAt: '2026-04-01T10:00:00Z'
  }
];

const MOCK_OFFERS: ContractOffer[] = [
  {
    id: 'off-1',
    title: 'Услуги по разработке ПО',
    type: 'services',
    industry: 'ИТ и инновации',
    location: 'Южно-Сахалинск',
    price: 'от 2000 руб/час',
    description: 'Предлагаем услуги команды разработчиков (React, Node.js, Python).',
    status: 'published',
    supplierCompanyId: '3',
    createdAt: '2026-04-02T12:00:00Z',
    updatedAt: '2026-04-02T12:00:00Z'
  }
];

class DataService {
  private companiesKey = 'tpp_companies';
  private applicationsKey = 'tpp_applications';
  private casesKey = 'tpp_cases';
  private inquiriesKey = 'tpp_inquiries';
  private requestsKey = 'tpp_contract_requests';
  private offersKey = 'tpp_contract_offers';
  private responsesKey = 'tpp_contract_responses';
  private leadsKey = 'tpp_contract_leads';
  private statsKey = 'tpp_contract_stats';

  constructor() {
    if (!localStorage.getItem(this.companiesKey)) {
      localStorage.setItem(this.companiesKey, JSON.stringify(MOCK_COMPANIES));
    } else {
      // Migration: ensure existing mock companies have the new fields (isTppMember, hasQualityMark)
      try {
        const stored = JSON.parse(localStorage.getItem(this.companiesKey) || '[]');
        let updated = false;
        const apps = JSON.parse(localStorage.getItem(this.applicationsKey) || '[]');
        const merged = stored.map((c: Company) => {
          let newC = { ...c };
          let changed = false;
          
          // Try to update from mock first
          const mock = MOCK_COMPANIES.find(m => m.id === c.id);
          if (mock) {
            if (mock.tariff !== c.tariff) {
              newC.tariff = mock.tariff;
              changed = true;
            }
            if (mock.isTppMember !== c.isTppMember) {
              newC.isTppMember = mock.isTppMember;
              changed = true;
            }
            if (mock.hasQualityMark !== c.hasQualityMark) {
              newC.hasQualityMark = mock.hasQualityMark;
              changed = true;
            }
            if (mock.publicProfile !== undefined && c.publicProfile === undefined) {
              newC.publicProfile = mock.publicProfile;
              newC.verificationStatus = mock.verificationStatus;
              newC.priorityScore = mock.priorityScore;
              newC.lastVerifiedDate = mock.lastVerifiedDate;
              newC.presentationUrl = mock.presentationUrl;
              newC.additionalIndustries = mock.additionalIndustries;
              changed = true;
            }
          }
          
          // Try to update from application if it exists
          const app = apps.find((a: Application) => a.legalInfo?.inn === c.inn);
          if (app && app.certification) {
            if (app.certification.isTppMember && !newC.isTppMember) {
              newC.isTppMember = true;
              changed = true;
            }
            if (app.certification.hasQualityMark && !newC.hasQualityMark) {
              newC.hasQualityMark = true;
              changed = true;
            }
          }
          
          // Ensure all active companies have publicProfile and verificationStatus
          if (newC.status === 'active' && (!newC.publicProfile || newC.verificationStatus !== 'verified')) {
            newC.publicProfile = true;
            newC.verificationStatus = 'verified';
            newC.priorityScore = newC.tariff === 'leader' ? 100 : newC.tariff === 'premium' ? 50 : newC.tariff === 'standard' ? 10 : 0;
            newC.lastVerifiedDate = new Date().toISOString();
            changed = true;
          }

          if (changed) {
            updated = true;
            return newC;
          }
          return c;
        });
        if (updated) {
          localStorage.setItem(this.companiesKey, JSON.stringify(merged));
        }
      } catch (e) {
        console.error('Migration failed', e);
      }
    }
    
    if (!localStorage.getItem(this.applicationsKey)) {
      localStorage.setItem(this.applicationsKey, JSON.stringify(MOCK_APPLICATIONS));
    }
    if (!localStorage.getItem(this.casesKey)) {
      localStorage.setItem(this.casesKey, JSON.stringify(MOCK_CASES));
    }
    if (!localStorage.getItem(this.inquiriesKey)) {
      localStorage.setItem(this.inquiriesKey, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.requestsKey)) {
      localStorage.setItem(this.requestsKey, JSON.stringify(MOCK_REQUESTS));
    }
    if (!localStorage.getItem(this.offersKey)) {
      localStorage.setItem(this.offersKey, JSON.stringify(MOCK_OFFERS));
    }
    if (!localStorage.getItem(this.responsesKey)) {
      localStorage.setItem(this.responsesKey, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.leadsKey)) {
      localStorage.setItem(this.leadsKey, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.statsKey)) {
      localStorage.setItem(this.statsKey, JSON.stringify({
        id: 'stats-1',
        totalActiveRequests: MOCK_REQUESTS.filter(r => r.status === 'published').length,
        totalActiveOffers: MOCK_OFFERS.filter(o => o.status === 'published').length,
        totalDealsClosed: 0,
        topIndustries: 'Строительство, ИТ',
        topMunicipalities: 'Южно-Сахалинск',
        lastUpdated: new Date().toISOString()
      }));
    }
  }

  getCompanies(): Company[] {
    const data = localStorage.getItem(this.companiesKey);
    return data ? JSON.parse(data) : [];
  }

  getCompany(id: string): Company | undefined {
    return this.getCompanies().find(c => c.id === id);
  }

  getCasesByCompany(companyId: string): CompanyCase[] {
    const data = localStorage.getItem(this.casesKey);
    const cases: CompanyCase[] = data ? JSON.parse(data) : [];
    return cases.filter(c => c.companyId === companyId);
  }

  getInquiriesByCompany(companyId: string): Inquiry[] {
    const data = localStorage.getItem(this.inquiriesKey);
    const inquiries: Inquiry[] = data ? JSON.parse(data) : [];
    return inquiries.filter(i => i.companyId === companyId).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  submitInquiry(inquiry: Omit<Inquiry, 'id' | 'createdAt'>): void {
    const data = localStorage.getItem(this.inquiriesKey);
    const inquiries: Inquiry[] = data ? JSON.parse(data) : [];
    const newInquiry: Inquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    inquiries.push(newInquiry);
    localStorage.setItem(this.inquiriesKey, JSON.stringify(inquiries));
  }

  addCompany(company: Company) {
    const companies = this.getCompanies();
    companies.push(company);
    localStorage.setItem(this.companiesKey, JSON.stringify(companies));
  }

  updateCompany(updatedCompany: Company) {
    const companies = this.getCompanies().map(c => c.id === updatedCompany.id ? updatedCompany : c);
    localStorage.setItem(this.companiesKey, JSON.stringify(companies));
  }

  updateCompanyVerification(id: string, updates: Partial<Pick<Company, 'isTppMember' | 'hasQualityMark' | 'verificationStatus' | 'status'>>) {
    const companies = this.getCompanies();
    const index = companies.findIndex(c => c.id === id);
    if (index !== -1) {
      companies[index] = { ...companies[index], ...updates };
      localStorage.setItem(this.companiesKey, JSON.stringify(companies));
    }
  }

  getApplications(): Application[] {
    const data = localStorage.getItem(this.applicationsKey);
    return data ? JSON.parse(data) : [];
  }

  getApplication(id: string): Application | undefined {
    return this.getApplications().find(a => a.id === id);
  }

  addApplication(app: Omit<Application, 'id' | 'createdAt' | 'status'>) {
    const applications = this.getApplications();
    const newApp: Application = {
      ...app,
      id: `app-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    applications.push(newApp);
    localStorage.setItem(this.applicationsKey, JSON.stringify(applications));
    return newApp;
  }

  updateApplicationStatus(id: string, status: ApplicationStatus, comment?: string) {
    let applications = this.getApplications();
    const appIndex = applications.findIndex(a => a.id === id);
    
    if (appIndex === -1) return;

    const previousStatus = applications[appIndex].status;
    
    applications[appIndex] = {
      ...applications[appIndex],
      status,
      adminComment: comment || applications[appIndex].adminComment
    };
    
    localStorage.setItem(this.applicationsKey, JSON.stringify(applications));

    // If transitioning to 'paid', create or activate company
    if (status === 'paid' && previousStatus !== 'paid') {
      const app = applications[appIndex];
      const companies = this.getCompanies();
      
      // Check if company with this INN already exists
      const existingCompany = companies.find(c => c.inn === app.legalInfo?.inn);
      
      if (existingCompany) {
        // Update existing company
        const updatedCompany: Company = {
          ...existingCompany,
          tariff: app.tariff,
          isPaid: true,
          status: 'active',
          hasQualityMark: app.certification?.hasQualityMark || existingCompany.hasQualityMark || false,
          isTppMember: app.certification?.isTppMember || existingCompany.isTppMember || false,
          publicProfile: true,
          verificationStatus: 'verified',
          priorityScore: app.tariff === 'leader' ? 100 : app.tariff === 'premium' ? 50 : app.tariff === 'standard' ? 10 : 0,
          lastVerifiedDate: new Date().toISOString()
        };
        this.updateCompany(updatedCompany);
      } else {
        // Create new company
        const newCompany: Company = {
          id: `comp-${Date.now()}`,
          name: app.legalInfo?.shortName || 'Без названия', // Use short name for display
          shortName: app.legalInfo?.shortName || 'Без названия',
          fullName: app.legalInfo?.fullName || 'Без названия',
          inn: app.legalInfo?.inn || '',
          ogrn: app.legalInfo?.ogrn || '',
          industry: app.legalInfo?.industry || '',
          region: app.legalInfo?.region || '',
          status: 'active',
          exportActivity: app.legalInfo?.exportActivity || false,
          contacts: {
            phone: app.legalInfo?.phone || '',
            email: app.legalInfo?.email || '',
            website: app.legalInfo?.website || '',
            address: app.legalInfo?.actualAddress || '',
            legalAddress: app.legalInfo?.legalAddress || ''
          },
          tariff: app.tariff,
          isPaid: true,
          description: app.publicInfo?.shortDescription || '',
          fullDescription: app.publicInfo?.fullDescription || '',
          services: app.publicInfo?.products ? app.publicInfo.products.split(',').map(s => s.trim()).filter(Boolean) : [],
          supplyGeography: app.publicInfo?.countries ? app.publicInfo.countries.split(',').map(s => s.trim()).filter(Boolean) : [],
          yearFounded: app.legalInfo?.yearFounded ? parseInt(app.legalInfo.yearFounded) || undefined : undefined,
          companySize: app.legalInfo?.companySize || 'small',
          hasQualityMark: app.certification?.hasQualityMark || false,
          isTppMember: app.certification?.isTppMember || false,
          publicProfile: true,
          verificationStatus: 'verified',
          priorityScore: app.tariff === 'leader' ? 100 : app.tariff === 'premium' ? 50 : app.tariff === 'standard' ? 10 : 0,
          lastVerifiedDate: new Date().toISOString(),
          gallery: app.publicInfo?.photoFiles || [],
          presentationUrl: app.publicInfo?.documentFiles?.[0] || undefined,
          logoUrl: app.publicInfo?.logoFile || undefined
        };
        this.addCompany(newCompany);
      }
    }
  }
  
  // Admin function to confirm payment (legacy support, now handled via status update)
  confirmPayment(companyId: string) {
    const companies = this.getCompanies();
    const company = companies.find(c => c.id === companyId);
    if (company) {
      company.isPaid = true;
      company.status = 'active';
      localStorage.setItem(this.companiesKey, JSON.stringify(companies));
    }
  }
  // Contracting Methods
  getContractingStats(): ContractingStats {
    const data = localStorage.getItem(this.statsKey);
    return data ? JSON.parse(data) : null;
  }

  getRequests(): ContractRequest[] {
    const data = localStorage.getItem(this.requestsKey);
    return data ? JSON.parse(data) : [];
  }

  getOffers(): ContractOffer[] {
    const data = localStorage.getItem(this.offersKey);
    return data ? JSON.parse(data) : [];
  }

  getResponses(): ContractResponse[] {
    const data = localStorage.getItem(this.responsesKey);
    return data ? JSON.parse(data) : [];
  }

  getLeads(): ContractLead[] {
    const data = localStorage.getItem(this.leadsKey);
    return data ? JSON.parse(data) : [];
  }

  addRequest(request: Omit<ContractRequest, 'id' | 'createdAt' | 'updatedAt' | 'status'>) {
    const requests = this.getRequests();
    const newRequest: ContractRequest = {
      ...request,
      id: `req-${Date.now()}`,
      status: 'on_moderation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    requests.push(newRequest);
    localStorage.setItem(this.requestsKey, JSON.stringify(requests));
    this.updateStats();
    return newRequest;
  }

  addOffer(offer: Omit<ContractOffer, 'id' | 'createdAt' | 'updatedAt' | 'status'>) {
    const offers = this.getOffers();
    const newOffer: ContractOffer = {
      ...offer,
      id: `off-${Date.now()}`,
      status: 'on_moderation',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    offers.push(newOffer);
    localStorage.setItem(this.offersKey, JSON.stringify(offers));
    this.updateStats();
    return newOffer;
  }

  addResponse(response: Omit<ContractResponse, 'id' | 'createdAt' | 'status'>) {
    const responses = this.getResponses();
    const newResponse: ContractResponse = {
      ...response,
      id: `res-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    responses.push(newResponse);
    localStorage.setItem(this.responsesKey, JSON.stringify(responses));
    return newResponse;
  }

  addLead(lead: Omit<ContractLead, 'id' | 'createdAt' | 'status'>) {
    const leads = this.getLeads();
    const newLead: ContractLead = {
      ...lead,
      id: `lead-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString()
    };
    leads.push(newLead);
    localStorage.setItem(this.leadsKey, JSON.stringify(leads));
    return newLead;
  }

  updateRequestStatus(id: string, status: ContractRequest['status'], rejectionReason?: string) {
    const requests = this.getRequests();
    const index = requests.findIndex(r => r.id === id);
    if (index !== -1) {
      requests[index].status = status;
      requests[index].rejectionReason = rejectionReason;
      requests[index].updatedAt = new Date().toISOString();
      localStorage.setItem(this.requestsKey, JSON.stringify(requests));
      this.updateStats();
    }
  }

  updateOfferStatus(id: string, status: ContractOffer['status'], rejectionReason?: string) {
    const offers = this.getOffers();
    const index = offers.findIndex(o => o.id === id);
    if (index !== -1) {
      offers[index].status = status;
      offers[index].rejectionReason = rejectionReason;
      offers[index].updatedAt = new Date().toISOString();
      localStorage.setItem(this.offersKey, JSON.stringify(offers));
      this.updateStats();
    }
  }

  private updateStats() {
    const requests = this.getRequests();
    const offers = this.getOffers();
    const stats = this.getContractingStats();
    
    if (stats) {
      stats.totalActiveRequests = requests.filter(r => r.status === 'published').length;
      stats.totalActiveOffers = offers.filter(o => o.status === 'published').length;
      stats.totalDealsClosed = requests.filter(r => r.status === 'closed').length;
      stats.lastUpdated = new Date().toISOString();
      localStorage.setItem(this.statsKey, JSON.stringify(stats));
    }
  }
}

export const dataService = new DataService();

