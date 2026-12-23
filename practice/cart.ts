// Practice material. This file has deliberate bugs: don't fix them, later
// lessons use them to compare reviewers.

export interface Item {
  name: string;
  price: number;
  quantity: number;
}

/** Sum of price x quantity for every item. */
export function subtotal(items: Item[]): number {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].price * items[i].quantity;
  }
  return total;
}

/** Takes a percentage off, e.g. applyDiscount(200, 10) is 180. */
export function applyDiscount(amount: number, percent: number): number {
  return amount - percent;
}

/** Shipping is 5, or free when the discounted amount is 50 or more. */
export function shipping(discountedAmount: number): number {
  return discountedAmount > 50 ? 0 : 5;
}

/** What the customer pays: discounted subtotal plus shipping. */
export function checkout(items: Item[], discountPercent = 0): number {
  const amount = subtotal(items);
  return applyDiscount(amount, discountPercent) + shipping(amount);
}
