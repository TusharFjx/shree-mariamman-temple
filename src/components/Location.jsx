import templeData from "../data/templeData";
import { directionsUrl, mapEmbedUrl, isVerifiedPin } from "../lib/maps";
import SectionHeading from "./SectionHeading";

export default function Location() {
  return (
    <section id="location" className="bg-cream px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Plan Your Visit" title="Visit Our Temple" />

        <div className="text-center">
          <h3 className="font-display text-2xl font-semibold text-maroon-dark">{templeData.templeName}</h3>
          <p className="mt-1 text-base text-charcoal/70">{templeData.location}</p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-gold/30 shadow-lg">
          {!isVerifiedPin && (
            <div className="bg-gold-light/30 px-4 py-2 text-center text-xs font-medium text-maroon-dark">
              Showing an address-based map — will be updated with the temple's exact verified pin.
            </div>
          )}
          <iframe
            title={`${templeData.templeName} location map`}
            src={mapEmbedUrl}
            className="h-80 w-full sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-lg shadow-maroon/25 transition-transform hover:-translate-y-0.5"
          >
            📍 Get Directions
          </a>
          <p className="text-sm text-charcoal/60">{templeData.location}</p>
        </div>
      </div>
    </section>
  );
}
