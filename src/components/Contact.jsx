import templeData from "../data/templeData";
import { directionsUrl } from "../lib/maps";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  return (
    <section id="contact" className="bg-ivory px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading eyebrow="Get In Touch" title="Contact the Temple" />

        <dl className="divide-y divide-gold/20 rounded-2xl border border-gold/25 bg-cream px-6 shadow-sm">
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-semibold uppercase tracking-wide text-maroon-dark">Phone</dt>
            <dd className="text-sm text-charcoal/80">
              {templeData.phone || <span className="italic text-charcoal/40">Contact information will be updated soon.</span>}
            </dd>
          </div>
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-semibold uppercase tracking-wide text-maroon-dark">Facebook</dt>
            <dd className="text-sm text-charcoal/80">Official Shree Mariamman Shitla Mata Kovil Facebook Page</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {templeData.phone && (
            <a
              href={`tel:${templeData.phone.replace(/[^+\d]/g, "")}`}
              className="rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-ivory shadow-md transition-transform hover:-translate-y-0.5"
            >
              📞 Call Temple
            </a>
          )}
          <a
            href={templeData.facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-maroon-dark/30 px-6 py-3 text-sm font-semibold text-maroon-dark transition-colors hover:bg-maroon-dark hover:text-ivory"
          >
            Facebook
          </a>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-maroon-dark/30 px-6 py-3 text-sm font-semibold text-maroon-dark transition-colors hover:bg-maroon-dark hover:text-ivory"
          >
            📍 Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}
