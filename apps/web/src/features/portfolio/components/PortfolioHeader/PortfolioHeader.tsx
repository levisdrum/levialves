import { useEffect, useRef, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { withBasePath } from "../../asset-path";
import { headerCopy, sections } from "./PortfolioHeader.content";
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
