import { useEffect, useState } from "react";
import { getConsent, setConsent, loadTags, captureAttribution } from "@/lib/tracking";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    captureAttribution();
    const c = getConsent();
    if (c === "accepted") loadTags();
    setShow(c === null);
  }, []);
  if (!show) return null;
  const choose = (c: "accepted" | "rejected") => { setConsent(c); setShow(false); };
  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-3 bottom-[76px] z-50 rounded-[2px] border border-hairline bg-navy p-5 text-ivory md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md">
      <p className="text-[15px]">We'd like to use cookies to measure our adverts and improve the site. Nothing loads unless you accept.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => choose("rejected")} className="min-h-11 rounded-[2px] border border-champagne/60 text-[15px] text-ivory transition-colors duration-[250ms] hover:bg-champagne hover:text-ink">Reject</button>
        <button onClick={() => choose("accepted")} className="min-h-11 rounded-[2px] border border-champagne/60 text-[15px] text-ivory transition-colors duration-[250ms] hover:bg-champagne hover:text-ink">Accept</button>
      </div>
    </div>
  );
}
