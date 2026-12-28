# Main pages redesign: retrospective specification and implementation

This record was reconstructed from the branch, its commits, and
[issue #97](https://github.com/EnCiv/enciv-home/issues/97) after implementation.
It is not a record of prior approval. The issue and
[PR #98](https://github.com/EnCiv/enciv-home/pull/98) do not currently describe
acceptance criteria or link the design; the original Figma reference and the
reasons for specific visual choices still need confirmation.

## Purpose and intended experience

The branch implements a main-page redesign, beginning with a homepage Figma
mockup, and carries its presentation through the mission, tools, article, and
other pages. Visitors can discover deliberations, learn about EnCiv and its
tools, read articles, and join the community. The changes preserve existing
content sources and actions where the implementation still uses them; this is
not a blanket claim that every previous page behavior is unchanged.

## Implemented scope

The Home wrapper was subsequently restored to iota-driven block rendering;
see the [Home wrapper specification](./home-iota-wrapper.md) for that change
and its deployment requirements.

- **Home:** [`Home`](../app/web-components/home.js) renders the supplied
  blocks in order. Separate mission and concern blocks receive their content
  from the iota alongside the hero, deliberations, and FAQ. Deliberations still come
  from the `get-civil-pursuit-questions` socket API. The question block
  distinguishes loading, empty, and invalid-response states.
- **Mission and tools:** [`About`](../app/web-components/about.js) renders
  Markdown from the page data. When the subject is `Our Tools`, it splits
  sections at level-three headings and renders them in reverse order. Thus
  changing the subject or heading structure can change presentation.
- **Civil Pursuit:** a new `/civil-pursuit` iota points to
  [`CivilPursuitPage`](../app/web-components/civil-pursuit-page.js), with
  product steps, a discussion link, a registration link, and volunteer
  information. The page currently displays the title “Civic Pursuit”; confirm
  whether that wording is intended. Its trust-logo section is commented out
  pending approvals, as noted in the source.
- **Articles and forms:** article cards render a text excerpt rather than
  nested article markup; full articles can embed a signup form. The blog
  requests articles in batches of ten. On the IRS forms page, `formLinkMode`
  changes eligible Markdown headings into PDF links. An `ActionButton`
  without an action opens the signup form; an action can instead navigate or
  invoke a callback.
- **Site shell:** navigation includes the new product page; a skip link targets
  the main content, and an absent iota renders a not-found page with routes
  back to Home and Articles.

Page configuration is in [`iotas.json`](../iotas.json). Older TextBlocks that
the redesign did not render are retained as `legacyBlocks`, not rendered
blocks; the active mission and concern content lives in their configured blocks.

## Design and implementation decisions

- Heading and image reveals use intersection observers so animations start as
  content enters view. The heading helper falls back to visible content when
  the observer is unavailable, bounds the text-reveal duration, and disables
  its motion for reduced-motion preferences. Individual components also
  implement their own reveals; their behavior should be checked separately.
- Article previews extract text and suppress the embedded signup form to keep
  a card preview distinct from the full interactive article.
- [`app/theme.js`](../app/theme.js) groups reusable colors, spacing, padding,
  type sizes, weights, line heights, breakpoints, motion, and shared effects
  with notes on their purpose and callers. Identical values can use a general
  theme name across components. Component-specific rules remain local.
  Repeated values serving the same local purpose are grouped in descriptive
  per-file objects; unrelated values and common CSS keywords need not be coupled.
  Status colors include the existing signup and question-form variants; their
  different colors are intentional and should not be merged without design review.
  The [Styles/Theme Storybook directory](../stories/styles/theme.stories.js)
  displays these values, their uses, and shared style examples.
  The application and Storybook also use the separate `civil-pursuit` theme.
- [`HeroBlock`](../app/components/hero-block.js) has a homepage variant and
  several presentation controls used by other pages. These retain the current
  interfaces; whether the styling options should instead be grouped into
  purpose-based variants remains a design question.
- The branch pins `civil-pursuit` to a commit rather than the previous
  semver range. The commit describes this as temporary for the UI redesign.
  Before deployment, confirm the intended dependency and that the manifest,
  lockfile, and installed package agree.

## Verification and review

The existing [`App` stories](../stories/app.stories.js) include navigation,
Home, About, tools, the product page, not-found, and article pagination;
[`Home` stories](../stories/home.stories.js) use mock socket responses. Other
component stories cover the hero, FAQ, Markdown, and article views. Mocked
stories do not verify live socket data or external services.

For review, run the applicable Storybook build and interaction tests, and
inspect representative pages at narrow and wide parent widths. Check keyboard
navigation, focus, reduced motion, loading and empty deliberations, article
and signup behavior, and the actual assets. Report the commands and results;
this retrospective does not claim that these checks were run or passed.

Automated accessibility testing is currently disabled in
[`.storybook/preview.js`](../.storybook/preview.js), and the Storybook
test-runner no longer runs its axe hooks. The previous runner comment cited
navigation during scans as a problem; confirm the current status and agree
on manual or automated accessibility verification before review.

## Open questions

- Locate the Figma source and confirm acceptance criteria and intentional
  changes from the previous site, especially homepage content and ordering.
- Confirm product naming, the trust-logo approvals, and the temporary
  `civil-pursuit` pin.
- Review component presentation interfaces against the coding guidelines.
- Verify real deliberation data, signup integration, navigation, responsive
  layouts, and accessibility independently of the mocked Storybook stories.
