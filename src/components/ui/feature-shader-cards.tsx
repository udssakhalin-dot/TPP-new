"use client"

import type React from "react"
import { Warp } from "@paper-design/shaders-react"
import { Factory, Building, ShoppingCart, Truck, Monitor, Briefcase, ArrowRight, Heart, Flame } from "lucide-react"
import { Link } from "react-router-dom"

interface Feature {
  title: string
  description: string
  icon: React.ReactNode
}

const features: Feature[] = [
  {
    title: "Производство и переработка",
    description: "Ведущие производственные предприятия региона, заводы и фабрики, обеспечивающие экономический рост.",
    icon: <Factory className="w-12 h-12 text-white" />,
  },
  {
    title: "Строительство и инфраструктура",
    description: "Надежные застройщики, подрядные организации и агентства недвижимости с проверенной репутацией.",
    icon: <Building className="w-12 h-12 text-white" />,
  },
  {
    title: "Логистика и транспорт",
    description: "Транспортные компании, складские комплексы и логистические операторы для вашего бизнеса.",
    icon: <Truck className="w-12 h-12 text-white" />,
  },
  {
    title: "Торговля и HoReCa",
    description: "Крупнейшие торговые сети, оптовые поставщики, рестораны и гостиницы региона.",
    icon: <ShoppingCart className="w-12 h-12 text-white" />,
  },
  {
    title: "Услуги для бизнеса",
    description: "Консалтинг, юридические, бухгалтерские и финансовые услуги от сертифицированных специалистов.",
    icon: <Briefcase className="w-12 h-12 text-white" />,
  },
  {
    title: "ИТ и инновации",
    description: "Инновационные IT-компании, системные интеграторы и провайдеры цифровых услуг.",
    icon: <Monitor className="w-12 h-12 text-white" />,
  },
  {
    title: "Социальная сфера и услуги населению",
    description: "Медицинские клиники, образовательные центры, спорт и индустрия красоты.",
    icon: <Heart className="w-12 h-12 text-white" />,
  },
  {
    title: "Ресурсные отрасли и сервисы",
    description: "Нефтегазовый, морской и промышленный сервис, добыча и переработка ресурсов.",
    icon: <Flame className="w-12 h-12 text-white" />,
  },
]

export function FeaturesCards() {
  const getShaderConfig = (index: number) => {
    const configs = [
      {
        proportion: 0.3,
        softness: 0.8,
        distortion: 0.15,
        swirl: 0.6,
        swirlIterations: 8,
        shape: "checks" as const,
        shapeScale: 0.08,
        colors: ["hsl(280, 100%, 30%)", "hsl(320, 100%, 60%)", "hsl(340, 90%, 40%)", "hsl(300, 100%, 70%)"],
      },
      {
        proportion: 0.4,
        softness: 1.2,
        distortion: 0.2,
        swirl: 0.9,
        swirlIterations: 12,
        shape: "dots" as const,
        shapeScale: 0.12,
        colors: ["hsl(200, 100%, 25%)", "hsl(180, 100%, 65%)", "hsl(160, 90%, 35%)", "hsl(190, 100%, 75%)"],
      },
      {
        proportion: 0.35,
        softness: 0.9,
        distortion: 0.18,
        swirl: 0.7,
        swirlIterations: 10,
        shape: "checks" as const,
        shapeScale: 0.1,
        colors: ["hsl(120, 100%, 25%)", "hsl(140, 100%, 60%)", "hsl(100, 90%, 30%)", "hsl(130, 100%, 70%)"],
      },
      {
        proportion: 0.45,
        softness: 1.1,
        distortion: 0.22,
        swirl: 0.8,
        swirlIterations: 15,
        shape: "dots" as const,
        shapeScale: 0.09,
        colors: ["hsl(30, 100%, 35%)", "hsl(50, 100%, 65%)", "hsl(40, 90%, 40%)", "hsl(45, 100%, 75%)"],
      },
      {
        proportion: 0.38,
        softness: 0.95,
        distortion: 0.16,
        swirl: 0.85,
        swirlIterations: 11,
        shape: "checks" as const,
        shapeScale: 0.11,
        colors: ["hsl(250, 100%, 30%)", "hsl(270, 100%, 65%)", "hsl(260, 90%, 35%)", "hsl(265, 100%, 70%)"],
      },
      {
        proportion: 0.42,
        softness: 1.0,
        distortion: 0.19,
        swirl: 0.75,
        swirlIterations: 9,
        shape: "dots" as const,
        shapeScale: 0.13,
        colors: ["hsl(330, 100%, 30%)", "hsl(350, 100%, 60%)", "hsl(340, 90%, 35%)", "hsl(345, 100%, 75%)"],
      },
      {
        proportion: 0.33,
        softness: 0.85,
        distortion: 0.14,
        swirl: 0.65,
        swirlIterations: 7,
        shape: "checks" as const,
        shapeScale: 0.09,
        colors: ["hsl(10, 100%, 40%)", "hsl(30, 100%, 60%)", "hsl(20, 90%, 35%)", "hsl(15, 100%, 70%)"],
      },
      {
        proportion: 0.48,
        softness: 1.15,
        distortion: 0.25,
        swirl: 0.95,
        swirlIterations: 14,
        shape: "dots" as const,
        shapeScale: 0.14,
        colors: ["hsl(70, 100%, 25%)", "hsl(90, 100%, 65%)", "hsl(80, 90%, 35%)", "hsl(85, 100%, 75%)"],
      },
    ]
    return configs[index % configs.length]
  }

  return (
    <section className="py-24 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Отраслевой каталог</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Ключевые секторы экономики региона, представленные надежными членами Торгово-промышленной палаты
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const shaderConfig = getShaderConfig(index)
            return (
              <Link to={`/catalog?industry=${encodeURIComponent(feature.title)}`} key={index} className="relative h-80 group cursor-pointer block">
                <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                  <Warp
                    style={{ height: "100%", width: "100%" }}
                    proportion={shaderConfig.proportion}
                    softness={shaderConfig.softness}
                    distortion={shaderConfig.distortion}
                    swirl={shaderConfig.swirl}
                    swirlIterations={shaderConfig.swirlIterations}
                    shape={shaderConfig.shape}
                    shapeScale={shaderConfig.shapeScale}
                    scale={1}
                    rotation={0}
                    speed={0.8}
                    colors={shaderConfig.colors}
                  />
                </div>

                <div className="relative z-10 p-6 rounded-3xl h-full flex flex-col bg-black/70 border border-white/10 transition-colors group-hover:bg-black/60">
                  <div className="mb-4 filter drop-shadow-lg">{feature.icon}</div>

                  <h3 className="text-xl font-bold mb-3 text-white leading-tight">{feature.title}</h3>

                  <p className="leading-snug flex-grow text-gray-200 font-medium text-sm">{feature.description}</p>

                  <div className="mt-4 flex items-center text-sm font-bold text-white/90 group-hover:text-white transition-colors">
                    <span className="mr-2">Смотреть компании</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
