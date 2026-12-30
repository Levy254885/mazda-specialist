import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import AccidentRepair from './components/AccidentRepair'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'
import {TEL,WA} from './data/content'
export default function App(){return <><Navbar/><main><Hero/><About/><Services/><Gallery/><AccidentRepair/><Location/><Contact/></main><Footer/>
<div className="sticky"><a className="btn" href={TEL}>0796415422</a><a className="btn wa" href={WA}>WhatsApp</a></div></>}
