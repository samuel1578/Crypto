# UI/UX Revamp Sprint

## Sprint goal

Adapt the visual direction of [Paul Smith Legal](https://paulsmithlegal.com) for Crypto Recovery: a calm, confident palette, editorial spacing, clear typography, and restrained accents. Preserve Crypto Recovery's identity, content, claims, and user flows.

Work only on the built homepage and pricing page in this sprint. Complete and verify each task before starting the next one.

## Design guardrails

- Take inspiration from the reference's warm light surfaces, dark ink/navy, muted gold accents, spacious layouts, and clear headline hierarchy. Do not copy its logo, text, imagery, or exact page composition.
- Keep all existing Crypto Recovery copy and meaning unchanged, including pricing terms, recovery limitations, trust and safety disclosures, and calls to action, except for the requested hero-eyebrow removal and verified partner-name replacement from Blockchain.com to Trezor.
- Retain the current pages' information architecture, routes, metadata, and user flows. The approved hero adjustment keeps desktop scrollytelling and uses static in-flow scenes on mobile.
- Keep the existing light/dark theme capability and provide readable contrast in both themes.
- Do not build or redesign other routes as part of this sprint.

## Ordered work

### 0. Record the baseline

- [x] Capture the current homepage and pricing page at desktop and mobile sizes.
- [x] Record the existing section order, content, primary actions, and interactive behavior for both pages.
- [x] Note the current build/test command and baseline result.
- **Done when:** baseline notes are sufficient to compare content, layout, and behavior after the redesign.

#### Baseline record

- Captured both pages in the browser at **1440 × 900** and **390 × 844**, in light theme. The homepage was also observed in dark theme.
- **Homepage order:** announcement banner and navigation; three-scene scroll-driven hero; partner proof; recovery services; recovery scope; four-step scroll-driven process with a static presentation and service disclosure; testimonials; assessment call to action; FAQ; newsletter and footer.
- **Homepage actions and interactions:** “Start a recovery” and “Start a free assessment” lead to `/assessment`; “See how it works” leads to `#process`; testimonials link to `/testimonials`. Navigation has Wallets and Blockchains dropdowns, a mobile drawer, and a light/dark toggle. Hero and process scenes respond to scrolling; the FAQ is an accordion. The assessment entry point describes a four-step, draft-saving flow; its privacy warning says not to enter a full recovery phrase, private key, or password.
- **Pricing order:** pricing introduction; responsive 100% → 80%/20% fee-flow diagram; three pricing principles; pricing FAQ; assessment call to action; newsletter and footer.
- **Pricing actions and interactions:** “Start a free assessment” leads to `/assessment`; “Ask us directly” leads to `/contact`. The fee-flow diagram changes to stacked cards at mobile size. Pricing FAQ is an accordion.
- **Shared content to preserve:** anti-impersonation notice; non-custodial and no-upfront-fee claims; 20% success fee and its caveats; recovery-not-guaranteed and stolen-crypto limitations; privacy/safety disclosures; footer links and newsletter form.
- **Interaction spot-check:** mobile navigation opened and closed on both pages; a second FAQ item expanded on both pages and the original first item was restored. Light/dark toggle rendered in both page shells.
- **Build baseline:** `pnpm run build` passed on Next.js 16.4.6. Next emitted the existing warning that `metadataBase` is unset when resolving Open Graph images; it used `http://localhost:3000`. The package exposes `dev`, `build`, and `start` scripts.

### 1. Establish the visual foundation

- [x] Define the adapted palette and semantic color roles in `app/car-tokens.css`.
- [x] Update typography, spacing, borders, radii, and elevation tokens only as needed for the agreed direction.
- [x] Check light and dark theme values, focus visibility, and text contrast.
- **Verify:** inspect both themes and confirm token changes do not break controls or shared components.
- **Done when:** the foundation is consistent and ready to be applied to the two target pages.

#### Sprint 1 record

- Replaced the bright blue/orange ramp with muted navy, warm neutrals, and muted gold. Updated semantic text, surface, border, action, and focus roles for both light and dark themes.
- Tightened shared corner-radius tokens (6/10/16/24px to 4/8/12/20px). Kept the existing 4px spacing grid, TASA Orbiter and IBM Plex Mono font families, type scale, and already-subtle shadow values.
- Added distinct dark-theme navy/slate values and a gold focus ring. The focus ring was observed on the pricing FAQ while navigating by keyboard.
- **Contrast spot-check:** light text/accent combinations measured 4.88:1 or higher; dark text/link/focus combinations measured 4.77:1 or higher. These include the muted text, CTA label, dark-mode checkbox mark, and focus ring.
- **Control spot-check:** mobile navigation opened and closed; FAQ items expanded and returned to their initial state in both themes. Both pages were visually inspected at desktop and mobile sizes.
- **Build:** `pnpm run build` passed. As in the baseline, Next reported the existing missing-`metadataBase` warning and skipped type validation. Homepage and pricing returned HTTP 200 after the build.

### 2. Restyle shared chrome and homepage opening

- [x] Adapt the announcement banner, navigation, theme toggle, mobile menu, buttons, and footer to the new visual system.
- [x] Redesign the three-scene hero; remove its eyebrow, keep desktop scrollytelling, and use three static in-flow image/copy scenes on mobile without sticky pinning or scroll-driven updates. Preserve all scene copy, objects, calls to action, promise, and desktop counter/progress.
- [x] Redesign the partner proof section as a responsive trust module; preserve the verified Trezor attribution/link, 62.5% recovery figure, no-upfront-fee wording, and tooltips.
- [x] Preserve every other existing label, destination, disclosure, newsletter control, and menu interaction.
- [x] Check the shared chrome, hero, and partner proof section at desktop/mobile sizes, in both themes, and with keyboard navigation.
- **Verify:** links, menu open/close behavior, theme switching, focus states, footer content, all three hero scenes, and partner proof tooltips remain usable.
- **Done when:** shared chrome, hero layout, and partner proof redesign are complete and verified before the remaining page-section work begins.

#### Sprint 2 record

- Restyled the announcement banner, navigation, theme toggle, buttons, mobile drawer, and footer while preserving labels, routes, disclosures, newsletter behavior, and menu interactions.
- Removed the hero eyebrow and rebuilt the desktop as a split editorial scene. Desktop scroll positions still select each of the three scenes and update the counter/progress. Mobile now renders all three scenes as fixed image-and-copy cards in normal document flow; it does not pin the hero or attach scroll-driven updates. The copy, images, calls to action, and recovery promise remain present.
- Reworked the partner proof band into a responsive card layout and replaced Blockchain.com with the user-confirmed official Trezor partner attribution. The local Trezor image loads, the link points to `https://trezor.io/`, and the 62.5% figure, no-upfront-fee wording, and both tooltips remain.
- **Responsive/theme checks:** inspected mobile at 320 × 720 and 390 × 844, and desktop at 1440 × 900. No horizontal overflow was observed. Checked the mobile static layout in light and dark themes, the partner cards in both themes, keyboard focus on the Trezor link, and both partner tooltips. Resizing mobile → desktop restored the desktop story; all three desktop scenes and progress values were verified.
- **Shared interaction checks:** desktop dropdown, mobile drawer and Escape close, theme toggle, newsletter success behavior, and existing footer links were checked; the prior local-only newsletter disclosure remained unchanged.
- **Build/type check:** `pnpm run build` and `pnpm exec tsc --noEmit` passed. Next emitted the existing missing-`metadataBase` warning. Homepage and pricing both returned HTTP 200 after the build.

### 3. Complete the homepage

Finish and verify each item before moving to the next:

- [ ] **Services and scope:** restyle services and scope sections without changing their content or sequence.
- [ ] **Process:** restyle the process experience and its disclosure; preserve all recovery terms and motion behavior.
- [ ] **Social proof and conversion:** restyle testimonials, assessment, and FAQ; preserve form behavior, copy, and actions.
- [ ] **Homepage review:** check the full page at desktop/mobile and in both themes; verify section order and all copy against the baseline.
- **Done when:** the entire homepage feels cohesive and all existing content and interactions pass review.

### 4. Complete the pricing page

Finish and verify each item before moving to the next:

- [ ] **Pricing hero:** restyle the headline and introduction without changing their wording or promise.
- [ ] **Fee explanation:** restyle the 80/20 fee-flow diagram and its mobile presentation; retain all percentages, caveats, and labels.
- [ ] **Principles and FAQ:** restyle the pricing principles and accordion; preserve all answers and interactions.
- [ ] **Conversion section:** restyle the final assessment call to action; preserve the copy and destination.
- [ ] **Pricing review:** check the full page at desktop/mobile and in both themes; verify all pricing claims against the baseline.
- **Done when:** the complete pricing page is cohesive, accurate, and usable at all supported sizes.

### 5. Final validation and handoff

- [ ] Compare both finished pages with the baseline and confirm no copy, sections, routes, metadata, or actions were lost or reinterpreted.
- [ ] Check keyboard access, visible focus, contrast, responsive layouts, and reduced-motion behavior.
- [ ] Run the project's build and any relevant available checks.
- [ ] Resolve issues caused by the redesign and repeat the affected checks.
- **Done when:** both pages build, their existing flows work, and the final design meets the guardrails above.

## Out of scope

- New pages, new copy, or changes to the service model or pricing terms.
- Redesigning unbuilt routes or changing their content.
- Reusing Paul Smith Legal branding, assets, copy, or proprietary layout details.
