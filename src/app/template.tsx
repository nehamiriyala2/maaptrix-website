import type { ReactNode } from "react";

/**
 * Page transition. A template (unlike the layout) re-mounts on every navigation, so the
 * new page gets a short CSS settle-in (.mx-page-enter in globals.css). It is a server
 * component with a CSS animation, so it adds no client JS and never waits for hydration;
 * reduced motion turns it off.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="mx-page-enter">{children}</div>;
}
