# Specification

## Summary
**Goal:** Add an affiliate link “click-out” purchase flow so customers buy products on external retailer sites instead of an on-site checkout.

**Planned changes:**
- Extend the backend Product model to include an affiliate purchase URL and return it from existing product query methods.
- Update seeded sample products to include non-empty, valid-looking affiliate URLs.
- Update frontend catalog types and product pages to display a prominent external “Buy” button that opens the affiliate URL in a new tab with safe link attributes.
- Refocus cart and checkout screens to an affiliate flow: remove shipping/payment collection and provide clear outbound retailer actions with English explanatory text.

**User-visible outcome:** Users can browse products and click a “Buy” call-to-action from product pages (and from the cart/checkout flow) to open an external retailer link in a new tab to complete their purchase.
