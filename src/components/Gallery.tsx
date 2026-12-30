import Photo from './Photo';
import { gallery } from '../data/gallery';
export default function Gallery() {
  return <section id="our-work" className="mx-auto max-w-[90rem] px-5 py-32 md:px-12 md:py-44"><h2>Workmanship That Speaks.</h2>
    <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-4 md:gap-8 md:auto-rows-[320px] grid-flow-dense md:grid-cols-4">
      {gallery.map(g => <figure key={g.id} className={`overflow-hidden ${g.size}`}><Photo id={g.id} alt={g.alt} sizes="50vw" className="transition-transform duration-500 hover:scale-105" /></figure>)}
    </div><p className="mt-4 text-sm text-mute">Illustrative stock photography, not completed Mazda Specialists projects.</p></section>;
}
