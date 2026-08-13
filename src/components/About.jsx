import templeData from "../data/templeData";
import PlaceholderImage from "./PlaceholderImage";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory px-5 py-20 sm:py-24">
      <div className="mandala-corner -left-10 -top-10 text-maroon" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Who We Are" title="About Our Temple" />

        <div className="grid items-center gap-10 md:grid-cols-2">
          <PlaceholderImage
            src={templeData.images.exterior}
            alt={`${templeData.templeName} exterior`}
            label="Temple Exterior Photo"
            className="h-72 w-full shadow-lg sm:h-96"
          />

          <div className="space-y-4 text-center md:text-left">
            <p className="text-base leading-relaxed text-charcoal/80">
              Shree Mariamman Shitla Mata Kovil is a Hindu temple serving devotees and the local community in{" "}
              {templeData.location}. The temple is a place of worship and devotion, rooted in Hindu tradition.
            </p>
            <p className="text-base leading-relaxed text-charcoal/80">
              Devotees gather here for prayer and puja, keeping traditional practices alive while bringing the
              community together in faith and fellowship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
