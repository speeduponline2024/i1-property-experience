import { createContext, useContext, useState, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { X, ArrowLeft } from "lucide-react";
import { budgets, company, enquiryNeeds, lenses, timings, type Lens } from "@/content/site";
import { useLens } from "@/lib/lens";
import { getAttribution, track } from "@/lib/tracking";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";

type Preset = { need?: (typeof enquiryNeeds)[number]; project?: string; note?: string };
const Ctx = createContext<{ open: (p?: Preset) => void }>({ open: () => {} });
export const useEnquiry = () => useContext(Ctx);

const chip = "min-h-11 rounded-[2px] border px-4 py-2 text-left text-[15px] transition-colors duration-200 ease-brand";
const chipState = (on: boolean) =>
  on ? "border-champagne bg-champagne text-ink" : "border-hairline bg-transparent text-ivory hover:border-champagne";

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const { lens, setLens } = useLens();
  const navigate = useNavigate();
  const [isOpen, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [preset, setPreset] = useState<Preset>({});
  const [need, setNeed] = useState<string>("");
  const [buyer, setBuyer] = useState<Lens | "other" | "">("");
  const [budget, setBudget] = useState("");
  const [timing, setTiming] = useState("");

  const open = (p: Preset = {}) => {
    setPreset(p);
    setNeed(p.need ?? (lens === "investor" ? "Investment pack" : "Viewing"));
    setBuyer(lens ?? "");
    setStep(1);
    setOpen(true);
    track("enquiry_started", { project: p.project ?? "" });
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lead = {
      need, buyer, budget, timing,
      name: String(f.get("name") ?? ""),
      email: String(f.get("email") ?? ""),
      phone: `${String(f.get("cc") ?? "")} ${String(f.get("phone") ?? "")}`.trim(),
      bestTime: String(f.get("bestTime") ?? ""),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      marketing: f.get("marketing") === "on",
      project: preset.project ?? "",
      note: preset.note ?? "",
      ...getAttribution(),
    };
    // TODO: send `lead` to storage + owner notification (needs Lovable Cloud).
    sessionStorage.setItem("i1-last-lead", JSON.stringify(lead));
    track("enquiry_sent", { need, project: lead.project });
    if (buyer && buyer !== "other") setLens(buyer);
    setOpen(false);
    navigate({ to: "/thank-you" });
  };

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <Sheet open={isOpen} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-full overflow-y-auto border-l border-hairline bg-navy text-ivory p-0 sm:max-w-[480px] [&>button]:hidden">
          <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
            {step > 1 ? (
              <button onClick={() => setStep(step - 1)} className="flex min-h-11 items-center gap-2 text-[15px]"><ArrowLeft className="size-4" /> Back</button>
            ) : <span className="num text-[15px] text-muted-dark">Step 1 of 3</span>}
            {step > 1 && <span className="num text-[15px] text-muted-dark">Step {step} of 3</span>}
            <button onClick={() => setOpen(false)} aria-label="Close" className="grid size-11 place-items-center"><X className="size-5" /></button>
          </div>
          <div className="px-6 py-8">
            <SheetTitle className="font-display text-[34px] leading-tight font-normal">
              {step === 1 ? "How can we help?" : step === 2 ? "Budget and timing" : "Where can we reach you?"}
            </SheetTitle>
            <SheetDescription className="sr-only">A three-step enquiry form.</SheetDescription>
            {preset.project && <p className="mt-2 text-muted-dark">About {preset.project}</p>}

            {step === 1 && (
              <div className="mt-8 space-y-8">
                <fieldset><legend className="mb-3 font-medium">I'd like</legend>
                  <div className="grid grid-cols-2 gap-2">{enquiryNeeds.map((n) => (
                    <button type="button" key={n} aria-pressed={need === n} onClick={() => setNeed(n)} className={`${chip} ${chipState(need === n)}`}>{n}</button>
                  ))}</div></fieldset>
                <fieldset><legend className="mb-3 font-medium">I am</legend>
                  <div className="grid gap-2">{(Object.keys(lenses) as Lens[]).map((k) => (
                    <button type="button" key={k} aria-pressed={buyer === k} onClick={() => setBuyer(k)} className={`${chip} ${chipState(buyer === k)}`}>{lenses[k].panel}</button>
                  ))}
                    <button type="button" aria-pressed={buyer === "other"} onClick={() => setBuyer("other")} className={`${chip} ${chipState(buyer === "other")}`}>Selling or letting</button>
                  </div></fieldset>
                <button onClick={() => setStep(2)} disabled={!need} className="min-h-12 w-full rounded-[2px] bg-brand px-6 text-ivory disabled:opacity-50">Next</button>
              </div>
            )}
            {step === 2 && (
              <div className="mt-8 space-y-8">
                <fieldset><legend className="mb-3 font-medium">Budget</legend>
                  <div className="grid grid-cols-2 gap-2">{budgets.map((b) => (
                    <button type="button" key={b} aria-pressed={budget === b} onClick={() => setBudget(b)} className={`${chip} num ${chipState(budget === b)}`}>{b}</button>
                  ))}</div></fieldset>
                <fieldset><legend className="mb-3 font-medium">Timing</legend>
                  <div className="grid grid-cols-2 gap-2">{timings.map((t) => (
                    <button type="button" key={t} aria-pressed={timing === t} onClick={() => setTiming(t)} className={`${chip} ${chipState(timing === t)}`}>{t}</button>
                  ))}</div></fieldset>
                <button onClick={() => setStep(3)} className="min-h-12 w-full rounded-[2px] bg-brand px-6 text-ivory">Next</button>
              </div>
            )}
            {step === 3 && (
              <form onSubmit={submit} className="mt-8 space-y-5">
                <Field label="Full name" name="name" autoComplete="name" />
                <Field label="Email" name="email" type="email" autoComplete="email" />
                <div><label className="mb-1.5 block text-[15px] font-medium" htmlFor="phone">Phone</label>
                  <div className="grid grid-cols-[96px_minmax(0,1fr)] gap-2">
                    <input aria-label="Country code" name="cc" defaultValue={buyer === "abroad" ? "+91" : "+44"} className="min-h-12 rounded-[2px] border border-hairline bg-transparent px-3 num" />
                    <input id="phone" name="phone" type="tel" required autoComplete="tel-national" className="min-h-12 rounded-[2px] border border-hairline bg-transparent px-3 num" />
                  </div></div>
                <Field label="Best time to call, in your time zone" name="bestTime" required={false} placeholder="e.g. weekdays after 6pm" />
                <label className="flex items-start gap-3 text-[15px] text-muted-dark">
                  <input type="checkbox" name="marketing" className="mt-1 size-5 accent-champagne" />
                  <span>Optional: send me new homes and market updates by email.</span>
                </label>
                <p className="text-[15px] text-muted-dark">We use your details only to answer this enquiry. Read our <a className="underline" href={company.currentSite}>privacy policy</a>.</p>
                <button className="min-h-12 w-full rounded-[2px] bg-brand px-6 text-ivory">Send enquiry</button>
                <p className="border-t border-hairline pt-4 text-[15px] text-muted-dark">What happens next: a named member of our team replies within one working day, at the time you chose.</p>
              </form>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </Ctx.Provider>
  );
}

function Field({ label, name, type = "text", required = true, ...rest }: { label: string; name: string; type?: string; required?: boolean; autoComplete?: string; placeholder?: string }) {
  return (
    <div><label className="mb-1.5 block text-[15px] font-medium" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} {...rest} className="min-h-12 w-full rounded-[2px] border border-hairline bg-transparent px-3" /></div>
  );
}
