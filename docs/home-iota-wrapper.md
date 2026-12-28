# Home as an iota-driven wrapper

## Purpose and scope

The Home web component receives page data through the existing iota and
web-component flow. It should choose and render configured blocks, not own
page-specific copy, artwork, layout, or animations. This refactor restores
that separation while retaining the current redesigned pages.

The [redesign retrospective](./main-pages-redesign.md) records the preceding
work. This document describes the wrapper refactor and its deployment.

## Data flow and behavior

[`app/start.js`](../app/start.js) preloads iotas. The server supplies a page
iota to [`App`](../app/components/app.js), which passes it through the
generated web-component registry. The registry combines the iota's
`webComponent` properties with the page props, so
[`Home`](../app/web-components/home.js) receives `blocks` and `location`;
Home does not import `iotas.json` itself.

Home renders the Brevo integration and each recognized block in the order
provided, forwarding the block's other properties. Unknown block keys retain
the old behavior of being skipped. Supported keys include the original
`HeroBlock`, `TextBlock`, `VideoBlock`, `MarkdownBlock`, `Faq`, and
`CivilPursuitQuestionsBlock`, plus `HomeMissionBlock` and
`HomeConcernsBlock`. The new blocks live in
[`home-sections.js`](../app/components/home-sections.js); their text, images,
and action labels are configured in [`iotas.json`](../iotas.json).

The configured sequences are:

| Page | Blocks in order |
| --- | --- |
| `/`, `/home` | Hero, deliberations, mission, concerns, FAQ |
| `/national-deliberations` | Empty hero, deliberations, mission, concerns |

The empty hero preserves the prior branch's rendering for
`/national-deliberations`; it is configured explicitly rather than added by
Home. Both new blocks accept an optional `titleId` to preserve existing
heading anchors. When it is omitted, each instance generates its own ID so
repeated blocks have distinct accessible labels.

The prior branch did not render several TextBlocks configured on `/` and
`/home`. They are preserved under `webComponent.legacyBlocks` for reference,
not rendered. Active mission and concern copy is in the new blocks; editing a
legacy block will not change the page.

## Deployment and rollback for existing iotas

**Do not run a production migration without separate authorization.** The
installed `@enciv/mongo-collections` preloads initial documents into a
populated collection in development, but not in production. Updating
`iotas.json` and restarting therefore does not update existing production
records.

1. In a staging copy, identify the three records by path in the `iotas`
   collection. Back up their full documents in a protected location, including
   `_id` and the complete original `webComponent` fields.
2. Compare each current `webComponent.blocks` against the pre-refactor branch
   and check whether `legacyBlocks` already exists. Stop for review if data
   has changed, a record is missing, or a legacy field would be overwritten.
   Do not assume the repository copy matches live data.
3. Prepare the corresponding new `blocks` and, for `/` and `/home`, the
   retained `legacyBlocks` using the reviewed `iotas.json` as a template.
   Preserve approved live content and all unrelated fields. In staging, apply
   updates guarded by `_id` and the exact backed-up `webComponent.blocks`,
   and require `legacyBlocks` to be absent before adding it. Require exactly
   one match per update; stop and investigate a mismatch or partial update.
4. Verify all three routes, links, FAQ presence, signup UI, and deliberation
   data on staging. Confirm the production version currently deployed and
   coordinate code and data updates: the immediately preceding redesign
   ignores the new block keys and renders its own sections, but the older
   pre-redesign wrapper does not. Use a coordinated maintenance window if
   the deployed version is not compatible.
5. After approval, repeat the backed-up, guarded update in production and
   verify the three pages. Record the results and any partial updates.
6. To roll back, coordinate the matching code version and restore only the
   backed-up `blocks` and original presence/value of `legacyBlocks`. Guard
   against intervening edits by comparing the current fields with the
   migration's recorded output; stop for review if they differ. Verify the
   pages after rollback.

## Verification

The Home and App stories exercise the configured pages, repeated and ordered
blocks, forwarded content, and question states. Review the rendered pages at
different widths and with reduced motion, and check keyboard operation and
signup behavior. Storybook uses mocked data; it does not prove live Brevo or
socket integration. Accessibility automation is currently disabled in
Storybook, so manual checks remain necessary.
