import BlueCTA from "@/components/BlueCTA";

export default function HowWeWorkCTA() {
  return (
    <BlueCTA
      id="hww-cta-heading"
      eyebrow="Start a Conversation"
      title="Have an Operational Problem Worth Solving?"
      text="Explore the products Maaptrix is building for real-world operations."
      primary={{ href: "/products", label: "Explore Our Products" }}
      secondary={{ href: "/contact?type=demo", label: "Request a Demo" }}
      photo={{ name: "student-chalkboard", alt: "A student writing on a classroom chalkboard", position: "object-[70%_50%]" }}
    />
  );
}
