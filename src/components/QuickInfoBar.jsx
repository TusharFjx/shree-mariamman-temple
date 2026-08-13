import templeData from "../data/templeData";

const CARDS = [
  {
    icon: "📍",
    title: "Location",
    body: templeData.location,
    href: "#location",
  },
  {
    icon: "🕐",
    title: "Temple Hours",
    body: "Tue 6:30 PM · Fri 9:00 AM",
    href: "#hours",
    featured: true,
  },
  {
    icon: "📱",
    title: "Facebook",
    body: "Follow for the latest updates",
    href: templeData.facebookUrl,
    external: true,
  },
];

export default function QuickInfoBar() {
  return (
    <section className="relative z-20 -mt-14 px-5 sm:-mt-16">
      <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-3">
        {CARDS.map((card) => (
          <a
            key={card.title}
            href={card.href}
            target={card.external ? "_blank" : undefined}
            rel={card.external ? "noreferrer" : undefined}
            className={`group rounded-2xl border p-6 text-center shadow-xl backdrop-blur transition-transform hover:-translate-y-1 ${
              card.featured
                ? "border-gold bg-maroon text-ivory shadow-maroon/30"
                : "border-gold/20 bg-ivory/95 text-charcoal shadow-charcoal/10"
            }`}
          >
            <span className="text-3xl">{card.icon}</span>
            <h3
              className={`mt-3 font-display text-lg font-semibold ${
                card.featured ? "text-gold-light" : "text-maroon-dark"
              }`}
            >
              {card.title}
            </h3>
            <p className={`mt-1 text-sm ${card.featured ? "text-ivory/85" : "text-charcoal/70"}`}>{card.body}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
