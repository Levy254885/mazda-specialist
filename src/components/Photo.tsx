type P = { id: string; alt: string; className?: string; sizes?: string; eager?: boolean };
export default function Photo({ id, alt, className = '', sizes = '(min-width:768px) 33vw, 100vw', eager }: P) {
  const url = (w: number) => id.startsWith('/') ? id : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
  return <img src={url(1000)} srcSet={[500, 1000, 1800].map(w => `${url(w)} ${w}w`).join(', ')} sizes={sizes} alt={alt}
    width={1200} height={800} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} className={`h-full w-full object-cover ${className}`} />;
}
