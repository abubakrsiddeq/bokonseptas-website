import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";
import { isBthPath } from "@/lib/site";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean };

// next/link for pages of the main site, a plain <a> for everything else:
// external sites, mailto/tel, and the Bo Trygt Hjemme pages (separate root layout).
export function SmartLink({ href, external, children, ...rest }: Props) {
  const isExternal = external || /^https?:\/\//.test(href);
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("tel:") || isBthPath(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
