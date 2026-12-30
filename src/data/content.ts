const f = import.meta.glob('../assets/images/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string,string>
export const img = (n: string) => f[`../assets/images/${n}.webp`]
export const TEL = 'tel:0796415422'
export const WA = 'https://wa.me/254796415422'
export const WA_REPAIR = WA + '?text=Hello%20Mazda%20Specialists%2C%20I%20would%20like%20to%20enquire%20about%20accident%20repair%20services.'
export const MAP = 'https://www.google.com/maps/search/?api=1&query=Mazda+Specialists+Nairobi+Academy+Karen+Nairobi+Kenya'
// Landmark view. Replace with the verified garage embed URL when available.
export const EMBED = 'https://www.google.com/maps?q=Nairobi+Academy,+Karen,+Nairobi&output=embed'
export const LINKS = [['home','Home'],['about','About'],['services','Services'],['work','Our Work'],['location','Location'],['contact','Contact']]
export const SERVICES = [
 ['mechanical','Mechanical Repair','Mechanical repair services to address vehicle faults and restore proper vehicle operation.'],
 ['spray','Spray Painting','Professional automotive refinishing and spray painting for vehicle panels and exterior surfaces.'],
 ['bodywork','Bodywork & Panel Beating','Body repairs, panel restoration and attention to damaged vehicle surfaces.'],
 ['buffing','Buffing & Paint Correction','Professional buffing and paint correction to improve the appearance and finish of vehicle paintwork.'],
 ['ceramic','Ceramic Coating','Protective ceramic coating services designed to enhance vehicle appearance and protect exterior surfaces.'],
 ['accident','Accident Repair','Vehicle accident repair and body restoration to help return damaged vehicles to the road.']]
export const GALLERY = [['g1','Front grille of a dark Mazda'],['g2','Alloy wheel detail'],['g3','Rear of a red hatchback'],['g4','Car in a paint booth']]
