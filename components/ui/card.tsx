import * as React from 'react'
export function Card({ className='', children }: { className?: string, children: React.ReactNode }) {
  return <div className={`rounded-2xl border ${className}`}>{children}</div>
}
export function CardContent({ className='', children }: { className?: string, children: React.ReactNode }) {
  return <div className={`p-6 ${className}`}>{children}</div>
}
