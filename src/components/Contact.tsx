import {Phone,MessageCircle,MapPin} from 'lucide-react'
import {TEL,WA,MAP} from '../data/content'
export default function Contact(){return <section id="contact" className="contact"><div><h2>Let’s Get Your Vehicle Back on the Road.</h2>
<p>For mechanical repairs, bodywork, spray painting, detailing or accident repair, get in touch with Mazda Specialists.<br/>0796415422. Karen, Nairobi, Kenya.</p></div>
<div className="row"><a className="btn white" href={TEL}><Phone size={18}/>Call Now</a><a className="btn wa" href={WA}><MessageCircle size={18}/>WhatsApp</a><a className="btn ghost" href={MAP} target="_blank" rel="noopener noreferrer"><MapPin size={18}/>Get Directions</a></div></section>}
