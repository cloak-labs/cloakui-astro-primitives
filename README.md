# @cloakui/astro-primitives

Image, link and navigation adapters for React components used in Astro. The package decorates CloakUI’s shared React primitives and works with Astro’s server renderer and hydrated islands.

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

Pass the public pathname to `PathnameContext.Provider` when server-rendering a navigation island. The hooks use the browser location after hydration and respond to browser navigation and Astro page-load events.

When consuming the workspace source or packed adapters, include the CloakUI packages in Vite’s SSR `noExternal` setting. Their shared styles and utilities use extensionless module imports that Vite resolves during the Astro build.

Build with `pnpm build` in a checkout with the sibling `@cloakui/react-primitives` workspace package. The shared `ImageFrame` export is required for the image adapter. [CloakUI React primitives](https://github.com/cloak-labs/cloakui-react-primitives/pull/1)
