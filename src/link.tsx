import React from "react";
import {
  Link as BaseLink,
  type LinkProps as BaseLinkProps,
} from "@cloakui/react-primitives/Link";

/** Astro's document navigation uses a native anchor. Honor the configured public origin during SSR. */
export type LinkProps = BaseLinkProps & {
  prefetch?: boolean | null;
};
export function createLinkAdapter(
  options: { frontendUrl?: string; cmsOrigins?: readonly string[] } = {},
) {
  const cmsOrigins = new Set(options.cmsOrigins);
  function frontendHref(href: string | undefined) {
    if (href && URL.canParse(href)) {
      const url = new URL(href);
      if (cmsOrigins.has(url.origin))
        return url.pathname + url.search + url.hash;
    }
    return href;
  }

  return React.forwardRef<HTMLAnchorElement, LinkProps>(function Link(
    { prefetch, ...props },
    ref,
  ) {
    return (
      <BaseLink
        {...props}
        data-astro-prefetch={
          prefetch == null ? undefined : prefetch ? "viewport" : "false"
        }
        href={frontendHref(props.href)}
        ref={ref}
        frontendUrl={options.frontendUrl}
      />
    );
  });
}
