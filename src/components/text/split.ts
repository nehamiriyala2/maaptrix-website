import { Children, isValidElement, type ReactNode } from "react";

/*
 * Turns heading/paragraph children into a flat list of words, so the text components
 * can animate word by word while the copy stays in the server-rendered HTML.
 *
 * Inline elements keep their styling: in `Built for <span className="mx-em">Real Needs</span>`
 * each of "Real" and "Needs" carries the `mx-em` class on its own animated span.
 */

export type Token = { kind: "word"; text: string; className?: string } | { kind: "space" };

const join = (a?: string, b?: string) => [a, b].filter(Boolean).join(" ") || undefined;

export function tokenize(node: ReactNode, className?: string): Token[] {
  const out: Token[] = [];
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      for (const part of String(child).split(/(\s+)/)) {
        if (!part) continue;
        out.push(/^\s+$/.test(part) ? { kind: "space" } : { kind: "word", text: part, className });
      }
    } else if (isValidElement<{ children?: ReactNode; className?: string }>(child)) {
      out.push(...tokenize(child.props.children, join(className, child.props.className)));
    }
  });
  return out;
}

/** Plain text of the children, used for the heading's aria-label. */
export function plainText(node: ReactNode): string {
  let text = "";
  Children.forEach(node, (child) => {
    if (typeof child === "string" || typeof child === "number") text += child;
    else if (isValidElement<{ children?: ReactNode }>(child)) text += plainText(child.props.children);
  });
  return text.replace(/\s+/g, " ").trim();
}

export const isHeading = (tag: string) => /^h[1-6]$/.test(tag);
