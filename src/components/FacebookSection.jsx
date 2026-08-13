import templeData from "../data/templeData";

export default function FacebookSection() {
  return (
    <section className="relative overflow-hidden bg-maroon-dark px-5 py-16 text-center text-ivory">
      <div className="mandala-corner -right-14 top-1/2 -translate-y-1/2 text-gold-light" />
      <div className="relative mx-auto max-w-xl">
        <span className="text-3xl">f</span>
        <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">Stay Connected With Us</h2>
        <p className="mt-3 text-sm text-ivory/80 sm:text-base">
          Follow our official Facebook page for temple announcements, updates, photographs and important information.
        </p>
        <a
          href={templeData.facebookUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-block rounded-full bg-saffron px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-lg shadow-saffron/30 transition-transform hover:-translate-y-0.5 hover:bg-saffron-light"
        >
          Visit Official Facebook Page
        </a>
      </div>
    </section>
  );
}
