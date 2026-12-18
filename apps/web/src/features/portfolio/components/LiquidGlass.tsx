import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import "./LiquidGlass.css";

type GlassKit = typeof import("../../../../vendor/liquid-glass");
const GlassContext = createContext<GlassKit | null>(null);

// Keep native controls usable before hydration and if WebGL or the chunk is unavailable.
export function LiquidGlassProvider({ children }: { children: ReactNode }) {
  const [kit, setKit] = useState<GlassKit | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let mounted = true;
    function sync() {
      if (!media.matches) {
        setKit(null);
        return;
      }
      import("../../../../vendor/liquid-glass").then(module => {
        if (mounted && media.matches) setKit(module);
      }).catch(() => {
        // Static styles remain in place if a cached page references an old chunk.
      });
    }
    sync();
    media.addEventListener("change", sync);
    return () => {
      mounted = false;
      media.removeEventListener("change", sync);
    };
  }, []);
  return <GlassContext.Provider value={kit}>{children}</GlassContext.Provider>;
}

export function GlassSurface({ interactive = true }: { interactive?: boolean }) {
  const kit = useContext(GlassContext);
  return kit && <kit.GlassLayer material="tinted" swell={interactive} pull={false} />;
}

export function SelectionLens({ value }: { value: string | null }) {
  const kit = useContext(GlassContext);
  return kit && <kit.GlassLens value={value} />;
}
