import templeData from "../data/templeData";
import { directionsUrl } from "../lib/maps";
import Scanner from "./Scanner/Scanner";

export default function Hero() {
  const hasImage = Boolean(templeData.images.hero);

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-charcoal text-ivory">
      {hasImage ? (
        <img
          src={templeData.images.hero}
          alt={`${templeData.templeName} temple`}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, rgba(232,121,44,0.25), transparent 55%), radial-gradient(circle at 80% 80%, rgba(201,163,74,0.2), transparent 55%), linear-gradient(160deg, #3d0913 0%, #241f1c 70%)",
            }}
          />
          {/* Slow, warm-toned animated glow — subtle "divine aura" behind the hero text,
              toned to the temple palette rather than the component's default violet/pink. */}
          <div className="absolute inset-0">
            <Scanner
              color1="#3d0913"
              color2="#e8792c"
              color3="#e6cd8f"
              speed={0.35}
              sweepSpeed={0.12}
              sweepWidth={2.2}
              sweepFalloff={7}
              scale={1.8}
              frequency={1.4}
              ripple={0.18}
              bandDensity={7}
              lineSharpness={4}
              glow={0.28}
              scanDirection="diagonal"
              colorSpread={0.5}
              brightness={0.55}
              contrast={1.05}
              softness={1.8}
              vignette={0.65}
              scanline={false}
              grain={true}
              grainIntensity={0.025}
              opacity={0.6}
              mouseInteraction={true}
              mouseRadius={0.6}
              mouseStrength={0.3}
            />
          </div>
        </>
      )}
      {/* readability overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/55 to-charcoal/85" />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center animate-fade-in-up">
        <span className="mb-5 text-4xl text-gold-light">ॐ</span>
        <h1 className="font-display text-4xl font-semibold leading-tight tracking-wide sm:text-5xl md:text-6xl">
          Shree Mariamman
          <br />
          Shitla Mata Kovil
        </h1>
        <p className="mt-3 text-base font-medium uppercase tracking-[0.25em] text-gold-light sm:text-lg">
          {templeData.location}
        </p>

        <div className="ornament-divider my-6 text-gold-light">
          <span>✦</span>
        </div>

        <p className="text-lg font-display italic text-ivory/90 sm:text-xl">Welcome to Our Temple</p>
        <p className="mt-3 max-w-xl text-sm text-ivory/80 sm:text-base">{templeData.tagline}</p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#hours"
            className="rounded-full bg-saffron px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-lg shadow-saffron/20 transition-transform hover:-translate-y-0.5 hover:bg-saffron-light"
          >
            Temple Hours
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gold-light/60 px-6 py-3 text-sm font-semibold tracking-wide text-ivory transition-transform hover:-translate-y-0.5 hover:bg-ivory/10"
          >
            Get Directions
          </a>
          <a
            href={templeData.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gold-light/60 px-6 py-3 text-sm font-semibold tracking-wide text-ivory transition-transform hover:-translate-y-0.5 hover:bg-ivory/10"
          >
            Official Facebook
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to learn more"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 text-ivory/70 transition-colors hover:text-gold-light"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6 animate-bounce">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M6 13l6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
