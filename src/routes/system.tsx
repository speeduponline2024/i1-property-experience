import { createFileRoute } from "@tanstack/react-router";
import logoWhite from "@/assets/i1-logo-white.png.asset.json";

export const Route = createFileRoute("/system")({
  head: () => ({ meta: [
    { title: "Colour and type system | i1 Real Estate" }, { name: "description", content: "The i1 Real Estate colour and type system." },
    { property: "og:title", content: "Colour and type system | i1 Real Estate" }, { property: "og:description", content: "The i1 Real Estate colour and type system." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }, { name: "robots", content: "noindex" },
  ] }),
  component: System,
});

const colours = [
  { name: "i1 Blue", hex: "#00417E", use: "Sampled from the logo. The only accent: buttons, active states, fine lines.", cls: "bg-brand text-porcelain" },
  { name: "Midnight", hex: "#0E1621", use: "Dark sections, footer, text.", cls: "bg-midnight text-porcelain" },
  { name: "Graphite", hex: "#2B2F36", use: "Secondary text.", cls: "bg-graphite text-porcelain" },
  { name: "Stone", hex: "#D8D6D0", use: "Dividers and quiet fills.", cls: "bg-stone text-midnight" },
  { name: "Porcelain", hex: "#F7F7F5", use: "Page background.", cls: "bg-porcelain text-midnight border border-stone" },
];

function System() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-36 pb-[72px] lg:px-10 lg:pb-[140px]">
      <h1 className="text-hero max-w-[12ch]">Colour and type system</h1>
      <section className="mt-24" aria-labelledby="c-h">
        <h2 id="c-h" className="text-[44px]">Colour</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {colours.map((c) => (
            <div key={c.hex}>
              <div className={`flex aspect-[3/4] items-end rounded-[4px] p-5 ${c.cls}`}><span className="num">{c.hex}</span></div>
              <p className="mt-4 font-medium">{c.name}</p><p className="text-[15px] text-graphite">{c.use}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="dark-zone flex aspect-[16/7] flex-col justify-end rounded-[4px] bg-night p-6 text-porcelain"><p>The one gradient: Midnight into deep i1 Blue</p></div>
          <div className="flex aspect-[16/7] items-center justify-center rounded-[4px] bg-midnight"><img src={logoWhite.url} alt="i1 Real Estate logo, as supplied" className="h-16 w-auto" /></div>
        </div>
      </section>
      <section className="mt-24 border-t border-stone pt-16" aria-labelledby="t-h">
        <h2 id="t-h" className="text-[44px]">Type</h2>
        <div className="mt-10 space-y-10">
          <div><p className="text-[15px] text-graphite">Hero, Bodoni Moda, clamp(44px, 7vw, 104px)</p><p className="font-display text-hero">Homes within reach</p></div>
          <div><p className="text-[15px] text-graphite">Section heading, Bodoni Moda 72 / 44px</p><p className="font-display text-[44px] lg:text-[72px]">What will it really cost?</p></div>
          <div><p className="text-[15px] text-graphite">Body, Hanken Grotesk 17px, line height 1.6, 65 characters max</p><p className="measure">Every figure is shown up front, in plain words, so you know the full cost before you book a viewing.</p></div>
          <div><p className="text-[15px] text-graphite">Prices, Hanken Grotesk with tabular figures</p><p className="num text-[40px]">£144,500 · £250,000 · £1,118</p></div>
        </div>
      </section>
      <section className="mt-24 border-t border-stone pt-16" aria-labelledby="s-h">
        <h2 id="s-h" className="text-[44px]">Shape and motion</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="doorway aspect-[1/2] bg-night lg:col-span-2" aria-hidden />
          <p className="measure lg:col-span-6">The doorway, drawn from the “1” in i1, is the one bold element. Everything else: 4px corners, thin Stone dividers, no shadows. Easing cubic-bezier(0.22, 1, 0.36, 1); 200 to 300ms for controls, 700 to 900ms for scenes.</p>
        </div>
      </section>
    </div>
  );
}
