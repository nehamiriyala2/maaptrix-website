import type { ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";
import { MiniFrame, type MiniVisual } from "@/components/scroll/MiniUI";

export type StoryCardData = {
  num?: string;
  eyebrow?: string;
  title: string;
  text: string;
  points?: string[];
  icon: LucideIcon;
  visualTitle: string;
  visual?: MiniVisual;
  media?: ReactNode;
  footer?: ReactNode;
};

/** Stacked process card (design system v2). */
export function StoryCard({ num, eyebrow, title, text, points, icon: Icon, visualTitle, visual, media, footer }: StoryCardData) {
  return (
    <article className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#DDF1FF] bg-white shadow-[0_-10px_40px_-28px_rgba(16,35,63,0.3),0_24px_48px_-30px_rgba(7,87,201,0.3)] md:min-h-[440px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:min-h-[480px]">
      <div className="flex flex-col p-6 sm:p-8 lg:p-12">
        <div className="flex items-center gap-3">
          <span className="ds-icon h-11 w-11 rounded-xl">
            <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </span>
          {(num || eyebrow) && (
            <span className="font-display text-[15px] font-semibold tabular-nums text-[#0757C9]">
              {num}
              {eyebrow && <span className={`${num ? "ml-2 " : ""}text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#5B6B80]`}>{eyebrow}</span>}
            </span>
          )}
        </div>
        <h3 className="mt-5 font-display text-[26px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#10233F] sm:text-[30px] lg:mt-7 lg:text-[36px]">{title}</h3>
        <p className="mt-3 text-[15.5px] leading-[1.7] text-[#475569] lg:mt-4 lg:text-[17px]">{text}</p>
        {points && (
          <ul className="mt-6 hidden space-y-3 sm:block">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] font-medium text-[#10233F]">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF5FF] text-[#0757C9]">
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        )}
        {footer && <div className="mt-auto pt-6">{footer}</div>}
      </div>
      <div className="h-[220px] bg-[#F7FAFE] p-4 sm:h-[260px] md:h-auto md:p-6 lg:p-8">
        {media ?? (visual && <MiniFrame title={visualTitle} icon={Icon} visual={visual} />)}
      </div>
    </article>
  );
}
