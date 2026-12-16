import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { OfficeStory } from "./OfficeStory";
import { SITE_NAME } from "../lib/site";

const officeTitle = "Office | SHAFE Design Studio";
const officeDescription =
  "Visit SHAFE Design Studio’s Oakville office. Our team provides building design, interior design, and permit drawings across the Golden Horseshoe.";

export const metadata: Metadata = {
  title: { absolute: officeTitle },
  description: officeDescription,
  alternates: { canonical: "/office" },
  openGraph: {
    type: "website",
    url: "/office",
    siteName: SITE_NAME,
    title: officeTitle,
    description: officeDescription,
    locale: "en_CA",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: officeTitle,
    description: officeDescription,
    images: ["/opengraph-image"],
  },
};

const IMG_RE = /\.(jpe?g|png|webp|avif)$/i;

function officeImages() {
  const dir = path.join(process.cwd(), "public", "images", "office");
  return fs
    .readdirSync(dir)
    .filter((f) => IMG_RE.test(f))
    .sort()
    .map((f) => `/images/office/${encodeURIComponent(f)}`);
}

export default function OfficePage() {
  return (
    <div className="grain min-h-screen bg-cream">
      <OfficeStory images={officeImages()} />
    </div>
  );
}
