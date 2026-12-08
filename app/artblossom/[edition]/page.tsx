import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "../../components/artblossom/Gallery";
import { PhotoDome } from "../../components/artblossom/PhotoDome";
import { ArrowLink, CroppedWordmark, ExternalLink, Folio, Spark } from "../../components/editorial";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import {
  artblossomSeries,
  editionHref,
  editionNumber,
  editions,
  editionsNewestFirst,
  getEdition,
  photoSrc,
  type ArtBlossomPhoto,
} from "../../content/artblossom";

type Params = { params: Promise<{ edition: string }> };

export function generateStaticParams() {
  return editions.map((edition) => ({ edition: edition.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const edition = getEdition((await params).edition);
  if (!edition) return { title: "Edition not found" };
  const cover = edition.photos.find((photo) => photo.name === edition.cover);
  const title = `ArtBlossom ${edition.year}, ${edition.name}`;
  return {
    title,
    description: `${edition.summary} ${edition.date}, ${edition.venue}.`,
    openGraph: {
      title: `${title} | Mind Over Numb`,
      description: edition.summary,
      images: cover ? [{ url: photoSrc(edition, cover.name), width: cover.width, height: cover.height, alt: cover.alt }] : undefined,
    },
  };
}

export default async function EditionPage({ params }: Params) {
  const edition = getEdition((await params).edition);
  if (!edition) notFound();

  const ordered = editionsNewestFirst();
  const position = ordered.findIndex((item) => item.slug === edition.slug);
  const newer = ordered[position - 1];
  const older = ordered[position + 1];
  const toGalleryPhoto = (photo: ArtBlossomPhoto) => ({
    src: photoSrc(edition, photo.name, 1600),
    thumb: photoSrc(edition, photo.name, 800),
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    caption: photo.caption,
  });
  const photos = edition.photos.map(toGalleryPhoto);
  const domePhotos = [...photos, ...(edition.moreFromTheDay ?? []).map(toGalleryPhoto)];

  return (
    <>
      <SiteHeader />
      <main id="main" className="exhibition">
        <section className="exhibition-opening" aria-labelledby="exhibition-title">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/artblossom">ArtBlossom</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{edition.year} · {edition.name}</span>
            </nav>
            <Folio label={`ArtBlossom / Edition ${editionNumber(edition)}`} meta={String(edition.year)} />
            <div className="grid exhibition-head">
              <h1 id="exhibition-title">
                ArtBlossom <em>{edition.year}</em>
                <span className="exhibition-edition">{edition.name}</span>
              </h1>
              <div className="exhibition-intro">
                {edition.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <dl className="exhibition-data">
              <div><dt>Exhibition</dt><dd>{edition.format}</dd></div>
              <div><dt>Date</dt><dd><time dateTime={edition.dateTime}>{edition.date}</time></dd></div>
              <div><dt>Hours</dt><dd>{edition.hours}</dd></div>
              <div><dt>Venue</dt><dd>{edition.venue}{edition.room ? `, ${edition.room}` : ""}</dd></div>
            </dl>
          </div>
        </section>

        {photos.length ? (
          <section className="exhibition-gallery" aria-labelledby="gallery-title">
            <div className="wrap gallery-head">
              <h2 id="gallery-title">From the <em>floor</em>.</h2>
              <p>A selection of {photos.length} photographs from the day.{edition.album ? ` The full album has ${edition.album.count}.` : ""}</p>
            </div>
            <PhotoDome photos={domePhotos} label={`${domePhotos.length} photographs from ArtBlossom ${edition.year}`} />
            <Gallery photos={photos} label={`Photographs from ArtBlossom ${edition.year}`} />
            {edition.album ? (
              <div className="wrap album-link">
                <p className="label label-accent">The full album</p>
                <p className="album-count"><strong>{edition.album.count}</strong> photographs</p>
                <ExternalLink href={edition.album.href} className="button">{`See all ${edition.album.count} photos`}</ExternalLink>
                <p className="album-note">Opens the {edition.album.label} folder on Google Drive.</p>
              </div>
            ) : null}
          </section>
        ) : (
          <section className="wrap edition-placeholder" aria-label="Photographs">
            <div className="plate plate-burgundy" aria-hidden="true">
              <span>ArtBlossom {edition.year}</span>
              <Spark />
              <b>{editionNumber(edition)}</b>
            </div>
            <p>Photographs from this edition will appear here after the event.</p>
          </section>
        )}

        {edition.reach?.length ? (
          <section className="wrap edition-reach" aria-labelledby="reach-title">
            <h2 id="reach-title" className="label">Around the edition</h2>
            <dl>
              {edition.reach.map((item) => (
                <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
              ))}
            </dl>
            {edition.reachNote ? <p className="edition-reach-note">{edition.reachNote}</p> : null}
          </section>
        ) : null}

        <nav className="wrap edition-pager" aria-label="Other editions">
          {older ? <ArrowLink href={editionHref(older)}>Previous: {older.year} · {older.name}</ArrowLink> : <span />}
          <ArrowLink href="/artblossom">All editions</ArrowLink>
          {newer ? <ArrowLink href={editionHref(newer)}>Next: {newer.year} · {newer.name}</ArrowLink> : <span />}
        </nav>

        <section className="initiative band-sand" aria-labelledby="initiative-title">
          <div className="wrap grid initiative-grid">
            <p className="label initiative-label">A Mind Over Numb initiative</p>
            <h2 id="initiative-title">A creative project with its own identity within MON.</h2>
            <div className="initiative-copy">
              <p>ArtBlossom centres on art, exhibitions and creative expression. It keeps its own identity while contributing to MON’s wider programme of events and community experiences.</p>
              <ExternalLink href={artblossomSeries.instagram.href}>Follow {artblossomSeries.instagram.label}</ExternalLink>
              <ArrowLink href="/events">See what’s on</ArrowLink>
              <ArrowLink href="/journal">Read the journal</ArrowLink>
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
