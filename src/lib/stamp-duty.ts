// England residential SDLT, rates as of 8 December 2026 (from the brief).
export type DutyFlags = { firstTime: boolean; additional: boolean; nonResident: boolean };

const STANDARD: Array<[number, number]> = [
  [125_000, 0], [250_000, 0.02], [925_000, 0.05], [1_500_000, 0.1], [Infinity, 0.12],
];
const FIRST_TIME: Array<[number, number]> = [[300_000, 0], [500_000, 0.05]];

function banded(price: number, bands: Array<[number, number]>): number {
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of bands) {
    if (price <= lower) break;
    tax += (Math.min(price, upper) - lower) * rate;
    lower = upper;
  }
  return tax;
}

export function stampDuty(price: number, flags: DutyFlags): number {
  if (price <= 0) return 0;
  const useFirstTime = flags.firstTime && !flags.additional && price <= 500_000;
  let tax = banded(price, useFirstTime ? FIRST_TIME : STANDARD);
  if (flags.additional) tax += price * 0.05;
  if (flags.nonResident) tax += price * 0.02;
  return Math.round(tax);
}

export function monthlyPayment(loan: number, annualRatePct: number, years: number): number {
  if (loan <= 0 || years <= 0) return 0;
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return loan / n;
  return (loan * r) / (1 - Math.pow(1 + r, -n));
}

export function grossYield(monthlyRent: number, price: number): number {
  if (price <= 0) return 0;
  return ((monthlyRent * 12) / price) * 100;
}

export const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
