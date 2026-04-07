"use client"

import React, { useState, useEffect } from "react"
import { ArrowRight, Globe2, Search } from "lucide-react"
import { motion } from "motion/react"
import { GodRays, MeshGradient } from "@paper-design/shaders-react"
import { useNavigate } from "react-router-dom"

interface HeroProps {
  search?: string;
  setSearch?: (value: string) => void;
  badgeText?: string;
  badgeIcon?: React.ReactNode;
  title?: React.ReactNode;
  description?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  hideButton?: boolean;
}

export default function Hero({ 
  search, 
  setSearch,
  badgeText = "Каталог предприятий",
  badgeIcon = <Globe2 className="w-4 h-4" />,
  title = (
    <>
      Реестр надежных <br className="hidden sm:block" />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
        партнеров
      </span>
    </>
  ),
  description = "Единый каталог компаний региона. Находите поставщиков, партнеров и клиентов среди проверенных членов ТПП.",
  buttonText = "Оставить заявку",
  onButtonClick,
  hideButton = false
}: HeroProps) {
  const [mounted, setMounted] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const handleButtonClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      navigate('/apply');
    }
  };

  return (
    <div className="relative min-h-[500px] w-full overflow-hidden bg-slate-950 flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <MeshGradient
          color1="#0f172a"
          color2="#1e1b4b"
          color3="#312e81"
          color4="#1e1b4b"
          speed={0.2}
        />
      </div>

      <div className="absolute inset-0 z-0 opacity-30 mix-blend-screen">
        <GodRays
          colors={["#818cf8"]}
          density={0.8}
          intensity={0.6}
        />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 w-full"
        >
          {badgeText && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium mb-4">
              {badgeIcon}
              <span>{badgeText}</span>
            </div>
          )}
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            {title}
          </h1>
          
          {description && (
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-8">
              {description}
            </p>
          )}

          {setSearch && (
            <div className="max-w-2xl mx-auto relative mt-8">
              <input
                type="text"
                placeholder="Поиск по названию компании..."
                value={search || ''}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full py-4 pl-12 pr-4 rounded-xl text-slate-900 shadow-lg focus:ring-4 focus:ring-indigo-500/30 outline-none"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
            </div>
          )}
        </motion.div>

        {!hideButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-12 w-full max-w-md relative z-50"
          >
            <motion.button
              key="button"
              onClick={handleButtonClick}
              className="group relative w-full flex items-center justify-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-lg shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_-15px_rgba(255,255,255,0.5)] transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
            >
              <span>{buttonText}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
