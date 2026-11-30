import { type ComponentType } from "react";
/** React code splitting for Astro islands, including components that need a browser before mounting. */
export default function dynamic<P extends object>(load: () => Promise<ComponentType<P> | {
    default: ComponentType<P>;
}>, options?: {
    ssr?: boolean;
    loading?: ComponentType;
}): ComponentType<P>;
