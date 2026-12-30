import {useState} from 'react'
import {Menu,X,Phone} from 'lucide-react'
import Logo from './Logo'
import {LINKS,TEL} from '../data/content'
export default function Navbar(){const [o,set]=useState(false)
return <header onKeyDown={e=>e.key==='Escape'&&set(false)}><Logo/>
<nav id="nav" className={o?'open':''} aria-label="Main">{LINKS.map(([i,t])=><a key={i} href={'#'+i} onClick={()=>set(false)}>{t}</a>)}</nav>
<a className="btn call" href={TEL}><Phone size={16}/>Call Now</a>
<button className="burger" aria-label={o?'Close menu':'Open menu'} aria-expanded={o} aria-controls="nav" onClick={()=>set(!o)}>{o?<X size={30}/>:<Menu size={30}/>}</button></header>}
