import PageHeader from "@/components/v2/PageHeader";

export default function ContactHero() {
  return (
    <PageHeader
      tone="minimal"
      eyebrow="Contact Maaptrix"
      crumbs={[{ label: "Contact" }]}
      title={
        <>
          Let&apos;s Talk About What <span className="text-[#1683F7]">You&apos;re Building.</span>
        </>
      }
      lead="Tell us what you need and the Maaptrix team will get back to you."
    />
  );
}
