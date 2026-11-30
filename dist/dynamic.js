import { jsx as _jsx } from "react/jsx-runtime";
import { lazy, Suspense, useEffect, useState, } from "react";
/** React code splitting for Astro islands, including components that need a browser before mounting. */
export default function dynamic(load, options = {}) {
    const Component = lazy(async () => {
        const loaded = await load();
        return "default" in loaded ? loaded : { default: loaded };
    });
    const Fallback = options.loading;
    return function DynamicComponent(props) {
        const [ready, setReady] = useState(options.ssr !== false);
        useEffect(() => {
            if (!ready)
                setReady(true);
        }, [ready]);
        const fallback = Fallback ? _jsx(Fallback, {}) : null;
        return ready ? (_jsx(Suspense, { fallback: fallback, children: _jsx(Component, { ...props }) })) : (fallback);
    };
}
