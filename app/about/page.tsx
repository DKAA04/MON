import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ExternalLink, Portrait, Spark } from "../components/editorial";
import { TableOfContents } from "../components/longform/TableOfContents";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { founder, founderNoteIsComplete } from "../content/founder";
import { site } from "../content/site";
import { pillars } from "../content/pillars";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "The story, founder’s note, beliefs, accountability and boundaries behind Mind Over Numb.",
  openGraph: {
    title: "Who We Are | Mind Over Numb",
    description: "“I wanted to build what I once needed.” The story, beliefs and boundaries behind Mind Over Numb.",
  },
};

const beliefs = [
  { title: "Come as you are.", copy: "You do not need a diagnosis, a perfect introduction or a finished version of yourself." },
  { title: "Creativity is a way back in.", copy: "Painting, music, cooking, movement and making can reconnect us when words feel limited." },
  { title: "Everyone has something to contribute.", copy: "Purpose can begin with one small responsibility, skill or act of care." },
  { title: "You can always return.", copy: "Discomfort and withdrawal happen. Missing a session does not close the door." },
];

const notList = ["Diagnosis", "Emergency care", "Therapy", "Medical treatment", "Rehabilitation"];

const sections = [
  { id: "story", label: "The starting point" },
  { id: "founder", label: "A note from the founder" },
  { id: "beliefs", label: "What we believe" },
  { id: "pillars", label: "The four pillars" },
  { id: "accountability", label: "Accountability" },
  { id: "boundaries", label: "What MON is not" },
];

