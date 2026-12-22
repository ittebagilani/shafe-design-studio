import { services } from "../../lib/services";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProject, getProjects } from "../../lib/portfolio";
import { Reveal } from "../../components/Reveal";
import { BUSINESS, SITE_NAME, breadcrumbJsonLd } from "../../lib/site";

const oakvilleHomeSlug = "custom-house-oakville-2025";
const oakvilleHomeDescription =
  "Explore exterior renderings for a 2025 Oakville custom home, with views of the rear exterior and covered front entrance.";
const oakvilleHomeInquiry = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
  "Oakville custom home inquiry",
)}&body=${encodeURIComponent("Property address:\nWhat are you planning?\n")}`;

const miltonHomeSlug = "two-storey-custom-home-milton-2026";
const miltonHomeAlt = "Front exterior rendering of a two-storey custom home in Milton with gabled roofs and a timber-framed entry";
const miltonHomeDescription =
  "See the proposed exterior of a two-storey custom home in Milton, Ontario. SHAFE Inc. prepared the drawings, and the building permit was issued in 2026.";
const miltonElevationViews: Record<string, { label: string; alt: string }> = {
  "01-southwest-front.webp": { label: "Southwest · Front", alt: "Southwest exterior rendering showing the front entry and layered gables" },
  "02-northeast-rear.webp": { label: "Northeast · Rear walkout", alt: "Northeast exterior rendering showing the rear deck, sloped yard and walkout" },
  "03-northwest-side.webp": { label: "Northwest · Side", alt: "Northwest exterior rendering showing the overlapping gables and side balconies" },
  "04-southeast-garage.webp": { label: "Southeast · Garage", alt: "Southeast exterior rendering showing the four garage bays" },
};
const miltonHomeInquiry = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
  "Milton custom home inquiry",
)}&body=${encodeURIComponent("Property address:\nWhat are you planning?\n")}`;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Not found" };
  if (p.slug === oakvilleHomeSlug || p.slug === miltonHomeSlug) {
    const isMilton = p.slug === miltonHomeSlug;
    const title = isMilton
      ? "Milton Custom Home, Permit Issued | SHAFE Design Studio"
      : "Oakville Custom Home | SHAFE Design Studio";
    const description = isMilton ? miltonHomeDescription : oakvilleHomeDescription;
    return {
      title: { absolute: title },
      description,
      alternates: { canonical: `/projects/${p.slug}` },
      openGraph: {
        type: "website",
        url: `/projects/${p.slug}`,
        siteName: SITE_NAME,
        title,
        description,
        images: [{ url: p.cover }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [p.cover],
      },
    };
  }
  const description = p.slug === "additional-residential-unit-aru-mississauga-august-2024"
    ? "Explore a Mississauga additional residential unit and learn what to bring to a basement apartment design consultation with SHAFE Design Studio."
    : `Explore ${p.title} in the SHAFE Design Studio building design portfolio.`;
  return {
    title: p.title,
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { type: "website", url: `/projects/${p.slug}`, title: p.title, description, siteName: SITE_NAME, images: [{ url: p.cover }] },
  };
}

const imgClass =
  "object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]";
const imgStyle = { filter: "sepia(0.3) saturate(1.05) brightness(0.94)" };

function Tile({
  src,
  alt,
  ratio,
  sizes,
}: {
  src: string;
  alt: string;
  ratio: string;
  sizes: string;
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-xl bg-espresso ${ratio}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className={imgClass} style={imgStyle} />
    </div>
  );
}

