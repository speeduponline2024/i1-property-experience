import { createFileRoute, Link } from "@tanstack/react-router";
import { company } from "@/content/site";

export const Route = createFileRoute("/thank-you")({
  head: () => ({ meta: [
    { title: "Thank you | i1 Real Estate" }, { name: "description", content: "Your enquiry has reached i1 Real Estate." },
    { property: "og:title", content: "Thank you | i1 Real Estate" }, { property: "og:description", content: "Your enquiry has reached i1 Real Estate." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: ThankYou,
});

function ThankYou() {
  const steps = [
    "We read your enquiry the same working day.",
    "A named member of our team calls or emails at the time you chose.",
    "We send what you asked for: viewing times, a brochure, a valuation or the investment pack.",
  ];
  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-40 pb-[72px] lg:px-10 lg:pb-[140px]">
      <h1 className="text-hero max-w-[14ch]">Thank you. We'll be in touch.</h1>
      <h2 className="mt-16 text-[34px]">What happens next</h2>
      <ol className="mt-6 max-w-2xl divide-y divide-stone border-y border-stone">
        {steps.map((s, i) => <li key={s} className="grid grid-cols-[48px_minmax(0,1fr)] py-5"><span className="num text-graphite">{i + 1}</span>{s}</li>)}
      </ol>
      <p className="mt-8 text-graphite">Prefer to talk now? Call <a className="num text-midnight underline" href={company.phoneHref}>{company.phone}</a>.</p>
      <Link to="/projects" className="mt-10 inline-flex min-h-12 items-center rounded-[4px] bg-brand px-7 text-porcelain">See our projects</Link>
    </section>
  );
}
