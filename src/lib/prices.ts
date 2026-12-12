import { absUrl } from './site'

/** Hire price in NZD (excl. GST) by number of holes, then number of days (1–7). Used by the /book estimate. */
export const PRICE_TABLE = {
  1: { 1: 190.0, 2: 304.0, 3: 408.5, 4: 503.5, 5: 589.0, 6: 665.0, 7: 731.5 },
  2: { 1: 260.0, 2: 416.0, 3: 559.0, 4: 689.0, 5: 806.0, 6: 910.0, 7: 1001.0 },
  3: { 1: 338.0, 2: 540.8, 3: 726.7, 4: 895.7, 5: 1047.8, 6: 1183.0, 7: 1301.3 },
  4: { 1: 395.0, 2: 632.0, 3: 849.25, 4: 1046.75, 5: 1224.5, 6: 1382.5, 7: 1520.75 },
  5: { 1: 448.0, 2: 716.8, 3: 963.2, 4: 1187.2, 5: 1388.8, 6: 1568.0, 7: 1724.8 },
  6: { 1: 495.0, 2: 792.0, 3: 1064.25, 4: 1331.75, 5: 1534.5, 6: 1732.5, 7: 1905.75 },
  9: { 1: 575.0, 2: 920.0, 3: 1236.25, 4: 1523.75, 5: 1782.5, 6: 2012.5, 7: 2213.75 },
} as const

type Holes = keyof typeof PRICE_TABLE
type Days = keyof (typeof PRICE_TABLE)[1]

/** Estimate for a hire: whole weeks at the 7-day rate plus the remaining days. 0 for an unknown hole count. */
export const calculatePrice = (holes: number, days: number): number => {
  const row = PRICE_TABLE[holes as Holes]
  if (!row) return 0
  const weeks = Math.floor(days / 7)
  const rest = days % 7
  return weeks * row[7] + (rest > 0 ? row[rest as Days] : 0)
}

/**
 * The two published price bands (site copy since the October sprint).
 * Kept as declared data, not derived from PRICE_TABLE: the two disagree at the edges.
 */
export const PRICE_BANDS = [
  { name: 'Hole in One Challenge', low: 190, high: 500 },
  { name: '3, 6 & 9-Hole Courses', low: 575, high: 2500 },
] as const

export const FROM_PRICE = PRICE_BANDS[0].low
export const TOP_PRICE = PRICE_BANDS[1].high

/** "$190 – $500" */
export const bandRange = (band: (typeof PRICE_BANDS)[number]) => `$${band.low} – $${band.high}`

/** Service `offers` node: the published range, no availability or per-item prices. */
export const aggregateOffer = () => ({
  '@type': 'AggregateOffer',
  priceCurrency: 'NZD',
  lowPrice: FROM_PRICE,
  highPrice: TOP_PRICE,
  url: absUrl('book'),
})
