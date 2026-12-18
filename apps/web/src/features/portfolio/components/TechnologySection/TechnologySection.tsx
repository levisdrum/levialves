import { Blocks, Code2, MonitorSmartphone, ScanSearch, Sparkles, Workflow } from "lucide-react";
import { technologyGroups, technologySectionCopy } from "./TechnologySection.content";
import type { TechnologyGroupId, TechnologySectionProps } from "./TechnologySection.types";
import "./TechnologySection.css";

const groupIcons: Record<TechnologyGroupId, typeof Blocks> = {
  frontend: Code2,
  ai: Sparkles,
  designSystems: Blocks,
  crossPlatform: MonitorSmartphone,
  testing: ScanSearch,
  tooling: Workflow
};

export function TechnologySection({ locale, style }: TechnologySectionProps) {
  return (
    <section id="technology" className="DSLEVIS-section DSLEVIS-section--technology" style={style}>
      <h2 className="DSLEVIS-section__title">{technologySectionCopy[locale].title}</h2>
      <div className="DSLEVIS-technology__grid">
        {technologyGroups.map((group) => {
          const Icon = groupIcons[group.id];

          return (
            <div className="DSLEVIS-technology__group" key={group.id}>
              <h3 className="DSLEVIS-technology__heading">
                <Icon aria-hidden="true" size={19} />
                {group.title[locale]}
              </h3>
              <p className="DSLEVIS-technology__tools">{group.items.join(", ")}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
