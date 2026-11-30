import React, { forwardRef, useState } from "react";
import { DeferredImage } from "@cloakui/react-primitives/DeferredImage";
import {
  ImageFrame,
  type ImageFrameProps,
} from "@cloakui/react-primitives/ImageFrame";
import type { LinkProps } from "@cloakui/react-primitives/Link";
import { imageWidths } from "./image-services.js";

export type ImageElementProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src"
> & {
  src: string | { src: string; width: number; height: number };
  ref?: React.Ref<HTMLImageElement>;
  onLoadingComplete?: (image: HTMLImageElement) => void;
  quality?: number;
  priority?: boolean;
  preload?: boolean;
  fill?: boolean;
  unoptimized?: boolean;
  blurDataURL?: string;
  placeholder?: "blur" | "empty" | `data:image/${string}`;
};

export type ImageProps = ImageElementProps &
  Omit<ImageFrameProps, "children" | "linkComponent">;

/** Build image elements for an Astro image endpoint using the host application's remote image policy. */
export function createImageAdapter({
  shouldOptimize,
  linkComponent,
  endpoint = "/_image",
  formatUrl,
}: {
  shouldOptimize: (url: string) => boolean;
  linkComponent?: React.ComponentType<LinkProps>;
  endpoint?: string;
  formatUrl?: (src: string, width: number, quality: number) => string;
}) {
  function getImageProps({
    src,
    width,
    height,
    quality = 85,
    priority,
    preload,
    fill,
    unoptimized,
    onLoadingComplete: _onLoadingComplete,
    blurDataURL,
    placeholder,
    loading,
    style,
    ...props
  }: ImageElementProps) {
    const url = typeof src === "string" ? src : src.src;
    const w = Number(width ?? (typeof src === "object" ? src.width : 800));
    const h = height ?? (typeof src === "object" ? src.height : 400);
    // Public-directory assets and third-party URLs pass through unchanged.
    const optimize =
      !unoptimized && url && shouldOptimize(url) && !/\.svg(?:$|\?)/i.test(url);
    const imageUrl = (width: number) =>
      formatUrl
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
            .map(
              (scale) =>
                imageUrl(Math.min(w * scale, 3840)) + " " + scale + "x",
            )
            .join(", ");
    const placeholderUrl = placeholder === "blur" ? blurDataURL : placeholder;
    const background = placeholderUrl?.startsWith("data:image/")
      ? {
          backgroundImage: "url(" + JSON.stringify(placeholderUrl) + ")",
          backgroundPosition: style?.objectPosition ?? "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: style?.objectFit === "contain" ? "contain" : "cover",
        }
      : undefined;
    return {
      props: {
        ...props,
        src: optimize ? imageUrl(Math.min(w, 3840)) : url,
        srcSet,
        width: fill ? undefined : w,
        height: fill ? undefined : h,
        style: fill
          ? {
              position: "absolute" as const,
              inset: 0,
              width: "100%",
              height: "100%",
              ...background,
              ...style,
            }
          : background
            ? { ...background, ...style }
            : style,
        loading: loading ?? (preload || priority ? "eager" : "lazy"),
        decoding: props.decoding ?? "async",
        fetchPriority:
          props.fetchPriority ?? (preload || priority ? "high" : undefined),
      },
    };
  }

  const ImageElement = forwardRef<HTMLImageElement, ImageElementProps>(
    function ImageElement(input, ref) {
      const [loaded, setLoaded] = useState<string>();
      const source = typeof input.src === "string" ? input.src : input.src.src;
      const { props } = getImageProps(
        loaded === source ? { ...input, placeholder: "empty" } : input,
      );
      const finish = (event: React.SyntheticEvent<HTMLImageElement>) => {
        if (input.placeholder && input.placeholder !== "empty")
          setLoaded(source);
        (event.type === "error" ? input.onError : input.onLoad)?.(event);
        if (event.type === "load")
          input.onLoadingComplete?.(event.currentTarget);
      };
      return (
        <DeferredImage
          ref={ref}
          eager={
            !!(input.preload || input.priority || props.loading === "eager")
          }
          getFallbackProps={() => props}
        >
          <img {...props} ref={ref} onLoad={finish} onError={finish} />
        </DeferredImage>
      );
    },
  );
  const Image = React.forwardRef<HTMLImageElement, ImageProps>(function Image(
    {
      caption,
      captionClassName,
      cntrElement,
      cntrRef,
      cntrClassName,
      cntrStyle,
      href,
      target,
      onClick,
      ...props
    },
    ref,
  ) {
    return (
      <ImageFrame
        {...{
          caption,
          captionClassName,
          cntrElement,
          cntrRef,
          cntrClassName,
          cntrStyle,
          href,
          target,
          onClick,
        }}
        linkComponent={linkComponent}
      >
        <ImageElement {...props} ref={ref} />
      </ImageFrame>
    );
  });

  return { getImageProps, Image, ImageElement };
}
