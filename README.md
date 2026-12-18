# The Mukhian Homestay — Guest Companion

Mobile-first digital guest companion built with Next.js App Router, TypeScript strict mode, and static export (`output: 'export'`). Designed for guests scanning a physical QR code at the homestay to quickly access meal timings, kitchen menu items, Wi-Fi details, house guidelines, and host contact information.

## Implementation Status (Phase 01 Complete)

- **Route Architecture**:
  - `/` — Welcome screen (outside persistent guest navigation shell, with legacy single-page hash redirect compatibility)
  - `/home` — Guest dashboard
  - `/kitchen` — Meal timings (`Asia/Kolkata`) and verified kitchen menu
  - `/wifi` — Wi-Fi network information (`TheMukhianHomestay`) and clipboard tools
  - `/guide` — Full guest guidelines and check-out rules
  - `/help` — Host assistance (`Managed by The Mukhian Family` · `8250581797`) and optional external links
- **Design System**:
  - Modern heritage CSS tokens in `styles/tokens.css` with forest green, heritage gold, warm timber, and contextual mountain-inspired accents
  - Manrope display typography and DM Sans interface typography loaded from local Fontsource assets
- **Photography Manifest**:
  - 8 verified WebP property images under `public/images/property/` catalogued in `content/photography.ts` with verified intrinsic dimensions, focal positions, and screen usage
  - Original homestay logo preserved at `public/images/brand/mukhian-logo.png`

## Verified Content Notes

1. **Maggi (Plain) Pricing (Resolved)**: Per host confirmation, base `Maggi (Plain)` is `₹50`, with interactive add-ons `Extra Veggies` (`+₹30`) and `Egg` (`+₹30`) displayed as `50+30` (`₹80`) and `50+30+30` (`₹110`).
2. **Wi-Fi Password**: The verified network credentials and supplied QR image are configured in `content/property.ts`; the page provides password visibility and copy controls.
3. **Kitchen Timing Semantics**: Dish cut-offs (`Before 12 P.M`, `Before 2 P.M`, `Before 5 P.M`, `Before 7 P.M`, `8 A.M to 7 P.M`) are preserved verbatim alongside confirmed preparation durations (`10`, `20`, `30` minutes) without inventing unverified cut-off rules.
4. **Optional External Links**: Verified Google Maps, Google review, Instagram, and Facebook links are configured in `content/property.ts`. WhatsApp remains unconfigured until a verified URL is supplied.

## Commands

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint .
npm run build       # static export build to out/
```