// Four distinct galleries. Which one a project gets is fixed by its position in
// the list, so every project reads differently but stays stable across builds.
function Gallery({ images, alt, variant }: { images: string[]; alt: string; variant: number }) {
  if (variant === 0) {
    // Editorial: a wide hero every third tile, the rest paired two-up.
    return (
      <div className="grid grid-cols-2 gap-3 md:gap-4">
        {images.map((src, i) => {
          const big = i % 3 === 0;
          return (
            <Reveal key={src} delay={(i % 3) * 0.06} className={big ? "col-span-2" : ""}>
              <Tile
                src={src}
                alt={alt}
                ratio={big ? "aspect-[3/2]" : "aspect-[4/5]"}
                sizes={big ? "100vw" : "50vw"}
              />
            </Reveal>
          );
        })}
      </div>
    );
  }

  if (variant === 1) {
    // Masonry: varied-height columns, like the home grid.
    const ratios = ["aspect-[3/4]", "aspect-[4/5]", "aspect-square", "aspect-[4/3]"];
    return (
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {images.map((src, i) => (
          <Reveal key={src} className="mb-3 block break-inside-avoid">
            <Tile
              src={src}
              alt={alt}
              ratio={ratios[i % ratios.length]}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </Reveal>
        ))}
      </div>
    );
  }

  if (variant === 2) {
    // Bento: a repeating span rhythm across a 6-column grid.
    const spans = ["col-span-6 sm:col-span-4", "col-span-6 sm:col-span-2", "col-span-3", "col-span-3", "col-span-2", "col-span-2", "col-span-2"];
    return (
      <div className="grid grid-cols-6 gap-3 md:gap-4">
        {images.map((src, i) => (
          <Reveal key={src} className={spans[i % spans.length]}>
            <Tile src={src} alt={alt} ratio="aspect-[4/3]" sizes="50vw" />
          </Reveal>
        ))}
      </div>
    );
  }

  // variant 3 — Offset: full-bleed tiles nudged left/right down a single column.
  return (
    <div className="flex flex-col gap-6 md:gap-10">
      {images.map((src, i) => (
        <div key={src} className={`flex ${i % 2 ? "justify-end" : "justify-start"}`}>
          <Reveal from={i % 2 ? "left" : "right"} className="w-full md:w-[74%]">
            <Tile src={src} alt={alt} ratio="aspect-[16/10]" sizes="(max-width: 768px) 100vw, 74vw" />
          </Reveal>
        </div>
      ))}
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getProjects();
  const index = all.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = all[index];
  const service = services.find((s) => s.projects.includes(slug));
  const next = all[(index + 1) % all.length];

  const breadcrumbs = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "All Work", path: "/projects" },
    { name: project.name, path: `/projects/${project.slug}` },
  ]);

  return (
    <div className="grain min-h-screen bg-cream">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <main className="mx-auto max-w-[1600px] px-4 pb-24 pt-28 md:px-8 md:pt-32">
        <Reveal className="mb-10 md:mb-16">
          <p className="text-[0.7rem] uppercase tracking-[0.3em] text-umber">
            Selected Work — {String(index + 1).padStart(2, "0")}
          </p>
          <h1 className="mt-3 text-4xl text-ink md:text-6xl">{project.name}</h1>
          {project.meta && (
            <p className="mt-3 text-lg text-umber md:text-xl">{project.meta}</p>
          )}
        </Reveal>

        {service && (
          <div className="mb-10 max-w-2xl text-umber">
            {slug === "additional-residential-unit-aru-mississauga-august-2024" && (
              <p className="mb-4 leading-relaxed">
                Planning an additional residential unit in Mississauga? As you review this gallery,
                consider how a second household would enter your property and which spaces would be shared.
                Bring photos of the entrance and a floor plan, if available, to your first call.
              </p>
            )}
            <Link className="inline-block py-2 underline underline-offset-4" href={`/services/${service.slug}`}>
              {service.name} and consultation details
            </Link>
          </div>
        )}

        {slug === oakvilleHomeSlug && (
          <section aria-labelledby="oakville-home-overview" className="mb-10 max-w-3xl border-y border-umber/20 py-7 md:mb-14 md:py-9">
            <p className="text-xs uppercase tracking-[0.2em] text-umber">Exterior renderings</p>
            <h2 id="oakville-home-overview" className="mt-2 text-2xl text-ink md:text-3xl">A closer look at the exterior</h2>
            <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-umber md:text-lg">
              The rear view shows the home from the backyard. Two front renderings show the covered entrance straight on and from an angle.
            </p>
            <a href={oakvilleHomeInquiry} className="mt-5 inline-flex min-h-11 items-center rounded border border-umber/40 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cream-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-umber">
              Ask about a similar project
            </a>
          </section>
        )}

        {slug === miltonHomeSlug ? (
          <>
            <figure className="mx-auto max-w-[1350px]">
              <Image
                src={project.cover}
                alt={miltonHomeAlt}
                width={1350}
                height={753}
                sizes="(max-width: 700px) calc(100vw - 32px), (max-width: 1420px) calc(100vw - 64px), 1350px"
                className="h-auto w-full rounded-xl"
                priority
              />
              <figcaption className="mt-3 text-sm text-umber">Front exterior rendering, not a construction photo.</figcaption>
            </figure>
            <section aria-labelledby="milton-home-overview" className="mx-auto mt-10 max-w-[1350px] border-y border-umber/20 py-7 md:py-9">
              <p className="text-xs uppercase tracking-[0.2em] text-umber">Building permit issued · 2026</p>
              <h2 id="milton-home-overview" className="mt-2 text-2xl text-ink md:text-3xl">A two-storey home in Milton</h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-umber md:text-lg">
                SHAFE Inc. prepared the permit drawings for a two-storey single-family home with an unfinished basement. The front rendering shows layered gables, stone cladding and a sheltered entry.
              </p>
              <a href={miltonHomeInquiry} className="mt-5 inline-flex min-h-11 items-center rounded border border-umber/40 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-cream-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-umber">
                Ask about a similar project
              </a>
            </section>
            {project.images.length > 1 && (
              <section aria-labelledby="milton-elevations" className="mx-auto mt-12 max-w-[1350px] md:mt-16">
                <h2 id="milton-elevations" className="text-2xl text-ink md:text-3xl">Exterior elevations</h2>
                <p className="mt-2 text-sm text-umber md:text-base">
                  Concept renderings based on the permit drawings, not construction photos.
                </p>
                <div className="mt-6 grid gap-x-6 gap-y-8 md:grid-cols-2">
                  {project.images.slice(1).map((src) => {
                    const view = miltonElevationViews[src.split("/").pop() ?? ""];
                    return (
                      <figure key={src}>
                        <Image
                          src={src}
                          alt={view?.alt ?? `${project.name} exterior rendering`}
                          width={1350}
                          height={900}
                          sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1420px) calc((100vw - 88px) / 2), 663px"
                          className="h-auto w-full rounded-xl"
                        />
                        <figcaption className="mt-2 text-sm text-umber">{view?.label ?? "Exterior rendering"}</figcaption>
                      </figure>
                    );
                  })}
                </div>
              </section>
            )}
          </>
        ) : (
          <Gallery images={project.images} alt={project.title} variant={index % 4} />
        )}

        <div className="mt-20 flex items-center justify-between border-t border-umber/15 pt-8">
          <span className="text-xs uppercase tracking-[0.2em] text-umber">Next project</span>
          <Link
            href={`/projects/${next.slug}`}
            className="group text-right text-2xl text-ink transition-colors hover:text-umber md:text-3xl"
          >
            {next.name}
            <span className="ml-3 inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
