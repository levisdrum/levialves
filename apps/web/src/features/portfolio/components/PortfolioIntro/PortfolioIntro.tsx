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
