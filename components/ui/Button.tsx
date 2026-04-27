import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}, ref) => {
  const base = 'inline-flex items-center justify-center font-body font-semibold rounded-2xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-autumn-500'

  const variants = {
    primary: 'text-white hover:shadow-warm-lg hover:scale-[1.02] active:scale-[0.98]',
    secondary: 'bg-white text-autumn-700 border border-autumn-200 hover:border-autumn-400 hover:shadow-warm',
    outline: 'bg-transparent border-2 border-current hover:bg-autumn-50',
    ghost: 'bg-transparent hover:bg-autumn-50 text-bark-700',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
  }

  const primaryStyle = variant === 'primary'
    ? { background: 'linear-gradient(135deg, #f59940 0%, #e3630d 100%)' }
    : {}

  return (
    <button
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      style={primaryStyle}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'
export default Button
