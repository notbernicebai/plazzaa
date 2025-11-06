export function take(xs: string, count: number): string {
  return xs.slice(0, count);
}

export function drop(xs: string, count: number): string {
  return xs.slice(count);
}

export function group(xs: string, count: number): string[] {
  if (xs === "") return [];
  const head = take(xs, count);
  const tail = drop(xs, count);
  return [head, ...group(tail, count)];
}

function group3(xs: string): string[] {
  const mod = xs.length % 3;
  const head = take(xs, mod);
  const tail = drop(xs, mod);
  return [head, ...group(tail, 3)];
}

export function formatAmount(amount: number, places: number = 2): string {
  const stringified = amount.toString();
  const [whole, fractional = ""] = stringified.split(".");
  const formattedWhole = group3(whole);
  const formattedFractional = fractional.padEnd(places, "0");
  const decimalOrNot = places === 0 ? "" : ".";
  return `${formattedWhole}${decimalOrNot}${formattedFractional}`;
}
