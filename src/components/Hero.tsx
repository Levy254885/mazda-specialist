import {Phone,ArrowRight} from 'lucide-react'
import {img,TEL} from '../data/content'
export default function Hero(){return <section id="home" className="hero">
<img src={img('hero')} alt="Red Mazda sedan in a workshop" fetchPriority="high" width="1320" height="552"/>
<div><h1>Precision<br/>in Every <em>Detail.</em></h1>
<p>Professional automotive repair, bodywork and refinishing. Bringing quality workmanship and attention to detail to every vehicle.</p>
<div className="row"><a className="btn" href={TEL}><Phone size={18}/>Call 0796415422</a><a className="btn ghost" href="#services">Explore Our Services<ArrowRight size={18}/></a></div></div></section>}
