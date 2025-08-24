import Big from 'big.js';
import { EXECUTION_FEE, TRANSACTION_FEE } from '../constants';

export function formatWithCommas(value: string) {
  if (!value) return '';

  // Split into whole and decimal parts
  const parts = value.toString().split('.');
  let wholeNumber = parts[0];
  const decimal = parts.length > 1 ? `.${parts[1]}` : '';

  // Add commas to whole number part
  wholeNumber = wholeNumber.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return wholeNumber + decimal;
}

export function formatShortNumber(value: string | number | undefined, decimals = 2): string {
  if (!value) return '0';

  const num = typeof value === 'string' ? parseFloat(value) : value;

  if (isNaN(num)) return '0';

  if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(decimals) + 'B';
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(decimals) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(decimals) + 'K';

  return num.toFixed(decimals);
}

export function compareNumericStrings(a: string, b: string): number {
  const [aInt, aDec = ''] = a.split('.');
  const [bInt, bDec = ''] = b.split('.');

  // Compare integer parts
  if (aInt.length > bInt.length) return 1;
  if (aInt.length < bInt.length) return -1;
  if (aInt !== bInt) return aInt > bInt ? 1 : -1;

  // Compare decimal parts
  const maxDecLength = Math.max(aDec.length, bDec.length);
  const aFull = aDec.padEnd(maxDecLength, '0');
  const bFull = bDec.padEnd(maxDecLength, '0');

  if (aFull > bFull) return 1;
  if (aFull < bFull) return -1;
  return 0;
}

export function subtractServiceFee(amount: string): string {
  const executionFee = EXECUTION_FEE;
  const transactionFee = TRANSACTION_FEE;
  if (!amount || isNaN(Number(amount))) {
    return '0';
  }

  try {
    return Big(amount).minus(executionFee).minus(transactionFee).toString();
  } catch (error) {
    console.error('Invalid input:', error);
    return '0';
  }
}

export const isNotZero = (balance?: string) => {
  if (!balance) return false;

  try {
    return !Big(balance).eq(0);
  } catch {
    return false;
  }
};

export function filterByKeyword<T>(items: T[], keyword: string, fields: (keyof T)[]): T[] {
  const lowerKeyword = keyword.toLowerCase();

  return items.filter((item) =>
    fields.some((field) => {
      const value = item[field];
      return typeof value === 'string' && value.toLowerCase().includes(lowerKeyword);
    })
  );
}
