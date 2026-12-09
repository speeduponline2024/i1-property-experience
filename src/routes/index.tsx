import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { company, defaultCta, images, lenses, projects, quotes, services, type Lens, type Project } from "@/content/site";
import { useLens } from "@/lib/lens";
import { LensSwitch } from "@/components/site/LensSwitch";
import { Calculator } from "@/components/site/Calculator";
import { useEnquiry } from "@/components/site/Enquiry";
import { gbp, stampDuty } from "@/lib/stamp-duty";

const ld = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "i1 Real Estate Ltd",
  telephone: "+44 191 226 1313",
  email: company.emails.sales,
  foundingDate: "2008",
  address: { "@type": "PostalAddress", streetAddress: "7 Riverside Studios, Amethyst Road, Newcastle Business Park", addressLocality: "Newcastle upon Tyne", postalCode: "NE4 7YL", addressCountry: "GB" },
  openingHours: ["Mo-Fr 09:30-17:30", "Sa 11:00-15:00"],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "i1 Real Estate | Homes and investments, Newcastle to Leeds" },
      { name: "description", content: "Expert agents in every sale. Trusted partners in every let. Sales, lettings and management since 2008." },
      { property: "og:title", content: "i1 Real Estate" },
      { property: "og:description", content: "Homes and investments from Newcastle to Leeds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(ld) }],
  }),
  component: Home,
});

const wrap = "mx-auto max-w-[1440px] px-5 lg:px-10";
const btn = "inline-flex min-h-12 items-center justify-center gap-2 rounded-[4px] bg-brand px-7 text-porcelain transition-colors duration-200 ease-brand hover:bg-brand-deep";

function useCta() {
  const { lens } = useLens();
  return lens ? lenses[lens].cta : defaultCta;
}

function Home() {
  // Step-1 homepage, kept readable on a Pearl base until it is rebuilt on design system v2.
  return (
    <div className="on-light bg-pearl text-ink">
      <Hero />
      <ProofLine />
      <Featured />
      <BuyerPanels />
      <section id="costs" className={`${wrap} section-y`} aria-labelledby="costs-h">
        <h2 id="costs-h" className="max-w-[16ch] text-[44px] lg:text-[72px]">What will it really cost?</h2>
        <p className="measure mt-5 mb-14 text-graphite">Move the price. Stamp duty, deposit and the monthly payment update as you go.</p>
        <Calculator />
      </section>
      <Services />
      <Quotes />
      <Appraisal />
    </div>
  );
}

function PlaceholderTag({ onDark = true }: { onDark?: boolean }) {
  return <span className={`absolute top-3 left-3 z-10 rounded-[3px] px-2 py-1 text-[12px] ${onDark ? "bg-midnight/70 text-porcelain" : "bg-porcelain/90 text-midnight"}`}>Placeholder image</span>;
}

/* 1. Hero: doorway reveal */
function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const cta = useCta();
  const { open } = useEnquiry();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !photo.current || !scene.current) {
      photo.current?.style.setProperty("clip-path", "polygon(0% 0%, 0% 0%, 100% 0%, 100% 100%, 0% 100%)");
      return;
    }
    let kill = () => {};
    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.to(photo.current, {
          clipPath: "polygon(0% 0%, 0% 0%, 100% 0%, 100% 100%, 0% 100%)",
          ease: "none",
          scrollTrigger: { trigger: scene.current, start: "top top", end: "bottom bottom", scrub: 0.6 },
        });
        gsap.to(".hero-scrim", { opacity: 1, ease: "none", scrollTrigger: { trigger: scene.current, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      }, scene);
      kill = () => ctx.revert();
    })();
    return () => kill();
  }, []);

  return (
    <section aria-labelledby="hero-h" className="dark-zone">
      <div ref={scene} className="relative h-[170svh] bg-midnight">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div ref={photo} className="absolute inset-0 [clip-path:polygon(62%_14%,70%_8%,86%_8%,86%_52%,62%_52%)] lg:[clip-path:polygon(60%_20%,66%_14%,76%_14%,76%_86%,60%_86%)]">
            <img src={images.heroStreet.src} alt={images.heroStreet.alt} fetchPriority="high" className="h-full w-full object-cover" width={1104} height={1472} />
            <div className="hero-scrim absolute inset-0 bg-overlay-night opacity-0" />
            <span className="absolute right-4 bottom-4 rounded-[3px] bg-midnight/70 px-2 py-1 text-[12px] text-porcelain">Placeholder image</span>
          </div>
          <div ref={copy} className={`${wrap} hero-copy relative flex h-full flex-col justify-end pb-24 text-porcelain lg:justify-center lg:pb-0`}>
            <h1 id="hero-h" className="text-hero max-w-[11ch] lg:max-w-[13ch]">Expert agents in every sale. Trusted partners in every let.</h1>
            <p className="mt-6 text-[19px] text-porcelain/80">Homes and investments from Newcastle to Leeds.</p>
            <div className="mt-8 max-w-[560px]"><LensSwitch onDark /></div>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <button onClick={() => open()} className={btn}>{cta}</button>
              <a href={company.phoneHref} className="num min-h-11 content-center text-porcelain/90 underline-offset-4 hover:underline">or call {company.phone}</a>
            </div>
          </div>
        </div>
      </div>
      <SearchBar />
    </section>
  );
}

