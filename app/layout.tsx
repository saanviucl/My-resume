import '../styles/globals.css'

import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Saanvi Kanodia — Resume',
  description: 'UCL MEng Computer Science | Quant Finance & ML minor | Interned at Paytm, Epack Durable | Projects in AI, FinTech & Systems.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
