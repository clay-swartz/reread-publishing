# Partner portals

Use the Steelebird brand header as a persistent, opaque sticky header at the top of the viewport on all new partner, artist, and agreement portals. Apply `position: sticky; top: 0; z-index: 100` to the outer site header, not to in-page section headings; give it the page's opaque background, reserve its normal layout space, and offset anchor destinations by the header height. Ensure mobile and print layouts work (hide the site header for print). For standalone HTML, use the `.sb-portal-header` pattern from Jet Purdie's portal. For server-rendered agreement portals, implement the same behavior in the outer header without changing authentication, document terms, or export controls.

Use compact, consistent components and avoid redundant section labels and editorial qualifiers.

## Structured detail component

Use `/steelebird/portal-components.css` and the `sb-detail-component` markup from Jet's portal for project assignments and other structured details. Keep the heading outside the panel, render short label/value fields in `sb-detail-component__fields` (a definition list), and longer labeled text in `sb-detail-component__body`. This is the shared component, not a bespoke colored hero; populate the fields with the relevant project's data. Four short fields and three long fields are the default desktop layout, collapsing responsively on mobile. No decorative status badges or custom colors.
