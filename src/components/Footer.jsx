import templeData from "../data/templeData";
import { directionsUrl } from "../lib/maps";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal px-5 pb-24 pt-12 text-center text-ivory/80 sm:pb-12">
      <h3 className="font-display text-lg font-semibold text-ivory">{templeData.templeName}</h3>
      <p className="mt-1 text-sm">{templeData.location}</p>

      <div className="ornament-divider my-6 text-gold/50">
        <span>✦</span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
        <a href={directionsUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold-light">
          📍 Get Directions
        </a>
        <a href="#contact" className="transition-colors hover:text-gold-light">
          📞 Contact
        </a>
        <a href={templeData.facebookUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-gold-light">
          Facebook
        </a>
      </div>

      <p className="mt-8 text-xs text-ivory/50">
        © {year} {templeData.templeName}
      </p>
    </footer>
  );
}
