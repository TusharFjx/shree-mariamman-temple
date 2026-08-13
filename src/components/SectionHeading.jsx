export default function SectionHeading({ eyebrow, title, light = false, spacing = "mb-10" }) {
  return (
    <div className={`${spacing} text-center animate-fade-in-up`}>
      {eyebrow && (
        <p className={`mb-2 text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-gold-light" : "text-saffron"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl ${light ? "text-ivory" : "text-maroon-dark"}`}>{title}</h2>
      <div className={`ornament-divider mt-4 ${light ? "text-gold-light" : "text-gold"}`}>
        <span className="text-lg">✦</span>
      </div>
    </div>
  );
}
