import templeData from "../data/templeData";
import { directionsUrl } from "../lib/maps";

const ACTIONS = [
  { icon: "📍", label: "Directions", href: directionsUrl, external: true },
  { icon: "🕐", label: "Hours", href: "#hours" },
  { icon: "📞", label: "Contact", href: "#contact" },
  { icon: "f", label: "Facebook", href: templeData.facebookUrl, external: true },
];

export default function MobileActionBar() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex items-stretch justify-around border-t border-gold/25 bg-ivory/95 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] backdrop-blur sm:hidden"
      aria-label="Quick actions"
    >
      {ACTIONS.map((action) => (
        <a
          key={action.label}
          href={action.href}
          target={action.external ? "_blank" : undefined}
          rel={action.external ? "noreferrer" : undefined}
          className="flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-maroon-dark transition-colors active:text-saffron"
        >
          <span className="text-base leading-none">{action.icon}</span>
          {action.label}
        </a>
      ))}
    </nav>
  );
}
