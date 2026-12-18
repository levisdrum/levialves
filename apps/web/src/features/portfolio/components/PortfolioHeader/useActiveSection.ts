import { useEffect, useState } from "react";
import { activeSection, type SectionAnchor } from "./activeSection";
import { sections } from "./PortfolioHeader.content";
import type { PortfolioSectionId } from "./PortfolioHeader.types";

export function useActiveSection() {
  const [active, setActive] = useState<PortfolioSectionId>();

  useEffect(() => {
    const root = document.documentElement;
    const targets = sections.flatMap(id => {
      const element = document.getElementById(id);
      return element ? [{ id, element }] : [];
    });
    let anchors: SectionAnchor[] = [];
    let end = 0;
    let settling = 0;

    function update() {
      settling = 0;
      setActive(activeSection(anchors, window.scrollY, end, location.hash));
    }

    function measure() {
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      // Measure the anchors in normal flow, independent of the camera transform.
      anchors = targets.map(({ id, element }) => ({
        id,
        start: window.scrollY + element.getBoundingClientRect().top
          - padding - (parseFloat(getComputedStyle(element).scrollMarginTop) || 0)
      }));
      end = root.scrollHeight - root.clientHeight;
      if (!settling) update();
    }

    function holdDestination() {
      window.clearTimeout(settling);
      settling = window.setTimeout(update, 140);
    }

    function onLinkClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!(event.target instanceof Element)) return;
      // Clicking the same anchor again after a manual scroll won't fire hashchange.
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;
      const id = sections.find(section => link.hash === `#${section}`);
      if (id || link.hash === "#top") {
        setActive(id);
        holdDestination();
      }
    }

    function onScroll() {
      if (settling) holdDestination();
      else update();
    }

    function resumeTracking() {
      if (!settling) return;
      window.clearTimeout(settling);
      update();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    for (const { element } of targets) observer.observe(element);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    document.addEventListener("click", onLinkClick);
    window.addEventListener("wheel", resumeTracking, { passive: true });
    window.addEventListener("touchstart", resumeTracking, { passive: true });
    window.addEventListener("keydown", resumeTracking);
    return () => {
      observer.disconnect();
      window.clearTimeout(settling);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      document.removeEventListener("click", onLinkClick);
      window.removeEventListener("wheel", resumeTracking);
      window.removeEventListener("touchstart", resumeTracking);
      window.removeEventListener("keydown", resumeTracking);
    };
  }, []);

  return active;
}
