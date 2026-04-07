import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { dataService } from '../services/dataService';
import { Company, INDUSTRIES, REGIONS } from '../types';
import { cn } from '../lib/utils';
import { Search, MapPin, Briefcase, Globe, Filter, X, ArrowLeft, CheckCircle, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Hero from '../components/ui/hero-button-expendable';
import { FeaturesCards } from '../components/ui/feature-shader-cards';

export default function CatalogPage() {
  const location = useLocation();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<Company[]>([]);
  
  // Filters
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [exportOnly, setExportOnly] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const industryParam = params.get('industry');
    if (industryParam) {
      setSelectedIndustry(industryParam);
    } else {
      setSelectedIndustry('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.search]);

  useEffect(() => {
    const data = dataService.getCompanies().filter(c => 
      c.status === 'active' && 
      c.verificationStatus === 'verified' && 
      c.publicProfile === true
    );
    setCompanies(data);
    setFilteredCompanies(data);
  }, []);

  useEffect(() => {
    let result = [...companies];

    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(c => 
        (c.name && c.name.toLowerCase().includes(searchLower)) ||
        (c.industry && c.industry.toLowerCase().includes(searchLower)) ||
        (c.description && c.description.toLowerCase().includes(searchLower)) ||
        (c.services && c.services.some(s => s.toLowerCase().includes(searchLower)))
      );
    }
    if (selectedIndustry) {
      const industryKeyword = selectedIndustry.toLowerCase().split(' ')[0];
      result = result.filter(c => 
        c.industry === selectedIndustry || 
        (c.additionalIndustries && c.additionalIndustries.includes(selectedIndustry)) ||
        (c.industry && c.industry.toLowerCase().includes(industryKeyword))
      );
    }
    if (selectedRegion) {
      result = result.filter(c => c.region === selectedRegion);
    }
    if (exportOnly) {
      result = result.filter(c => c.exportActivity);
    }

    // Sort by priorityScore (High to Low)
    result.sort((a, b) => (b.priorityScore || 0) - (a.priorityScore || 0));

    setFilteredCompanies(result);
  }, [companies, search, selectedIndustry, selectedRegion, exportOnly]);

  const leaderCompanies = filteredCompanies.filter(c => c.tariff === 'leader');

  const clearFilters = () => {
    setSearch('');
    setSelectedIndustry('');
    setSelectedRegion('');
    setExportOnly(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <Hero search={search} setSearch={setSearch} />

      {!selectedIndustry && !search && (
        <FeaturesCards />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {selectedIndustry && (
          <div className="mb-8">
            <Link to="/catalog" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад ко всем отраслям
            </Link>
            <h2 className="text-3xl font-bold text-slate-900">{selectedIndustry}</h2>
          </div>
        )}

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Filters Sidebar */}
            <div className={cn(
              "lg:w-1/4 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit sticky top-24 transition-all",
              isFilterOpen ? "block" : "hidden lg:block"
            )}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-lg text-slate-900">Фильтры</h3>
                <button onClick={clearFilters} className="text-sm text-indigo-600 hover:text-indigo-800">
                  Сбросить
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Отрасль</label>
                  <select
                    value={selectedIndustry}
                    onChange={(e) => setSelectedIndustry(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="" disabled className="hidden">Выберите отрасль</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Регион</label>
                  <select
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="w-full p-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  >
                    <option value="">Все регионы</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOnly}
                      onChange={(e) => setExportOnly(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300"
                    />
                    <span className="text-sm text-slate-700">Только экспортеры</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm text-slate-700 font-medium"
              >
                <Filter className="w-4 h-4" /> Фильтры
              </button>
            </div>

            {/* Results Grid */}
            <div className="lg:w-3/4">
              
              {/* Leaders Block */}
              {leaderCompanies.length > 0 && !search && !selectedIndustry && !selectedRegion && !exportOnly && (
                <div className="mb-12">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                      <Award className="w-6 h-6 text-amber-500" /> Флагманы экономики региона
                    </h2>
                    <p className="text-slate-500 mt-1">Компании с высшим рейтингом надежности и подтвержденным портфолио.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {leaderCompanies.map(company => (
                      <Link key={company.id} to={`/company/${company.id}`} className="block group">
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white h-full border border-slate-700 hover:border-amber-500/50 transition-all shadow-lg hover:shadow-xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Award className="w-24 h-24" />
                          </div>
                          <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-4">
                              <span className="bg-amber-500/20 text-amber-300 text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wide border border-amber-500/30">
                                Лидер отрасли
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold mb-2 group-hover:text-amber-400 transition-colors">{company.name}</h3>
                            <p className="text-slate-300 text-sm mb-4 line-clamp-2">{company.description}</p>
                            <div className="flex items-center gap-4 text-sm text-slate-400">
                              <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {company.industry}</span>
                              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {company.region}</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-4 text-slate-500 text-sm">
                Найдено компаний: {(!search && !selectedIndustry && !selectedRegion && !exportOnly) ? filteredCompanies.length - leaderCompanies.length : filteredCompanies.length}
              </div>

              <div className="grid grid-cols-1 gap-6">
                <AnimatePresence>
                  {filteredCompanies
                    .filter(c => !(!search && !selectedIndustry && !selectedRegion && !exportOnly && c.tariff === 'leader'))
                    .map((company) => (
                    <motion.div
                      key={company.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      layout
                      className={cn(
                        "bg-white rounded-xl p-6 border transition-all hover:shadow-md",
                        company.isPriority ? "border-amber-200 shadow-sm ring-1 ring-amber-100" : "border-slate-200"
                      )}
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="flex-grow">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-slate-900">
                              <Link to={`/company/${company.id}`} className="hover:text-indigo-700 transition-colors">
                                {company.name}
                              </Link>
                            </h3>
                            {company.isPriority && (
                              <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                                Premium
                              </span>
                            )}
                            {company.exportActivity && (
                              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                                <Globe className="w-3 h-3" /> Экспортер
                              </span>
                            )}
                            {company.isTppMember && (
                              <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> Член ТПП
                              </span>
                            )}
                            {company.hasQualityMark && (
                              <span className="bg-purple-100 text-purple-800 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
                                <Award className="w-3 h-3" /> Знак качества
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-4">
                            <div className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4 text-slate-400" />
                              {company.industry}
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              {company.region}
                            </div>
                          </div>

                          {/* Extended/Premium Content Preview */}
                          {company.tariff !== 'free' && company.description && (
                            <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                              {company.description}
                            </p>
                          )}
                          
                          {/* Services Preview */}
                          {company.tariff !== 'free' && company.services && company.services.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                              {company.services.slice(0, 3).map((s, i) => (
                                <span key={i} className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded">
                                  {s}
                                </span>
                              ))}
                              {company.services.length > 3 && (
                                <span className="text-xs text-slate-400 self-center">+{company.services.length - 3} еще</span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col justify-between items-end min-w-[140px]">
                          <div className="text-right text-sm text-slate-500">
                            {company.contacts.phone}
                          </div>
                          <Link
                            to={`/company/${company.id}`}
                            className="mt-4 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors w-full md:w-auto text-center"
                          >
                            Подробнее
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {filteredCompanies.length === 0 && (
                  <div className="text-center py-20 bg-white rounded-xl border border-slate-200 border-dashed">
                    <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">Ничего не найдено</h3>
                    <p className="text-slate-500">Попробуйте изменить параметры фильтрации</p>
                    <button 
                      onClick={clearFilters}
                      className="mt-4 text-indigo-600 font-medium hover:underline"
                    >
                      Сбросить фильтры
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}
