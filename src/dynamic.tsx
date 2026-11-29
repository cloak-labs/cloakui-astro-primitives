import React, {
  lazy,
  Suspense,
  useEffect,
  useState,
  type ComponentType,
} from "react";

/** React code splitting for Astro islands, including components that need a browser before mounting. */
export default function dynamic<P extends object>(
  load: () => Promise<ComponentType<P> | { default: ComponentType<P> }>,
  options: { ssr?: boolean; loading?: ComponentType } = {},
): ComponentType<P> {
  const Component = lazy(async () => {
    const loaded = await load();
    return "default" in loaded ? loaded : { default: loaded };
  }) as ComponentType<P>;
  const Fallback = options.loading;
  return function DynamicComponent(props) {
    const [ready, setReady] = useState(options.ssr !== false);
    useEffect(() => {
      if (!ready) setReady(true);
    }, [ready]);
    const fallback = Fallback ? <Fallback /> : null;
    return ready ? (
      <Suspense fallback={fallback}>
        <Component {...props} />
      </Suspense>
    ) : (
      fallback
    );
  };
}
