import { describe, expect, it } from "vitest";
import { grossYield, stampDuty } from "../lib/stamp-duty";

describe("stamp duty at £144,500 (brief test cases)", () => {
  it("first-time buyer pays £0", () => {
    expect(stampDuty(144_500, { firstTime: true, additional: false, nonResident: false })).toBe(0);
  });
  it("investor (more than one home) pays £7,615", () => {
    expect(stampDuty(144_500, { firstTime: false, additional: true, nonResident: false })).toBe(7_615);
  });
  it("non-resident investor pays £10,505", () => {
    expect(stampDuty(144_500, { firstTime: false, additional: true, nonResident: true })).toBe(10_505);
  });
});

describe("stamp duty rules", () => {
  it("first-time relief does not apply above £500,000", () => {
    expect(stampDuty(510_000, { firstTime: true, additional: false, nonResident: false })).toBe(
      stampDuty(510_000, { firstTime: false, additional: false, nonResident: false }),
    );
  });
  it("first-time buyer pays 5% above £300,000", () => {
    expect(stampDuty(350_000, { firstTime: true, additional: false, nonResident: false })).toBe(2_500);
  });
  it("standard rate at £250,000 is £2,500", () => {
    expect(stampDuty(250_000, { firstTime: false, additional: false, nonResident: false })).toBe(2_500);
  });
});

it("gross yield is annual rent divided by price", () => {
  expect(grossYield(1000, 200_000)).toBeCloseTo(6);
});
