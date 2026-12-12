import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

export default function StaticLink({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode }) {
  const staticHref = href.startsWith("http") ? href : `#${href}`;
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    props.onClick?.(event);
    if (event.defaultPrevented || href.startsWith("http")) return;
    event.preventDefault();
    window.location.hash = href;
  };
  return <a {...props} href={staticHref} onClick={onClick}>{children}</a>;
}
