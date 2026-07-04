import { useEffect, useState } from 'react'

/** Cuenta regresiva hasta la medianoche local (la "oferta de hoy"). */
export function useCountdown() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const end = new Date()
  end.setHours(23, 59, 59, 999)
  const diff = Math.max(0, end.getTime() - now)

  const hours = Math.floor(diff / 3_600_000)
  const minutes = Math.floor((diff % 3_600_000) / 60_000)
  const seconds = Math.floor((diff % 60_000) / 1000)

  const pad = (n: number) => String(n).padStart(2, '0')
  return { hours: pad(hours), minutes: pad(minutes), seconds: pad(seconds) }
}

/** Accesos restantes "de hoy": estable durante el día, entre 9 y 23. */
export function accesosRestantes() {
  const day = new Date().getDate()
  return 9 + ((day * 7) % 15)
}
