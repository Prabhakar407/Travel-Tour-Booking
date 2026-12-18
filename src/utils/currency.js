const USD_TO_INR = 84;

export function formatPrice(priceUSD, currency = 'USD') {
  if (currency === 'INR') {
    const inr = Math.round((priceUSD * USD_TO_INR) / 100) * 100;
    return `₹${inr.toLocaleString('en-IN')}`;
  }
  return `$${Math.round(priceUSD).toLocaleString('en-US')}`;
}
