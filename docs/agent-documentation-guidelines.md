# Documentation and comments for agent handoff

Use this guide when documenting changes in enciv-home. It supplements the
[EnCiv coding guidelines for human review and AI collaboration](https://github.com/EnCiv/.github/wiki/Coding-Guidelines-for-Human-Review-and-AI-Collaboration)
and the project's existing conventions; it does not replace them.

## Before and after implementation

- For each development effort, maintain a proportional specification and
  implementation plan under `docs/`, including purpose, acceptance criteria,
  scope, preserved behavior, decisions, verification, and documentation to
  update. Agree on the plan before implementation and discuss material
  departures.
- Keep current user and developer documentation accurate. Retain the plan as
  a historical record and mark it implemented, revised, or superseded as
  appropriate; do not treat an old plan as the current system description.
- When reconstructing past work, label it retrospective. Separate observed
  behavior, documented decisions, assumptions, and unanswered questions.
  Never imply a plan or rationale was approved if that is not known.
- At handoff, record meaningful constraints, decisions, unfinished work, and
  the checks actually run and their results. Do not claim unrun checks passed
  or preserve raw AI conversation logs as project documentation.

## File and function comments

- Follow the coding guidelines' concise Markdown block headers for new source
  files and new named functions, components, hooks, methods, and classes.
  Update existing comments when a purpose or contract changes materially.
  Link source files and relevant stories to their specification or plan.
- Write for someone unfamiliar with the code. Say **what the user sees or
  needs**, which page or component is affected, and what the function
  actually contributes. Describe inputs, output, side effects, constraints,
  or failure behavior when needed to understand correct use.
- Say **where it is used**: name the relevant pages or calling components and
  link to their repository-relative files. Check the actual call sites first.
  For widely used helpers, identify representative callers and make clear that
  the list is not exhaustive. Update these references when callers change.
- Explain **why** a non-obvious behavior, constraint, fallback, or tradeoff
  exists. Put durable reasoning next to the relevant code; put change-specific
  rationale in the plan or PR. If the reason cannot be verified, say it is
  unknown or ask rather than inventing one.
- Use inline comments at the decision or branch when the reasoning would not
  be clear from the code or nearby header. Do not narrate obvious operations
  or repeat the same explanation throughout the file.
- Preserve useful existing comments and historical links. Revise or remove
  them only when incorrect, no longer relevant, or retained more usefully
  elsewhere; explain material removals in the PR.

For example, `useRevealOnView` does not itself animate text: it tells its
callers when an element is visible. Its header should explain that role,
identify the pages and components that use it, and describe the fallback.
An inline comment at the fallback can explain *why*:

```js
// Show the content even in browsers that cannot observe when it enters view.
if (!('IntersectionObserver' in window)) {
  setIsVisible(true)
  return
}
```

See the actual [heading helper](../app/components/animated-heading.js) and its
callers before updating this example or its documentation.

## Safety and verification

Never put real secrets or sensitive data in plans, comments, examples, logs,
screenshots, or PR descriptions. Use fake values and avoid including private
user information. Before handoff, check that links resolve and comments
match the implementation; report any verification limitations explicitly.
