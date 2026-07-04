import HeroAscii from '@/components/ui/hero-ascii'
import { ScrollProgress, SectionTransition } from '@/components/section-transition'
import { PreguntaSection } from '@/components/sections/pregunta'
import { SecretosSection } from '@/components/sections/secretos'
import { AprenderasSection } from '@/components/sections/aprenderas'
import { PaginasSection } from '@/components/sections/paginas'
import { ParaTiSection } from '@/components/sections/para-ti'
import { BonosSection } from '@/components/sections/bonos'
import { ValorSection } from '@/components/sections/valor'
import { TestimoniosSection } from '@/components/sections/testimonios'
import { GarantiaSection } from '@/components/sections/garantia'
import { PasosSection } from '@/components/sections/pasos'
import { UltimaSection } from '@/components/sections/ultima'
import { FaqSection } from '@/components/sections/faq'
import { Footer } from '@/components/sections/footer'

const SECCIONES = [
  PreguntaSection,
  SecretosSection,
  AprenderasSection,
  PaginasSection,
  ParaTiSection,
  BonosSection,
  ValorSection,
  TestimoniosSection,
  GarantiaSection,
  PasosSection,
  UltimaSection,
  FaqSection,
]

function App() {
  return (
    <>
      <ScrollProgress />
      <HeroAscii />
      {SECCIONES.map((Seccion, i) => (
        <SectionTransition key={i}>
          <Seccion />
        </SectionTransition>
      ))}
      <Footer />
    </>
  )
}

export default App
