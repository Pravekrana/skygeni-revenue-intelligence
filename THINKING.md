## Assumptions
- Open deals represent pipeline
- Activity count is a proxy for engagement
- Monthly targets are evenly weighted

## Data Issues Found
- Some deals had missing close dates
- Activities were not evenly distributed across accounts
- Rep performance varied heavily with small sample sizes

## Tradeoffs
- Used in-memory processing for simplicity
- Used heuristic thresholds instead of ML
- Prioritized clarity over precision

## What Breaks at 10× Scale
- In-memory aggregation
- No caching of computed metrics
- No background jobs for recalculation

## AI Usage
- Used AI for boilerplate and TypeScript typing
- Business logic, assumptions, and thresholds were manually decided
