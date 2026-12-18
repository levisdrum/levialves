import { useEffect, useRef, useState } from "react";
import { CodeXml, Menu, Moon, Sun, X } from "lucide-react";
import { withBasePath } from "../../asset-path";
import { headerCopy, sections } from "./PortfolioHeader.content";
import { useActiveSection } from "./useActiveSection";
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
  const active = useActiveSection();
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
        <a href="#top" onClick={() => setOpen(false)} className="DSLEVIS-header__mark">
          <CodeXml size={38} strokeWidth={1.8} aria-hidden="true" />
          <span>
            Levi Alves
            <small lang="en">Senior Frontend Engineer</small>
          </span>
          <span className="DSLEVIS-sr"> · {copy.home}</span>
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
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
              {copy.nav[id]}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
