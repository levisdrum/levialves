import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contactFooterCopy, contactLinks } from "./ContactFooter.content";
import { socialLinks } from "../PortfolioHeader/PortfolioHeader.content";
import type { ContactFooterProps } from "./ContactFooter.types";
import "./ContactFooter.css";

export function ContactFooter({ locale }: ContactFooterProps) {
  const copy = contactFooterCopy[locale];
  return (
    <footer id="contact" className="DSLEVIS-footer">
      <h2>
        {copy.footerTitle}
        <svg className="DSLEVIS-footer__mark" viewBox="0 0 170 108" fill="none" stroke="currentColor" strokeWidth="13" aria-hidden="true">
          <path d="M50 21 14 54l36 33" />
          <path d="M72 101l26-94" />
          <path d="M120 21l36 33-36 33" />
        </svg>
      </h2>
      <a className="DSLEVIS-footer__mail" href={`mailto:${contactLinks.email}`}>
        {contactLinks.email} <ArrowUpRight aria-hidden="true" />
      </a>
      <div className="DSLEVIS-footer__row">
        <a href={`tel:${contactLinks.phone.replace(/[^+0-9]/g, "")}`}>{contactLinks.phone}</a>
        {Object.entries(socialLinks).map(([name, url]) => <a href={url} key={name}>{name}</a>)}
        <a href="#top">{copy.back} <ArrowUp aria-hidden="true" size={16} /></a>
      </div>
    </footer>
  );
}
