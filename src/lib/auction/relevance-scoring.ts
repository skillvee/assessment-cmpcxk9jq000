/**
 * Utilities for handling relevance scores from the ML Feature Store.
 */

export interface BidContext {
  bidAmount: number;
  relevanceScore: number; // Normalized 0.0 to 1.0
  categoryName: string;
}

export function getRelevancePenalty(score: number): number {
  // Currently a simple linear penalty, might need to be more aggressive
  if (score < 0.2) return 2.5;
  if (score < 0.5) return 1.5;
  return 1.0;
}