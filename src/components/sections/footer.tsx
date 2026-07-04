export function Footer() {
  return (
    <footer className="relative z-10 border-t border-red/20 bg-black px-5 py-10 text-center">
      <p className="font-display text-lg font-bold text-red-soft">Trascendencia Espiritual</p>
      <p className="mt-2 text-xs text-gray-500">
        Copyright © {new Date().getFullYear()} · Todos los derechos reservados.
      </p>
    </footer>
  )
}
