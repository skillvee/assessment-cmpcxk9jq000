# Product Requirements: Relevance-Aware Pricing

## Problem Statement
We are seeing a trend of "relevance leakage." Brands are bidding high on unrelated keywords to gain shelf space, which hurts the user experience and long-term search CTR.

## Goals
1. Increase Search CTR by at least 5%.
2. Limit short-term revenue dip to <1.5%.
3. Maintain a 'Zero-Result' rate of <2% in low-density categories.

## Proposed Solution
Implement a `Soft Floor`. Instead of a fixed $0.50 floor, the floor should be a function of the bid's relevance score. 
`DynamicFloor = BaseFloor / RelevanceScore^alpha` (where alpha is a tuning parameter).