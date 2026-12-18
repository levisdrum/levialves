import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@levi/ui";
import { withBasePath } from "../../asset-path";
import { headerCopy, sections, socialLinks } from "./PortfolioHeader.content";
import type { PortfolioHeaderProps } from "./PortfolioHeader.types";
import "./PortfolioHeader.css";

function switchTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("levi-theme", theme);
  } catch {
    // The page still changes theme when storage is blocked.
  }
}

export function PortfolioHeader({ locale }: PortfolioHeaderProps) {
  const copy = headerCopy[locale];
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <a href="#main" className="DSLEVIS-skip">{copy.skip}</a>
      <header
        className="DSLEVIS-header"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }}
      >
        <a href="#top" aria-label={`Levi Alves · ${copy.home}`} onClick={() => setOpen(false)} className="DSLEVIS-header__mark">
          <svg viewBox="0 0 66 40" width="58" height="36" fill="currentColor" aria-hidden="true">
            <path d="M1 3h9v26h11l-3 8H1zM20 37 34 3h10l13 34h-9l-2.6-7.5H33L30 37zm16-15h6.7L39.4 12z" fillRule="evenodd" />
            <circle cx="62" cy="33" r="4" fill="var(--DSLEVIS-orange)" />
          </svg>
        </a>
        <div className="DSLEVIS-header__tools">
          <div className="DSLEVIS-lang" role="group" aria-label={copy.language}>
            <a href={withBasePath("/")} lang="pt" hrefLang="pt-BR" aria-label="Português" aria-current={locale === "pt" ? "page" : undefined}>PT</a>
            <a href={withBasePath("/en/")} lang="en" hrefLang="en-US" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>EN</a>
          </div>
          <button type="button" className="DSLEVIS-theme" onClick={switchTheme}>
            <span className="DSLEVIS-theme__dark"><Moon size={19} aria-hidden="true" /><span className="DSLEVIS-sr">{copy.dark}</span></span>
            <span className="DSLEVIS-theme__light"><Sun size={20} aria-hidden="true" /><span className="DSLEVIS-sr">{copy.light}</span></span>
          </button>
          <button type="button" className="DSLEVIS-header__toggle" ref={menuButton} aria-expanded={open}
            aria-controls="site-nav" aria-label={copy.menu} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav id="site-nav" className="DSLEVIS-header__nav" aria-label={copy.menu} data-open={open}>
          {sections.map(id => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{copy.nav[id]}</a>
          ))}
        </nav>
      </header>
    </>
  );
}

export function PortfolioIntro({ locale }: PortfolioHeaderProps) {
  const copy = headerCopy[locale];
  return (
    <div className="DSLEVIS-hero">
      <div className="DSLEVIS-hero__content">
        <p className="DSLEVIS-hero__role">{copy.role}</p>
        <h1>Levi Alves<span aria-hidden="true">.</span></h1>
        <p className="DSLEVIS-hero__intro">{copy.intro}</p>
        <div className="DSLEVIS-hero__actions">
          <Button asChild size="lg"><a href="#cases">{copy.projects} <ArrowDown size={18} aria-hidden="true" /></a></Button>
          <Button asChild size="lg" variant="subtle">
            <a href={withBasePath(locale === "pt" ? "/cv.html" : "/cv.html#en-title")}>{copy.resume} <ArrowUpRight size={18} aria-hidden="true" /></a>
          </Button>
          <div className="DSLEVIS-hero__links">
            <a href={socialLinks.LinkedIn} aria-label="LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
            <a href={socialLinks.GitHub} aria-label="GitHub"><Github size={21} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="DSLEVIS-portrait">
        <img src={withBasePath("/img/profile-linkedin.jpg")} alt="Levi Alves" width="800" height="800" fetchPriority="high" />
        <svg viewBox="0 0 460 436" aria-hidden="true" fill="none">
          <path d="M63 240C-10 298 1 335 76 333c110-2 332-102 363-171 11-26-17-34-49-33" stroke="currentColor" strokeWidth="2.5" />
          <path d="M70 234C3 284 3 327 75 326c116-3 324-97 358-159 13-23-4-33-37-35" stroke="currentColor" strokeWidth="1.3" />
          <g transform="translate(378 82) rotate(13)" stroke="currentColor" strokeWidth="12">
            <path d="M0 -44V44M-44 0H44M-31 -31L31 31M-31 31L31 -31" />
          </g>
        </svg>
      </div>
    </div>
  );
}
