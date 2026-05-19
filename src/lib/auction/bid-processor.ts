import { calculateFloor } from './floor-calculator';
import { BidContext } from './relevance-scoring';

export interface AuctionResult {
  isQualified: boolean;
  appliedFloor: number;
  reason?: string;
}

/**
 * Main entry point for the Auction Policy Engine.
 * Called by the Ads Infra team for every candidate bid.
 */
export async function processBid(context: BidContext, baseFloor: number): Promise<AuctionResult> {
  const startTime = performance.now();
  
  const floor = await calculateFloor(context, baseFloor);
  const isQualified = context.bidAmount >= floor;

  const duration = performance.now() - startTime;
  
  // TODO: Add Priya's requested observability metrics
  // if (duration > 2) console.warn(`Latency Warning: ${duration}ms`);

  return {
    isQualified,
    appliedFloor: floor,
    reason: isQualified ? undefined : 'INSUFFICIENT_BID_FOR_RELEVANCE'
  };
}