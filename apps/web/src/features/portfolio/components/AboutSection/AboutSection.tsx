import { aboutSectionCopy, galleryItems, glossary } from "./AboutSection.content";
import type { AboutSectionProps } from "./AboutSection.types";
import { withBasePath } from "../../asset-path";
import { localize } from "../../localize";
import "./AboutSection.css";

export function AboutSection({ locale }: AboutSectionProps) {
  const copy = aboutSectionCopy[locale];
  return (
    <section id="about" className="DSLEVIS-section DSLEVIS-about">
      <h2 className="DSLEVIS-section__title">{copy.title}</h2>
      <div className="DSLEVIS-about__bio">
        <div>
          <p>{copy.work}</p>
          <p>{copy.music}</p>
        </div>
        <div className="DSLEVIS-about__photos">
          <img src={withBasePath("/img/levi-alves.png")} alt="Levi Alves" loading="lazy" />
          <img src={withBasePath(galleryItems[0].src)} alt={galleryItems[0].alt[locale]} loading="lazy" />
        </div>
      </div>
      <details>
        <summary>{copy.gallery}</summary>
        <div className="DSLEVIS-about__mosaic">
          {galleryItems.slice(1).map(item => (
            <img key={item.src} src={withBasePath(item.src)} alt={item.alt[locale]} loading="lazy" />
          ))}
        </div>
      </details>
      <details>
        <summary>{copy.glossary}</summary>
        <dl>
          {glossary.map(item => (
            <div key={localize(item.term, "en")}>
              <dt>{localize(item.term, locale)}</dt>
              <dd>{item.description[locale]}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
