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
    <section className="DSLEVIS-intro" aria-labelledby="intro-name">
      <h1 id="intro-name" aria-label="Levi Alves">
        <span className="DSLEVIS-intro__word">Levi</span>{" "}
        <span className="DSLEVIS-intro__portrait" aria-hidden="true">
          <img src={withBasePath("/img/levi-alves.png")} alt="Levi Alves" width="800" height="800" fetchPriority="high" />
          <svg viewBox="0 0 480 320" fill="none" stroke="currentColor" strokeWidth="13">
            <path pathLength="1" d="M46 127 10 160l36 33" />
            <path pathLength="1" d="M386 207l26-94" />
            <path pathLength="1" d="M434 127l36 33-36 33" />
          </svg>
        </span>
        <span className="DSLEVIS-intro__word">Alves</span>
      </h1>

      <div className="DSLEVIS-intro__summary">
        <div className="DSLEVIS-intro__role">
          <p lang="en">Senior Frontend Engineer</p>
          <p>{copy.experience}</p>
        </div>
        <p className="DSLEVIS-intro__story">{copy.story}</p>
        <div className="DSLEVIS-intro__actions">
          <Button asChild size="lg">
            <a href="#cases">{copy.projects} <ArrowDown size={19} aria-hidden="true" /></a>
          </Button>
          <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>{copy.resume} <ArrowUpRight size={17} aria-hidden="true" /></a>
          <div className="DSLEVIS-intro__social">
            <a href={socialLinks.LinkedIn} aria-label="LinkedIn"><Linkedin size={19} aria-hidden="true" /></a>
            <a href={socialLinks.GitHub} aria-label="GitHub"><Github size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="DSLEVIS-companies">
        <ul aria-label={copy.companies}>
          {companies.map(company => <li key={company}>{company}</li>)}
        </ul>
      </div>
    </section>
  );
}
