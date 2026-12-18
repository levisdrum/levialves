import { useEffect, useRef } from "react";
import { ArrowDown, Volume2, VolumeX } from "lucide-react";
import { withBasePath } from "../../asset-path";
import { GlassSurface } from "../LiquidGlass";
import { monitor, room } from "./camera";
import { introCopy } from "./PortfolioIntro.content";
import type { PortfolioIntroProps } from "./PortfolioIntro.types";
import { useDrumKit, type DrumVoice } from "./useDrumKit";
import "./Studio.css";

// Instrument bounds in the original studio image. Resize the whole scene as one unit.
const instruments = [
  ["kick", 287, 507, 232, 235],
  ["snare", 503, 482, 128, 80],
  ["hat", 580, 387, 130, 86],
  ["tom", 282, 393, 232, 115],
  ["floor", 165, 481, 121, 158],
  ["crash", 108, 298, 216, 97],
  ["ride", 485, 292, 180, 97]
] as const;

function bounds(x: number, y: number, width: number, height: number) {
  return {
    left: (x * 100) / room.width + "%",
    top: (y * 100) / room.height + "%",
    width: (width * 100) / room.width + "%",
    height: (height * 100) / room.height + "%"
  };
}

function pulse(target: HTMLElement, meter: SVGSVGElement | null) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  target.firstElementChild?.animate(
    [{ opacity: 1, transform: "scale(.7)" }, { opacity: 0, transform: "scale(1.32)" }],
    { duration: 430, easing: "ease-out" }
  );
  meter?.querySelectorAll("path").forEach((bar, index) => {
    bar.animate(
      [{ transform: "scaleY(.24)" }, { transform: "scaleY(1)", offset: .2 }, { transform: "scaleY(.24)" }],
      { duration: 460, delay: index * 16, easing: "ease-out" }
    );
  });
}

export function Studio({ locale }: PortfolioIntroProps) {
  const copy = introCopy[locale];
  const { enabled, unavailable, toggle, play } = useDrumKit();
  const meter = useRef<SVGSVGElement>(null);
  const hovered = useRef<HTMLElement | null>(null);

  const pads = useRef<Partial<Record<DrumVoice, HTMLButtonElement | null>>>({});
  const fill = useRef<number[]>([]);

  function cancelFill() {
    fill.current.forEach(id => window.clearTimeout(id));
    fill.current = [];
  }

  useEffect(() => cancelFill, []);

  function toggleSound() {
    cancelFill();
    toggle();
    if (enabled) return;

    // A brief fill shows which pieces are playable. The first manual hit takes over.
    fill.current = (["tom", "floor", "kick", "hat"] as const).map((voice, index) =>
      window.setTimeout(() => {
        const pad = pads.current[voice];
        if (pad) pulse(pad, meter.current);
        play(voice);
      }, index * 145)
    );
  }

  function hit(target: HTMLElement, voice: DrumVoice) {
    cancelFill();
    pulse(target, meter.current);
    play(voice);
  }

  return (
    <div className="DSLEVIS-studio">
      <div className="DSLEVIS-studio__controls">
        <button type="button" onClick={toggleSound} disabled={unavailable} data-enabled={enabled} data-glass-host="" className="DSLEVIS-studio__sound">
          <GlassSurface />
          {enabled ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
          {unavailable ? copy.silent : enabled ? copy.soundOff : copy.soundOn}
        </button>
        <span id="drum-instructions">
          <span>{copy.hint}</span>
          <span>{copy.touch}</span>
        </span>
      </div>
      <div className="DSLEVIS-studio__scene" style={{
        transformOrigin: `${100 * (monitor.x + monitor.width / 2) / room.width}% ${100 * (monitor.y + monitor.height / 2) / room.height}%`
      }}>
        <img src={withBasePath("/img/studio.webp")} width={room.width} height={room.height} alt="" fetchPriority="high" />
        <a href="#cases" className="DSLEVIS-studio__screen" aria-label={copy.projects}
          style={bounds(monitor.x, monitor.y, monitor.width, monitor.height)}>
          <span aria-hidden="true"><ArrowDown size={18} /></span>
        </a>
        <div role="group" aria-label={copy.kit} aria-describedby="drum-instructions">
          {instruments.map(([name, x, y, width, height]) => {
            return (
              <button
                key={name}
                ref={pad => { pads.current[name] = pad; }}
                type="button"
                className="DSLEVIS-studio__drum"
                aria-label={copy.drums[name]}
                style={bounds(x, y, width, height)}
                onPointerMove={event => {
                  if (event.pointerType !== "mouse" || hovered.current === event.currentTarget) return;
                  hovered.current = event.currentTarget;
                  hit(event.currentTarget, name);
                }}
                onPointerLeave={() => { hovered.current = null; }}
                onClick={event => hit(event.currentTarget, name)}
              >
                <span aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <svg className="DSLEVIS-studio__meter" ref={meter} viewBox="0 0 88 48" fill="none"
          stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          {[8, 18, 30, 17, 27, 42, 21, 35, 24, 12, 6].map((height, i) => (
            <path key={i} d={`M${4 + i * 8} ${24 - height / 2}v${height}`} />
          ))}
        </svg>
      </div>
      <div className="DSLEVIS-studio__bezel" aria-hidden="true" />
    </div>
  );
}
