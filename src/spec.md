# Specification

## Summary
**Goal:** Add a business manager dashboard for admins to track enrollment metrics and revenue across all families.

**Planned changes:**
- Create backend data models for storing enrollment and revenue metrics per family
- Add backend queries to retrieve aggregated business metrics (total enrolled users, total revenue, MRR, growth rates)
- Create a new BusinessManager page with stat cards displaying key metrics (total enrolled people, total families, total revenue, MRR)
- Add enrollment trends chart showing user growth over the last 12 months
- Add revenue trends chart showing monthly revenue breakdown
- Add data table listing all families with enrollment date, member count, subscription status, and revenue
- Add React Query hooks for fetching business metrics data
- Add BusinessManager navigation tab visible only to admin users

**User-visible outcome:** Admins can access a new Business Manager dashboard that displays enrollment and revenue metrics, trends over time, and a detailed family list with key statistics.
