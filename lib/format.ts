/**
 * GBP and number formatting helpers. Centralised so the same locale and
 * digit conventions appear everywhere donations are displayed.
 */

const gbpFormatter = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const gbpFormatterPence = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatter = new Intl.NumberFormat("en-GB");

export const formatGbp = (amountGbp: number): string =>
  Number.isInteger(amountGbp)
    ? gbpFormatter.format(amountGbp)
    : gbpFormatterPence.format(amountGbp);

export const formatNumber = (value: number): string =>
  numberFormatter.format(value);

export const gbpToPence = (amountGbp: number): number =>
  Math.round(amountGbp * 100);

export const penceToGbp = (amountPence: number): number =>
  amountPence / 100;
