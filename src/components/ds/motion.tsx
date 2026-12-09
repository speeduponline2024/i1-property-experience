import { useEffect, useRef, useState, type ReactNode } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22,1,0.36,1)";

async function gsapKit() {
  const [{ gsap }, { ScrollTrigger }, { SplitText }, { CustomEase }] = await Promise.all([
    import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"), import("gsap/CustomEase"),
  ]);
  gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
  if (!CustomEase.get("i1")) CustomEase.create("i1", "0.22,1,0.36,1");
  return { gsap, ScrollTrigger, SplitText };
}

/** Headline revealed line by line with a masked slide-up. */
export function SplitHeading({ as: Tag = "h2", className, children }: { as?: "h1" | "h2" | "h3"; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!ref.current || reduced()) return;
    let revert = () => {};
    void gsapKit().then(({ gsap, SplitText }) => {
      const el = ref.current;
      if (!el) return;
      const split = SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, onSplit: (self) =>
        gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: "i1", stagger: 0.09, scrollTrigger: { trigger: el, start: "top 85%", once: true } }) });
      revert = () => split.revert();
    });
    return () => revert();
  }, []);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

/** Image revealed with a clip-path wipe and a slow 1.12 → 1 scale, plus subtle parallax. */
export function RevealImage({ src, alt, className = "", imgClassName = "", parallax = true, priority = false, sizes }: {
  src: string; alt: string; className?: string; imgClassName?: string; parallax?: boolean; priority?: boolean; sizes?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!wrap.current || !img.current || reduced()) return;
    let kill = () => {};
    void gsapKit().then(({ gsap }) => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: wrap.current, start: "top 85%", once: true } });
        tl.fromTo(wrap.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "i1" })
          .fromTo(img.current, { scale: 1.12 }, { scale: 1, duration: 1.8, ease: "i1" }, 0);
        if (parallax) gsap.fromTo(img.current, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top bottom", end: "bottom top", scrub: true } });
      });
      kill = () => ctx.revert();
    });
    return () => kill();
  }, [parallax]);
  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <img ref={img} src={src} alt={alt} sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async"
        className={`h-[112%] w-full -translate-y-[6%] object-cover ${imgClassName}`} />
    </div>
  );
}

/** Magnetic hover for primary buttons. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, []);
  return <span ref={ref} className="inline-block transition-transform duration-[250ms] ease-brand">{children}</span>;
}

/** Counts up once when scrolled into view. */
export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref} className={`num ${className ?? ""}`} aria-label={`${to}${suffix}`}>{n}{suffix}</span>;
}
export { EASE };
