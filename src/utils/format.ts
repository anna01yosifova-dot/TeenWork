/** Hourly pay, e.g. 14 → "$14/hr", 13.5 → "$13.50/hr". */
export function formatPay(amount: number) {
  return `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}/hr`;
}
