import { ArrowDown, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Button } from "@levi/ui";
import { withBasePath } from "../../asset-path";
import { socialLinks } from "../PortfolioHeader/PortfolioHeader.content";
import { companies, introCopy } from "./PortfolioIntro.content";
import type { PortfolioIntroProps } from "./PortfolioIntro.types";
import "./PortfolioIntro.css";

export function PortfolioIntro({ locale }: PortfolioIntroProps) {
  const copy = introCopy[locale];
  return (
    <>
      <section className="DSLEVIS-intro" aria-labelledby="intro-name">
        <div className="DSLEVIS-intro__portrait">
          <img src={withBasePath("/img/levi-alves.png")} alt="Levi Alves" width="800" height="800" fetchPriority="high" />
          <svg viewBox="0 0 460 436" aria-hidden="true" fill="none" stroke="currentColor">
            <path pathLength="1" d="M63 240C-10 298 1 335 76 333c110-2 332-102 363-171 11-26-17-34-49-33" strokeWidth="2.5" />
            <path pathLength="1" d="M70 234C3 284 3 327 75 326c116-3 324-97 358-159 13-23-4-33-37-35" strokeWidth="1.3" />
            <g transform="translate(378 82) rotate(13)" strokeWidth="12">
              <path d="M0 -44V44M-44 0H44M-31 -31L31 31M-31 31L31 -31" />
            </g>
          </svg>
        </div>
        <div className="DSLEVIS-intro__copy">
          <p className="DSLEVIS-intro__role" lang="en">Senior Frontend Engineer</p>
          <h1 id="intro-name"><span>Levi</span>{" "}<span>Alves</span></h1>
          <p className="DSLEVIS-intro__story">{copy.story}</p>
        </div>
        <div className="DSLEVIS-intro__actions">
          <Button asChild size="lg">
            <a href="#cases">{copy.projects} <ArrowDown size={18} aria-hidden="true" /></a>
          </Button>
          <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>{copy.resume} <ArrowUpRight size={17} aria-hidden="true" /></a>
          <div className="DSLEVIS-intro__social">
            <a href={socialLinks.LinkedIn} aria-label="LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
            <a href={socialLinks.GitHub} aria-label="GitHub"><Github size={21} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <div className="DSLEVIS-companies">
        <ul aria-label={copy.companies}>
          {companies.map(company => <li key={company}>{company}</li>)}
        </ul>
      </div>
    </>
  );
}
