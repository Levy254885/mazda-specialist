import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import Photo from './Photo';
import { services } from '../data/services';
import { TEL, wa } from '../data/site';
export default function Services() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const s = open === null ? null : services[open];
  useEffect(() => { if (s) { ref.current?.showModal(); ref.current!.scrollTop = 0; document.body.style.overflow = 'hidden'; } }, [s]);
  return <section id="services" className="mx-auto max-w-[90rem] px-5 pt-32 md:px-12 md:pt-44">
    <h2>Our Services</h2><p className="mt-6 max-w-xl text-lg text-mute">Comprehensive automotive solutions, from mechanical repairs to exterior restoration.</p>
    <div className="mt-20 space-y-24 md:space-y-40">
      {services.map((x, i) => <article key={x.name} className="grid items-center gap-8 md:grid-cols-12 md:gap-16">
        <div className={`aspect-[4/3] md:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}><Photo id={x.pics[0]} alt={x.name} sizes="(min-width:768px) 58vw, 100vw" /></div>
        <div className="md:col-span-5"><h3 className="text-3xl md:text-4xl">{x.name}</h3><p className="mt-5 text-mute">{x.text}</p>
          <button className="btn ghost mt-8" onClick={() => setOpen(i)} aria-label={`Learn more about ${x.name}`}>Learn more</button></div>
      </article>)}
    </div>
    <dialog ref={ref} aria-label={s?.name} onClose={() => { setOpen(null); document.body.style.overflow = ''; }} className="m-auto max-h-[92svh] w-[min(64rem,94vw)] bg-white p-6 text-ink backdrop:bg-black/70 md:p-12">
      {s && <>
        <button className="float-right p-3" onClick={() => ref.current?.close()} aria-label="Close"><X /></button>
        <h3 className="text-3xl md:text-5xl">{s.name}</h3>
        <p className="mt-6 max-w-2xl text-lg text-mute">{s.more}</p>
        <ul className="mt-8 grid list-disc gap-2 pl-5 marker:text-red sm:grid-cols-2">{s.includes.map(t => <li key={t}>{t}</li>)}</ul>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">{s.pics.map((p, i) => <div key={p} className={i ? 'aspect-square' : 'aspect-video sm:col-span-2'}><Photo id={p} alt={`${s.name}, illustrative photo ${i + 1}`} /></div>)}</div>
        <p className="mt-3 text-sm text-mute">Illustrative stock photography.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><a className="btn solid" href={wa(`Hello Mazda Specialists, I would like to enquire about ${s.name.toLowerCase()}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a><a className="btn ghost" href={TEL}>Call us</a></div>
      </>}
    </dialog>
  </section>;
}
