// Simple portrait card for the founder — image on top, name + title below.
// object-cover + object-top keeps the face framed regardless of the source photo's
// own crop/aspect ratio ("align the pic").
export default function FounderCard({ imageSrc, name, title }) {
  return (
    <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-2xl border border-gold/25 bg-ivory text-center shadow-lg shadow-charcoal/20">
      <div className="aspect-[3/4] w-full overflow-hidden bg-cream">
        <img src={imageSrc} alt={name} className="h-full w-full object-cover object-top" />
      </div>
      <div className="px-6 py-5">
        <h3 className="font-display text-2xl font-semibold text-maroon-dark">{name}</h3>
        <p className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-saffron">{title}</p>
      </div>
    </div>
  );
}
