import type { Metadata } from "next";
import { Hero } from "./components/Hero";
import { FeaturedWorks } from "./components/FeaturedWorks";
import { WorkSpans } from "./components/WorkSpans";
import { Services } from "./components/Services";
import { Consultation } from "./components/Consultation";
import { Municipalities } from "./components/Municipalities";
import { Faq } from "./components/Faq";
import { ContactCta } from "./components/ContactCta";
import { getFeatured, getProjects } from "./lib/portfolio";
import { SITE_NAME, SITE_URL } from "./lib/site";

const homeTitle = "SHAFE Design Studio | Oakville Building Designer & Permit Drawings";
const homeDescription =
  "SHAFE Design Studio is an Oakville building designer offering interior design and permit drawings for custom homes, additions, and legal basement suites.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: homeTitle,
    description: homeDescription,
    locale: "en_CA",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: ["/opengraph-image"],
  },
};

export default function Home() {
  const projects = getProjects();
  const featured = getFeatured();
  return (
    <div className="grain relative overflow-x-clip bg-cream">
      <main>
        <Hero slides={featured} />
        <FeaturedWorks projects={projects} />
        <WorkSpans images={featured.map((p) => p.cover)} />
        <Services />
        <ContactCta invert />
        <Consultation />
        <Municipalities />
        <Faq />
        <ContactCta />
      </main>
    </div>
  );
}
