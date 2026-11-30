import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, CroppedWordmark, ExternalLink, Folio, Spark } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  artblossomSeries,
  editionHref,
  editionNumber,
  editions,
  editionsByYear,
  editionsNewestFirst,
  photoSrc,
} from "../content/artblossom";

const latest = editionsNewestFirst()[0];
const latestCover = latest?.photos.find((photo) => photo.name === latest.cover);

export const metadata: Metadata = {
  title: "ArtBlossom",
  description: "ArtBlossom, a recurring student art exhibition and live auction by Mind Over Numb. Every edition, by year, with photographs.",
  openGraph: {
    title: "ArtBlossom | Mind Over Numb",
    description: artblossomSeries.tagline,
    images: latest && latestCover
      ? [{ url: photoSrc(latest, latestCover.name), width: latestCover.width, height: latestCover.height, alt: latestCover.alt }]
      : undefined,
  },
};

export default function ArtBlossomSeriesPage() {
  const years = editionsByYear();
  const preview = latest ? latest.photos.filter((photo) => photo.name !== latest.cover).slice(0, 4) : [];

  return (
    <>
      <SiteHeader />
      <main id="main" className="exhibition artblossom-series">
        <section className="exhibition-opening" aria-labelledby="series-title">
          <div className="wrap">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/journal">Journal</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">ArtBlossom</span>
            </nav>
            <Folio label="A Mind Over Numb initiative" meta={`${editions.length} ${editions.length === 1 ? "edition" : "editions"} so far`} />
            <div className="grid exhibition-head">
              <h1 id="series-title">Art<em>Blossom</em></h1>
              <div className="exhibition-intro">
                <p className="series-tagline">{artblossomSeries.tagline}</p>
                <p>{artblossomSeries.intro}</p>
              </div>
            </div>
          </div>
        </section>

        {latest && latestCover ? (
          <section className="wrap series-cover" aria-labelledby="latest-title">
            <Link className="series-cover-image" href={editionHref(latest)} tabIndex={-1} aria-hidden="true">
              <img
                src={photoSrc(latest, latestCover.name, 1600)}
                srcSet={`${photoSrc(latest, latestCover.name, 800)} 800w, ${photoSrc(latest, latestCover.name, 1600)} 1600w`}
                sizes="(min-width: 1024px) 66vw, 100vw"
                alt=""
                width={latestCover.width}
                height={latestCover.height}
                fetchPriority="high"
                decoding="async"
              />
            </Link>
            <div className="series-cover-body">
              <p className="label label-accent">Latest edition · {editionNumber(latest)}</p>
              <h2 id="latest-title"><Link href={editionHref(latest)}>{latest.year}, <em>{latest.name.toLowerCase()}</em></Link></h2>
              <p className="series-cover-meta"><time dateTime={latest.dateTime}>{latest.date}</time> · {latest.venue}</p>
              <p>{latest.summary}</p>
              <ArrowLink href={editionHref(latest)}>See the edition{latest.photos.length ? " and photographs" : ""}</ArrowLink>
            </div>
            {preview.length ? (
              <ul className="series-strip" aria-label={`More from ArtBlossom ${latest.year}`}>
                {preview.map((photo) => (
                  <li key={photo.name}>
                    <Link href={`${editionHref(latest)}#gallery-title`}>
                      <img src={photoSrc(latest, photo.name, 800)} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ) : null}

        <section className="wrap editions" aria-labelledby="editions-title">
          <Folio label="Every edition" meta="By year" />
          <h2 id="editions-title" className="sr-only">Every edition, by year</h2>

          <div className="edition-year edition-next">
            <p className="edition-year-label">Next</p>
            <div className="edition-next-body">
              <h3>{artblossomSeries.next.title}</h3>
              <p>{artblossomSeries.next.copy}</p>
              <ExternalLink href={artblossomSeries.instagram.href}>Follow {artblossomSeries.instagram.label}</ExternalLink>
            </div>
          </div>

          {years.map(({ year, editions: list }) => (
            <div className="edition-year" key={year}>
              <h3 className="edition-year-label">{year}</h3>
              <ol className="edition-list">
                {list.map((edition) => {
                  const cover = edition.photos.find((photo) => photo.name === edition.cover);
                  return (
                    <li className="edition-row" key={edition.slug}>
                      <span className="edition-number" aria-hidden="true">{editionNumber(edition)}</span>
                      <div className="edition-row-body">
                        <h4><Link href={editionHref(edition)}>{edition.name}</Link></h4>
                        <p className="edition-row-meta">
                          <time dateTime={edition.dateTime}>{edition.date}</time> · {edition.venue}
                        </p>
                        <p className="edition-row-format">{edition.format}</p>
                        <p className="edition-row-photos">
                          {edition.photos.length
                            ? `${edition.photos.length} selected photographs${edition.album ? ` · ${edition.album.count} in the full album` : ""}`
                            : "Photographs coming soon"}
                        </p>
                      </div>
                      {cover ? (
                        <img
                          className="edition-row-image"
                          src={photoSrc(edition, cover.name, 800)}
                          alt=""
                          width={cover.width}
                          height={cover.height}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div className="edition-row-image plate plate-burgundy" aria-hidden="true"><Spark /></div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </section>

        <section className="initiative band-sand" aria-labelledby="initiative-title">
          <div className="wrap grid initiative-grid">
            <p className="label initiative-label">Take part</p>
            <h2 id="initiative-title">Show your work at a future edition.</h2>
            <div className="initiative-copy">
              <p>ArtBlossom keeps its own identity while contributing to MON’s wider programme. Student artists, volunteers and partners are welcome to get in touch about upcoming editions.</p>
              <ExternalLink href={artblossomSeries.instagram.href}>Follow {artblossomSeries.instagram.label}</ExternalLink>
              <ArrowLink href="/events">See what’s on</ArrowLink>
              <Link className="button button-primary" href="/contact?reason=programs#message-form">Get in touch</Link>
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
