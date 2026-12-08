import { decimalToAtomicUnits } from "@/app/lib/utils/send/sendAmountUtils";

const PRICE_SCALE = 8;

const formatAtomicUnits = (atomic: bigint, decimals: number): string => {
  const base = 10n ** BigInt(decimals);
  const whole = atomic / base;
  const fraction = atomic % base;
  if (fraction === 0n) {
    return whole.toString();
  }

  return `${whole.toString()}.${fraction
    .toString()
    .padStart(decimals, "0")
    .replace(/0+$/, "")}`;
};

/** Convert a USD decimal string to a native SOL/ETH amount string. */
export const usdToNativeAmount = (
  usdAmount: string,
  priceUsd: number,
  decimals: number
): string => {
  if (!(priceUsd > 0) || !Number.isFinite(priceUsd)) {
    throw new Error("Price unavailable");
  }

  const usdAtomic = decimalToAtomicUnits(usdAmount, PRICE_SCALE);
  if (usdAtomic <= 0n) {
    throw new Error("Amount must be greater than 0");
  }

  const priceAtomic = BigInt(Math.round(priceUsd * 10 ** PRICE_SCALE));
  if (priceAtomic <= 0n) {
    throw new Error("Price unavailable");
  }

  const nativeAtomic =
    (usdAtomic * 10n ** BigInt(decimals)) / priceAtomic;

  if (nativeAtomic <= 0n) {
    throw new Error("Amount must be greater than 0");
  }

  return formatAtomicUnits(nativeAtomic, decimals);
};
