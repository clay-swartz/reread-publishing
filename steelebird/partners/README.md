# Partner portals

Use the Steelebird brand header as a persistent, opaque sticky header at the top of the viewport on all new partner, artist, and agreement portals. Apply `position: sticky; top: 0; z-index: 100` to the outer site header, not to in-page section headings; give it the page's opaque background, reserve its normal layout space, and offset anchor destinations by the header height. Ensure mobile and print layouts work (hide the site header for print). For standalone HTML, use the `.sb-portal-header` pattern from Jet Purdie's portal. For server-rendered agreement portals, implement the same behavior in the outer header without changing authentication, document terms, or export controls.

Use compact, consistent components and avoid redundant section labels and editorial qualifiers.
