/**
 * Calculates parcel charge:
 * ₹50 base + ₹20 per kg, multiplied by 1.5 for express, rounded to nearest rupee.
 */
function calculateCharge(weightKg, serviceType = 'standard') {
  const baseCharge = 50 + 20 * weightKg;
  const multiplier = serviceType === 'express' ? 1.5 : 1;
  return Math.round(baseCharge * multiplier);
}

module.exports = calculateCharge;
