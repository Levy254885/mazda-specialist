import { MAP, DIRECTIONS } from '../data/site';
export default function Location() {
  return <section id="location" className="wrap grid gap-10 py-32 md:grid-cols-[2fr_3fr]">
    <div><h2>Find Mazda Specialists.</h2>
      <address className="mt-6 not-italic text-mute"><strong className="text-ink">Mazda Specialists</strong><br />Nairobi Academy<br />Karen, Nairobi<br />00517, Kenya</address>
      <p className="mt-4 text-sm text-mute">The map shows Nairobi Academy as a landmark. Call us to confirm the garage entrance.</p>
      <a className="btn ghost mt-6" href={DIRECTIONS} target="_blank" rel="noreferrer">Get directions</a></div>
    <iframe title="Map of Nairobi Academy, Karen" src={MAP} loading="lazy" className="h-96 w-full border-0" />
  </section>;
}
