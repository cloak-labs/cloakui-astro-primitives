import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

/** Supply the public pathname to each island for its server render and first hydration pass. */
export const PathnameContext = createContext("/");
const normalizePathname = (path: string) => path.replace(/\/+$/, "") || "/";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  document.addEventListener("astro:page-load", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    document.removeEventListener("astro:page-load", onChange);
  };
}

export function usePathname(options?: { includeSearchParams?: boolean }) {
  const serverPath = useContext(PathnameContext);
  return useSyncExternalStore(
    subscribe,
    () =>
      normalizePathname(location.pathname) +
      (options?.includeSearchParams ? location.search : ""),
    () => normalizePathname(serverPath),
  );
}

export function useSearchParams() {
  const search = useSyncExternalStore(
    subscribe,
    () => location.search,
    () => "",
  );
  return useMemo(() => new URLSearchParams(search), [search]);
}
