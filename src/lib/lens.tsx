import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lens } from "@/content/site";

const KEY = "i1-lens";
const fromParam = (v: string | null): Lens | null => {
  if (!v) return null;
  const s = v.toLowerCase();
  if (["first", "first-time", "ftb", "firsthome"].includes(s)) return "first";
  if (["investor", "investing", "invest"].includes(s)) return "investor";
  if (["abroad", "nri", "overseas"].includes(s)) return "abroad";
  return null;
};

type Ctx = { lens: Lens | null; setLens: (l: Lens | null) => void };
const LensCtx = createContext<Ctx>({ lens: null, setLens: () => {} });

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLensState] = useState<Lens | null>(null);
  useEffect(() => {
    const p = fromParam(new URLSearchParams(window.location.search).get("buyer"));
    const stored = fromParam(sessionStorage.getItem(KEY));
    const l = p ?? stored;
    if (l) setLensState(l);
    if (p) sessionStorage.setItem(KEY, p);
  }, []);
  const setLens = (l: Lens | null) => {
    setLensState(l);
    if (l) sessionStorage.setItem(KEY, l);
    else sessionStorage.removeItem(KEY);
  };
  return <LensCtx.Provider value={{ lens, setLens }}>{children}</LensCtx.Provider>;
}
export const useLens = () => useContext(LensCtx);
