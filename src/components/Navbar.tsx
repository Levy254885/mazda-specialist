import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV, TEL, PHONE, id } from '../data/site';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-20 border-b border-line bg-white">
    <div className="mx-auto flex h-24 max-w-[90rem] items-center justify-between px-5">
      <a href="#home"><img src="/logo.webp" alt="Mazda Specialists, home" className="h-16 w-auto sm:h-20" /></a>
      <button className="p-3 xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-line bg-white px-5 pb-4 xl:static xl:flex xl:flex-row xl:items-center xl:gap-8 xl:border-0 xl:p-0`}>
        {NAV.map(n => <a key={n} href={`#${id(n)}`} onClick={() => setOpen(false)} className="py-3 text-[15px] font-semibold hover:text-red">{n}</a>)}
        <a href={TEL} className="btn solid"><Phone size={16} />Call {PHONE}</a>
      </nav>
    </div>
  </header>;
}
