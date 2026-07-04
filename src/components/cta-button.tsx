import { HOTMART_URL } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function CtaButton({
  children,
  className,
  pulse = false,
}: {
  children: React.ReactNode
  className?: string
  pulse?: boolean
}) {
  return (
    <a
      href={HOTMART_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-block rounded-full bg-gradient-to-t from-red-deep via-red to-red-bright px-8 py-4 text-center font-bold text-white uppercase tracking-wide border border-red-soft/60 shadow-[0_10px_40px_rgba(224,30,30,.35)] transition-transform hover:-translate-y-0.5 hover:brightness-110',
        pulse && 'cta-pulse',
        className
      )}
    >
      {children}
    </a>
  )
}

export function PaymentRow({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold tracking-wider', className)}>
      {['VISA', 'Mastercard', 'AMEX', 'PayPal'].map((m) => (
        <span key={m} className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-gray-300">
          {m}
        </span>
      ))}
      <span className="text-gray-400 font-normal">· Compra protegida por Hotmart</span>
    </div>
  )
}
