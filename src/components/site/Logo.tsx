import logoWhite from "@/assets/i1-logo-white.png.asset.json";
import logoMark from "@/assets/i1-logo-mark.png.asset.json";

// Logo files are used exactly as supplied. Only a white-text version exists, so on light
// backgrounds we show the blue circle mark alone, cropped but unaltered.
export function Logo({ onDark }: { onDark: boolean }) {
  return onDark ? (
    <img src={logoWhite.url} alt="i1 Real Estate" width={123} height={40} className="h-10 w-auto" />
  ) : (
    <span className="flex items-center gap-3">
      <img src={logoMark.url} alt="" width={40} height={40} className="h-10 w-10" />
      <span className="text-[15px] font-medium tracking-tight text-midnight">i1 Real Estate</span>
    </span>
  );
}
