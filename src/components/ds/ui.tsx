import { forwardRef, useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { Magnetic } from "./motion";

const base = "inline-flex min-h-12 items-center justify-center gap-3 rounded-[2px] px-8 text-[15px] font-medium tracking-[0.01em] transition-[color,background-color,border-color] duration-[250ms] ease-brand disabled:cursor-not-allowed disabled:opacity-40";

export const PrimaryButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function PrimaryButton({ className = "", ...p }, ref) {
  return <Magnetic><button ref={ref} {...p} className={`${base} bg-brand text-ivory hover:bg-brand-deep ${className}`} /></Magnetic>;
});
export const SecondaryButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement>>(function SecondaryButton({ className = "", ...p }, ref) {
  return <button ref={ref} {...p} className={`${base} border border-champagne/60 text-ivory hover:border-champagne hover:bg-champagne hover:text-ink disabled:hover:bg-transparent disabled:hover:text-ivory ${className}`} />;
});
export function TextLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a href={href} className={`group relative inline-flex min-h-11 items-center gap-2 text-[16px] ${light ? "text-ink" : "text-ivory"}`}>
      {children}
      <span aria-hidden className={`absolute bottom-2 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-[900ms] ease-brand group-hover:scale-x-100 group-focus-visible:scale-x-100 ${light ? "bg-gold-deep" : "bg-champagne"}`} />
    </a>
  );
}

export const Field = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }>(
  function Field({ label, hint, error, className = "", ...p }, ref) {
    const id = useId();
    return (
      <div className={`group relative pt-5 ${className}`}>
        <input ref={ref} id={id} placeholder=" " aria-invalid={!!error || undefined} aria-describedby={hint || error ? `${id}-h` : undefined} {...p}
          className="peer block min-h-12 w-full border-0 border-b border-muted-dark/50 bg-transparent px-0 pt-2 text-[17px] text-ivory outline-none transition-colors duration-[250ms] ease-brand focus:border-transparent disabled:opacity-40 aria-[invalid=true]:border-destructive" />
        <span aria-hidden className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-[250ms] ease-brand peer-focus:scale-x-100" />
        <label htmlFor={id} className="pointer-events-none absolute top-8 left-0 text-[17px] text-muted-dark transition-all duration-[250ms] ease-brand peer-focus:top-0 peer-focus:text-[12px] peer-focus:tracking-[0.12em] peer-focus:text-champagne peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:tracking-[0.12em]">{label}</label>
        {(hint || error) && <p id={`${id}-h`} className={`mt-2 text-[14px] ${error ? "text-destructive" : "text-muted-dark"}`}>{error ?? hint}</p>}
      </div>
    );
  });

export function Tag({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return <span className={`caption inline-flex items-center rounded-[2px] border px-3 py-1.5 ${tone === "dark" ? "border-hairline text-ivory" : "border-hairline-light text-ink"}`}>{children}</span>;
}

export function Price({ value, from = true, light = false }: { value: number; from?: boolean; light?: boolean }) {
  const f = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);
  return (
    <p className="flex items-baseline gap-3">
      {from && <span className={`text-[14px] ${light ? "text-slate" : "text-muted-dark"}`}>From</span>}
      <span className={`num font-medium text-[32px] leading-none ${light ? "text-ink" : "text-ivory"}`}>{f}</span>
    </p>
  );
}

export function Divider({ light = false, label }: { light?: boolean; label?: string }) {
  return (
    <div className="flex items-center gap-6" role="separator">
      <span className={`h-px flex-1 ${light ? "bg-hairline-light" : "bg-hairline"}`} />
      {label && <span className={`num font-display text-[20px] ${light ? "text-gold-deep" : "text-champagne"}`}>{label}</span>}
      {label && <span className={`h-px flex-1 ${light ? "bg-hairline-light" : "bg-hairline"}`} />}
    </div>
  );
}

export function SectionHeading({ id, index, title, intro, light = false }: { id?: string; index: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="grid gap-6 lg:grid-cols-12">
      <span className={`num font-display text-[22px] lg:col-span-2 ${light ? "text-gold-deep" : "text-champagne"}`}>{index}</span>
      <div className="lg:col-span-9">
        <h2 id={id} className={`text-section font-light ${light ? "text-ink" : "text-ivory"}`}>{title}</h2>
        {intro && <p className={`measure mt-6 ${light ? "text-slate" : "text-muted-dark"}`}>{intro}</p>}
      </div>
    </header>
  );
}
