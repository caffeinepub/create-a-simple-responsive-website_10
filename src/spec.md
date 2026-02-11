# Specification

## Summary
**Goal:** Add a dedicated Checkout page and route all “BUY NOW” / “Order Sentri Ring Now” CTAs to it, while preserving the existing premium dark luxury-tech theme.

**Planned changes:**
- Create a new Checkout view/page reachable without login, styled to match the current dark theme (dark background, white text, red primary CTAs).
- Update all landing-page “BUY NOW” and “Order Sentri Ring Now” CTAs to navigate to the Checkout view instead of only scrolling to #buy.
- Implement lightweight in-app navigation using a shareable URL mechanism (e.g., hash/query-based) that supports direct linking and browser back/forward, without editing immutable frontend paths (including frontend/src/main.tsx).
- Add an order summary on Checkout for “Sentri Ring” showing the price “₹5,500”.
- Add a basic, accessible checkout form (English labels) with client-side validation and a “Place Order” action that shows an on-screen confirmation state (no payment integration).
- Add a “Back to product” control on Checkout to return to the landing view cleanly.

**User-visible outcome:** Clicking any “BUY NOW” / “Order Sentri Ring Now” button opens a dedicated Checkout page via a shareable URL; users can review the Sentri Ring order summary (₹5,500), enter shipping/contact details with validation, place the order to see a confirmation message, and navigate back to the product landing page using browser controls or an on-page link.
