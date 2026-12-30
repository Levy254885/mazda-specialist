export const TEL = 'tel:0796415422', PHONE = '0796415422';
export const wa = (msg = 'Hello Mazda Specialists, I would like to make an enquiry.') => `https://wa.me/254796415422?text=${encodeURIComponent(msg)}`;
// Replace with the verified Google Business Place URL when available.
export const DIRECTIONS = 'https://www.google.com/maps/search/?api=1&query=Mazda+Specialists+Nairobi+Academy+Karen+Nairobi+Kenya';
export const MAP = 'https://maps.google.com/maps?q=Nairobi+Academy,+Karen,+Nairobi,+Kenya&output=embed';
export const NAV = ['Home', 'About', 'Services', 'Our Work', 'Location', 'Contact'];
export const id = (s: string) => s.toLowerCase().replace(/ /g, '-');
