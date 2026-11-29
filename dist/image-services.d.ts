export declare const imageWidths: number[];
/** Vercel accepts only widths registered in the deployment's image configuration. */
export declare function vercelImageUrl(src: string, width: number, quality: number): string;
