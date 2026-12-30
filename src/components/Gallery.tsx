import {useRef} from 'react'
import {img,GALLERY} from '../data/content'
export default function Gallery(){const d=useRef<HTMLDialogElement>(null),p=useRef<HTMLImageElement>(null)
return <section id="work" className="gallery"><div><h2>Workmanship<br/>That <em>Speaks.</em></h2><p>Quality repairs. A flawless finish.</p></div>
{GALLERY.map(([k,a])=><button key={k} aria-label={'Enlarge: '+a} onClick={()=>{p.current!.src=img(k);p.current!.alt=a;d.current!.showModal()}}><img src={img(k)} alt={a} loading="lazy" width="400" height="198"/></button>)}
<dialog ref={d} onClick={()=>d.current!.close()}><img ref={p} alt=""/><form method="dialog"><button className="btn small">Close</button></form></dialog></section>}
