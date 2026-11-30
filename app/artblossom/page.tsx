import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, CroppedWordmark, ExternalLink, Folio, Spark } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { artblossom, artblossomPhotos } from "../content/artblossom";

export const metadata: Metadata = {
  title: "ArtBlossom × MON",
  description: "Archive of ArtBlossom × MON, a student art exhibition and live auction held on 18 May 2026 at KU Leuven Brussels Campus.",
};

export default function ArtBlossomPage() {
  const hasPhotos = artblossomPhotos.length > 0;

  return (
    <>
      <SiteHeader />
      <main id="main" className="exhibition">
        <section className="exhibition-opening" aria-labelledby="exhibition-title">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/journal">Journal</Link><span aria-hidden="true">/</span><span aria-current="page">ArtBlossom × MON</span></nav>
            <Folio label="The MON Journal / Issue 001" meta="Event recap" />
            <div className="grid exhibition-head">
              <h1 id="exhibition-title">ArtBlossom <em>×</em> MON</h1>
              <p className="exhibition-intro">Our student art exhibition and live auction brought creative expression and community together. A first chapter in showing what can happen when people make something together.</p>
            </div>
            <dl className="exhibition-data">
              <div><dt>Exhibition</dt><dd>{artblossom.format}</dd></div>
              <div><dt>Date</dt><dd><time dateTime={artblossom.dateTime}>{artblossom.date}</time></dd></div>
              <div><dt>Hours</dt><dd>{artblossom.hours}</dd></div>
              <div><dt>Venue</dt><dd>{artblossom.venue}, {artblossom.room}</dd></div>
            </dl>
          </div>
        </section>

        {hasPhotos ? (
          <section className="wrap grid hang" aria-label="Exhibition photographs">
            {artblossomPhotos.map((photo, index) => (
              <figure className="hang-work" key={photo.src} data-reveal>
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{photo.caption}</figcaption>
              </figure>
            ))}
          </section>
        ) : (
          <section className="wrap grid wall" aria-label="The day at a glance">
            <figure className="wall-date" data-reveal>
              <div className="plate plate-burgundy" aria-hidden="true">
                <span>{artblossom.title}</span>
                <b>18.05</b>
                <span>2026</span>
              </div>
              <figcaption><span>01</span>{artblossom.date}</figcaption>
            </figure>
            <figure className="wall-art" data-reveal>
              <div className="plate plate-fuchsia plate-square" aria-hidden="true">
                <span>Our first creative gathering</span>
                <strong>Art,<br />music &amp;<br />community.</strong>
              </div>
              <figcaption><span>02</span>Our first creative gathering featured art, music and community.</figcaption>
            </figure>
            <figure className="wall-spark" data-reveal>
              <div className="plate plate-ink" aria-hidden="true">
                <Spark />
              </div>
              <figcaption><span>03</span>A Mind Over Numb initiative</figcaption>
            </figure>
            <figure className="wall-hours" data-reveal>
              <div className="wall-hours-type" aria-hidden="true">15:00<br />—20:00</div>
              <figcaption><span>04</span>{artblossom.venue}, {artblossom.room}</figcaption>
            </figure>
            <figure className="wall-auction" data-reveal>
              <div className="plate plate-sand plate-landscape" aria-hidden="true">
                <span>Student art exhibition</span>
                <strong>Live<br />auction</strong>
              </div>
              <figcaption><span>05</span>{artblossom.format}</figcaption>
            </figure>
            <p className="wall-note">Real event photographs will appear here once selected and approved for publication.</p>
          </section>
        )}

        <section className="initiative band-sand" aria-labelledby="initiative-title">
          <div className="wrap grid initiative-grid">
            <p className="label initiative-label">A Mind Over Numb initiative</p>
            <h2 id="initiative-title">A creative project with its own identity within MON.</h2>
            <div className="initiative-copy">
              <p>ArtBlossom centres on art, exhibitions and creative expression. It keeps its own identity while contributing to MON’s wider programme of events and community experiences.</p>
              <ExternalLink href={artblossom.instagram}>Follow @artblossom.collective</ExternalLink>
              <ArrowLink href="/events">See what’s on</ArrowLink>
              <ArrowLink href="/journal">Back to the journal</ArrowLink>
              <Link className="button button-primary" href="/contact?reason=partnership">Start a conversation</Link>
            </div>
          </div>
        </section>

        <div className="exhibition-masthead band-burgundy">
          <CroppedWordmark word="ARTBLOSSOM" />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
