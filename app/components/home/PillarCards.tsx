import Link from "next/link";
import type { Pillar } from "../../content/pillars";

/**
 * The four pillars as full-screen photo cards that stack as you scroll: each
 * card sticks below the header and the next one slides up over it. Pure CSS
 * (position: sticky); without it, they are simply four cards in a column.
 */
export function PillarCards({ pillars, upcoming }: { pillars: Pillar[]; upcoming: (id: Pillar["id"]) => number }) {
  return (
    <ol className="pillar-cards">
      {pillars.map((pillar, i) => {
        const next = upcoming(pillar.id);
        const tags = pillar.examples.split("·").map((tag) => tag.trim()).slice(0, 4);
        return (
          <li className="pillar-card" data-pillar={pillar.id} key={pillar.id} style={{ "--i": i } as React.CSSProperties}>
            <Link className="pillar-card-link" href={`/programs#${pillar.id}`}>
              <img className="pillar-card-photo" src={pillar.photo.src} alt={pillar.photo.alt} loading="lazy" decoding="async" />
              <div className="pillar-card-body">
                <p className="pillar-card-number">{pillar.number} / {String(pillars.length).padStart(2, "0")}</p>
                <h3 className="pillar-card-title">{pillar.title}<span aria-hidden="true">.</span></h3>
                <p className="pillar-card-copy">{pillar.description}</p>
                <ul className="pill-tags" aria-label={`${pillar.title}: examples`}>
                  {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  {next ? <li className="pill-tag-strong">{next} upcoming {next === 1 ? "event" : "events"}</li> : null}
                </ul>
                <span className="pillar-card-cta">Explore {pillar.title.toLowerCase()} <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
