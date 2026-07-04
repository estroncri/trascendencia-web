'use client'

import { useEffect, useState } from 'react'
import { CtaButton, PaymentRow } from '@/components/cta-button'
import { useCountdown, accesosRestantes } from '@/hooks/use-countdown'
import { TOTAL_ACCESOS } from '@/lib/constants'

export default function HeroAscii() {
  const { hours, minutes, seconds } = useCountdown()
  const [viendo, setViendo] = useState(47)
  const restantes = accesosRestantes()

  useEffect(() => {
    const id = setInterval(() => {
      setViendo((v) => Math.max(31, Math.min(89, v + (Math.random() > 0.5 ? 1 : -1))))
    }, 4000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const embedScript = document.createElement('script')
    embedScript.type = 'text/javascript'
    embedScript.textContent = `
      !function(){
        if(!window.UnicornStudio){
          window.UnicornStudio={isInitialized:!1};
          var i=document.createElement("script");
          i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.33/dist/unicornStudio.umd.js";
          i.onload=function(){
            window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)
          };
          (document.head || document.body).appendChild(i)
        }
      }();
    `
    document.head.appendChild(embedScript)

    // Si el script ya estaba cargado (remontaje, HMR) o el div aún no existía
    // cuando corrió init(), reintenta escanear la escena hasta que aparezca el canvas.
    const ensureInit = setInterval(() => {
      const us = (window as any).UnicornStudio
      const proj = document.querySelector('[data-us-project]')
      if (proj && proj.querySelector('canvas')) {
        clearInterval(ensureInit)
        return
      }
      if (us && us.isInitialized && typeof us.init === 'function') {
        us.init()
      }
    }, 700)
    const stopTrying = setTimeout(() => clearInterval(ensureInit), 15000)

    const style = document.createElement('style')
    style.textContent = `
      [data-us-project] {
        position: relative !important;
        overflow: hidden !important;
      }
      [data-us-project] canvas {
        clip-path: inset(0 0 10% 0) !important;
      }
      [data-us-project] * {
        pointer-events: none !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      clearInterval(ensureInit)
      clearTimeout(stopTrying)
      document.head.removeChild(embedScript)
      document.head.removeChild(style)
    }
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* Fondo de estrellas: siempre presente como respaldo si la animación externa no carga */}
      <div className="absolute inset-0 w-full h-full stars-bg"></div>

      {/* Resplandor rojo lateral de respaldo */}
      <div
        className="absolute inset-y-0 right-0 hidden w-1/2 lg:block"
        style={{ background: 'radial-gradient(60% 55% at 65% 45%, rgba(224,30,30,.14), transparent 70%)' }}
      ></div>

      {/* Hombre de Vitruvio animado - oculto en móvil */}
      <div className="absolute inset-0 w-full h-full hidden lg:block opacity-70">
        <div
          data-us-project="whwOGlfJ5Rz2rHaEUgHl"
          style={{ width: '100%', height: '100%', minHeight: '100vh' }}
        />
      </div>

      {/* Barra de urgencia superior */}
      <div className="absolute top-0 left-0 right-0 z-30 bg-gradient-to-r from-red-deep via-red to-red-deep border-b border-red-soft/40">
        <div className="container mx-auto px-4 py-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[10px] lg:text-xs font-bold text-white text-center">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            {viendo} personas viendo ahora
          </span>
          <span className="hidden sm:inline">·</span>
          <span>¡OFERTA SOLO HOY!</span>
          <span className="hidden sm:inline">·</span>
          <span>Más de 42.300 lectores ya accedieron</span>
        </div>
      </div>

      {/* Header marca */}
      <div className="absolute top-7 left-0 right-0 z-20 border-b border-red/30">
        <div className="container mx-auto px-4 lg:px-8 py-2.5 lg:py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 lg:gap-4">
            <div className="font-mono text-red-soft text-base lg:text-xl font-bold tracking-widest italic transform -skew-x-12">
              TRASCENDENCIA
            </div>
            <div className="h-3 lg:h-4 w-px bg-red/40"></div>
            <span className="text-red-soft/70 text-[8px] lg:text-[10px] font-mono">ESPIRITUAL</span>
          </div>

          <div className="hidden lg:flex items-center gap-3 text-[10px] font-mono">
            <span className="text-gold-bright">★★★★★</span>
            <span className="text-gray-300">327 reseñas</span>
          </div>
        </div>
      </div>

      {/* Esquinas decorativas */}
      <div className="absolute top-7 left-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-l-2 border-red/40 z-20"></div>
      <div className="absolute top-7 right-0 w-8 h-8 lg:w-12 lg:h-12 border-t-2 border-r-2 border-red/40 z-20"></div>
      <div className="absolute left-0 bottom-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-l-2 border-red/40 z-20"></div>
      <div className="absolute right-0 bottom-0 w-8 h-8 lg:w-12 lg:h-12 border-b-2 border-r-2 border-red/40 z-20"></div>

      <div className="relative z-10 flex min-h-screen items-center pt-24 pb-10 lg:pt-16 lg:pb-0">
        <div className="container mx-auto px-6 lg:px-16 lg:ml-[8%]">
          <div className="max-w-xl relative">
            {/* Línea decorativa superior */}
            <div className="flex items-center gap-2 mb-3 opacity-70">
              <div className="w-8 h-px bg-red-soft"></div>
              <span className="text-red-soft text-[10px] font-mono tracking-wider">⚠️ LO QUE NO QUIEREN QUE DESCUBRAS</span>
              <div className="flex-1 h-px bg-red-soft"></div>
            </div>

            {/* Título */}
            <div className="relative">
              <div className="hidden lg:block absolute -left-3 top-0 bottom-0 w-1 dither-pattern opacity-40"></div>
              <h1 className="text-2xl lg:text-5xl font-bold mb-3 lg:mb-4 leading-tight font-display tracking-wide">
                <span className="text-white">Este conocimiento fue </span>
                <span className="red-text">suprimido durante siglos.</span>
                <span className="block text-gray-100 mt-1 lg:mt-2 text-xl lg:text-4xl">
                  Ahora puedes descifrarlo tú mismo.
                </span>
              </h1>
            </div>

            {/* Puntos decorativos */}
            <div className="hidden lg:flex gap-1 mb-3 opacity-40">
              {Array.from({ length: 40 }).map((_, i) => (
                <div key={i} className="w-0.5 h-0.5 bg-red-soft rounded-full"></div>
              ))}
            </div>

            <p className="text-xs lg:text-base text-gray-300 mb-4 leading-relaxed opacity-90">
              La verdad oculta detrás de la Biblia, los chakras y las tradiciones antiguas — revelada por primera vez en un solo lugar.
            </p>

            {/* Fila de confianza */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 mb-5 text-[11px] lg:text-xs text-gray-300">
              <span><span className="text-gold-bright">★★★★★</span> 327 reseñas</span>
              <span>📥 +42.300 personas ya accedieron</span>
              <span>🔒 Garantía 7 días</span>
            </div>

            {/* Precio */}
            <div className="mb-4 flex items-end gap-3">
              <div>
                <p className="text-xs text-gray-400 line-through">Antes $51</p>
                <p className="text-[11px] text-gray-300 uppercase tracking-wider">Accede ahora por</p>
              </div>
              <p className="text-4xl lg:text-5xl font-black gold-text leading-none">$9,90</p>
            </div>

            {/* CTA */}
            <CtaButton pulse className="w-full lg:w-auto text-sm lg:text-base">
              SÍ, QUIERO TODO POR $9,90 →
            </CtaButton>
            <p className="mt-2.5 text-[10px] lg:text-[11px] text-gray-400">
              🔒 Pago 100% seguro · Garantía 7 días · Acceso instantáneo
            </p>

            {/* Countdown + escasez */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-2 text-xs lg:text-sm">
              <span className="text-gray-300">
                ⏳ La oferta de $9,90 termina en{' '}
                <span className="font-mono font-bold text-red-soft">{hours}:{minutes}:{seconds}</span>
              </span>
              <span className="hidden sm:inline text-gray-600">·</span>
              <span className="text-gray-300">
                🔥 Quedan <span className="font-bold text-red-soft">{restantes}</span> de {TOTAL_ACCESOS} accesos al precio de hoy
              </span>
            </div>

            <PaymentRow className="mt-4 justify-start" />
          </div>
        </div>
      </div>
    </main>
  )
}
