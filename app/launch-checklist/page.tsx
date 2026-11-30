import type { Metadata } from "next";
import { PageOpener } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { LaunchChecklist } from "./LaunchChecklist";

export const metadata: Metadata = {
  title: "Launch checklist",
  description: "The working launch checklist for Mind Over Numb.",
  robots: { index: false, follow: false },
};

export default function LaunchChecklistPage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageOpener
          label="Founder workspace"
          title="From good idea to safe first launch."
          intro="A practical checklist for taking Mind Over Numb from this first website to a small, credible pilot."
        />
        <LaunchChecklist />
      </main>
      <SiteFooter />
    </>
  );
}
