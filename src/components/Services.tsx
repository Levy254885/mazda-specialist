import {img,SERVICES} from '../data/content'
export default function Services(){return <section id="services" className="services">
<h2>Our <em>Services</em></h2><p>Comprehensive automotive solutions, from mechanical repairs to exterior restoration.</p>
<ul>{SERVICES.map(([k,t,d])=><li key={k}><img src={img(k)} alt={t} loading="lazy" width="312" height="140"/><h3>{t}</h3><p>{d}</p></li>)}</ul></section>}
