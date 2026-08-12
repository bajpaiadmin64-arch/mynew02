import React from 'react'
import { Header } from './Header'
import { Footer } from './Footer'

export function PageShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <main className={`grow w-full ${wide ? 'mx-auto' : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'}`}>{children}</main>
      <Footer />
    </div>
  )
}