import { describe, expect, it } from "vitest";
import { usdToNativeAmount } from "@/app/lib/prices/usdToNativeAmount";

describe("usdToNativeAmount", () => {
  it("converts USD to SOL using the provided price", () => {
    expect(usdToNativeAmount("150", 150, 9)).toBe("1");
    expect(usdToNativeAmount("75", 150, 9)).toBe("0.5");
  });

  it("converts USD to ETH using the provided price", () => {
    expect(usdToNativeAmount("3000", 3000, 18)).toBe("1");
    expect(usdToNativeAmount("1500", 3000, 18)).toBe("0.5");
  });

  it("supports fractional USD amounts", () => {
    expect(usdToNativeAmount("1.5", 150, 9)).toBe("0.01");
  });

  it("rejects missing or non-positive prices", () => {
    expect(() => usdToNativeAmount("10", 0, 9)).toThrow("Price unavailable");
    expect(() => usdToNativeAmount("10", Number.NaN, 9)).toThrow(
      "Price unavailable"
    );
  });

  it("rejects non-positive amounts", () => {
    expect(() => usdToNativeAmount("0", 150, 9)).toThrow(
      "Amount must be greater than 0"
    );
  });
});
