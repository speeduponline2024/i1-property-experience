import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { brand, motion, palette, quote, sampleProperty, typeScale } from "@/content/style-guide";
import { photos } from "@/content/images";
import { Counter, RevealImage, SplitHeading } from "@/components/ds/motion";
import { Divider, Field, Price, PrimaryButton, SecondaryButton, SectionHeading, Tag, TextLink } from "@/components/ds/ui";

export const Route = createFileRoute("/style-guide")({
  head: () => ({ meta: [
    { title: "Style guide | i1 Real Estate" },
    { name: "description", content: "The i1 Real Estate design system: colour, type, the arch, components and motion." },
    { property: "og:title", content: "Style guide | i1 Real Estate" },
    { property: "og:description", content: "The i1 Real Estate design system." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex" },
  ] }),
  component: StyleGuide,
});

const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
const sec = "py-[88px] lg:py-[160px]";

function StyleGuide() {
  return (
    <div className="bg-ink text-ivory">
      {/* Opening */}
      <section className={`${wrap} grid min-h-svh items-end gap-12 pt-36 pb-16 lg:grid-cols-12 lg:pb-24`}>
        <div className="lg:col-span-7">
          <p className="caption text-champagne">Design system, version 2</p>
          <SplitHeading as="h1" className="mt-8 text-hero font-light">Quiet, deep and unhurried</SplitHeading>
          <p className="measure mt-10 text-muted-dark">Ink and Navy, huge type, fine champagne hairlines and slow motion. One shape, the arch, used with intent.</p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <div className="arch relative aspect-[3/5]">
            <RevealImage src={photos.duskFacade.src} alt={photos.duskFacade.alt} priority className="h-full" />
            <PhotoTag arch />
          </div>
        </div>
      </section>

      {/* Colour */}
      <section aria-labelledby="c" className={`bg-night ${sec}`}>
        <div className={wrap}>
          <SectionHeadingId id="c" index="01" title="Colour" intro="Most of the site is Ink and Navy. Pearl breaks the rhythm. Champagne is a detail, never a fill. Every pair below passes WCAG AA." />
          <ul className="mt-20 grid grid-cols-2 gap-px border border-hairline bg-hairline md:grid-cols-3">
            {palette.map((c) => (
              <li key={c.hex} className="bg-ink">
                <div className="flex aspect-[4/3] items-end p-5" style={{ backgroundColor: c.hex, color: c.text }}>
                  <span className="num text-[14px]">{c.hex}</span>
                </div>
                <div className="p-5">
                  <p className="font-display text-[24px]">{c.name}</p>
                  <p className="mt-1 text-[14px] text-muted-dark">{c.role}</p>
                  {c.pair && <p className="num mt-2 text-[13px] text-champagne">{c.pair}</p>}
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-px grid gap-px bg-hairline md:grid-cols-2">
            <div className="flex aspect-[16/7] items-end bg-night p-6"><p className="text-[14px] text-muted-dark">The one gradient: Ink to Navy, vertical</p></div>
            <div className="relative aspect-[16/7] overflow-hidden">
              <img src={photos.goldenStreet.srcSm} alt={photos.goldenStreet.alt} loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-ink/55" />
              <p className="absolute bottom-6 left-6 font-display text-[32px]">Text on photos sits on 55% Ink</p>
            </div>
          </div>
        </div>
      </section>

      {/* Type */}
      <section aria-labelledby="t" className={`${wrap} ${sec}`}>
        <SectionHeadingId id="t" index="02" title="Type" intro="Cormorant Garamond for display, light and tight. Manrope for everything you read or tap." />
        <dl className="mt-20 divide-y divide-hairline border-y border-hairline">
          {typeScale.map((t) => (
            <div key={t.name} className="grid gap-4 py-10 lg:grid-cols-12">
              <dt className="lg:col-span-3"><p className="text-ivory">{t.name}</p><p className="mt-1 text-[14px] text-muted-dark">{t.spec}</p></dt>
              <dd className={`lg:col-span-9 ${t.name === "Caption" ? "text-champagne" : ""} ${t.cls}`}>{t.sample}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Arch */}
      <section aria-labelledby="a" className={`on-light bg-pearl text-ink ${sec}`}>
        <div className={wrap}>
          <SectionHeadingId id="a" index="03" title="The arch" intro="The one memorable shape. Used for the hero image panel, services, team portraits and project hover. Everything else is a 2px rectangle." light />
          <div className="mt-20 grid grid-cols-2 items-end gap-5 md:grid-cols-4 md:gap-8">
            {[photos.livingWarm, photos.duskModern, photos.livingTimber, photos.apartments].map((p, i) => (
              <figure key={p.id} className={i % 2 ? "md:translate-y-16" : ""}>
                <div className="arch relative aspect-[3/5]"><RevealImage src={p.srcSm} alt={p.alt} className="h-full" /></div>
                <figcaption className="caption mt-4 text-slate">{["Hero panel", "Services", "Team", "Project hover"][i]}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-24 text-[14px] text-slate">All photos on this page are Unsplash placeholders, not i1 homes.</p>
        </div>
      </section>

      {/* Buttons */}
      <section aria-labelledby="b" className={`${wrap} ${sec}`}>
        <SectionHeadingId id="b" index="04" title="Buttons and links" intro="One primary per section. Hover, then tab through to see focus." />
        <div className="mt-20 grid gap-px border border-hairline bg-hairline md:grid-cols-3">
          <Demo label="Primary, i1 Blue, magnetic">
            <PrimaryButton>Book a viewing</PrimaryButton>
            <PrimaryButton disabled>Disabled</PrimaryButton>
          </Demo>
          <Demo label="Secondary, champagne outline">
            <SecondaryButton>Get the brochure</SecondaryButton>
            <SecondaryButton disabled>Disabled</SecondaryButton>
          </Demo>
          <Demo label="Text link, line draws in">
            <TextLink href="#b">See all projects <ArrowRight className="size-4" /></TextLink>
          </Demo>
        </div>
      </section>

      {/* Forms + tags + price */}
      <section aria-labelledby="f" className={`bg-navy ${sec}`}>
        <div className={wrap}>
          <SectionHeadingId id="f" index="05" title="Forms, tags and prices" />
          <div className="mt-20 grid gap-16 lg:grid-cols-12">
            <form className="space-y-8 lg:col-span-5" onSubmit={(e) => e.preventDefault()}>
              <Field label="Full name" autoComplete="name" />
              <Field label="Email" type="email" hint="We reply within one working day." />
              <Field label="Phone" type="tel" defaultValue="0191" error="Please add the full number." />
              <Field label="Postcode" disabled />
            </form>
            <div className="space-y-12 lg:col-span-6 lg:col-start-7">
              <div className="flex flex-wrap gap-3"><Tag>{sampleProperty.status}</Tag><Tag>Leasehold</Tag><Tag>Off-plan</Tag><Tag>Ready now</Tag></div>
              <Divider />
              <Price value={sampleProperty.priceFrom} />
              <Divider label="i1" />
            </div>
          </div>
        </div>
      </section>

      {/* Card */}
      <section aria-labelledby="p" className={`${wrap} ${sec}`}>
        <SectionHeadingId id="p" index="06" title="Property card" intro="Hover or focus: a second photo rises through the arch." />
        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <a href="#p" className="group block lg:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] md:aspect-[5/4]">
              <img src={photos.apartments.srcSm} alt={photos.apartments.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1200ms] ease-brand group-hover:scale-[1.04]" />
              <div className="absolute inset-x-0 bottom-0 mx-auto w-[42%] translate-y-full transition-transform duration-[1100ms] ease-brand group-hover:translate-y-0 group-focus-visible:translate-y-0 aspect-[3/5] arch">
                <img src={photos.livingTimber.srcSm} alt="" aria-hidden loading="lazy" className="h-full w-full object-cover" />
              </div>
              <PhotoTag />
            </div>
            <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-hairline pb-6">
              <div className="min-w-0">
                <h3 className="font-display text-[40px] leading-none font-light lg:text-[56px]">{sampleProperty.name}</h3>
                <p className="mt-3 text-muted-dark">{sampleProperty.area} · {sampleProperty.beds} · {sampleProperty.status}</p>
              </div>
              <Price value={sampleProperty.priceFrom} />
            </div>
          </a>
          <div className="space-y-16 lg:col-span-4 lg:col-start-9">
            <figure>
              <span aria-hidden className="block font-display text-[96px] leading-[0.6] text-champagne">“</span>
              <blockquote className="font-display text-[34px] leading-[1.15] font-light lg:text-[44px]">{quote.text}</blockquote>
              <figcaption className="mt-6 text-muted-dark">{quote.who}, {quote.role}</figcaption>
            </figure>
            <Divider />
            <div>
              <Counter to={500} suffix="+" className="font-display text-[96px] leading-none font-light text-champagne" />
              <p className="mt-3 text-muted-dark">properties managed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Motion */}
      <section aria-labelledby="m" className={`on-light bg-pearl text-ink ${sec}`}>
        <div className={wrap}>
          <SectionHeadingId id="m" index="07" title="Motion" intro="A few choreographed moments per page, never a fade on every section." light />
          <dl className="mt-20 divide-y divide-hairline-light border-y border-hairline-light">
            {motion.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-6 py-5"><dt className="text-slate">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* Brand facts */}
      <section aria-labelledby="k" className={`${wrap} ${sec}`}>
        <SectionHeadingId id="k" index="08" title="Brand facts" intro="The only facts later stages may use. Gaps appear as visible placeholders such as [Completion date]." />
        <div className="mt-20 grid gap-12 md:grid-cols-3">
          <ul className="space-y-3">{brand.proof.map((p) => <li key={p} className="font-display text-[28px] font-light">{p}</li>)}</ul>
          <div className="space-y-2 text-muted-dark">
            <p className="num text-ivory">{brand.phone}</p>
            {brand.emails.map((e) => <p key={e}>{e}</p>)}
            <p className="pt-4">{brand.address}</p>
          </div>
          <div className="space-y-2 text-muted-dark">
            {brand.hours.map((h) => <p key={h}>{h}</p>)}
            <p className="pt-4">{brand.sisters.join(" · ")}</p>
            <p>{brand.name}, company number {brand.companyNumber}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeadingId(p: Parameters<typeof SectionHeading>[0]) {
  return <SectionHeading {...p} />;
}
function Demo({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-[240px] flex-col justify-between gap-8 bg-ink p-8">
      <p className="caption text-muted-dark">{label}</p>
      <div className="flex flex-wrap items-center gap-4">{children}</div>
    </div>
  );
}
function PhotoTag({ arch = false }: { arch?: boolean }) {
  return <span className={`caption absolute rounded-[2px] bg-ink/70 px-2 py-1 text-ivory ${arch ? "bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap" : "top-4 left-4"}`}>Placeholder photo</span>;
}
