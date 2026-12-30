import Photo from './Photo';
import { TEL, PHONE } from '../data/site';
export default function Hero() {
  return <section id="home" className="mx-auto max-w-[90rem] px-5 pt-16 md:px-12 md:pt-28">
    <div className="grid items-end gap-8 lg:grid-cols-[3fr_2fr] lg:gap-16">
      <h1 className="text-5xl sm:text-7xl lg:text-8xl">Precision in Every Detail.</h1>
      <div><p className="text-lg text-mute">Professional automotive repair, bodywork and refinishing in Karen, Nairobi. Quality workmanship and attention to detail for every vehicle.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a href={TEL} className="btn solid">Call {PHONE}</a><a href="#services" className="btn ghost">Explore our services</a></div></div>
    </div>
    <div className="mt-16 h-[55svh] overflow-hidden md:h-[80svh]"><Photo eager id="1756664825178-8309acda57eb" alt="Front of a white Mazda with its headlights on" sizes="100vw" className="drive" /></div>
  </section>;
}
