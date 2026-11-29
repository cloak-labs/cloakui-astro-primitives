import React from "react";
import { type LinkProps as BaseLinkProps } from "@cloakui/react-primitives/Link";
/** Astro's document navigation uses a native anchor. Honor the configured public origin during SSR. */
export type LinkProps = BaseLinkProps & {
    prefetch?: boolean | null;
    scroll?: boolean;
    replace?: boolean;
};
export declare function createLinkAdapter(options?: {
    frontendUrl?: string;
    cmsOrigins?: readonly string[];
}): React.ForwardRefExoticComponent<Omit<LinkProps, "ref"> & React.RefAttributes<HTMLAnchorElement>>;
