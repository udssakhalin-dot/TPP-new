export type TariffType = 'free' | 'standard' | 'premium' | 'leader';

export type ApplicationStatus = 'new' | 'under_review' | 'approved' | 'rejected' | 'invoice_sent' | 'paid';

export interface Company {
  id: string;
  name: string;
  shortName?: string;
  fullName?: string;
  inn?: string;
  ogrn?: string;
  industry: string;
  region: string;
  status: 'active' | 'pending' | 'rejected';
  exportActivity: boolean;
  contacts: {
    phone: string;
    email: string;
    website?: string;
    address?: string;
    legalAddress?: string;
  };
  tariff: TariffType;
  isPaid: boolean;
  
  // Extended & Premium fields
  description?: string;
  fullDescription?: string;
  gallery?: string[];
  services?: string[];
  supplyGeography?: string[]; // Countries/Regions
  okveds?: string[]; // Array of OKVED codes
  
  // Premium fields
  videoUrl?: string;
  certificates?: string[];
  isPriority?: boolean;
  
  // New fields from detailed application
  yearFounded?: number;
  companySize?: 'micro' | 'small' | 'medium' | 'large';
  hasQualityMark?: boolean;
  isTppMember?: boolean;
  logoUrl?: string;

  // UX/Architecture fields
  publicProfile?: boolean;
  verificationStatus?: 'pending' | 'verified' | 'rejected';
  priorityScore?: number;
  lastVerifiedDate?: string;
  presentationUrl?: string;
  additionalIndustries?: string[];

  // Contracting fields
  activeRequestsCount?: number;
  activeOffersCount?: number;
}

export type ContractingStatus = 'draft' | 'on_moderation' | 'published' | 'selecting' | 'contracting' | 'closed' | 'cancelled' | 'paused' | 'archived';

export interface ContractRequest {
  id: string;
  title: string;
  description: string;
  industry: string;
  location: string;
  budget?: number;
  deadline?: string;
  attachments?: string[];
  visibility: 'all_verified' | 'invite_only';
  status: ContractingStatus;
  rejectionReason?: string;
  buyerCompanyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContractOffer {
  id: string;
  title: string;
  type: 'goods' | 'services' | 'capacities';
  industry: string;
  location: string;
  price?: string;
  description: string;
  attachments?: string[];
  status: ContractingStatus;
  rejectionReason?: string;
  supplierCompanyId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContractResponse {
  id: string;
  requestId: string;
  supplierCompanyId: string;
  message: string;
  proposedPrice?: number;
  attachments?: string[];
  status: 'new' | 'shortlisted' | 'rejected' | 'winner' | 'withdrawn';
  createdAt: string;
}

export interface ContractLead {
  id: string;
  offerId: string;
  buyerCompanyId: string;
  message: string;
  attachments?: string[];
  status: 'new' | 'replied' | 'closed';
  createdAt: string;
}

export interface ContractingStats {
  id: string;
  totalActiveRequests: number;
  totalActiveOffers: number;
  totalDealsClosed: number;
  topIndustries: string;
  topMunicipalities: string;
  lastUpdated: string;
}

export interface CompanyCase {
  id: string;
  companyId: string;
  title: string;
  description: string;
  imageUrl?: string;
}

export interface Inquiry {
  id: string;
  companyId: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  message: string;
  createdAt: string;
}

export interface Application {
  id: string;
  createdAt: string;
  status: ApplicationStatus;
  tariff: TariffType;
  
  // Section 1: Legal Info
  legalInfo: {
    fullName: string;
    shortName: string;
    inn: string;
    ogrn: string;
    legalAddress: string;
    actualAddress: string;
    region: string;
    industry: string;
    yearFounded: string;
    companySize: 'micro' | 'small' | 'medium' | 'large';
    exportActivity: boolean;
    website: string;
    email: string;
    phone: string;
  };

  // Section 2: Representative
  representative: {
    fullName: string;
    position: string;
    email: string;
    phone: string;
    consentDataProcessing: boolean;
  };

  // Section 4: Certification
  certification: {
    isTppMember: boolean;
    hasQualityMark: boolean;
    certificateFile?: string; // Mock URL
    requestCertification: boolean;
  };

  // Section 5: Public Info
  publicInfo: {
    shortDescription: string;
    fullDescription: string;
    products: string; // stored as string for textarea, parsed later
    countries: string;
    logoFile?: string;
    photoFiles?: string[];
    documentFiles?: string[];
  };

  // Section 6: Declarations
  declarations: {
    infoAccurate: boolean;
    consentInvoice: boolean;
    termsAgreement: boolean;
  };

  // Admin fields
  adminComment?: string;
  invoiceUrl?: string;
}

export const INDUSTRIES = [
  'Производство и переработка',
  'Строительство и инфраструктура',
  'Логистика и транспорт',
  'Торговля и HoReCa',
  'Услуги для бизнеса',
  'ИТ и инновации',
  'Социальная сфера и услуги населению',
  'Ресурсные отрасли и сервисы'
];

export const REGIONS = [
  'Южно-Сахалинск',
  'Корсаковский район',
  'Холмский район',
  'Анивский район',
  'Долинский район',
  'Невельский район',
  'Поронайский район',
  'Углегорский район',
  'Другой регион'
];

export const TARIFFS = {
  free: {
    id: 'free',
    name: 'Базовый',
    price: 0,
    features: [
      'Шапка (логотип, название, бейджи)',
      'О компании (описание)',
      '1 основная отрасль',
      'Продукты/услуги',
      'Контакты (тел/email/сайт)'
    ]
  },
  standard: {
    id: 'standard',
    name: 'Стандарт',
    price: 20000,
    features: [
      'Всё, что в Базовом',
      'До 2 дополнительных отраслей',
      'Фото/галерея (до 3 фото)',
      'Файлы (1 презентация/каталог)',
      'Документы/сертификаты'
    ]
  },
  premium: {
    id: 'premium',
    name: 'Премиум',
    price: 50000,
    features: [
      'Всё, что в Стандарте',
      'До 3 дополнительных отраслей',
      'Фото/галерея (до 10 фото)',
      'Файлы (до 3 презентаций)',
      'Компетенции/география/мощности'
    ]
  },
  leader: {
    id: 'leader',
    name: 'Лидер',
    price: 100000,
    features: [
      'Всё, что в Премиуме',
      'До 5 дополнительных отраслей',
      'Безлимитные фото и файлы',
      'Ключевые проекты/кейсы',
      'Блок "Лидеры отрасли" в каталоге'
    ]
  }
};
