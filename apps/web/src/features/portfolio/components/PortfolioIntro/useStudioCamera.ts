import { useEffect, useRef } from "react";
import { coverOffset, ease, projectMonitor } from "./camera";
import "./Camera.css";

export function useStudioCamera() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tour = ref.current;
    if (!tour) return;
    const journey = tour.querySelector<HTMLElement>(".DSLEVIS-intro__journey");
    const stage = tour.querySelector<HTMLElement>(".DSLEVIS-intro__stage");
    const scene = tour.querySelector<HTMLElement>(".DSLEVIS-studio__scene");
    const bezel = tour.querySelector<HTMLElement>(".DSLEVIS-studio__bezel");
    const cases = tour.querySelector<HTMLElement>("#cases");
    const page = tour.querySelector<HTMLElement>(".DSLEVIS-cases__page");
    if (!journey || !stage || !scene || !bezel || !cases || !page) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 35rem)");
    let frame = 0;
    let last = -1;
    let distance = 0;
    let coverCenter = 0;
    let viewport = { width: 0, height: 0, sceneWidth: 0, sceneY: 0 };

    const draw = () => {
      frame = 0;
      if (!distance) return;
      const p = window.scrollY >= distance - 1 ? 1 : Math.max(0, window.scrollY / distance);
      if (p === last) return;
      last = p;
      const phase = p < .32 ? "room" : p < .4 ? "approach" : p < 1 ? "screen" : "page";
      if (tour.dataset.camera !== phase) tour.dataset.camera = phase;
      if (phase === "page") return;

      const welcome = ease(.015, .095, p);
      const story = ease(.085, .19, p);
      const fade = ease(.25, .32, p);
      stage.style.setProperty("--welcome-exit", String(welcome));
      stage.style.setProperty("--story-enter", String(story));
      stage.style.setProperty("--room-exit", String(fade));

      const camera = projectMonitor(p, viewport);
      const { x, top, screenWidth, screenHeight, roomZoom, panX, panY } = camera;
      scene.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${roomZoom})`;
      scene.style.opacity = String(1 - ease(.53, .78, p));
      if (phase !== "screen") return;

      const reveal = ease(.4, .52, p);
      bezel.style.opacity = String(reveal);
      bezel.style.width = `${screenWidth}px`;
      bezel.style.height = `${screenHeight}px`;
      bezel.style.transform = `translate3d(${x}px, ${top}px, 0)`;
      const pageScale = coverCenter ? screenWidth / viewport.width : camera.pageScale;
      const visibleHeight = screenHeight / pageScale;
      const offset = coverOffset(coverCenter, visibleHeight) * (1 - ease(.68, .94, p));
      page.style.setProperty("--projection", `translate3d(${x}px, ${top - offset * pageScale}px, 0) scale(${pageScale})`);
      page.style.setProperty("--glass-top", `${offset}px`);
      page.style.setProperty("--glass-height", `${visibleHeight}px`);
      page.style.setProperty("--reveal", String(reveal));
      page.style.setProperty("--more-projects", String(ease(.68, .84, p)));
    };

    const measure = () => {
      if (!motion.matches) {
        distance = 0;
        delete tour.dataset.camera;
        scene.style.removeProperty("transform");
        scene.style.removeProperty("opacity");
        return;
      }
      if (!tour.dataset.camera) tour.dataset.camera = "room";
      viewport = {
        width: stage.clientWidth,
        height: stage.clientHeight,
        sceneWidth: scene.offsetWidth,
        sceneY: scene.offsetTop
      };
      distance = journey.offsetHeight - viewport.height;
      const cover = page.querySelector<HTMLElement>("article:not([hidden]) .DSLEVIS-cases__media");
      coverCenter = cover?.offsetHeight ? cover.offsetTop + cover.offsetHeight / 2 : 0;
      last = -1;
      draw();
    };

    const schedule = () => {
      if (distance && !frame && (last < 1 || window.scrollY < distance)) frame = requestAnimationFrame(draw);
    };

    const showControls = (event: Event) => {
      if (!distance || last === 1 || !(event.target instanceof Element)) return;
      if (event.type === "focusin" && event.target.matches(":focus-visible")) {
        cases.scrollIntoView({ behavior: "instant" });
      } else if (event.type === "click" && !event.target.closest("a")) {
        cases.scrollIntoView();
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(scene);
    observer.observe(page);
    motion.addEventListener("change", measure);
    window.addEventListener("scroll", schedule, { passive: true });
    cases.addEventListener("focusin", showControls);
    cases.addEventListener("click", showControls);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", measure);
      window.removeEventListener("scroll", schedule);
      cases.removeEventListener("focusin", showControls);
      cases.removeEventListener("click", showControls);
    };
  }, []);

  return ref;
}
