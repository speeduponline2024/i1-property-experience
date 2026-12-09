import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";

const search = z.object({ q: z.string().optional(), type: z.string().optional(), budget: z.string().optional() });

export const Route = createFileRoute("/projects")({
  validateSearch: search,
  head: () => ({ meta: [
    { title: "Our projects | i1 Real Estate" }, { name: "description", content: "Homes and investment projects from Newcastle to Leeds, priced from £144,500." },
    { property: "og:title", content: "Our projects | i1 Real Estate" }, { property: "og:description", content: "Homes and investment projects from Newcastle to Leeds." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Projects,
});

// Step 2 of the build replaces this holding page with the full search.
function Projects() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-40 pb-[72px] lg:px-10">
      <h1 className="text-[56px] lg:text-[80px]">Our projects</h1>
      <p className="mt-4 text-graphite">The full search arrives in the next step of the build.</p>
      <Link to="/" className="mt-8 inline-block underline">Back to the homepage</Link>
    </section>
  );
}
