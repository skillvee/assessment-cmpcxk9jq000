# Auction Pipeline Architecture

## Flow
1. **Query Ingress**: Search service sends request to Ads Infra.
2. **Candidate Retrieval**: We fetch top 50 relevant ad candidates.
3. **Policy Evaluation (APE)**: 
   - Path: `src/lib/auction/bid-processor.ts` calls `floor-calculator.ts`.
   - **CRITICAL**: This step must complete in <2ms.
4. **Final Auction**: Generalized Second Price (GSP) auction runs using calculated floors.

## Known Gaps
- Current floors are static (see `CategoryPolicy` model).
- High-bid, low-relevance ads are winning due to a lack of a "soft floor" that scales with predicted CTR.
- No mechanism to adjust floors based on category bid density (e.g., 'Organic Produce' vs 'Soda').