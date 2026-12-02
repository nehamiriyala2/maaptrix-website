import type { ReactNode } from "react";
import CountUp from "@/components/text/CountUp";
import { Grow, Stagger, StaggerItem } from "@/components/motion/Motion";
import {
  AlertTriangle,
  BarChart3,
  Bell,
  BookOpen,
  Bus,
  CalendarCheck,
  Check,
  ChevronDown,
  FileText,
  IdCard,
  LayoutDashboard,
  MapPinned,
  Megaphone,
  Minus,
  Plus,
  Route,
  School,
  Search,
  Settings,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

/*
 * Large product dashboard UIs for the Home product showcases.
 * Built as real HTML (always sharp, never cropped) and laid out with container
 * queries so they adapt to the width of their column, not the viewport.
 * The frame is the outer container (sidebar), the main area its own container.
 * All figures and names are sample data.
 */

const NAVY = "#10233F";
const BLUE = "#0757C9";
const MUTED = "#63748B";

type Tone = "blue" | "green" | "gray" | "red";
const TONES: Record<Tone, [string, string]> = {
  blue: ["#EAF4FF", BLUE],
  green: ["#E8F7EF", "#15803D"],
  gray: ["#EEF2F6", "#52657D"],
  red: ["#FDECEC", "#B42318"],
};

function Tag({ children, tone = "blue" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold" style={{ background: TONES[tone][0], color: TONES[tone][1] }}>
      {children}
    </span>
  );
}

function Frame({
  url,
  nav,
  title,
  subtitle,
  children,
}: {
  url: string;
  nav: { icon: LucideIcon; label: string }[];
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="@container overflow-hidden rounded-[18px] border border-[#CFE0F3] bg-white shadow-[0_40px_80px_-36px_rgba(16,42,86,0.5)]">
      <div className="flex items-center gap-3 border-b border-[#E6EEF7] bg-[#F6F9FD] px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4DEEA]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4DEEA]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4DEEA]" />
        </span>
        <span className="mx-auto flex h-6 w-full max-w-[280px] items-center justify-center rounded-md border border-[#E1EAF4] bg-white text-[11px] text-[#5B6B80]">
          {url}
        </span>
        <span className="w-[42px]" aria-hidden />
      </div>

      <div className="flex">
        <aside className="hidden w-[176px] shrink-0 flex-col border-r border-[#EDF2F8] bg-[#FAFCFF] p-3 @2xl:flex">
          <div className="mb-4 flex items-center gap-2 px-2 py-1.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#0757C9] text-[12px] font-bold text-white">M</span>
            <span className="font-display text-[15px] font-bold" style={{ color: NAVY }}>
              Maaptrix
            </span>
          </div>
          {nav.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className={`mb-0.5 flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[12.5px] ${i === 0 ? "font-semibold text-white" : "text-[#44566E]"}`}
              style={i === 0 ? { background: BLUE } : undefined}
            >
              <Icon className="h-[15px] w-[15px]" />
              {label}
            </div>
          ))}
          <div className="mt-auto flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-[12.5px] text-[#44566E]">
            <Settings className="h-[15px] w-[15px]" />
            Settings
          </div>
        </aside>

        <div className="@container min-w-0 flex-1 bg-[#F7FAFE] p-3.5 @lg:p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-display text-[16px] font-bold leading-tight @lg:text-[17px]" style={{ color: NAVY }}>
                {title}
              </p>
              <p className="truncate text-[11px]" style={{ color: MUTED }}>
                {subtitle}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden h-8 w-[170px] items-center gap-2 rounded-[8px] border border-[#E1EAF4] bg-white px-2.5 text-[11px] text-[#5B6B80] @xl:flex">
                <Search className="h-3.5 w-3.5" />
                Search…
              </span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#E1EAF4] bg-white" style={{ color: NAVY }}>
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#B42318]" />
              </span>
              <span className="hidden items-center gap-1.5 @lg:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0757C9] text-[11px] font-bold text-white">A</span>
                <span className="text-[12px] font-medium" style={{ color: NAVY }}>
                  Admin
                </span>
                <ChevronDown className="h-3 w-3" style={{ color: MUTED }} />
              </span>
            </div>
          </div>
          {children}
          <p className="mt-3 text-right text-[10px] font-medium text-[#5B6B80]">Sample data</p>
        </div>
      </div>
    </div>
  );
}

