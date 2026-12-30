import Photo from './Photo';
export default function About() {
  return <section id="about" className="wrap grid gap-10 py-28 md:grid-cols-12 md:gap-16 md:py-44">
    <h2 className="md:col-span-7">Automotive Care, Done Right.</h2>
    <p className="text-lg text-mute md:col-span-5">At Mazda Specialists, we provide automotive repair and restoration services covering mechanical work, body repairs, professional spray painting and vehicle detailing. Our focus is on quality workmanship, careful attention to detail and helping customers get their vehicles back in excellent condition.</p>
    <div className="aspect-[4/5] md:col-span-5 md:aspect-[3/4]"><Photo id="1712129009070-97da6756d55b" alt="Front end of a classic car" /></div>
    <div className="aspect-[4/3] md:col-span-7 md:mt-32 md:aspect-auto"><Photo id="1587975732819-16db9fe4ee72" alt="Close view of a red car and silver grille" sizes="(min-width:768px) 58vw, 100vw" /></div>
  </section>;
}
