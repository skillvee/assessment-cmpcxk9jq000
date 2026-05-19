# Auction Policy Engine (APE)

Welcome to the Ads Marketplace team! The Auction Policy Engine is our core service for determining how we rank and price ads in the Instacart marketplace. 

## Overview
APE sits in the critical path of every search request. When a user searches for "strawberries", our Auction Infra service calls APE to determine the pricing floors and relevance weights for available bids before the final winners are selected.

## Quick Setup

1. **Environment**: Copy the example env file:
   bash
   cp .env.example .env
   
2. **Install Dependencies**:
   bash
   npm install
   
3. **Database**: We use Prisma for policy metadata and category configurations.
   bash
   npx prisma db push
   
4. **Development**:
   bash
   npm run dev
   

## Project Structure
- `src/lib/auction/`: Core business logic for floor calculations and bid processing.
- `src/services/`: Integration points with the ML Feature Store and Analytics.
- `docs/`: Architecture diagrams, latency constraints, and incident reports.
- `tests/`: High-fidelity simulation tests for auction outcomes.

## Your Team
- **Priya Sharma** (Staff Software Engineer, Ads Infra): Owner of the 50ms latency budget. Talk to her about performance and observability.
- **Marcus Chen** (Senior Product Manager): Context on revenue trade-offs and category-specific market dynamics.
- **Elena Vance** (Engineering Manager): Overall strategy and experimentation guardrails.

## Important Constraints
- **Latency**: The total logic in `src/lib/auction/` must execute in under 2ms to fit within Priya's 50ms hard limit.
- **Guardrails**: We cannot exceed a 1.5% dip in revenue without VP approval. See `docs/product-requirements.md` for details.

## Useful Commands
- `npm run test`: Run the auction simulation suite.
- `npm run lint`: Check for code style consistency.