function Kpis({ items }: { items: { icon: LucideIcon; label: string; value: string; note?: string; tone?: Tone }[] }) {
  return (
    <Stagger stagger={0.06} className="mt-3.5 grid grid-cols-2 gap-2.5 @lg:grid-cols-4">
      {items.map(({ icon: Icon, label, value, note, tone = "blue" }) => (
        <StaggerItem kind="scale" key={label} className="rounded-[10px] border border-[#E1EAF4] bg-white p-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium" style={{ color: MUTED }}>
              {label}
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px]" style={{ background: TONES[tone][0], color: TONES[tone][1] }}>
              <Icon className="h-3.5 w-3.5" />
            </span>
          </div>
          <p className="mt-1 text-[20px] font-bold leading-none" style={{ color: NAVY }}>
            <CountUp value={value} />
          </p>
          {note && (
            <p className="mt-1.5 text-[10.5px] font-medium" style={{ color: tone === "red" ? "#B42318" : "#15803D" }}>
              {note}
            </p>
          )}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

function Card({ title, action, children, className = "" }: { title: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 rounded-[10px] border border-[#E1EAF4] bg-white p-3.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[13px] font-semibold" style={{ color: NAVY }}>
          {title}
        </p>
        {action && <span className="text-[11px] font-semibold text-[#0757C9]">{action}</span>}
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------ School management */

export function SchoolAdminUI() {
  const days = [
    ["Mon", 92],
    ["Tue", 95],
    ["Wed", 90],
    ["Thu", 97],
    ["Fri", 94],
    ["Sat", 88],
  ] as const;
  return (
    <Frame
      url="app.maaptrix.com/school"
      title="School Dashboard"
      subtitle="Overview · Friday, 25 September"
      nav={[
        { icon: LayoutDashboard, label: "Dashboard" },
        { icon: Users, label: "Students" },
        { icon: CalendarCheck, label: "Attendance" },
        { icon: BookOpen, label: "Academics" },
        { icon: Megaphone, label: "Communication" },
        { icon: BarChart3, label: "Reports" },
        { icon: Bell, label: "Notifications" },
      ]}
    >
      <Kpis
        items={[
          { icon: Users, label: "Total Students", value: "436", note: "+12 this term" },
          { icon: CalendarCheck, label: "Present Today", value: "412", note: "94.5% attendance", tone: "green" },
          { icon: UserPlus, label: "Absent", value: "18", note: "6 on leave", tone: "red" },
          { icon: BookOpen, label: "Classes", value: "14" },
        ]}
      />

      <div className="mt-2.5 grid gap-2.5 @lg:grid-cols-[1.3fr_1fr]">
        <Card title="Attendance analytics" action="This week">
          <div className="relative mt-3 h-[128px]">
            {[0, 1, 2].map((i) => (
              <span key={i} className="absolute inset-x-0 border-t border-dashed border-[#E6EEF7]" style={{ top: `${i * 42}px` }} />
            ))}
            <div className="absolute inset-0 flex items-end gap-3 pb-5">
              {days.map(([d, v], i) => (
                <div key={d} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                  <span className="text-[9.5px] font-semibold" style={{ color: i === 3 ? BLUE : MUTED }}>
                    {v}%
                  </span>
                  {/* Bars grow from the baseline in sequence when the chart comes into view. */}
                  <Grow
                    delay={0.15 + i * 0.07}
                    className="block w-full max-w-[34px] rounded-t-[5px]"
                    style={{ height: `${(v - 80) * 4.6}px`, background: i === 3 ? BLUE : "linear-gradient(180deg,#A9D2FC,#DCEBFD)" }}
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex gap-3">
              {days.map(([d]) => (
                <span key={d} className="flex-1 text-center text-[10px]" style={{ color: MUTED }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </Card>

        <Card title="Recent activity" action="View all">
          <Stagger as="ul" stagger={0.07} delay={0.2} className="mt-2 space-y-2.5">
            {[
              [CalendarCheck, "Attendance marked", "Class 6 – A · 8:45 AM", "green"],
              [BookOpen, "Homework shared", "Mathematics · Class 7 – B", "blue"],
              [UserPlus, "New admission", "Meera Iyer · UKG", "blue"],
              [Megaphone, "Notice sent", "Parent–teacher meeting", "gray"],
            ].map(([Icon, a, b, tone]) => {
              const I = Icon as LucideIcon;
              const t = TONES[tone as Tone];
              return (
                <StaggerItem as="li" kind="fade" key={a as string} className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full" style={{ background: t[0], color: t[1] }}>
                    <I className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate text-[12px] font-medium" style={{ color: NAVY }}>
                      {a as string}
                    </span>
                    <span className="block truncate text-[10.5px]" style={{ color: MUTED }}>
                      {b as string}
                    </span>
                  </span>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Card>
      </div>

      <div className="mt-2.5 grid gap-2.5 @lg:grid-cols-[1.3fr_1fr]">
        <Card title="Students" action="436 total">
          <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-x-3 border-b border-[#EEF3F9] pb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#5B6B80] @3xl:grid-cols-[1fr_56px_48px_auto]">
            <span>Student</span>
            <span className="hidden @3xl:block">Class</span>
            <span>Attend.</span>
            <span>Status</span>
          </div>
          <Stagger as="ul" stagger={0.06} delay={0.15} className="divide-y divide-[#EEF3F9]">
            {[
              ["Aarav Sharma", "6 – A", "98%", "Present", "green"],
              ["Diya Reddy", "7 – B", "96%", "Present", "green"],
              ["Kabir Rao", "8 – A", "89%", "Absent", "red"],
              ["Meera Iyer", "UKG", "94%", "Present", "green"],
            ].map(([n, c, a, s, tone]) => (
              <StaggerItem as="li" kind="fade" key={n} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 py-2 @3xl:grid-cols-[1fr_56px_48px_auto]">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[9.5px] font-bold text-[#0757C9]">
                    {n.split(" ").map((w) => w[0]).join("")}
                  </span>
                  <span className="truncate text-[12px] font-medium" style={{ color: NAVY }}>
                    {n}
                  </span>
                </span>
                <span className="hidden text-[11.5px] @3xl:block" style={{ color: MUTED }}>
                  {c}
                </span>
                <span className="text-[11.5px] font-semibold" style={{ color: NAVY }}>
                  {a}
                </span>
                <Tag tone={tone as Tone}>{s}</Tag>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>

        <Card title="Notices" action="New notice">
          <ul className="mt-2 space-y-2">
            {[
              ["Parent–teacher meeting", "Saturday · 10:00 AM", "Sent", "green"],
              ["Term 1 examinations", "From 10 October", "Draft", "gray"],
              ["Annual Day photos", "Shared with parents", "Sent", "green"],
            ].map(([a, b, t, tone]) => (
              <li key={a} className="flex items-center gap-2 rounded-[8px] border border-[#EEF3F9] px-2.5 py-2">
                <FileText className="h-3.5 w-3.5 shrink-0 text-[#0757C9]" />
                <span className="min-w-0 flex-1 leading-tight">
                  <span className="block truncate text-[12px] font-medium" style={{ color: NAVY }}>
                    {a}
                  </span>
                  <span className="block truncate text-[10.5px]" style={{ color: MUTED }}>
                    {b}
                  </span>
                </span>
                <Tag tone={tone as Tone}>{t}</Tag>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Frame>
  );
}

/* ---------------------------------------------------------- Transport */

// Map drawn on a 600×300 canvas; overlays use % of the same canvas (aspect locked 2:1).
const P = (x: number, y: number) => ({ left: `${(x / 600) * 100}%`, top: `${(y / 300) * 100}%` });

/* City grid: street centre-lines. Blocks fill the gaps, so every route below
   runs along a real street instead of floating over the map. */
const XS = [-20, 34, 86, 132, 186, 240, 300, 356, 404, 458, 516, 566, 620];
const YS = [-20, 30, 70, 112, 150, 192, 232, 274, 320];
const line = (pts: number[][]) => pts.map((p) => p.join(",")).join(" ");

// Route A: School Gate → Green Park → (bus) → Maple Residency → Lake View Colony
const ROUTE_A_DONE = [[404, 70], [356, 70], [356, 150], [272, 150]];
const ROUTE_A_NEXT = [[272, 150], [240, 150], [240, 232], [132, 232], [132, 256]];
const ROUTE_B = [[34, 70], [186, 70], [186, 112], [300, 112], [300, 30], [404, 30], [404, 70]];
const ROUTE_C = [[404, 70], [404, 150], [620, 150]];
const ROUTE_B_COLOR = "#5AA8F8";
const ROUTE_C_COLOR = "#5B6B80";

function LiveMap() {
  const blocks: { x: number; y: number; w: number; h: number; alley: boolean }[] = [];
  for (let i = 0; i < XS.length - 1; i++) {
    for (let j = 0; j < YS.length - 1; j++) {
      blocks.push({ x: XS[i] + 3, y: YS[j] + 3, w: XS[i + 1] - XS[i] - 6, h: YS[j + 1] - YS[j] - 6, alley: (i + j) % 3 === 0 });
    }
  }
  const roadLabel = { fontSize: 6, fontWeight: 600, letterSpacing: 0.3 } as const;

  return (
    <div className="relative mt-2.5 aspect-[2/1] w-full overflow-hidden rounded-[10px] border border-[#E1EAF4] bg-white">
      <svg viewBox="0 0 600 300" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* streets = background, blocks on top */}
        <rect width="600" height="300" fill="#FFFFFF" />
        {blocks.map((b) => (
          <rect key={`${b.x}-${b.y}`} x={b.x} y={b.y} width={b.w} height={b.h} rx="2.5" fill="#EBF0F6" />
        ))}
        {blocks
          .filter((b) => b.alley)
          .map((b) => (
            <line key={`a${b.x}-${b.y}`} x1={b.x + b.w / 2} y1={b.y} x2={b.x + b.w / 2} y2={b.y + b.h} stroke="#FFFFFF" strokeWidth="1.6" />
          ))}
        {/* diagonal avenue */}
        <line x1="-10" y1="14" x2="136" y2="150" stroke="#FFFFFF" strokeWidth="4.5" />

        {/* parks */}
        <rect x="303" y="73" width="50" height="36" rx="3" fill="#D3EBD2" />
        <rect x="407" y="195" width="48" height="34" rx="3" fill="#D3EBD2" />
        <rect x="189" y="3" width="48" height="24" rx="3" fill="#D3EBD2" />

        {/* water */}
        <path d="M-10 238 C 30 230 96 238 114 262 S 104 306 84 320 L -10 320Z" fill="#C3DDF7" />
        <path d="M520 -10 C 528 50 582 92 578 150 S 528 232 552 310" fill="none" stroke="#C3DDF7" strokeWidth="18" />

        {/* major roads (bridge over the river) */}
        <line x1="300" y1="-10" x2="300" y2="310" stroke="#D5DEE9" strokeWidth="9.5" />
        <line x1="300" y1="-10" x2="300" y2="310" stroke="#FFFFFF" strokeWidth="7.5" />
        <line x1="-10" y1="150" x2="610" y2="150" stroke="#E5C677" strokeWidth="10" />
        <line x1="-10" y1="150" x2="610" y2="150" stroke="#FBE6AE" strokeWidth="8" />

        {/* labels */}
        <text x="58" y="152.2" fill="#8A6A22" style={roadLabel}>Outer Ring Road</text>
        <text x="300" y="252" fill="#7C8BA0" style={roadLabel} transform="rotate(-90 300 252)" textAnchor="middle" dominantBaseline="middle">MG Road</text>
        <text x="460" y="72.2" fill="#8B99AA" style={{ fontSize: 5, fontWeight: 500 }}>Station Rd</text>
        <text x="328" y="93" fill="#3E7A4A" textAnchor="middle" style={{ fontSize: 5.5, fontWeight: 600 }}>Green Park</text>
        <text x="431" y="214" fill="#3E7A4A" textAnchor="middle" style={{ fontSize: 5.5, fontWeight: 600 }}>City Park</text>
        <text x="40" y="286" fill="#4A7FB5" style={{ fontSize: 6.5, fontStyle: "italic", fontWeight: 500 }}>Lake View</text>
        <text x="586" y="232" fill="#4A7FB5" style={{ fontSize: 6, fontStyle: "italic", fontWeight: 500 }} transform="rotate(-72 586 232)">River</text>
        <text x="40" y="214" fill="#9AA8B8" style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 2 }}>WEST ZONE</text>
        <text x="470" y="262" fill="#9AA8B8" style={{ fontSize: 6.5, fontWeight: 700, letterSpacing: 2 }}>EAST ZONE</text>

        {/* routes — they follow the streets */}
        <polyline points={line(ROUTE_C)} fill="none" stroke={ROUTE_C_COLOR} strokeWidth="3" strokeDasharray="6 5" strokeLinejoin="round" />
        <polyline points={line(ROUTE_B)} fill="none" stroke="#FFFFFF" strokeWidth="6.5" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line(ROUTE_B)} fill="none" stroke={ROUTE_B_COLOR} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line(ROUTE_A_DONE)} fill="none" stroke={BLUE} strokeOpacity="0.35" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line(ROUTE_A_NEXT)} fill="none" stroke={BLUE} strokeOpacity="0.16" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line(ROUTE_A_NEXT)} fill="none" stroke="#FFFFFF" strokeWidth="7.5" strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={line(ROUTE_A_NEXT)} fill="none" stroke={BLUE} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" />

        {/* stops */}
        {[
          [34, 70, ROUTE_B_COLOR, "up"],
          [240, 112, ROUTE_B_COLOR, "up"],
          [516, 150, ROUTE_C_COLOR, "up"],
          [356, 96, BLUE, "done"],
          [240, 192, BLUE, "next"],
          [132, 256, BLUE, "up"],
        ].map(([x, y, c, s]) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r={s === "next" ? 6.5 : s === "done" ? 4.8 : 4.2}
            fill={s === "done" ? "#15803D" : "#FFFFFF"}
            stroke={s === "done" ? "#FFFFFF" : (c as string)}
            strokeWidth={s === "done" ? 2 : 2.8}
          />
        ))}
      </svg>

      {/* buses — placed exactly on their route */}
      {[
        { x: 272, y: 150, c: BLUE, live: true, alert: false },
        { x: 186, y: 92, c: ROUTE_B_COLOR, live: false, alert: false },
        { x: 352, y: 30, c: ROUTE_B_COLOR, live: false, alert: false },
        { x: 470, y: 150, c: ROUTE_C_COLOR, live: false, alert: true },
      ].map(({ x, y, c, live, alert }) => (
        <span key={`${x}-${y}`} className="absolute -translate-x-1/2 -translate-y-1/2" style={P(x, y)}>
          {live && <span className="absolute inset-0 rounded-full bg-[#0757C9]/40 motion-safe:animate-ping" />}
          <span
            className="relative flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-white shadow-[0_4px_10px_rgba(16,42,86,0.35)]"
            style={{ background: c }}
          >
            <Bus className="h-3.5 w-3.5" />
          </span>
          {alert && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#B42318]" />}
        </span>
      ))}

      {/* school — start of every route */}
      <span
        className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[9px] border-2 border-white bg-[#10233F] text-white shadow-[0_4px_10px_rgba(16,35,63,0.4)]"
        style={P(404, 70)}
      >
        <School className="h-4 w-4" />
      </span>

      {/* popups */}
      <div className="absolute hidden rounded-[8px] border border-[#D5E8FA] bg-white px-2.5 py-1.5 leading-tight shadow-[0_6px_16px_rgba(30,90,150,0.16)] @xl:block" style={P(128, 160)}>
        <p className="text-[11.5px] font-bold" style={{ color: NAVY }}>
          Bus MPX-07
        </p>
        <p className="text-[10.5px] font-medium text-[#15803D]">On route · 24 students</p>
        <p className="text-[10.5px]" style={{ color: MUTED }}>
          Next: Maple Residency · 2 min
        </p>
      </div>
      <div className="absolute hidden rounded-[8px] border border-[#D5E8FA] bg-white px-2.5 py-1.5 leading-tight shadow-[0_6px_16px_rgba(30,90,150,0.16)] @xl:block" style={P(420, 160)}>
        <p className="text-[11px] font-bold" style={{ color: NAVY }}>
          Bus MPX-11
        </p>
        <p className="text-[10px] font-medium text-[#B42318]">
          Delayed 5 min · 28 students
        </p>
      </div>
      <span className="absolute left-2 top-2 hidden rounded-full bg-[#10233F] px-2.5 py-1 text-[10.5px] font-semibold text-white @md:block">
        Greenfield School · ETA 14 min
      </span>

      {/* controls */}
      <div className="absolute bottom-2 right-2 hidden overflow-hidden rounded-[8px] border border-[#DDE6F0] bg-white @md:block" style={{ color: NAVY }}>
        <span className="flex h-7 w-7 items-center justify-center border-b border-[#EDF2F8]">
          <Plus className="h-3.5 w-3.5" />
        </span>
        <span className="flex h-7 w-7 items-center justify-center">
          <Minus className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="absolute bottom-2 left-2 flex flex-wrap gap-1.5">
        {[
          ["Route A", BLUE],
          ["Route B", ROUTE_B_COLOR],
          ["Route C", ROUTE_C_COLOR],
        ].map(([l, c]) => (
          <span key={l} className="flex items-center gap-1.5 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold shadow-sm" style={{ color: NAVY }}>
            <span className="h-1.5 w-3 rounded-full" style={{ background: c }} />
            {l}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TransportAdminUI() {
  return (
    <Frame
      url="app.maaptrix.com/transport"
      title="Live Transport"
      subtitle="Morning pickup · 12 buses running"
      nav={[
        { icon: MapPinned, label: "Live Tracking" },
        { icon: Route, label: "Routes & Stops" },
        { icon: Bus, label: "Vehicles" },
        { icon: IdCard, label: "Drivers" },
        { icon: Users, label: "Students" },
        { icon: AlertTriangle, label: "Alerts" },
        { icon: BarChart3, label: "Reports" },
      ]}
    >
      <Kpis
        items={[
          { icon: Bus, label: "Active Buses", value: "12", note: "9 in transit" },
          { icon: Route, label: "Routes Running", value: "8", note: "All on schedule" },
          { icon: Users, label: "Students Onboard", value: "312", note: "Pickup in progress", tone: "green" },
          { icon: AlertTriangle, label: "Alerts", value: "1", note: "1 bus delayed", tone: "red" },
        ]}
      />

      <Card title="Live tracking map" action={<span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0757C9]" />Live</span>} className="mt-2.5">
        <LiveMap />
      </Card>

      <div className="mt-2.5 grid gap-2.5 @lg:grid-cols-[1.35fr_1fr]">
        <Card title="Buses on route" action="View all">
          <div className="mt-2 grid grid-cols-[1fr_auto_auto] gap-x-3 border-b border-[#EEF3F9] pb-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#5B6B80] @3xl:grid-cols-[1fr_1fr_50px_auto]">
            <span>Bus</span>
            <span className="hidden @3xl:block">Driver</span>
            <span>ETA</span>
            <span>Status</span>
          </div>
          <ul className="divide-y divide-[#EEF3F9]">
            {[
              ["MPX-07", "24/28", "Ravi Kumar", "2 min", "On route", "green"],
              ["MPX-03", "18/28", "Suresh Babu", "—", "At stop", "blue"],
              ["MPX-11", "28/32", "Anil Verma", "9 min", "Delayed", "red"],
              ["MPX-15", "20/28", "Prakash N", "6 min", "On route", "green"],
            ].map(([b, s, d, eta, st, tone]) => (
              <li key={b} className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 py-2 @3xl:grid-cols-[1fr_1fr_50px_auto]">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[#0757C9]">
                    <Bus className="h-3 w-3" />
                  </span>
                  <span className="leading-tight">
                    <span className="block whitespace-nowrap text-[12px] font-semibold" style={{ color: NAVY }}>
                      {b}
                    </span>
                    <span className="block text-[10px]" style={{ color: MUTED }}>
                      {s} students
                    </span>
                  </span>
                </span>
                <span className="hidden truncate text-[11.5px] @3xl:block" style={{ color: MUTED }}>
                  {d}
                </span>
                <span className="text-[11.5px] font-semibold" style={{ color: NAVY }}>
                  {eta}
                </span>
                <Tag tone={tone as Tone}>{st}</Tag>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Route A · Stops" action="West Zone">
          <ol className="relative mt-2.5 space-y-2.5 pl-5">
            <span className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-[#E1EAF4]" aria-hidden />
            {[
              ["School Gate", "Departed 7:10 AM", "done"],
              ["Green Park", "Picked up 6 students", "done"],
              ["Maple Residency", "Next stop · 2 min", "next"],
              ["Lake View Colony", "Upcoming · 9 min", "up"],
            ].map(([n, d, s]) => (
              <li key={n} className="relative leading-tight">
                <span
                  className="absolute -left-5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2"
                  style={
                    s === "done"
                      ? { background: "#15803D", borderColor: "#15803D" }
                      : s === "next"
                        ? { background: "#FFFFFF", borderColor: BLUE }
                        : { background: "#FFFFFF", borderColor: "#B9C6D6" }
                  }
                >
                  {s === "done" && <Check className="h-2.5 w-2.5 text-white" strokeWidth={3.5} />}
                </span>
                <span className="block text-[12px] font-semibold" style={{ color: s === "next" ? BLUE : NAVY }}>
                  {n}
                </span>
                <span className="block text-[10.5px]" style={{ color: MUTED }}>
                  {d}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#FDF2F2] px-2.5 py-2 text-[11px]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#B42318]" />
            <span className="min-w-0 truncate" style={{ color: NAVY }}>
              MPX-11 delayed 5 min · parents notified
            </span>
          </div>
        </Card>
      </div>
    </Frame>
  );
}
