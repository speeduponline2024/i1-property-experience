import { lenses, type Lens } from "@/content/site";
import { useLens } from "@/lib/lens";

export function LensSwitch({ onDark = false }: { onDark?: boolean }) {
  const { lens, setLens } = useLens();
  return (
    <div role="radiogroup" aria-label="How are you buying?" className={`inline-grid w-full grid-cols-3 rounded-[4px] border p-1 sm:w-auto ${onDark ? "border-porcelain/25 bg-midnight/60 backdrop-blur-sm" : "border-stone"}`}>
      {(Object.keys(lenses) as Lens[]).map((k) => {
        const on = lens === k;
        return (
          <button key={k} role="radio" aria-checked={on} onClick={() => setLens(on ? null : k)}
            className={`min-h-11 rounded-[3px] px-3 text-[14px] leading-tight transition-colors duration-200 ease-brand sm:px-5 sm:text-[15px] ${
              on ? "bg-brand text-porcelain" : onDark ? "text-porcelain/80 hover:text-porcelain" : "text-graphite hover:text-midnight"}`}>
            {lenses[k].label}
          </button>
        );
      })}
    </div>
  );
}
