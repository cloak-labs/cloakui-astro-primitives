# @cloakui/astro-primitives

Image, link and navigation adapters for React components used in Astro. The image and lazy React component exports reuse the portable implementations in `@cloakui/react-primitives`. Astro supplies its document navigation, island pathname context and image URL formatter.

| Export            | Use                                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `/image`          | `createImageAdapter` supplies an image element, image props and the shared `ImageFrame` with a host-specific optimization policy. |
| `/image-services` | Responsive image widths and a Vercel image URL formatter.                                                                         |
| `/link`           | `createLinkAdapter` supplies the public origin and rewrites links from configured CMS frontend origins to relative URLs.          |
| `/navigation`     | `PathnameContext`, `usePathname` and `useSearchParams` for SSR and island hydration.                                              |
| `/dynamic`        | Lazy React components with optional client-only mounting and a loading fallback.                                                  |

```tsx
import { createLinkAdapter } from "@cloakui/astro-primitives/link";
import { createImageAdapter } from "@cloakui/astro-primitives/image";

export const Link = createLinkAdapter({
  frontendUrl: "https://www.example.com",
  cmsOrigins: ["https://cms.example.com"],
});

export const { Image } = createImageAdapter({
  linkComponent: Link,
  shouldOptimize: (src) => src.startsWith("https://cms.example.com/uploads/"),
});
```

With Astro prefetch enabled in `astro.config`, `<Link prefetch>` prefetches an internal link when it enters the viewport and `prefetch={false}` opts out. An omitted prop keeps Astro’s configured default. Navigation follows the anchor’s normal document and history behavior.

The image adapter shares deferred carousel media and the no-JavaScript fallback with the Next.js primitive. It accepts `placeholder="blur"` with `blurDataURL`, explicit data-image placeholders, a forwarded image ref, and native load and error callbacks.

Pass the public pathname to `PathnameContext.Provider` when server-rendering a navigation island. The hooks use the browser location after hydration and respond to browser navigation and Astro page-load events.

When consuming the workspace source or packed adapters, include the CloakUI packages in Vite’s SSR `noExternal` setting. Their shared styles and utilities use extensionless module imports that Vite resolves during the Astro build.

Build with `pnpm build` in a checkout with the sibling `@cloakui/react-primitives` workspace package. The image adapter uses the shared `ImageFrame` and `DeferredImage` exports in React primitives 0.3.4. [CloakUI React primitives](https://github.com/cloak-labs/cloakui-react-primitives/pull/1)
