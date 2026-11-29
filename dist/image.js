import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { forwardRef, useContext, useEffect, useRef } from "react";
import { ImageLoadingContext } from "@cloakui/react-primitives/ImageLoadingContext";
import { ImageFrame, } from "@cloakui/react-primitives/ImageFrame";
import { imageWidths } from "./image-services.js";
/** Build image elements for an Astro image endpoint using the host application's remote image policy. */
export function createImageAdapter({ shouldOptimize, linkComponent, endpoint = "/_image", formatUrl, }) {
    function getImageProps({ src, width, height, quality = 85, priority, preload, fill, unoptimized, blurDataURL: _blur, placeholder: _placeholder, loading, style, ...props }) {
        const url = typeof src === "string" ? src : src.src;
        const w = Number(width ?? (typeof src === "object" ? src.width : 800));
        const h = height ?? (typeof src === "object" ? src.height : 400);
        // Public-directory assets and third-party URLs pass through unchanged.
        const optimize = !unoptimized && url && shouldOptimize(url) && !/\.svg(?:$|\?)/i.test(url);
        const imageUrl = (width) => formatUrl
            ? formatUrl(url, width, quality)
            : endpoint +
                "?" +
                new URLSearchParams({
                    href: url,
                    w: String(width),
                    q: String(quality),
                    f: "webp",
                });
        const srcSet = !optimize
            ? props.srcSet
            : props.sizes
                ? imageWidths
                    .map((size) => imageUrl(size) + " " + size + "w")
                    .join(", ")
                : [1, 2]
                    .map((scale) => imageUrl(Math.min(w * scale, 3840)) + " " + scale + "x")
                    .join(", ");
        return {
            props: {
                ...props,
                src: optimize ? imageUrl(Math.min(w, 3840)) : url,
                srcSet,
                width: fill ? undefined : w,
                height: fill ? undefined : h,
                style: fill
                    ? {
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        ...style,
                    }
                    : style,
                loading: loading ?? (preload || priority ? "eager" : "lazy"),
                decoding: props.decoding ?? "async",
                fetchPriority: props.fetchPriority ?? (preload || priority ? "high" : undefined),
            },
        };
    }
    const ImageElement = forwardRef(function ImageElement(input, ref) {
        const { props } = getImageProps(input);
        const active = useContext(ImageLoadingContext);
        const seen = useRef(active);
        useEffect(() => {
            if (active)
                seen.current = true;
        }, [active]);
        if (active || seen.current || props.loading === "eager")
            return _jsx("img", { ...props, ref: ref });
        return (_jsxs(_Fragment, { children: [_jsx("img", { ...props, ref: ref, "data-deferred-image": "", src: "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=", srcSet: undefined, onLoad: undefined, onError: undefined }), _jsxs("noscript", { children: [_jsx("style", { children: "img[data-deferred-image]{display:none}" }), _jsx("img", { ...props })] })] }));
    });
    const Image = React.forwardRef(function Image({ caption, captionClassName, cntrElement, cntrRef, cntrClassName, cntrStyle, href, target, onClick, ...props }, ref) {
        return (_jsx(ImageFrame, { caption,
            captionClassName,
            cntrElement,
            cntrRef,
            cntrClassName,
            cntrStyle,
            href,
            target,
            onClick, linkComponent: linkComponent, children: _jsx(ImageElement, { ...props, ref: ref }) }));
    });
    return { getImageProps, Image, ImageElement };
}
