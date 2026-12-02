/** Supply the public pathname to each island for its server render and first hydration pass. */
export declare const PathnameContext: import("react").Context<string>;
export declare function usePathname(options?: {
    includeSearchParams?: boolean;
}): string;
export declare function useSearchParams(): URLSearchParams;
