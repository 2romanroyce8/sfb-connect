# Agency workspace release — December 5, 2026

Canonical checkout: work/crm-release. Production repository: 2romanroyce8/sfb-connect.

## Included

- Existing agency membership, session writes and row-level security retained.
- Navigation: Home, Demos, Trade Library, Clients, Orders, Portal, Branding, Usage, Settings. Existing sales and billing screens remain linked in Settings.
- Five-step builder saves component order and bounded agent configuration into the existing project config field. Published links render that configuration. Agent language/instructions are configuration only until enabled by provider support.
- One guided public walkthrough with trade scenarios, autoplay, live pause points, chapter jumps, replay, visibility pause and reduced-motion final state.
- Fictional CRM and booking scenes; no real external actions from those scenes.
- Existing live voice path retained. Availability is checked; AI/recording disclosure appears on screen and at call initiation. Microphone cleanup handles navigation during connection.
- Scope calculation uses agency-entered hours and rate, never an invented fulfillment price. Existing order stages/checklists remain the operational flow.
- Trade playbooks, usage availability and portal feature placeholders.
- Shared prospect and client footers show the owning agency, without SFB promotion.

## Explicitly not production integrations

Chat model, portal file storage, secure account sharing, portal messaging, preview approvals, and portal payments remain labeled as unconnected. Voice is conditional on the existing configured provider; an end-to-end spoken call was not verified during this release. The CRM and booking in the walkthrough are sample illustrations, not connected CRM writes or calendar bookings.

Pending decisions remain visible: launch trades, provider choice, pricing, caps/live-saved allowances, ETM access, build rates/packages, delivery deadlines/revisions and phase order. Existing enforcement is retained; no new prices or charges are introduced.

## Verification

- TypeScript and production compilation passed. Local export of the unrelated /business page requires the existing Supabase environment, absent from this checkout.
- Hosted Vercel preview built successfully with deployed configuration; final revision must also pass before merge.
- Four new configuration tests passed: defaults, ordering/filtering/deduplication, empty component selection and bounded agent fields.
- Browser verified chapter jumps, chat pause, Continue to voice, Continue to CRM and pause/replay controls.
- Browser verified five builder steps, fictional name, component reorder, options and final review; estimate 10 hours × $50 = $500, $800 selling price = $300 estimated margin.
- No real records were created for UI testing. Temporary UI route removed before publication.
- The browser viewport override did not change the actual 1280px viewport, so a phone-sized rendering was not verified.
- Wider pre-existing tests include date-dependent scheduling assertions, sender-template assertions and a percent-encoded path issue; they are not claimed green.

## Branding follow-up requested by Roman

Matched the currently visible Lumina Sales typography and neutral palette: Inter text, locally bundled Geist headings, white/light-gray surfaces, charcoal controls and muted blue/clay/gold gradients. Rebuilt pricing as two adjacent platform/fulfillment panels and shared it between the homepage and /pricing. Kept SFB identity and its existing published $49 plan; did not adopt Lumina's usage caps or product claims. Superseded layered marketing palette rules were replaced at source.
