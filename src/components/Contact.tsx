import { TEL, PHONE, DIRECTIONS, wa } from '../data/site';
export default function Contact() {
  return <section id="contact" className="py-32 md:py-44"><div className="wrap">
    <h2 className="max-w-2xl">Let’s Get Your Vehicle Back on the Road.</h2>
    <p className="mt-5 max-w-xl text-mute">For mechanical repairs, bodywork, spray painting, detailing or accident repair, get in touch with Mazda Specialists.</p>
    <p className="mt-6 font-head text-3xl font-extrabold">{PHONE}</p><p className="text-mute">Karen, Nairobi, Kenya</p>
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a className="btn solid" href={TEL}>Call now</a>
      <a className="btn ghost" href={wa()} target="_blank" rel="noreferrer">WhatsApp us</a>
      <a className="btn ghost" href={DIRECTIONS} target="_blank" rel="noreferrer">Get directions</a>
    </div></div></section>;
}
