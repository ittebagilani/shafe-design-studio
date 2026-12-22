import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "../../lib/portfolio";
import { services } from "../../lib/services";
import { SITE_NAME, SITE_URL, BUSINESS, breadcrumbJsonLd } from "../../lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService({ params }: Props) {
  const { slug } = await params;
  return services.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug, title, description } = await getService(props);
  const url = `/services/${slug}`;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: "website", url, title, description, siteName: SITE_NAME, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export default async function ServicePage(props: Props) {
  const service = await getService(props);
  const path = `/services/${service.slug}`;
  const projects = service.projects.map(getProject).filter((p) => p !== undefined);
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      description: service.description,
      url: SITE_URL + path,
      provider: { "@id": SITE_URL + "/#studio" },
      areaServed: BUSINESS.municipalities,
    },
    breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: service.name, path }]),
  ];
  return (
    <main className="grain min-h-screen bg-cream px-6 pb-28 pt-32 text-ink md:px-12 md:pt-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-5xl">
        <Link href="/#services" className="text-sm text-umber underline underline-offset-4">All services</Link>
        <h1 className="mt-8 max-w-[23ch] text-4xl leading-tight md:text-6xl">{service.title}</h1>
        <p className="mt-6 max-w-[60ch] text-xl leading-relaxed text-umber">{service.description}</p>
        <div className="mt-12 grid gap-10 border-t border-umber/25 pt-10 md:grid-cols-2">
          <section>
            <h2 className="text-3xl">{service.question}</h2>
            <p className="mt-4 leading-relaxed">{service.answer}</p>
          </section>
          <section>
            <h2 className="text-3xl">What to bring to your first call</h2>
            <p className="mt-4 leading-relaxed">{service.preparation}</p>
            <Link className="mt-6 inline-block rounded-lg bg-ink px-5 py-3 text-cream" href="/book">Book a 15-minute introduction</Link>
          </section>
        </div>
        {projects.length > 0 && (
          <section className="mt-14 border-t border-umber/25 pt-8">
            <h2 className="text-3xl">Related projects</h2>
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="block py-3 text-umber underline underline-offset-4">{p.title}</Link>
            ))}
          </section>
        )}
      </article>
    </main>
  );
}
