"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";

const core = [
  {
    no: "01",
    slug: "custom-homes",
    name: "Custom Home Design",
    copy: "Custom home design tailored to how you live.",
  },
  {
    no: "02",
    slug: "development-feasibility",
    name: "Development",
    copy: "End-to-end services across residential and commercial projects, keeping every requirement aligned to the overall vision.",
  },
  {
    no: "03",
    slug: "basement-apartments",
    name: "Basements & Apartments",
    copy: "Layouts and permit drawings for basement apartments and additional residential units in Peel and Halton.",
  },
  {
    no: "04",
    slug: "home-additions",
    name: "Residential Additions",
    copy: "Expert guidance on purpose-built additions and second-storey extensions, planned to make the most of the space you already have.",
  },
];

const other = [
  "Rezoning Applications",
  "Minor Variance Applications",
  "Interior Design",
  "3D Modelling",
  "Heritage Building Restoration",
  "Site Plan Approvals",
  "GADD Services",
  "Construction Financing",
  "Renovations & Alterations",
];

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1600px] px-6 py-24 md:px-10 md:py-32"
    >
      <div className="grid items-start gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-clay">
              What we do
            </p>
            <h2 className="mt-4 text-4xl leading-[1.05] text-ink md:text-5xl lg:text-6xl">
              Our Services
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-x-12 gap-y-12 md:col-span-8 md:grid-cols-2">
          {core.map((s, i) => (
            <Reveal key={s.no} delay={(i % 2) * 0.08}>
              <div className="border-t border-umber/20 pt-6">
                <span className="font-display text-sm text-clay">{s.no}</span>
                <h3 className="mt-2 text-2xl text-ink md:text-3xl">{s.name}</h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-umber/80">
                  {s.copy}
                </p>
                <Link href={`/services/${s.slug}`} className="mt-4 inline-block py-2 text-sm text-ink underline underline-offset-4">
                  Explore {s.name}
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-24 text-center md:mt-32">
        <Reveal>
          <p className="mb-8 text-xs uppercase tracking-[0.3em] text-clay">
            Other Services
          </p>
        </Reveal>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
          {other.map((label, i) => (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-full border border-umber/25 px-5 py-2.5 text-sm text-umber transition-colors duration-300 hover:border-terracotta hover:bg-terracotta hover:text-cream"
            >
              {label}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
