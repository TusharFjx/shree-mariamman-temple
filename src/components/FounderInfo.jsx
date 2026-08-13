import templeData from "../data/templeData";
import FounderCard from "./FounderCard";
import SectionHeading from "./SectionHeading";

export default function FounderInfo() {
  return (
    <section className="bg-cream px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="Our Temple" title="Temple Information" spacing="mb-16" />

        <div className="flex justify-center">
          <FounderCard
            imageSrc={templeData.images.founder || "/images/avatar-placeholder.svg"}
            name={templeData.founder}
            title="Founder"
          />
        </div>
      </div>
    </section>
  );
}
