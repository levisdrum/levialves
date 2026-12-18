import { useEffect, useRef } from "react";

export function MonitorLight() {
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spot = light.current;
    const tour = spot?.closest<HTMLElement>(".DSLEVIS-tour");
    if (!spot || !tour) return;
    const enabled = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    let frame = 0;
    let x = 0;
    let y = 0;

    const hide = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      spot.removeAttribute("data-lit");
    };

    const move = (event: PointerEvent) => {
      if (!enabled.matches) return;
      if (event.pointerType !== "mouse" || tour.dataset.camera !== "page"
        || (event.target instanceof Element && event.target.closest("header"))) {
        hide();
        return;
      }
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        spot.toggleAttribute("data-lit", true);
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("keydown", hide);
    enabled.addEventListener("change", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("keydown", hide);
      enabled.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div className="DSLEVIS-monitor-light" aria-hidden="true">
      <div ref={light} />
    </div>
  );
}
