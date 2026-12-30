import { NAV, TEL, PHONE, id } from '../data/site';
export default function Footer() {
  return <footer className="wrap border-t border-line py-20 text-sm text-mute">
    <img src="/logo.webp" alt="Mazda Specialists" loading="lazy" className="w-64" />
    <p className="mt-4">Automotive Repair & Restoration<br />Karen, Nairobi, Kenya.<br /><a href={TEL}>{PHONE}</a></p>
    <nav className="mt-5 flex flex-wrap gap-x-6">{NAV.map(n => <a key={n} href={`#${id(n)}`} className="py-2 hover:text-red">{n}</a>)}</nav>
    <p className="mt-6 border-t border-line pt-5">© {new Date().getFullYear()} Mazda Specialists. Professional automotive care.</p>
  </footer>;
}
