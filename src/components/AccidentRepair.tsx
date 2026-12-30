import Photo from './Photo';
import { wa } from '../data/site';
export default function AccidentRepair() {
  return <section className="grid bg-ink text-white md:grid-cols-2">
    <div className="h-72 md:h-[680px]"><Photo id="1786489785506-9c527aaf908d" alt="Body technician sanding a damaged rear panel" sizes="(min-width:768px) 50vw, 100vw" /></div>
    <div className="flex flex-col items-start justify-center px-6 py-14 md:px-14"><h2 className="italic">From Damage to Detail.</h2>
      <p className="mt-5 max-w-md text-neutral-300">Professional accident repair and body restoration, with attention to the details that matter.</p>
      <a className="btn solid mt-8" href={wa('Hello Mazda Specialists, I would like to enquire about your accident repair services.')} target="_blank" rel="noreferrer">Discuss Your Repair</a></div>
  </section>;
}
