import type { KeyboardEvent, PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, AudioLines, Github, Linkedin, Square } from "lucide-react";
import { Button } from "@levi/ui";
import { withBasePath } from "../../asset-path";
import { socialLinks } from "../PortfolioHeader/PortfolioHeader.content";
import { companies, stageCopy } from "./BeatStage.content";
import type { BeatStageProps } from "./BeatStage.types";
import { pads, useDrumKit } from "./useDrumKit";
import "./BeatStage.css";

function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const stage = event.currentTarget;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.setProperty("--pointer-x", String(x));
  stage.style.setProperty("--pointer-y", String(y));
}

export function BeatStage({ locale }: BeatStageProps) {
  const copy = stageCopy[locale];
  const { demo, error, hit, toggleDemo, strike } = useDrumKit();

  function onPadKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
    const pad = pads.find(item => item.key === event.key.toUpperCase());
    if (pad) {
      event.preventDefault();
      void strike(pad.drum);
    }
  }

  return (
    <>
      <section
        className="DSLEVIS-stage" aria-labelledby="stage-name"
        onPointerMove={followPointer}
        onPointerLeave={({ currentTarget }) => {
          currentTarget.style.removeProperty("--pointer-x");
          currentTarget.style.removeProperty("--pointer-y");
        }}
      >
        <p className="DSLEVIS-stage__role" lang="en">
          <AudioLines size={22} strokeWidth={2.5} aria-hidden="true" />
          Senior Frontend Engineer
        </p>
        <h1 id="stage-name"><span>Levi</span>{" "}<span>Alves</span></h1>
        <div className="DSLEVIS-stage__social">
          <a href={socialLinks.LinkedIn} aria-label="LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
          <a href={socialLinks.GitHub} aria-label="GitHub"><Github size={21} aria-hidden="true" /></a>
        </div>

        <button className="DSLEVIS-bit" type="button" aria-label={demo ? copy.stop : copy.play}
          aria-describedby="kit-instructions" onClick={toggleDemo} onKeyDown={onPadKey}>
          <span className="DSLEVIS-bit__hint" aria-hidden="true">
            {demo ? <><Square size={12} fill="currentColor" /> {copy.stop}</> : copy.cue}
            <svg viewBox="0 0 78 42" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
              <path d="M74 5C60 27 35 34 6 20M20 14 5 19Q9 27 16 34" />
            </svg>
          </span>
          <img src={withBasePath("/img/bit.webp")} width="992" height="992" fetchPriority="high" alt="" draggable="false" />
          {hit.count > 0 && (
            <span className="DSLEVIS-bit__pulse" aria-hidden="true" key={hit.count}>
              <span>♪</span><span>♫</span><span>✳</span>
            </span>
          )}
        </button>

        <div className="DSLEVIS-stage__kit" role="group" aria-label={copy.kit}>
          <span className="DSLEVIS-sr" id="kit-instructions">{copy.instructions}</span>
          {pads.map(({ drum, key }) => (
            <button type="button" key={key} onClick={() => void strike(drum)} onKeyDown={onPadKey}
              aria-keyshortcuts={key} aria-describedby="kit-instructions">
              <kbd aria-hidden="true">{key}</kbd>
              {copy[drum]}
              {hit.sounds.includes(drum) && <i aria-hidden="true" key={hit.count} />}
            </button>
          ))}
        </div>
        {error && <p className="DSLEVIS-stage__error" role="status">{copy.error}</p>}

        <div className="DSLEVIS-stage__bio">
          <a aria-label={copy.about} href="#about">
            <img src={withBasePath("/img/levi-alves.png")} alt="Levi Alves" width="56" height="56" />
          </a>
          <p>{copy.intro}</p>
        </div>

        <div className="DSLEVIS-stage__actions">
          <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>{copy.resume} <ArrowUpRight size={17} aria-hidden="true" /></a>
          <Button asChild size="lg">
            <a href="#cases">{copy.projects} <ArrowDown size={18} aria-hidden="true" /></a>
          </Button>
        </div>
      </section>

      <ul className="DSLEVIS-credits" aria-label={copy.companies}>
        {companies.map(company => <li key={company}>{company}</li>)}
      </ul>
    </>
  );
}