function SearchBar() {
  const navigate = useNavigate();
  const field = "min-h-12 w-full rounded-[4px] border border-stone bg-porcelain px-3 text-midnight";
  return (
    <div className="bg-midnight pb-12">
      <form role="search" aria-label="Find a home" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const v = (k: string) => { const x = String(f.get(k) ?? ""); return x || undefined; };
        const s: { q?: string; type?: string; budget?: string } = {};
        const q = v("q"), t = v("type"), b = v("budget");
        if (q) s.q = q; if (t) s.type = t; if (b) s.budget = b;
        navigate({ to: "/projects", search: s });
      }} className={`${wrap} grid gap-2 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto]`}>
        <label className="sr-only" htmlFor="q">Location</label>
        <input id="q" name="q" placeholder="Area, postcode or project" className={field} />
        <label className="sr-only" htmlFor="type">Property type</label>
        <select id="type" name="type" className={field} defaultValue=""><option value="">Any type</option><option>Flat</option><option>House</option><option>Detached house</option></select>
        <label className="sr-only" htmlFor="budget">Budget</label>
        <select id="budget" name="budget" className={`${field} num`} defaultValue=""><option value="">Any budget</option><option value="0-150000">Under £150k</option><option value="150000-250000">£150k to £250k</option><option value="250000-350000">£250k to £350k</option><option value="350000-">£350k+</option></select>
        <button className={btn}>Show homes</button>
      </form>
    </div>
  );
}

/* 2. Proof */
function ProofLine() {
  return (
    <section aria-label="Why i1" className="border-b border-stone">
      <ul className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
        {company.proof.map((p, i) => (
          <li key={p} className={`py-7 text-[17px] lg:py-9 lg:text-[19px] ${i % 2 ? "border-l border-stone pl-5" : ""} ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i === 2 ? "border-t border-stone lg:border-t-0" : ""} ${i === 3 ? "border-t lg:border-t-0" : ""}`}>{p}</li>
        ))}
      </ul>
    </section>
  );
}

