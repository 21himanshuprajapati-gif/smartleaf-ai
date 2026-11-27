import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Leaf, Menu, X } from 'lucide-react'
const links = [['/', 'Home'], ['/scanner', 'AI Scanner'], ['/history', 'Scan History'], ['/verification', 'Lab Verification'], ['/about', 'About']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const cls = ({ isActive }: { isActive: boolean }) => `rounded-xl px-3 py-2 text-sm ${isActive ? 'bg-leaf/15 text-mint' : 'text-sage hover:text-white'}`
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold"><Leaf className="text-leaf" aria-hidden /> SmartLeaf AI</Link>
        <div className="hidden gap-1 md:flex">{links.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{t}</NavLink>)}</div>
        <button className="btn-ghost !min-h-11 !px-3 md:hidden" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="flex flex-col gap-1 px-4 pb-4 md:hidden" onClick={() => setOpen(false)}>{links.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{t}</NavLink>)}</div>}
    </header>
  )
}
