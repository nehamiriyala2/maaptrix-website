import { Headset, MapPin, Server, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import RevealLines from "@/components/text/RevealLines";
import { Stagger, StaggerItem } from "@/components/motion/Motion";

const ITEMS = [
  { icon: ShieldCheck, title: "Secure by Design", desc: "Responsible handling of operational and user data." },
  { icon: Server, title: "Reliable Technology", desc: "Designed for dependable everyday school operations." },
  { icon: Headset, title: "Continuous Support", desc: "Ongoing product improvements and customer assistance." },
  { icon: MapPin, title: "Built in India", desc: "Designed around the practical needs of Indian institutions." },
];

export default function Commitment() {
  return (
    <section className="bg-white py-24 sm:py-28 lg:py-36" aria-labelledby="home-trust-heading">
      <div className="page-container">
        <div className="max-w-[820px]">
          <Reveal y={10}>
            <p className="mx-eyebrow">Our Commitment</p>
          </Reveal>
          <RevealLines delay={0.12} id="home-trust-heading" className="mx-h2 mt-6">
            Built for Dependable <span className="mx-em">Everyday Operations</span>
          </RevealLines>
        </div>

        <Stagger as="ul" stagger={0.1} className="mt-16 grid border-t border-mx-ink sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {ITEMS.map(({ icon: Icon, title, desc }, i) => (
              <StaggerItem
                as="li"
                key={title}
                className={`border-b border-mx-line py-9 sm:pr-8 lg:border-b-0 lg:py-10 ${
                  i % 2 === 1 ? "sm:border-l sm:pl-8" : ""
                } ${i > 0 ? "lg:border-l lg:pl-8" : ""}`}
              >
                <Icon className="h-6 w-6 text-mx-azure" strokeWidth={1.5} aria-hidden />
                <h3 className="mx-h4 mt-8">{title}</h3>
                <p className="mx-text mt-3">{desc}</p>
              </StaggerItem>
            ))}
        </Stagger>
      </div>
    </section>
  );
}
