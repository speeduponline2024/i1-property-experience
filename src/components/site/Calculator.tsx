import { useEffect, useState } from "react";
import { company } from "@/content/site";
import { useLens } from "@/lib/lens";
import { gbp, monthlyPayment, stampDuty } from "@/lib/stamp-duty";
import { useEnquiry } from "./Enquiry";

export function Calculator({ initialPrice = 144_500 }: { initialPrice?: number }) {
  const { lens } = useLens();
  const { open } = useEnquiry();
  const [price, setPrice] = useState(initialPrice);
  const [depositPct, setDepositPct] = useState(10);
  const [rate, setRate] = useState(company.startingRate);
  const [term, setTerm] = useState(25);
  const [firstTime, setFirstTime] = useState(false);
  const [additional, setAdditional] = useState(false);
  const [nonResident, setNonResident] = useState(false);

  useEffect(() => {
    setFirstTime(lens === "first");
    setAdditional(lens === "investor" || lens === "abroad");
    setNonResident(lens === "abroad");
  }, [lens]);

  const duty = stampDuty(price, { firstTime, additional, nonResident });
  const deposit = Math.round((price * depositPct) / 100);
  const monthly = monthlyPayment(price - deposit, rate, term);

  const box = "flex min-h-11 items-center gap-3 text-[15px]";
  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <label htmlFor="price" className="block text-graphite">Home price</label>
        <output htmlFor="price" className="num mt-1 block font-display text-[56px] leading-none lg:text-[80px]">{gbp(price)}</output>
        <input id="price" type="range" min={65_000} max={450_000} step={500} value={price} onChange={(e) => setPrice(Number(e.target.value))}
          className="mt-6 h-11 w-full accent-brand" aria-valuetext={gbp(price)} />
        <div className="num flex justify-between text-[14px] text-graphite"><span>£65,000</span><span>£450,000</span></div>

        <fieldset className="mt-8 border-t border-stone pt-6"><legend className="sr-only">Your situation</legend>
          <label className={box}><input type="checkbox" className="size-5 accent-brand" checked={firstTime} onChange={(e) => { setFirstTime(e.target.checked); if (e.target.checked) setAdditional(false); }} />First-time buyer</label>
          <label className={box}><input type="checkbox" className="size-5 accent-brand" checked={additional} onChange={(e) => { setAdditional(e.target.checked); if (e.target.checked) setFirstTime(false); }} />More than one home</label>
          <label className={box}><input type="checkbox" className="size-5 accent-brand" checked={nonResident} onChange={(e) => setNonResident(e.target.checked)} />Not UK resident</label>
        </fieldset>
        <div className="mt-6 grid grid-cols-3 gap-3">
          <Num label="Deposit %" value={depositPct} onChange={setDepositPct} min={0} max={100} />
          <Num label="Rate %" value={rate} onChange={setRate} min={0} max={15} step={0.1} />
          <Num label="Term (years)" value={term} onChange={setTerm} min={5} max={40} />
        </div>
      </div>
      <div className="lg:col-span-5 lg:col-start-8">
        <dl aria-live="polite" className="divide-y divide-stone border-y border-stone">
          <Row k="Stamp duty" v={gbp(duty)} />
          <Row k={`Deposit (${depositPct}%)`} v={gbp(deposit)} />
          <Row k="Monthly mortgage payment" v={gbp(monthly)} big />
        </dl>
        <p className="mt-4 text-[15px] text-graphite">Estimate only, not tax or mortgage advice. England rates as of 8 December 2026.</p>
        <button onClick={() => open({ need: "Brochure", note: `Cost breakdown at ${gbp(price)}` })} className="mt-8 min-h-12 rounded-[4px] bg-brand px-7 text-porcelain">Send me this breakdown</button>
        <p className="mt-3 text-[15px] text-graphite">We'll email the figures and a named adviser will offer a free call.</p>
      </div>
    </div>
  );
}

function Row({ k, v, big }: { k: string; v: string; big?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 py-5">
      <dt className="text-graphite">{k}</dt>
      <dd className={`num text-right ${big ? "font-display text-[40px] leading-none" : "text-[24px]"}`}>{v}</dd>
    </div>
  );
}
function Num({ label, value, onChange, ...r }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step?: number }) {
  return (
    <label className="block text-[14px] text-graphite">{label}
      <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} {...r}
        className="num mt-1 min-h-12 w-full rounded-[4px] border border-stone bg-transparent px-3 text-[17px] text-midnight" />
    </label>
  );
}
