import Link from "next/link";
import { site } from "../content/site";
import { Logo, Spark } from "./editorial";

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark">
      <div className="wrap grid footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Mind Over Numb home">
            <Logo variant="stacked" tone="raw" />
          </Link>
          <p>{site.tagline} Create, connect, move and grow.</p>
        </div>
        <nav className="footer-column" aria-label="Explore">
          <h2>Explore</h2>
          <Link href="/about">Who we are</Link>
          <Link href="/about#founder">A note from the founder</Link>
          <Link href="/programs">What we do</Link>
          <Link href="/events">What’s on</Link>
          <Link href="/journal">Journal</Link>
        </nav>
        <nav className="footer-column" aria-label="Take part">
          <h2>Take part</h2>
          <Link href="/contact?reason=join">Join the community</Link>
          <Link href="/contact?reason=volunteer">Volunteer</Link>
          <a href={site.teamForm.href} target="_blank" rel="noopener noreferrer">Join the team<span className="sr-only"> (opens in a new tab)</span></a>
          <Link href="/contact?reason=partnership">Partner with MON</Link>
          <Link href="/shop">Shop</Link>
        </nav>
        <nav className="footer-column" aria-label="Connect">
          <h2>Connect</h2>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">Instagram {site.instagram.label}<span className="sr-only"> (opens in a new tab)</span></a>
          <a href={site.artblossomInstagram.href} target="_blank" rel="noopener noreferrer">ArtBlossom Instagram<span className="sr-only"> (opens in a new tab)</span></a>
          <Link href="/about#boundaries">What MON is not</Link>
        </nav>
      </div>
      <div className="wrap">
        <div className="footer-signoff">
          <p>Get your <em>spark</em> back.</p>
          <Spark className="footer-spark" />
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© {new Date().getFullYear()} Mind Over Numb</span>
        <span>{site.places}</span>
        <span>A community initiative, not a clinical or emergency service.</span>
      </div>
    </footer>
  );
}
