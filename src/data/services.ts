type S = { name: string; text: string; more: string; includes: string[]; pics: string[] };
const s = (name: string, text: string, more: string, includes: string, pics: string): S =>
  ({ name, text, more, includes: includes.split('; '), pics: pics.split(' ') });
export const services = [
  s('Mechanical repair', 'Mechanical repair services to address vehicle faults and restore proper vehicle operation.',
    'Warning lights, unusual noises, leaks and changes in how the car drives are all worth checking early. Tell us what you have noticed, when it started and your Mazda’s model and year.',
    'Fault finding and inspection; Engine and cooling system repairs; Brake, suspension and steering repairs; Routine mechanical maintenance',
    '1676035291793-645c307e5a4e 1591278169757-deac26e49555 1795165316908-4b6b9d1d8893'),
  s('Spray painting', 'Professional automotive refinishing and spray painting for vehicle panels and exterior surfaces.',
    'A good paint finish depends on preparation. Surfaces are sanded and surrounding areas masked before primer, colour and clear coat are applied. Bring the car in so the colour and damage can be assessed.',
    'Surface preparation and sanding; Masking and priming; Panel or full-body spraying; Clear coat and finishing',
    '1786489785813-8057d678d91e 1779599507377-9c162edd06c5 1786489785858-b64715400a37'),
  s('Bodywork & panel beating', 'Body repairs, panel restoration and attention to damaged vehicle surfaces.',
    'Dents, creases and damaged panels are assessed to decide whether to reshape or replace them. Photos sent on WhatsApp are a helpful starting point.',
    'Dent removal; Panel reshaping; Welding where needed; Preparation for repainting',
    '1795165308896-fedd770221d8 1769021955466-ed4372792114 1786489785778-a163f38b7c87'),
  s('Buffing & paint correction', 'Professional buffing and paint correction to improve the appearance and finish of vehicle paintwork.',
    'Machine polishing can reduce swirl marks, light scratches and dull, oxidised paint. Deeper scratches may need paintwork instead.',
    'Wash and surface inspection; Machine compounding; Polishing for gloss',
    '1780558852670-3f49298ecc1f 1780558852671-e47265577239 1583112042152-c9323a32fa0c'),
  s('Ceramic coating', 'Protective ceramic coating services designed to enhance vehicle appearance and protect exterior surfaces.',
    'A ceramic coating adds a protective layer that helps water and dirt come off more easily. It does not stop stone chips or deep scratches, and the car still needs regular washing.',
    'Decontamination wash; Paint correction if needed; Coating application and curing',
    '1632605185825-fd583793fa73 1587975732819-16db9fe4ee72 1587975732814-18a50290d4be'),
  s('Accident repair', 'Vehicle accident repair and body restoration to help return damaged vehicles to the road.',
    'After a collision, take photos, note what happened and contact us to arrange an assessment. If you are claiming on insurance, check your insurer’s process before work starts.',
    'Damage assessment; Body and panel repair; Mechanical checks; Refinishing',
    '1786489785101-df56fc2ad30c 1786489785506-9c527aaf908d 1635691035955-2763da0d6f19'),
];
