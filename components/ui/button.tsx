import * as React from 'react'
import Link from 'next/link'
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean, variant?: 'default' | 'secondary', className?: string }
export function Button({ asChild, variant='default', className='', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium shadow-sm transition'
  const variants = {
    default: 'bg-black text-white hover:opacity-90',
    secondary: 'bg-white text-black border hover:bg-muted'
  }
  if (asChild) return <button {...props} className={`${base} ${variants[variant]} ${className}`} />
  return <button {...props} className={`${base} ${variants[variant]} ${className}`} />
}