/* 3. Featured */
function lensLine(p: Project, lens: Lens | null) {
  if (lens === "first") return `Est. stamp duty, first-time buyer: ${gbp(stampDuty(p.priceFrom, { firstTime: true, additional: false, nonResident: false }))}*`;
  if (lens === "investor") return p.monthlyRent ? `Est. gross yield: ${((p.monthlyRent * 12 * 100) / p.priceFrom).toFixed(1)}%` : null;
  if (lens === "abroad") return "Approx. rupee price: [exchange rate to be confirmed]";
  return null;
}
function ProjectCard({ p, large }: { p: Project; large?: boolean }) {
  const { lens } = useLens();
  const extra = lensLine(p, lens);
  return (
    <Link to="/projects" className="group block focus-visible:outline-offset-4">
      <div className={`relative overflow-hidden rounded-[4px] bg-stone ${large ? "aspect-[4/5] lg:aspect-[5/6]" : "aspect-[4/3]"}`}>
        <img src={p.photo.src} alt={p.photo.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-[900ms] ease-brand group-hover:scale-[1.03]" />
        <img src={p.photo2.src} alt="" loading="lazy" aria-hidden className="absolute inset-0 h-full w-full object-cover [clip-path:polygon(46%_50%,48%_49%,54%_49%,54%_51%,46%_51%)] transition-[clip-path] duration-[800ms] ease-brand group-hover:[clip-path:polygon(34%_18%,42%_10%,66%_10%,66%_90%,34%_90%)] group-focus-visible:[clip-path:polygon(34%_18%,42%_10%,66%_10%,66%_90%,34%_90%)]" />
        <PlaceholderTag />
        {p.sample && <span className="absolute top-3 right-3 rounded-[3px] bg-porcelain px-2 py-1 text-[12px]">Sample</span>}
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 border-b border-stone pb-5">
        <div className="min-w-0">
          <h3 className={large ? "text-[40px] lg:text-[52px]" : "text-[30px]"}>{p.name}</h3>
          <p className="mt-1 text-graphite">{p.area} {p.district} · {p.beds} · {p.status}</p>
          {extra && <p className="mt-2 text-[15px] text-brand">{extra}</p>}
        </div>
        <p className="num text-right"><span className="block text-[14px] text-graphite">From</span><span className="text-[24px]">{gbp(p.priceFrom)}</span></p>
      </div>
    </Link>
  );
}
function Featured() {
  const [a, b, c] = projects;
  return (
    <section aria-labelledby="feat-h" className={`${wrap} section-y`}>
      <div className="mb-12 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6">
        <h2 id="feat-h" className="text-[44px] lg:text-[72px]">Featured projects</h2>
        <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">See all projects <ArrowRight className="size-4" /></Link>
      </div>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
        {a && <div className="lg:col-span-7"><ProjectCard p={a} large /></div>}
        <div className="grid gap-12 lg:col-span-5">{b && <ProjectCard p={b} />}{c && <ProjectCard p={c} />}</div>
      </div>
      <p className="mt-8 text-[14px] text-graphite">*Estimate based on England rates as of 8 December 2026. Not tax advice.</p>
    </section>
  );
}

/* 4. Buyer panels */
function BuyerPanels() {
  const { lens, setLens } = useLens();
  const keys = Object.keys(lenses) as Lens[];
  return (
    <section aria-labelledby="who-h" className="dark-zone bg-night section-y text-porcelain">
      <div className={wrap}>
        <h2 id="who-h" className="text-[44px] lg:text-[72px]">What brings you here?</h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-porcelain/15 lg:grid-cols-3">
          {keys.map((k, i) => (
            <div key={k} className={`flex min-h-[360px] flex-col justify-between p-8 lg:min-h-[560px] lg:p-10 ${lens === k ? "bg-brand-deep" : "bg-midnight"}`}>
              <span className="num font-display text-[80px] leading-none text-porcelain/25">0{i + 1}</span>
              <div>
                <h3 className="text-[34px] lg:text-[40px]">{lenses[k].label}</h3>
                <p className="mt-4 max-w-[34ch] text-porcelain/75">{lenses[k].sentence}</p>
                <button onClick={() => { setLens(k); document.getElementById("costs")?.scrollIntoView({ behavior: "smooth" }); }}
                  aria-pressed={lens === k} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-[4px] border border-porcelain/40 px-6 transition-colors duration-200 ease-brand hover:bg-porcelain hover:text-midnight">
                  {lenses[k].cta} <ArrowRight className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 6. Services */
function Services() {
  const [active, setActive] = useState(0);
  const s = services[active];
  return (
    <section aria-labelledby="svc-h" className={`${wrap} section-y border-t border-stone`}>
      <h2 id="svc-h" className="sr-only">Our services</h2>
      <div className="grid gap-10 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {services.map((x, i) => (
            <li key={x.name} className="border-b border-stone">
              <button onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-expanded={active === i}
                className={`flex w-full items-baseline gap-4 py-5 text-left font-display text-[34px] leading-tight transition-colors duration-300 ease-brand lg:text-[56px] ${active === i ? "text-midnight" : "text-graphite/45"}`}>
                <span>{x.name}</span>
                {x.note && <span className="font-sans text-[15px] text-graphite">{x.note}</span>}
              </button>
              {active === i && <p className="pb-5 text-graphite lg:hidden">{x.line}</p>}
            </li>
          ))}
        </ul>
        {s && (
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[4px] doorway">
                <img key={s.photo} src={s.photo} alt={`Placeholder image for ${s.name}`} loading="lazy" className="h-full w-full object-cover animate-in fade-in duration-500" />
                <PlaceholderTag />
              </div>
              <p className="mt-5 max-w-[34ch]">{s.line}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* 7. Quotes */
function Quotes() {
  const [i, setI] = useState(0);
  const q = quotes[i];
  const go = (d: number) => setI((i + d + quotes.length) % quotes.length);
  if (!q) return null;
  return (
    <section aria-labelledby="q-h" aria-roledescription="carousel" className="bg-stone/40 section-y">
      <div className={wrap}>
        <h2 id="q-h" className="sr-only">Client words</h2>
        <figure aria-live="polite" className="max-w-[22ch] lg:max-w-[26ch]">
          <blockquote className="font-display text-[34px] leading-[1.15] lg:text-[64px]">“{q.text}”</blockquote>
          <figcaption className="mt-8 text-graphite">{q.who}, {q.role}</figcaption>
        </figure>
        <div className="mt-10 flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous quote" className="grid size-12 place-items-center rounded-[4px] border border-midnight/30"><ArrowLeft className="size-5" /></button>
          <button onClick={() => go(1)} aria-label="Next quote" className="grid size-12 place-items-center rounded-[4px] border border-midnight/30"><ArrowRight className="size-5" /></button>
          <span className="num ml-3 text-graphite">{i + 1} / {quotes.length}</span>
        </div>
      </div>
    </section>
  );
}

/* 8. Appraisal */
function Appraisal() {
  const { open } = useEnquiry();
  const [kind, setKind] = useState("Sale");
  const [addr, setAddr] = useState("");
  return (
    <section aria-labelledby="val-h" className="dark-zone relative overflow-hidden bg-midnight text-porcelain">
      <img src={images.quayside.src} alt={images.quayside.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-night opacity-80" />
      <span className="absolute top-4 right-4 rounded-[3px] bg-midnight/70 px-2 py-1 text-[12px]">Placeholder image</span>
      <div className={`${wrap} section-y relative grid gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-5">
          <h2 id="val-h" className="text-[44px] lg:text-[72px]">Book a free market appraisal</h2>
          <p className="mt-5 max-w-[40ch] text-porcelain/80">For sellers and landlords. {company.proof.slice(0, 3).join(". ")}.</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); open({ need: "Valuation", note: `${kind}: ${addr}` }); }} className="self-end lg:col-span-6 lg:col-start-7">
          <label htmlFor="addr" className="block text-porcelain/80">Property address</label>
          <input id="addr" required value={addr} onChange={(e) => setAddr(e.target.value)} autoComplete="street-address" className="mt-2 min-h-12 w-full rounded-[4px] border border-porcelain/40 bg-midnight/40 px-4 text-porcelain placeholder:text-porcelain/50" placeholder="Start with your postcode" />
          <div role="radiogroup" aria-label="What would you like?" className="mt-4 grid grid-cols-3 gap-2">
            {["Sale", "Lettings", "Guaranteed rent"].map((k) => (
              <button type="button" role="radio" aria-checked={kind === k} key={k} onClick={() => setKind(k)}
                className={`min-h-11 rounded-[4px] border px-2 text-[15px] transition-colors duration-200 ease-brand ${kind === k ? "border-porcelain bg-porcelain text-midnight" : "border-porcelain/40"}`}>{k}</button>
            ))}
          </div>
          <button className={`${btn} mt-6 w-full sm:w-auto`}>Get my valuation</button>
          <p className="mt-3 text-[15px] text-porcelain/75">Next: we confirm a visit time within one working day. No cost, no obligation.</p>
        </form>
      </div>
    </section>
  );
}
