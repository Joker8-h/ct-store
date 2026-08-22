import { clsx } from 'clsx'

interface BadgeProps {
  variant?: 'nuevo' | 'oferta' | 'default' | 'success' | 'warning' | 'danger'
  children: React.ReactNode
  className?: string
}

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm',
        {
          'bg-emerald-500/90 text-white': variant === 'nuevo' || variant === 'success',
          'bg-[#c5a55a]/90 text-black': variant === 'oferta',
          'bg-yellow-500/90 text-black': variant === 'warning',
          'bg-red-500/90 text-white': variant === 'danger',
          'bg-[#1a1a1a]/90 text-[#a0a0a0]': variant === 'default',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
