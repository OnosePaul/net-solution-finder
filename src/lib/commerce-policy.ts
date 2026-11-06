export const DELIVERY_ESTIMATE = 'Lagos: 1–2 working days; outside Lagos: 3–5 working days after availability is confirmed. Procurement lead time and delivery fees are confirmed separately on WhatsApp before payment.';
export const OUTSIDE_LAGOS_REGIONS = ['Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Federal Capital Territory', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'];

export function shippingEstimates() {
  const ship = (minValue: number, maxValue: number, regions: string[]) => ({
    '@type': 'OfferShippingDetails',
    shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'NG', addressRegion: regions },
    deliveryTime: { '@type': 'ShippingDeliveryTime', transitTime: { '@type': 'QuantitativeValue', minValue, maxValue, unitCode: 'DAY' } },
  });
  // No separate handling duration or fixed fee is verified. Do not invent either.
  return [ship(1, 2, ['Lagos']), ship(3, 5, OUTSIDE_LAGOS_REGIONS)];
}