import { Bus, MapPin, Route, Users, type LucideIcon } from "lucide-react";
import Photo from "@/components/v2/Photo";

/*
 * Hero product showcase: a real school-transport photograph with a compact view of the
 * Maaptrix School Transportation dashboard layered over it. Every figure comes from the
 * existing TransportAdminUI sample data (home/ProductUIs.tsx) and is labelled as sample data.
 */

const KPIS: { icon: LucideIcon; label: string; value: string; note: string }[] = [
  { icon: Bus, label: "Active Buses", value: "12", note: "9 in transit" },
  { icon: Route, label: "Routes Running", value: "8", note: "All on schedule" },
  { icon: Users, label: "Students Onboard", value: "312", note: "Pickup in progress" },
];

const BUSES: { id: string; seats: string; eta: string; status: string; tone: "green" | "blue" | "red" }[] = [
  { id: "MPX-07", seats: "24/28", eta: "2 min", status: "On route", tone: "green" },
  { id: "MPX-03", seats: "18/28", eta: "—", status: "At stop", tone: "blue" },
  { id: "MPX-11", seats: "28/32", eta: "9 min", status: "Delayed", tone: "red" },
];

const TONE = {
  green: "bg-[#E8F7EF] text-[#15803D]",
  blue: "bg-mx-mist text-mx-azure",
  red: "bg-[#FDECEC] text-[#B42318]",
};

export default function HeroShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[1120px]">
      {/* Photograph: left of the stage; the panel sits to its right so the bus stays in view */}
      <div className="relative lg:w-[72%]">
        <Photo
          name="school-bus-campus"
          alt="A yellow school bus parked outside a modern school building on a sunny day"
          aspect="aspect-[4/3]"
          priority
          sizes="(min-width: 1024px) 800px, 100vw"
          position="object-[60%_60%]"
          className="rounded-[24px] shadow-[var(--mx-shadow-md)]"
        />
        {/* Next-stop chip, from the Route A stops in the sample dashboard */}
        <div
          className="absolute left-5 top-5 hidden items-center gap-2.5 rounded-full bg-white/95 py-2 pl-2 pr-4 shadow-[var(--mx-shadow-md)] backdrop-blur sm:flex"
          aria-hidden
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mx-azure text-white">
            <MapPin className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="leading-tight">
            <span className="block text-[12.5px] font-semibold text-mx-ink">Maple Residency</span>
            <span className="block text-[11px] text-mx-muted">Next stop · 2 min</span>
          </span>
        </div>
      </div>

      {/* Product panel */}
      <div
        role="img"
        aria-label="Preview of the Maaptrix School Transportation live dashboard, showing active buses, routes and students onboard (sample data)"
        className="relative z-10 -mt-8 mx-3 overflow-hidden rounded-[20px] border border-mx-line bg-white shadow-[var(--mx-shadow-lg)] sm:mx-10 sm:-mt-10 lg:absolute lg:right-0 lg:top-1/2 lg:m-0 lg:w-[400px] lg:-translate-y-1/2"
      >
        <div aria-hidden>
          <div className="flex items-center gap-3 border-b border-mx-line bg-mx-paper px-4 py-2.5">
            <span className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-mx-line-strong" />
              <span className="h-2 w-2 rounded-full bg-mx-line-strong" />
              <span className="h-2 w-2 rounded-full bg-mx-line-strong" />
            </span>
            <span className="mx-auto rounded-md border border-mx-line bg-white px-3 py-0.5 text-[10.5px] text-mx-muted">
              app.maaptrix.com/transport
            </span>
            <span className="w-8" />
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display text-[16px] font-bold leading-tight tracking-[-0.01em] text-mx-ink">Live Transport</p>
                <p className="mt-0.5 text-[11.5px] text-mx-muted">Morning pickup · 12 buses running</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mx-mist px-2.5 py-1 text-[11px] font-semibold text-mx-azure">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="mx-pulse absolute inline-flex h-full w-full rounded-full bg-mx-azure" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-mx-azure" />
                </span>
                Live
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {KPIS.map(({ icon: Icon, label, value, note }) => (
                <div key={label} className="rounded-[12px] border border-mx-line p-2.5">
                  <Icon className="h-3.5 w-3.5 text-mx-azure" strokeWidth={2} />
                  <p className="mt-2 font-display text-[19px] font-bold leading-none tabular-nums text-mx-ink">{value}</p>
                  <p className="mt-1 text-[10.5px] font-medium leading-tight text-mx-body">{label}</p>
                  <p className="mt-0.5 hidden text-[10px] leading-tight text-[#15803D] sm:block">{note}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-[12px] font-semibold text-mx-ink">Buses on route</p>
              <p className="text-[10.5px] text-mx-muted">ETA · Status</p>
            </div>
            <ul className="mt-1.5 divide-y divide-mx-line">
              {BUSES.map(({ id, seats, eta, status, tone }) => (
                <li key={id} className="flex items-center gap-3 py-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mx-mist text-mx-azure">
                    <Bus className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-[12px] font-semibold text-mx-ink">{id}</span>
                    <span className="block text-[10.5px] text-mx-muted">{seats} students</span>
                  </span>
                  <span className="w-10 text-right text-[11.5px] font-semibold tabular-nums text-mx-ink">{eta}</span>
                  <span className={`w-[64px] rounded-full py-0.5 text-center text-[10.5px] font-semibold ${TONE[tone]}`}>{status}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-right text-[10px] font-medium text-mx-muted">Sample data</p>
          </div>
        </div>
      </div>
    </div>
  );
}
