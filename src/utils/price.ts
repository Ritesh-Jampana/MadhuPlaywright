export function toCents(price: string): number {
  const match = /^\$(\d+)\.(\d{2})$/.exec(price);
  if (!match) {
    throw new Error(`Invalid price: ${price}`);
  }

  return Number(match[1]) * 100 + Number(match[2]);
}
