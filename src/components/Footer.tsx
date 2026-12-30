import Logo from './Logo'
import {LINKS,TEL} from '../data/content'
export default function Footer(){return <footer><div><Logo/><p>Automotive Repair & Restoration<br/>Karen, Nairobi, Kenya.<br/><a href={TEL}>0796415422</a></p></div>
<nav aria-label="Footer">{LINKS.map(([i,t])=><a key={i} href={'#'+i}>{t}</a>)}</nav>
<small>© {new Date().getFullYear()} Mazda Specialists. All rights reserved.</small></footer>}
