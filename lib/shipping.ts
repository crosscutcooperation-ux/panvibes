/** Worldwide coverage confirmed by the owner on 2 December 2026; these are primary markets. */
export const shippingMarkets = [
  { name: 'India', latitude: 19, longitude: 73, schemaType: 'Country' },
  { name: 'UK', latitude: 54, longitude: -2, schemaType: 'Country' },
  { name: 'USA', latitude: 39, longitude: -98, schemaType: 'Country' },
  { name: 'Europe', latitude: 52, longitude: 19, schemaType: 'Place' },
  { name: 'UAE', latitude: 24.4, longitude: 54.4, schemaType: 'Country' },
] as const;

export const shippingMarketList = 'Worldwide · Primary: ' + shippingMarkets.map(market => market.name).join(' / ');
// Legacy destination alias retained for stored enquiries.
export const otherEnquiryDestination = 'Any other';
export function normalizeEnquiryDestination(value: string): string {
  return value.trim().toLowerCase() === otherEnquiryDestination.toLowerCase() ? otherEnquiryDestination : normalizeShippingMarket(value);
}
export const shippingCoverage = 'We serve buyers worldwide, with primary focus on India, UK, USA, Europe & UAE.';
export const shippingAreaSchema = [{ '@type': 'Place', name: 'Worldwide' }];

export function normalizeShippingMarket(value: string): string {
  const aliases: Record<string, string> = { india: 'India', ind: 'India', in: 'India', uk: 'UK', gb: 'UK', 'united kingdom': 'UK', usa: 'USA', us: 'USA', 'united states': 'USA', 'united states of america': 'USA', europe: 'Europe', eu: 'Europe', uae: 'UAE', ae: 'UAE', 'united arab emirates': 'UAE' };
  return aliases[value.trim().toLowerCase()] || '';
}
