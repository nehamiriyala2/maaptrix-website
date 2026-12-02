import type { ReactNode } from "react";

/** Shared section header: overline, title, optional lead. */
export default function SectionTitle({
  eyebrow,
  title,
  lead,
  id,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <p className={`ds-eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      <h2 id={id} className="ds-h2 mt-5">
        {title}
      </h2>
      {lead && <p className={`ds-lead mt-5 max-w-[60ch] ${center ? "mx-auto" : ""}`}>{lead}</p>}
    </div>
  );
}
