export const imageWidths = [
  320, 480, 640, 750, 828, 1080, 1200, 1600, 1920, 2560, 3840,
];

/** Vercel accepts only widths registered in the deployment's image configuration. */
export function vercelImageUrl(src: string, width: number, quality: number) {
  const size =
    imageWidths.find((candidate) => candidate >= width) ??
    imageWidths[imageWidths.length - 1];
  return (
    "/_vercel/image?" +
    new URLSearchParams({ url: src, w: String(size), q: String(quality) })
  );
}