export default function AboutPage() {
  const complete = founderNoteIsComplete();

  return (
    <>
      <SiteHeader />
      <main id="main" className="longform-page">
        {/* Opening spread, after the founder's-note reference */}
        <section className="founder-opener longform" aria-labelledby="page-title">
          <div className="wrap">
            <p className="kicker label-accent">Who we are · Creativity. Community. Belonging.</p>
            <div className="founder-display">
              <h1 id="page-title" className="founder-headline">
                <span>{founder.headline.first}</span> <em>{founder.headline.second}</em>
              </h1>
              <Spark className="founder-spark spark-green" />
            </div>
            <div className="founder-split">
              <nav className="founder-index" aria-label="Jump to">
                <p className="label">On this page</p>
                <a href="#story">Our story</a>
                <a href="#beliefs">Our beliefs</a>
                <a href="#pillars">Our community</a>
              </nav>
              <div className="founder-copy">
                <p className="label">{founder.eyebrow}</p>
                <p className="founder-standfirst">Discover the story, purpose and people behind Mind Over Numb.</p>
                <p className="founder-excerpt">Mind Over Numb is a youth-led creative wellbeing community being built for young people navigating grief, loss, burnout, emotional numbness, loneliness, identity struggles or difficult life transitions.</p>
                <a className="arrow-link" href="#story"><span>Read our story</span><span aria-hidden="true">↓</span></a>
              </div>
            </div>
          </div>
        </section>

        <figure className="bleed bleed-stroke">
          <Portrait crop="stroke" sizes="100vw" alt="Close view of illustrated portrait prints laid out on a white table" />
        </figure>

        <div className="wrap longform-layout">
          <aside className="longform-aside">
            <TableOfContents sections={sections} />
          </aside>

          <div className="longform-body longform">
            <section className="lf-section" id="story" aria-labelledby="story-title">
              <p className="label label-accent">01 · The starting point</p>
              <h2 id="story-title">Connection before crisis.</h2>
              <p className="lf-lead">MON began with a simple frustration: people are often told to seek help only once everything has become unbearable. We want to create something earlier. A community where honest conversation, creativity, movement and shared responsibility are part of ordinary life.</p>
              <p>Grief can follow a death, an anticipated loss, the end of a relationship, a change in health, home or identity, or losing connection with someone who is still alive. MON makes room for these experiences without asking anyone to explain, prove or compare their loss.</p>
              <p>It is not about forcing positivity or turning pain into content. It is about making room for difficult days while still giving people reasons to create, contribute and come back.</p>
            </section>

            <section className="lf-section lf-founder" id="founder" aria-labelledby="founder-note-title">
              <p className="label label-accent">02 · {founder.eyebrow}</p>
              <h2 id="founder-note-title" className="sr-only">{founder.eyebrow}</h2>
              <figure className="lf-quote">
                <blockquote>
                  <p>{founder.headline.first} <em>{founder.headline.second}</em></p>
                </blockquote>
                <figcaption>
                  {founder.name ? <strong>{founder.name}</strong> : null}
                  <span>{founder.role}</span>
                </figcaption>
              </figure>
              {founder.portrait ? (
                <img className="lf-portrait" src={founder.portrait.src} alt={founder.portrait.alt} width={founder.portrait.width} height={founder.portrait.height} loading="lazy" decoding="async" />
              ) : null}
              {complete ? (
                <div className="lf-note">
                  {founder.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {founder.pullQuote ? <p className="lf-pull">{founder.pullQuote}</p> : null}
                </div>
              ) : null}
            </section>

            <section className="lf-section" id="beliefs" aria-labelledby="beliefs-title">
              <p className="label label-accent">03 · What we believe</p>
              <h2 id="beliefs-title">Belonging can change what feels <em>possible</em>.</h2>
              <ol className="lf-beliefs">
                {beliefs.map((belief, index) => (
                  <li key={belief.title} data-reveal>
                    <span aria-hidden="true">0{index + 1}</span>
                    <h3>{belief.title}</h3>
                    <p>{belief.copy}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="lf-section" id="pillars" aria-labelledby="pillars-title">
              <p className="label label-accent">04 · The four pillars</p>
              <h2 id="pillars-title">Four ways to find your spark.</h2>
              <p>MON is designed as a growing program, not one fixed format. Each activity connects to belonging, expression or agency.</p>
              <ul className="lf-pillars">
                {pillars.map((pillar) => (
                  <li key={pillar.id} data-pillar={pillar.id}>
                    <Link href={`/programs#${pillar.id}`}>
                      <span className="lf-pillar-name">{pillar.title}.</span>
                      <span className="lf-pillar-copy">{pillar.description}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="lf-section" id="accountability" aria-labelledby="accountability-title">
              <p className="label label-accent">05 · Our approach</p>
              <blockquote className="lf-pull" data-reveal>
                <p>“MON is non-judgmental, but it is not passive.”</p>
              </blockquote>
              <h2 id="accountability-title">Support without removing agency.</h2>
              <p>We want people to feel supported while still being encouraged to show up for themselves, respect shared boundaries and take achievable steps. Accountability here means care, consistency and another chance, not shame.</p>
            </section>

            <section className="lf-section lf-boundaries" id="boundaries" aria-labelledby="boundaries-title">
              <p className="label label-accent">06 · What MON is not</p>
              <h2 id="boundaries-title">Community support is not clinical treatment.</h2>
              <p>Mind Over Numb does not diagnose, provide emergency care or replace therapy, medical treatment or rehabilitation. Activities involving wellbeing guidance will require appropriate experience, safeguarding and supervision. When someone needs specialist help, the responsible action is referral. A community event cannot do everything.</p>
              <ul className="lf-not" aria-label="MON is not a replacement for">
                {notList.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p className="lf-small">If you or someone else is in immediate danger, contact your local emergency service or a trusted person now.</p>
            </section>

            <section className="lf-section lf-end" aria-labelledby="next-title">
              <h2 id="next-title">Come as you are. <em>Start small.</em></h2>
              <div className="actions">
                <Link className="button" href="/events">Find your next experience</Link>
                <ArrowLink href="/programs">See what we do</ArrowLink>
                <ArrowLink href="/contact?reason=partnership">Partner with MON</ArrowLink>
                <ExternalLink href={site.teamForm.href}>Join the team</ExternalLink>
              </div>
            </section>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
