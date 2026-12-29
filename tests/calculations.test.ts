import { describe, it, expect } from "vitest";
import {
  increase,
  installments,
  deductible,
  bundle,
  normalize,
} from "../src/lib/calculations";
import { destination, offers } from "../src/config/offers";
describe("insurance arithmetic", () => {
  it("annualizes a six-month increase and handles decreases", () => {
    expect(increase(600, 720, 6)).toEqual({
      difference: 120,
      percent: 20,
      monthly: 20,
      annual: 240,
    });
    expect(increase(600, 540, 6).difference).toBe(-60);
  });
  it("rejects undefined percentage changes and invalid periods", () => {
    expect(() => increase(0, 50, 6)).toThrow();
    expect(() => normalize(500, 0, 0)).toThrow();
    expect(() => increase(-1, 20, 6)).toThrow();
    expect(() => bundle(NaN, 20, 30)).toThrow();
  });
  it("includes fees for each installment", () =>
    expect(installments(100, 12, 3, 1150)).toEqual({
      total: 1236,
      annual: 1150,
      difference: 86,
    }));
  it("rejects fractional or nonannual payment counts", () => {
    expect(() => installments(100, 1.5, 0, 100)).toThrow();
    expect(() => installments(100, 13, 0, 100)).toThrow();
  });
  it("caps the contribution at the loss", () => {
    expect(deductible(400, 500)).toEqual({ contribution: 400, remaining: 0 });
    expect(deductible(4000, 500).remaining).toBe(3500);
  });
  it("shows negative bundle savings and normalizes fees once", () => {
    expect(bundle(1000, 2000, 3300).difference).toBe(-300);
    expect(bundle(0, 0, 0).percent).toBe(0);
    expect(normalize(600, 6, 30)).toEqual({ monthly: 105, annual: 1260 });
  });
});
describe("partner routing", () => {
  it("uses all four exact supplied destinations", () => {
    expect(destination("auto")).toBe("https://gocarquotes.com/");
    expect(destination("vehicle")).toBe(
      "https://www.autoquoteguide.com/quote/vehicle-make",
    );
    expect(destination("renewal")).toBe("https://www.autoquotecompass.com");
    expect(destination("home")).toBe(
      "https://www.homeratessaver.com/questionnaire/are-you-a-homeowner",
    );
  });
  it("preserves query strings and rejects unapproved hosts", () => {
    const original = offers.auto.url;
    try {
      offers.auto.url = "https://gocarquotes.com/?approved=value";
      expect(destination("auto")).toContain("?approved=value");
      offers.auto.url = "https://gocarquotes.com.evil.invalid/";
      expect(destination("auto")).toBeNull();
      offers.auto.url = "javascript:alert(1)";
      expect(destination("auto")).toBeNull();
    } finally {
      offers.auto.url = original;
    }
  });
  it("honors activation, state and property restrictions", () => {
    const original = { ...offers.home };
    try {
      offers.home.active = false;
      expect(destination("home")).toBeNull();
      offers.home.active = true;
      offers.home.supportedStates = ["TX"];
      expect(destination("home", "CO")).toBeNull();
      expect(destination("home", "TX", "renter")).toBeNull();
      expect(destination("home", "TX", "homeowner")).not.toBeNull();
    } finally {
      Object.assign(offers.home, original);
    }
  });
});
