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
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-3 bottom-[76px] z-50 rounded-[4px] border border-stone bg-porcelain p-5 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md">
      <p className="text-[15px]">We'd like to use cookies to measure our adverts and improve the site. Nothing loads unless you accept.</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={() => choose("rejected")} className="min-h-11 rounded-[4px] border border-midnight text-[15px]">Reject</button>
        <button onClick={() => choose("accepted")} className="min-h-11 rounded-[4px] border border-midnight text-[15px]">Accept</button>
      </div>
    </div>
  );
}
