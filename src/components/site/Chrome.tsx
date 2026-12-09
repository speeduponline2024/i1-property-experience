import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, MessageCircle } from "lucide-react";
import { company, footerLinks, memberships, defaultCta } from "@/content/site";
import { useEnquiry } from "./Enquiry";
import { Logo } from "./Logo";
import { track } from "@/lib/tracking";

const navExt = ["Rent", "Sell", "Landlords", "About"];

export function Header({ overPhoto }: { overPhoto: boolean }) {
  const { open } = useEnquiry();
  const [solid, setSolid] = useState(!overPhoto);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setSolid(!overPhoto || y > 40);
      setHidden(y > 240 && y > last);
      last = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [overPhoto]);
  const dark = true;
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-[transform,background-color,border-color] duration-300 ease-brand ${hidden ? "-translate-y-full" : ""} ${solid ? "border-b border-hairline bg-ink/95 backdrop-blur-md" : "border-b border-transparent bg-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 lg:px-10">
        <Link to="/" aria-label="i1 Real Estate home"><Logo onDark={dark} /></Link>
        <nav aria-label="Main" className={`hidden items-center gap-8 text-[15px] lg:flex ${dark ? "text-porcelain" : "text-midnight"}`}>
          <Link to="/projects" className="hover:underline underline-offset-4">Projects</Link>
          {navExt.map((n) => <a key={n} href={company.currentSite} className="hover:underline underline-offset-4">{n}</a>)}
        </nav>
        <div className="flex items-center gap-5">
          <a href={company.phoneHref} onClick={() => track("call")} className={`num hidden text-[15px] md:block ${dark ? "text-porcelain" : "text-midnight"}`}>{company.phone}</a>
          <button onClick={() => open({ need: "Viewing" })} className="hidden min-h-11 rounded-[4px] bg-brand px-5 text-[15px] text-porcelain sm:block">{defaultCta}</button>
        </div>
      </div>
    </header>
  );
}

export function MobileBar() {
  const { open } = useEnquiry();
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[13px]";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-hairline bg-navy text-ivory pb-[env(safe-area-inset-bottom)] md:hidden">
      <a href={company.phoneHref} onClick={() => track("call")} className={item}><Phone className="size-5" />Call</a>
      <a href={company.whatsappHref || "#"} onClick={() => track("whatsapp")} aria-label={`WhatsApp ${company.whatsapp}`} className={`${item} border-x border-hairline`}><MessageCircle className="size-5" />WhatsApp</a>
      <button onClick={() => open({ need: "Viewing" })} className={`${item} bg-brand text-ivory`}>{defaultCta}</button>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="dark-zone border-t border-hairline bg-ink pb-28 text-porcelain md:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-[72px] lg:grid-cols-12 lg:px-10 lg:py-[120px]">
        <div className="lg:col-span-4">
          <Logo onDark />
          <p className="mt-6 max-w-[34ch] text-porcelain/70">{company.address}</p>
          <a href={company.phoneHref} className="num mt-6 block font-display text-[34px]">{company.phone}</a>
        </div>
        <div className="space-y-6 lg:col-span-3">
          <div><p className="text-porcelain/60">Sales and lettings</p>
            <a className="block py-1" href={`mailto:${company.emails.sales}`}>{company.emails.sales}</a>
            <a className="block py-1" href={`mailto:${company.emails.lettings}`}>{company.emails.lettings}</a></div>
          <div><p className="text-porcelain/60">Property management</p>
            <a className="block py-1" href={`mailto:${company.emails.info}`}>{company.emails.info}</a>
            <a className="block py-1" href={`mailto:${company.emails.repairs}`}>{company.emails.repairs}</a></div>
        </div>
        <div className="lg:col-span-5">
          <p className="text-porcelain/60">Opening hours</p>
          <dl className="mt-2">{company.hours.map(([d, h]) => (
            <div key={d} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-porcelain/15 py-2"><dt>{d}</dt><dd className="text-right text-porcelain/80">{h}</dd></div>
          ))}</dl>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 border-t border-porcelain/15 pt-8 text-[15px] text-porcelain/75 lg:col-span-12">
          {footerLinks.map((l) => <li key={l}><a href={company.currentSite} className="inline-block py-2 hover:text-porcelain">{l}</a></li>)}
        </ul>
        <div className="flex flex-wrap items-center gap-4 lg:col-span-12">
          {memberships.map((m) => <span key={m} className="rounded-[4px] border border-dashed border-porcelain/30 px-4 py-3 text-[13px] text-porcelain/60">{m}</span>)}
        </div>
        <p className="text-[14px] text-porcelain/55 lg:col-span-12">{company.legal}</p>
      </div>
    </footer>
  );
}
