import {img} from '../data/content'
export default function About(){return <section id="about" className="about"><div>
<h2>Automotive Care,<br/><em>Done Right.</em></h2>
<p>At Mazda Specialists, we provide automotive repair and restoration services covering mechanical work, body repairs, professional spray painting and vehicle detailing.</p>
<a className="btn small" href="#services">Learn More →</a></div>
<img src={img('about')} alt="Mechanic working on a car engine" loading="lazy" width="1110" height="268"/></section>}
