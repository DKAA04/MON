import type { Metadata } from "next";
import { ArrowLink, Folio, PageOpener, Spark } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";

export const metadata: Metadata = {
  title: "Shop",
  description: "Mind Over Numb merchandise and first-drop updates.",
};

const concepts = [
  { number: "01", name: "The comeback tee", note: "A wearable reminder that disappearing does not mean the story is over.", plate: "plate-fuchsia plate-portrait" },
  { number: "02", name: "Show-up journal", note: "An undated space for check-ins, unfinished thoughts and small next steps.", plate: "plate-sand plate-square" },
  { number: "03", name: "Come as you are tote", note: "For workshops, books, art supplies and everyday life.", plate: "plate-ink plate-portrait" },
];

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageOpener
          label="MON shop / first drop"
          meta="In development"
          title="Wear the message. Help build the space."
          intro="The shop is being developed as a future earned-income stream for MON activities. Products, pricing and fulfilment are not yet open."
        />

        <section className="wrap lookbook" aria-label="First drop concepts">
          <Folio label="First drop | In development" meta="No payment is being collected yet." />
          <div className="grid lookbook-grid">
            {concepts.map((item) => (
              <article className="look" key={item.name} data-reveal>
                <div className={`plate ${item.plate}`} aria-hidden="true">
                  <span>Concept {item.number}</span>
                  <strong>MON<br />{item.number}</strong>
                  <Spark />
                </div>
                <p className="label">Concept {item.number}</p>
                <h2>{item.name}</h2>
                <p>{item.note}</p>
                <ArrowLink href="/contact?reason=merch">Join the first-drop list</ArrowLink>
              </article>
            ))}
          </div>
        </section>

        <section className="callout band-sand" aria-labelledby="shop-how-title">
          <div className="wrap">
            <Folio label="How the shop will work" />
            <h2 id="shop-how-title">Transparent products, responsible production and a clear purpose.</h2>
            <div className="grid callout-grid">
              <p className="callout-lead">Before launch, every listing will include final photos, sizing, materials, fulfilment times, returns information and a clear explanation of how purchases support MON. A secure checkout will be added only when those foundations are ready.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
