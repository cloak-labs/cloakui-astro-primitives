import { jsx as _jsx } from "react/jsx-runtime";
import React from "react";
import { Link as BaseLink, } from "@cloakui/react-primitives/Link";
export function createLinkAdapter(options = {}) {
    const cmsOrigins = new Set(options.cmsOrigins);
    function frontendHref(href) {
        if (href && URL.canParse(href)) {
            const url = new URL(href);
            if (cmsOrigins.has(url.origin))
                return url.pathname + url.search + url.hash;
        }
        return href;
    }
    return React.forwardRef(function Link({ prefetch: _prefetch, scroll: _scroll, replace: _replace, ...props }, ref) {
        return (_jsx(BaseLink, { ...props, href: frontendHref(props.href), ref: ref, frontendUrl: options.frontendUrl }));
    });
}
