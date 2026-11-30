import { site } from "../../content/site";

/**
 * Recruitment callout: links to the Team Interests & Involvement Form.
 * This is for joining the team behind MON. Sessions, volunteering a skill
 * and partnerships go through the contact form instead.
 */
export function TeamCallout({ id = "join-the-team", className = "" }: { id?: string; className?: string }) {
  const titleId = `${id}-title`;
  return (
    <section className={`team-callout ${className}`.trim()} id={id} aria-labelledby={titleId}>
      <div className="team-callout-head">
        <p className="label label-accent">We’re recruiting</p>
        <h2 id={titleId}>Help build <em>MON</em>.</h2>
      </div>
      <p className="team-callout-copy">
        Want to be part of the team behind the gatherings? Tell us what you’re
        interested in and how you’d like to be involved.
      </p>
      <div className="team-callout-action">
        <a className="button" href={site.teamForm.href} target="_blank" rel="noopener noreferrer">
          <span>Join the team</span>
          <span aria-hidden="true">↗</span>
          <span className="sr-only"> ({site.teamForm.label}, opens in a new tab)</span>
        </a>
        <p className="team-callout-note">Opens the {site.teamForm.label}.</p>
      </div>
    </section>
  );
}
