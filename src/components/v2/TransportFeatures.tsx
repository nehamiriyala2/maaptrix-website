import Link from "next/link";
import { ArrowRight, BellRing, Gauge, History, MapPin, Siren, UserCheck, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import TrackingMockup from "@/components/why-maaptrix/TrackingMockup";

/* Only capabilities and wording already stated on the existing Maaptrix site. */
const FEATURES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MapPin, title: "Live Tracking", text: "Live GPS tracking and route visibility for the school office and parents." },
  { icon: UserCheck, title: "Pickup / Drop Attendance", text: "Drivers record pickups and drops at each stop from their own app." },
  { icon: Gauge, title: "Speed Monitoring", text: "Configurable speed monitoring with transport alerts." },
  { icon: BellRing, title: "Parent Alerts", text: "Transport status and ETA notifications reach parents." },
  { icon: Siren, title: "SOS", text: "SOS and safety-focused workflows ready on every trip." },
  { icon: History, title: "Route Replay", text: "Route replay and operational reports to review every trip." },
];

export default function TransportFeatures() {
  return (
    <section className="ds-on-dark relative isolate overflow-hidden bg-[#0B1B36] py-20 sm:py-24 lg:py-32" aria-labelledby="safety-heading">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(22,131,247,0.22)_0%,transparent_70%)]"
        aria-hidden
      />
      <div className="page-container">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="ds-eyebrow">School Safety</p>
              <h2 id="safety-heading" className="ds-h2 mt-5">
                Student Safety at Every Step of the Journey
              </h2>
              <p className="ds-lead mt-5 max-w-[52ch]">
                The school admin dashboard, the driver app and parent transport visibility share the same live
                information, from the first pickup to the last drop.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <ul className="mt-10 grid border-t border-white/10 sm:grid-cols-2">
                {FEATURES.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className={`flex gap-4 border-b border-white/10 py-5 ${i % 2 === 0 ? "sm:pr-6" : "sm:pl-6"}`}>
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1683F7]/15 text-[#7CC4FF] ring-1 ring-[#1683F7]/30">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-[16.5px] font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-[14px] leading-[1.6] text-slate-300">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/products/school-transport" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-white hover:text-[#7CC4FF]">
                Explore School Transportation
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
            <TrackingMockup />
            <p className="mt-5 text-right text-[12px] font-medium text-slate-400">Admin dashboard and parent app · Sample data</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
