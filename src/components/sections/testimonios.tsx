import { useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { TimelineContent } from '@/components/ui/timeline-animation'
import { VerticalCutReveal } from '@/components/ui/vertical-cut-reveal'
import { revealVariants } from '@/components/sections/variants'

const TESTIMONIOS = [
  {
    texto: '"Dudé porque ya había comprado otros \'libros de conocimiento oculto\' que eran puras frases vacías. Aquí fue completamente diferente. El contenido tiene estructura, argumentos y referencias reales. Lo leí dos veces porque hay cosas que necesitan tiempo para asimilarse. Vale cada centavo y mucho más."',
    inicial: 'C',
    nombre: 'Carlos M.',
    pais: 'Colombia',
  },
  {
    texto: '"Tenía miedo de que fuera una estafa. Pagué los $9,90 con desconfianza total. En menos de 2 minutos ya tenía acceso, los 3 bonos incluidos y todo perfectamente organizado. El contenido superó mis expectativas por lejos. Es de esas compras que desearías haber hecho antes."',
    inicial: 'L',
    nombre: 'Laura P.',
    pais: 'México',
  },
  {
    texto: '"Llevaba años buscando algo que conectara espiritualidad, simbolismo y mente de forma coherente. Este libro lo hace. No es contenido superficial de internet — hay investigación detrás. Desde que lo leí veo los textos antiguos con ojos completamente distintos."',
    inicial: 'R',
    nombre: 'Ricardo F.',
    pais: 'Argentina',
  },
  {
    texto: '"Me pregunté si $9,90 podía comprar algo de calidad real. La respuesta es sí. El acceso fue instantáneo, los PDF están bien diseñados, el contenido es profundo y los bonos son un regalo adicional. No entiendo por qué no cuesta más. Compra sin pensarlo dos veces."',
    inicial: 'S',
    nombre: 'Sofía R.',
    pais: 'España',
  },
  {
    texto: '"Lo que más me convenció fue la garantía de 7 días. Pensé: si no me gusta pido devolución. Pero jamás la pedí porque el contenido me atrapó desde la primera página. El capítulo sobre simbolismo en textos bíblicos es impresionante. Nunca había visto esa perspectiva explicada así."',
    inicial: 'D',
    nombre: 'Diego A.',
    pais: 'Chile',
  },
  {
    texto: '"Soy escéptica por naturaleza. Pero la combinación de precio accesible + garantía + la calidad del contenido que se veía en las previsualizaciones me convenció. El libro responde preguntas que yo ni sabía que tenía. El bono del Libro de Enoc solo ya justifica la compra."',
    inicial: 'V',
    nombre: 'Valentina O.',
    pais: 'Perú',
  },
]

export function TestimoniosSection() {
  const ref = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="text-center mb-8">
        <h2 className="font-display text-2xl lg:text-4xl font-bold text-white">
          <VerticalCutReveal splitBy="words" staggerDuration={0.1} containerClassName="justify-center">
            Lo que dicen los lectores
          </VerticalCutReveal>
        </h2>
        <TimelineContent as="p" animationNum={0} timelineRef={ref} customVariants={revealVariants} className="mt-2 text-sm text-gray-400">
          <span className="text-gold-bright">★★★★★</span> 327 reseñas verificadas
        </TimelineContent>
      </div>

      <TimelineContent as="div" animationNum={1} timelineRef={ref} customVariants={revealVariants}>
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:thin] [scrollbar-color:#7a0e0e_transparent]"
        >
          {TESTIMONIOS.map((t) => (
            <Card
              key={t.nombre}
              className="w-[300px] lg:w-[340px] shrink-0 snap-start border-red/25 bg-gradient-to-b from-panel-2 to-panel"
            >
              <CardContent className="flex h-full flex-col pt-0">
                <p className="text-gold-bright text-sm mb-3">★★★★★</p>
                <p className="flex-1 text-sm text-gray-300 leading-relaxed">{t.texto}</p>
                <div className="mt-4 flex items-center gap-3 border-t border-red/15 pt-4">
                  <span className="grid h-9 w-9 place-content-center rounded-full bg-red font-bold text-white">
                    {t.inicial}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">{t.nombre}</p>
                    <p className="text-[11px] text-gray-400">✔ Compra verificada · {t.pais}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-3">
          <button
            onClick={() => scroll(-1)}
            aria-label="Anterior"
            className="grid h-10 w-10 place-content-center rounded-full border border-red/40 text-red-soft transition-colors hover:bg-red hover:text-white"
          >
            ←
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Siguiente"
            className="grid h-10 w-10 place-content-center rounded-full border border-red/40 text-red-soft transition-colors hover:bg-red hover:text-white"
          >
            →
          </button>
        </div>
      </TimelineContent>
    </section>
  )
}
