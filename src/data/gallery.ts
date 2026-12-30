// Stock photos. Swap in your own: put files in /public and use '/name.webp' as the id.
const g = (id: string, alt: string, size = '') => ({ id, alt, size });
export const gallery = [
  g('1780558852671-e47265577239', 'Machine polishing a dark car', 'col-span-2 row-span-2'),
  g('1779599507377-9c162edd06c5', 'White car masked in protective sheeting', 'row-span-2'),
  g('1769021955466-ed4372792114', 'Spot welding a car body'),
  g('1786489785858-b64715400a37', 'Sanding the rear panel of a grey car'),
  g('1587975732814-18a50290d4be', 'Red car presented on grass', 'col-span-2'),
  g('1795165316908-4b6b9d1d8893', 'Applying adhesive to a windscreen'),
  g('1771491237209-b89bc7290588', 'Detailing a car dashboard'),
];
