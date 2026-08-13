import templeData from "../data/templeData";

export default function TempleHours() {
  return (
    <section id="hours" className="relative overflow-hidden bg-maroon px-5 py-20 text-ivory sm:py-24">
      <div className="mandala-corner -right-10 -top-10 text-gold-light" />
      <div className="mandala-corner -bottom-10 -left-10 text-gold-light" />

      <div className="relative mx-auto max-w-3xl text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold-light">Plan Your Visit</p>
        <h2 className="text-3xl font-semibold sm:text-4xl">Temple Visiting Hours</h2>
        <div className="ornament-divider mt-4 text-gold-light">
          <span>✦</span>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {templeData.visitingHours.map((slot) => (
            <div
              key={slot.day}
              className="rounded-2xl border border-gold/30 bg-ivory/5 p-8 shadow-lg backdrop-blur-sm transition-transform hover:-translate-y-1"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">{slot.period}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ivory sm:text-3xl">{slot.day}</h3>
              <p className="mt-2 font-display text-4xl font-semibold text-saffron-light sm:text-5xl">{slot.time}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-xl border border-gold-light/30 bg-ivory/10 px-6 py-5 text-sm text-ivory/85">
          <strong className="text-gold-light">Please note:</strong> Temple hours may vary during special religious
          occasions. Please check our official Facebook page for the latest updates before visiting.
        </div>

        <a
          href={templeData.facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-block rounded-full bg-saffron px-7 py-3 text-sm font-semibold tracking-wide text-ivory shadow-lg shadow-saffron/30 transition-transform hover:-translate-y-0.5 hover:bg-saffron-light"
        >
          Check Facebook for Updates
        </a>
      </div>
    </section>
  );
}
