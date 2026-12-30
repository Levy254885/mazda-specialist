import {MapPin} from 'lucide-react'
import {EMBED,MAP} from '../data/content'
export default function Location(){return <section id="location" className="location"><div>
<h2><MapPin color="#B51220"/>Find Mazda <em>Specialists.</em></h2>
<address>Mazda Specialists<br/>Nairobi Academy<br/>Karen, Nairobi, 00517, Kenya.</address>
<a className="btn small" href={MAP} target="_blank" rel="noopener noreferrer">Get Directions →</a></div>
<figure><iframe title="Map of Nairobi Academy, Karen" src={EMBED} loading="lazy"/><figcaption>MAZDA SPECIALISTS · near Nairobi Academy</figcaption></figure></section>}
