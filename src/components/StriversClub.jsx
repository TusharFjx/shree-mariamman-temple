import templeData from "../data/templeData";

export default function StriversClub() {
  const club = templeData.striversClub;

  return (
    <section id="strivers-club" className="bg-ivory px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center animate-fade-in-up">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-saffron">Connected With Our Temple</p>
          <h2 className="text-3xl sm:text-4xl text-maroon-dark">The Strivers Club</h2>
          <div className="ornament-divider mt-4 text-gold">
            <span>✦</span>
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 rounded-2xl border border-gold/25 bg-cream p-8 shadow-md sm:flex-row sm:items-center sm:gap-8">
          <div className="flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory shadow-inner">
            {club.logo ? (
              <img src={club.logo} alt={`${club.name} logo`} className="h-full w-full rounded-full object-cover" />
            ) : (
              <span className="px-2 text-center text-[11px] font-medium uppercase tracking-wide text-charcoal/40">
                Logo coming soon
              </span>
            )}
          </div>

          <div className="text-center sm:text-left">
            <h3 className="font-display text-xl font-semibold text-maroon-dark">{club.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{club.description}</p>
            <a
              href={club.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block rounded-full border border-maroon-dark/30 px-5 py-2.5 text-sm font-semibold text-maroon-dark transition-colors hover:bg-maroon-dark hover:text-ivory"
            >
              Visit The Strivers Club
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
