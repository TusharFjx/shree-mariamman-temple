// Shows the real photo once `src` is supplied in templeData.js.
// Until then, renders an elegant labelled placeholder instead of a stock photo,
// so nothing is ever presented as a real photograph of the temple.
export default function PlaceholderImage({ src, alt, label, className = "", rounded = "rounded-2xl" }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`${rounded} object-cover ${className}`} />;
  }

  return (
    <div
      className={`${rounded} ${className} relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-maroon via-maroon-dark to-charcoal`}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-radial-gradient(circle at center, transparent 0, transparent 8px, rgba(230,205,143,0.5) 9px, transparent 10px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="relative flex flex-col items-center gap-2 px-6 text-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="h-9 w-9 text-gold-light/80"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3c2 2.5 3 4.7 3 6.5A3 3 0 0 1 9 9.5C9 7.7 10 5.5 12 3Z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.5V21M7 21h10M5 21c0-3 3-4 7-4s7 1 7 4" />
        </svg>
        <p className="text-xs font-medium uppercase tracking-wider text-ivory/70">{label}</p>
      </div>
    </div>
  );
}
