import { useState } from 'react'
import { NAV, BUSINESS } from '../data'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'
import { Menu, Close } from './Icons'
export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-primary/5 bg-white/85 backdrop-blur-lg">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="#home" aria-label="Hi Tech Solutions home"><Logo /></a>
        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map(n => <li key={n.href}><a href={n.href} className="text-sm font-semibold text-ink/80 transition hover:text-secondary">{n.label}</a></li>)}
        </ul>
        <div className="hidden md:block"><WhatsAppButton message={BUSINESS.defaultMessage} variant="accent" icon={false}>Book a Service</WhatsAppButton></div>
        <button className="grid h-10 w-10 place-items-center rounded-xl text-primary md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
          {open ? <Close /> : <Menu />}
        </button>
      </nav>
      <div className={`grid overflow-hidden bg-white transition-all duration-300 md:hidden ${open ? 'grid-rows-[1fr] border-t border-primary/5' : 'grid-rows-[0fr]'}`}>
        <div className="min-h-0"><div className="flex flex-col gap-1 px-5 py-4">
          {NAV.map(n => <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-bg">{n.label}</a>)}
          <WhatsAppButton message={BUSINESS.defaultMessage} variant="accent" icon={false} className="mt-2">Book a Service</WhatsAppButton>
        </div></div>
      </div>
    </header>)
}
