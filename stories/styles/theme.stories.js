import React, { useRef, useState } from 'react'
import { createUseStyles } from 'react-jss'
import { expect, userEvent, within } from 'storybook/test'
import { getRevealTiming } from '../../app/components/animated-heading'
import {
  accentDividerStyles,
  borderRadii,
  breakpoints,
  brevoGlassSurfaceStyles,
  colors,
  contentCopyStyles,
  contentWidths,
  fontSizes,
  fontWeights,
  headingMotion,
  headingRevealStyles,
  lineHeights,
  padding,
  sharedRevealImageStyles,
  spacing,
  titleRevealKeyframes,
  typography,
} from '../../app/theme'

const referenceUrl = 'https://www.figma.com/design/3s8fFwU3Eddpmwn3boWTeY/DemocracyLab-Design-System---UI-Kit?node-id=4518-7985'

// Keep descriptions alongside the directory rather than duplicating color values.
const colorDetails = {
  bodyText: ['Text & icons', 'Main text on light surfaces.', 'Signup forms, About, and Civil Pursuit.', 'Colors body text and some outlines.'],
  warmText: ['Text & icons', 'Warm brown for supporting copy.', 'Home sections, articles, and About.', 'Colors section text and labels.'],
  mutedText: ['Text & icons', 'Quieter text for secondary information.', 'Signup notices and the not-found page.', 'Colors supporting copy.'],
  link: ['Action & other', 'Distinguish links from surrounding text.', 'Articles, markdown, and About.', 'Colors links in their normal state.'],
  linkHover: ['Action & other', 'Show an interactive element is hovered.', 'Markdown links and FAQ questions.', 'Changes the text color on hover.'],
  linkVisited: ['Action & other', 'Distinguish previously visited links.', 'Articles and markdown.', 'Colors links after they have been visited.'],
  white: ['Background', 'Provide a light surface or contrasting text.', 'Home, About, forms, and FAQ.', 'Fills light surfaces and colors text on dark backgrounds.'],
  actionYellow: ['Brand', 'Draw attention to primary actions.', 'The signup form and not-found page.', 'Fills yellow action controls.'],
  sectionBackground: ['Background', 'Give sections a soft off-white surface.', 'Home, About, articles, and markdown.', 'Fills the background behind section content.'],
  lightGraySurface: ['Background', 'Separate light content from its surroundings.', 'Blocks and markdown content.', 'Fills light-mode content surfaces.'],
  mutedSurface: ['Background', 'Give cards and sections a warm neutral surface.', 'FAQ, article cards, and Home.', 'Fills card, image, and section backgrounds.'],
  subtleBorder: ['Border', 'Separate adjacent areas without strong emphasis.', 'Home, About, articles, and signup.', 'Draws light borders around cards and between sections.'],
  warmBorder: ['Border', 'Define boundaries with a warmer neutral.', 'Signup inputs, article cards, and Home.', 'Colors input borders, card borders, and dividers.'],
  accent: ['Brand', 'Add an orange visual accent.', 'Home, About, articles, and markdown.', 'Fills section dividers and Home accents.'],
  errorText: ['Critical', 'Make signup errors readable.', 'Brevo signup and field validation messages.', 'Colors error message text on a pale red background.'],
  errorBackground: ['Critical', 'Group signup errors on a pale surface.', 'Brevo signup and field validation messages.', 'Fills error message backgrounds.'],
  errorBorder: ['Critical', 'Make signup errors easy to notice.', 'Brevo signup and field validation messages.', 'Outlines error messages in red.'],
  errorTextOnLight: ['Critical', 'Make question-form errors readable on light surfaces.', 'The light question form.', 'Colors the error response text.'],
  errorTextOnDark: ['Critical', 'Make question-form errors readable on dark surfaces.', 'The dark question form.', 'Colors the error response text.'],
  successText: ['Success', 'Make a successful signup message readable.', 'The Brevo signup form.', 'Colors the confirmation text.'],
  successBackground: ['Success', 'Give a successful signup a positive surface.', 'The Brevo signup form.', 'Fills the confirmation message background.'],
  successBorder: ['Success', 'Outline a successful signup message.', 'The Brevo signup form.', 'Draws the confirmation message border.'],
}

const foundationGroups = [
  ['Brand', 'Colors used for EnCiv accents and actions.'],
  ['Background', 'Surfaces behind page content.'],
  ['Border', 'Outlines and separators.'],
  ['Text & icons', 'Reading and supporting colors.'],
  ['Action & other', 'Links and interactive states.'],
]
const semanticGroups = [
  ['Information', 'Informational feedback.'],
  ['Critical', 'Errors and validation feedback.'],
  ['Caution', 'Warnings and in-progress feedback.'],
  ['Success', 'Successful actions and confirmations.'],
]

function ColorPreview({ name, value, kind }) {
  const classes = useStyles()
  const previewKind = kind || (/border/i.test(name) ? 'border' : /text/i.test(name) || /^link/i.test(name) ? 'text' : 'background')
  const style = previewKind === 'border'
    ? { backgroundColor: colors.white, borderColor: value }
    : previewKind === 'text'
      ? { backgroundColor: name === 'errorTextOnDark' ? colors.bodyText : colors.white, color: value }
      : { backgroundColor: value }
  return (
    <span className={classes.checkerboard} aria-hidden="true">
      <span className={classes.swatch} style={style}>{previewKind === 'text' ? 'Ag' : null}</span>
    </span>
  )
}

function Palette({ title, description, names }) {
  const classes = useStyles()
  return (
    <section aria-label={title}>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className={classes.palette}>
        {names.map(name => (
          <div className={classes.paletteItem} key={name}>
            <ColorPreview name={name} value={colors[name]} kind="background" />
            <code>{name}</code>
            <span>{colors[name]}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function ColorGroup({ title, description, entries }) {
  const classes = useStyles()
  return (
    <section aria-label={`${title} color tokens`}>
      <h3>{title}</h3>
      <p className={classes.groupDescription}>{description}</p>
      {entries.length === 0 ? <p>No {title.toLowerCase()} colors are defined in the Home theme.</p> : (
        <table className={classes.tokenTable}>
          <thead><tr><th scope="col">Token & role</th><th scope="col">Value</th><th scope="col">Example</th></tr></thead>
          <tbody>
            {entries.map(([name, value]) => {
              const [, purpose, where, how] = colorDetails[name] || []
              return (
                <tr key={name} data-theme-token={`colors.${name}`}>
                  <th scope="row">
                    <code>colors.{name}</code>
                    <span className={classes.tokenRole} data-token-description>{purpose || 'Description needed.'}</span>
                    <details className={classes.usage}>
                      <summary>Where & how</summary>
                      <dl>
                        <dt>Where</dt><dd data-token-where>{where || 'Usage documentation needed.'}</dd>
                        <dt>How</dt><dd data-token-how>{how || 'Application documentation needed.'}</dd>
                      </dl>
                    </details>
                  </th>
                  <td><code data-token-value>{value}</code></td>
                  <td><ColorPreview name={name} value={value} /></td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}

function MotionExample({ token }) {
  const classes = useStyles()
  const sampleRef = useRef(null)
  const isFade = token === 'fadeDuration' || token === 'fadeEasing'
  const text = token === 'minTypeDuration'
    ? 'Hi'
    : token === 'maxTypeDuration'
      ? 'A longer heading demonstrates how the maximum duration keeps a lengthy reveal from taking too long.'
      : 'A heading reveals one character at a time.'
  const { duration, steps } = getRevealTiming(text)
  const fadeDurationMs = parseFloat(headingMotion.fadeDuration) * (headingMotion.fadeDuration.endsWith('ms') ? 1 : 1000)
  const play = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const sample = sampleRef.current
    sample.getAnimations().forEach(animation => animation.cancel())
    if (isFade) {
      sample.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: fadeDurationMs,
        easing: headingMotion.fadeEasing,
      })
    } else {
      sample.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], {
        duration: duration * 1000,
        easing: `steps(${steps}, end)`,
      })
    }
  }
  return (
    <div className={classes.motionExample}>
      <button type="button" onClick={play}>Play {isFade ? 'fade' : 'reveal'} example</button>
      <span ref={sampleRef} data-example-sample>{isFade ? 'Heading fades in' : text}</span>
      {!isFade && <small>{steps} characters; {duration}s after the minimum and maximum are applied.</small>}
    </div>
  )
}

function ValueExample({ name, token, value }) {
  const classes = useStyles()
  if (name === 'typography' || name === 'fontWeights' || name === 'fontSizes') {
    const style = name === 'fontSizes' ? { fontSize: value }
      : name === 'fontWeights' || token === 'headingWeight' ? { fontWeight: value }
        : { fontFamily: value }
    return <span className={classes.typeSample} style={style} data-example-sample>EnCiv brings people together.</span>
  }
  if (name === 'lineHeights') {
    return <span className={classes.lineHeightSample} style={{ lineHeight: value }} data-example-sample>First line<br />Second line</span>
  }
  if (name === 'spacing') {
    return <span className={classes.gapSample} style={{ gap: value }} data-example-sample><span /><span /></span>
  }
  if (name === 'padding') {
    return <span className={classes.paddingSample} style={{ padding: value }} data-example-sample><span>Content</span></span>
  }
  if (name === 'borderRadii') {
    return <span className={classes.radiusSample} style={{ borderRadius: value }} data-example-sample />
  }
  if (name === 'contentWidths' || name === 'breakpoints') {
    return (
      <span className={classes.widthSampleTrack}>
        <span className={classes.widthSample} style={{ width: value }} data-example-sample />
      </span>
    )
  }
  if (name === 'headingMotion') return <MotionExample token={token} />
  return <span>Example needed for {name}.{token}.</span>
}

function ValueList({ name, values }) {
  const classes = useStyles()
  return (
    <dl className={classes.values} aria-label={`${name} tokens`}>
      {Object.entries(values).map(([key, value]) => (
        <div key={key} data-value-token={`${name}.${key}`}>
          <dt><code>{name}.{key}</code></dt>
          <dd><code>{String(value)}</code></dd>
          <dd className={classes.example} data-token-example>
            <span className={classes.exampleLabel}>Example</span>
            <ValueExample name={name} token={key} value={value} />
          </dd>
        </div>
      ))}
    </dl>
  )
}

const useExampleHeadingStyles = createUseStyles(headingRevealStyles)
const useExampleImageStyles = createUseStyles(sharedRevealImageStyles)

function RevealHeading({ active }) {
  const text = 'A heading enters view.'
  const classes = useExampleHeadingStyles({ isVisible: active, enabled: active, ...getRevealTiming(text) })
  return <span className={classes.heading}>{text}</span>
}

function RevealExamples() {
  const classes = useStyles()
  const imageClasses = useExampleImageStyles()
  const [headingRun, setHeadingRun] = useState(0)
  const [imageVisible, setImageVisible] = useState(true)
  const replayImage = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setImageVisible(false)
    requestAnimationFrame(() => requestAnimationFrame(() => setImageVisible(true)))
  }
  return (
    <div className={classes.sharedGrid}>
      <div>
        <h4>Heading reveal</h4>
        <button type="button" onClick={() => setHeadingRun(run => run + 1)}>Play heading reveal</button>
        <div className={classes.revealHeading}><RevealHeading key={headingRun} active={headingRun > 0} /></div>
      </div>
      <div>
        <h4>Image reveal</h4>
        <button type="button" onClick={replayImage}>Play image reveal</button>
        <div className={`${imageClasses.imageFrame} ${imageVisible ? imageClasses.visible : ''} ${classes.revealFrame}`}>
          <img className={imageClasses.image} src="/assets/images/civil-pursuit-discussions.webp" alt="Civil Pursuit discussions" />
        </div>
        <small>Hover over the visible image to see its interactive effect.</small>
      </div>
    </div>
  )
}

function ThemeDirectory() {
  const classes = useStyles()
  const entries = Object.entries(colors)
  // Undocumented new colors remain visible in the directory and fail its interaction test.
  const groupEntries = title => entries.filter(([name]) => (colorDetails[name]?.[0] || 'Action & other') === title)
  return (
    <main className={classes.directory}>
      <header className={classes.header}>
        <span className={classes.eyebrow}>EnCiv Home / Styles directory</span>
        <h1>Colors</h1>
        <p>A live guide to the values in <code>app/theme.js</code>. The separate Civil Pursuit provider theme is not included.</p>
        <p>Each color explains its purpose. Open <strong>Where & how</strong> to see where and how the site uses it.</p>
        <a href={referenceUrl} target="_blank" rel="noreferrer">Figma layout reference</a>
        <nav className={classes.contents} aria-label="Styles directory sections">
          <a href="#foundation-heading">Foundation</a>
          <a href="#semantic-heading">Semantic</a>
          <a href="#typography-heading">Typography</a>
          <a href="#details-heading">Other styles</a>
        </nav>
      </header>

      <section className={classes.overview} aria-labelledby="guidelines-heading">
        <div>
          <h2 id="guidelines-heading">Guidelines</h2>
          <p>Choose colors for their intended role and check the contrast of each foreground and background pairing. A swatch alone does not establish accessibility.</p>
          <h3>Light & dark color scheme</h3>
          <p>Light surfaces and dark text support reading. The question form uses different error text colors for light and dark backgrounds.</p>
          <p className={classes.note}>This directory displays existing theme values; it does not replace the application theme.</p>
        </div>
        <div className={classes.palettes}>
          <Palette title="Brand primary colors" description="The yellow and orange accents defined in the Home theme." names={['actionYellow', 'accent']} />
          <Palette title="Neutral colors" description="Light surfaces, borders, and reading colors." names={['white', 'sectionBackground', 'lightGraySurface', 'mutedSurface', 'subtleBorder', 'warmBorder', 'mutedText', 'bodyText']} />
        </div>
      </section>

      <section className={classes.section} aria-labelledby="foundation-heading">
        <div className={classes.sectionHeading}><h2 id="foundation-heading">Foundation</h2><p>Brand, surface, border, text, and interaction colors.</p></div>
        <div className={classes.foundationGrid}>
          {foundationGroups.map(([title, description]) => <ColorGroup key={title} title={title} description={description} entries={groupEntries(title)} />)}
        </div>
      </section>

      <section className={classes.section} aria-labelledby="semantic-heading">
        <div className={classes.sectionHeading}><h2 id="semantic-heading">Semantic</h2><p>Feedback colors grouped by their meaning.</p></div>
        <div className={classes.semanticGrid}>
          {semanticGroups.map(([title, description]) => <ColorGroup key={title} title={title} description={description} entries={groupEntries(title)} />)}
        </div>
      </section>

      <section className={classes.section} aria-labelledby="typography-heading">
        <div className={classes.sectionHeading}><h2 id="typography-heading">Typography</h2><p>Shared type families, weights, sizes, and line heights, shown at their actual values.</p></div>
        <div className={classes.typography}>
          <div>
            <p className={classes.headingSample} style={{ fontFamily: typography.fontFamily }}>Ideas that bring us together.</p>
            <p style={{ fontFamily: typography.fontFamily }}>Clear, readable content helps everyone take part.</p>
            <ValueList name="typography" values={typography} />
            <ValueList name="fontWeights" values={fontWeights} />
          </div>
          <div>
            <ValueList name="fontSizes" values={fontSizes} />
            <ValueList name="lineHeights" values={lineHeights} />
          </div>
        </div>
      </section>

      <section className={classes.section} aria-labelledby="details-heading">
        <div className={classes.sectionHeading}><h2 id="details-heading">Other styles</h2><p>Spacing, layout, motion, and reusable effects.</p></div>
        <div className={classes.foundationGrid}>
          <section aria-label="Spacing tokens"><h3>Spacing</h3><ValueList name="spacing" values={spacing} /><h3>Padding</h3><ValueList name="padding" values={padding} /></section>
          <section aria-label="Layout tokens"><h3>Corner radii</h3><ValueList name="borderRadii" values={borderRadii} /><h3>Content widths</h3><p>Width bars are shown at 15% scale and clipped if necessary to fit the directory.</p><ValueList name="contentWidths" values={contentWidths} /><h3>Breakpoints</h3><p>The tablet breakpoint bar uses the same scale; compact layouts apply at or below this width.</p><ValueList name="breakpoints" values={breakpoints} /></section>
          <section aria-label="Motion tokens"><h3>Motion</h3><p>Heading reveal durations are in seconds unless the value includes another unit. Examples play on demand and remain still when reduced motion is preferred.</p><ValueList name="headingMotion" values={headingMotion} /></section>
        </div>
        <section className={classes.sharedStyles} aria-label="Shared style examples">
          <h3>Shared styles</h3>
          <p>These examples use the reusable style objects from the Home theme.</p>
          <div className={classes.sharedGrid}>
            <div><h4>Accent divider</h4><div style={accentDividerStyles} /><code>accentDividerStyles</code></div>
            <div><h4>Signup glass surface</h4><div className={classes.glassSample} style={brevoGlassSurfaceStyles}>Signup notice</div><code>brevoGlassSurfaceStyles</code></div>
            <div><h4>Content copy</h4><p style={contentCopyStyles}>A shared size for readable descriptions.</p><code>contentCopyStyles</code></div>
          </div>
          <p>Heading and image reveals also use these shared styles. Reduced-motion preferences keep the examples visible without animation.</p>
          <RevealExamples />
          {Object.entries({ headingRevealStyles, titleRevealKeyframes, sharedRevealImageStyles }).map(([name, styles]) => (
            <details className={classes.styleDetails} key={name}>
              <summary><code>{name}</code></summary>
              <pre>{JSON.stringify(styles, (key, value) => typeof value === 'function' ? '[function]' : value, 2)}</pre>
            </details>
          ))}
        </section>
      </section>
    </main>
  )
}

export default {
  title: 'Styles/Theme',
  component: ThemeDirectory,
  parameters: {
    layout: 'fullscreen',
    controls: { disable: true },
    docs: { description: { component: 'The EnCiv Home theme rendered as a styles directory.' } },
  },
}

export const Directory = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('heading', { name: 'Colors', level: 1 })).toBeVisible()
    await expect(canvasElement.querySelectorAll('[data-theme-token]')).toHaveLength(Object.keys(colors).length)
    for (const [name, value] of Object.entries(colors)) {
      const row = canvasElement.querySelector(`[data-theme-token="colors.${name}"]`)
      await expect(row).not.toBeNull()
      await expect(colorDetails[name]).toHaveLength(4)
      await expect(row.querySelector('[data-token-value]')).toHaveTextContent(value)
      await expect(row.querySelector('[data-token-description]')).toHaveTextContent(colorDetails[name][1])
      await expect(row.querySelector('[data-token-where]')).toHaveTextContent(colorDetails[name][2])
      await expect(row.querySelector('[data-token-how]')).toHaveTextContent(colorDetails[name][3])
    }
    const error = within(canvasElement.querySelector('[data-theme-token="colors.errorBorder"]'))
    await userEvent.click(error.getByText('Where & how'))
    await expect(error.getByText('Brevo signup and field validation messages.')).toBeVisible()
    await userEvent.click(error.getByText('Where & how'))
    for (const [name, values] of Object.entries({ typography, fontWeights, fontSizes, lineHeights, spacing, padding, borderRadii, contentWidths, breakpoints, headingMotion })) {
      for (const [key, value] of Object.entries(values)) {
        const row = canvasElement.querySelector(`[data-value-token="${name}.${key}"]`)
        await expect(row.querySelector('dd')).toHaveTextContent(String(value))
        await expect(row.querySelector('[data-example-sample]')).toBeInTheDocument()
      }
    }
    const sample = token => canvasElement.querySelector(`[data-value-token="${token}"] [data-example-sample]`)
    await expect(sample('typography.fontFamily').style.fontFamily).toBe(typography.fontFamily)
    await expect(sample('fontWeights.semibold').style.fontWeight).toBe(String(fontWeights.semibold))
    await expect(sample('fontSizes.lead').style.fontSize).toBe(fontSizes.lead)
    await expect(sample('lineHeights.body').style.lineHeight).toBe(String(lineHeights.body))
    await expect(sample('spacing.medium').style.gap).toBe(spacing.medium)
    await expect(sample('padding.row').style.padding).toBe(padding.row)
    await expect(sample('borderRadii.large').style.borderRadius).toBe(borderRadii.large)
    await expect(sample('contentWidths.form').style.width).toBe(contentWidths.form)
    await expect(sample('breakpoints.tablet').style.width).toBe(breakpoints.tablet)
    const motionRow = within(canvasElement.querySelector('[data-value-token="headingMotion.fadeDuration"]'))
    await userEvent.click(motionRow.getByRole('button', { name: 'Play fade example' }))
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const [animation] = sample('headingMotion.fadeDuration').getAnimations()
      const durationMs = parseFloat(headingMotion.fadeDuration) * (headingMotion.fadeDuration.endsWith('ms') ? 1 : 1000)
      await expect(animation.effect.getTiming().duration).toBe(durationMs)
    }
    await expect(canvas.getByRole('heading', { name: 'Semantic', level: 2 })).toBeInTheDocument()
    await expect(canvas.getByRole('heading', { name: 'Other styles', level: 2 })).toBeInTheDocument()
    await expect(canvas.getByText('sharedRevealImageStyles')).toBeInTheDocument()
    canvas.getByRole('heading', { name: 'Colors', level: 1 }).scrollIntoView()
  },
}

const useStyles = createUseStyles({
  directory: {
    boxSizing: 'border-box',
    width: '100%',
    minWidth: 0,
    padding: '3rem clamp(1rem, 4vw, 4rem) 4rem',
    borderTop: `0.375rem solid ${colors.actionYellow}`,
    background: colors.white,
    color: colors.bodyText,
    fontFamily: typography.fontFamily,
    lineHeight: lineHeights.relaxed,
    '& *, & *::before, & *::after': { boxSizing: 'border-box' },
    '& h1, & h2, & h3, & h4, & p': { margin: 0 },
    '& h1': { fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: lineHeights.heading, fontWeight: fontWeights.bold },
    '& h2': { fontSize: fontSizes.emphasisLarge, lineHeight: lineHeights.snug, fontWeight: fontWeights.semibold },
    '& h3': { fontSize: fontSizes.body, fontWeight: fontWeights.semibold },
    '& p': { color: colors.mutedText },
    '& a': { color: colors.link },
    '& code': { fontSize: '0.75rem', overflowWrap: 'anywhere', whiteSpace: 'normal' },
    '& section': { minWidth: 0 },
  },
  header: { display: 'grid', justifyItems: 'start', gap: spacing.small, maxWidth: contentWidths.wide, '& p': { maxWidth: '46rem' } },
  eyebrow: { color: colors.link, fontSize: '0.8125rem', fontWeight: fontWeights.semibold, letterSpacing: '0.08em', textTransform: 'uppercase' },
  contents: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.5rem', fontSize: fontSizes.caption, paddingTop: spacing.extraSmall },
  overview: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
    gap: spacing.extraWide,
    padding: '4rem 0',
    '& p': { marginTop: spacing.compact },
    '& h3': { marginTop: spacing.large },
    [`@media (max-width: ${breakpoints.tablet})`]: { gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.large },
  },
  note: { fontSize: fontSizes.caption, paddingTop: spacing.small },
  palettes: { display: 'grid', alignContent: 'start', gap: spacing.large, '& h3': { marginTop: 0 } },
  palette: { display: 'flex', flexWrap: 'wrap', gap: spacing.small, paddingTop: spacing.small },
  paletteItem: { display: 'grid', alignContent: 'start', gap: '0.375rem', width: '7.5rem', '& > span:last-child': { fontSize: '0.75rem', color: colors.mutedText } },
  section: { borderTop: `1px solid ${colors.subtleBorder}`, padding: '3rem 0' },
  sectionHeading: { display: 'grid', gap: spacing.extraSmall, paddingBottom: spacing.large },
  foundationGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '3rem 2rem',
    '@media (max-width: 70rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    [`@media (max-width: ${breakpoints.tablet})`]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
  semanticGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '3rem 1.5rem',
    '@media (max-width: 90rem)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    [`@media (max-width: ${breakpoints.tablet})`]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  },
  groupDescription: { minHeight: '3.5rem', padding: '0.5rem 0 1rem', fontSize: fontSizes.caption },
  tokenTable: {
    width: '100%', tableLayout: 'fixed', borderCollapse: 'collapse', textAlign: 'left',
    '& th, & td': { verticalAlign: 'top', textAlign: 'left', overflowWrap: 'anywhere' },
    '& thead th': { color: colors.mutedText, fontSize: '0.6875rem', fontWeight: fontWeights.semibold, textTransform: 'uppercase', paddingBottom: spacing.compact },
    '& th:nth-child(1)': { width: '51%' }, '& th:nth-child(2)': { width: '29%' }, '& th:nth-child(3)': { width: '20%' },
    '& tbody tr': { borderTop: `1px solid ${colors.subtleBorder}` },
    '& tbody th, & tbody td': { padding: '1rem 0.5rem 1rem 0', fontWeight: fontWeights.regular },
    '& tbody th code': { fontWeight: fontWeights.semibold },
  },
  tokenRole: { display: 'block', marginTop: '0.375rem', color: colors.mutedText, fontSize: '0.8125rem' },
  usage: {
    marginTop: spacing.extraSmall, fontSize: '0.8125rem', color: colors.mutedText,
    '& summary': { cursor: 'pointer', color: colors.link },
    '& dl': { margin: '0.5rem 0 0' }, '& dt': { fontWeight: fontWeights.semibold, marginTop: spacing.extraSmall }, '& dd': { margin: 0 },
  },
  checkerboard: {
    display: 'inline-block', width: '3rem', maxWidth: '100%', height: '3rem', borderRadius: borderRadii.medium,
    backgroundColor: colors.white, backgroundImage: `conic-gradient(${colors.subtleBorder} 25%, transparent 0 50%, ${colors.subtleBorder} 0 75%, transparent 0)`,
    backgroundSize: '0.75rem 0.75rem', overflow: 'hidden',
  },
  swatch: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', border: `1px solid ${colors.subtleBorder}`, borderRadius: 'inherit', fontSize: fontSizes.bodyExtraLarge, fontWeight: fontWeights.semibold },
  typography: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: spacing.large, '& p': { marginBottom: spacing.small }, [`@media (max-width: ${breakpoints.tablet})`]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
  headingSample: { fontSize: fontSizes.headingSmall, fontWeight: fontWeights.semibold, color: `${colors.bodyText} !important`, lineHeight: lineHeights.snug },
  values: { margin: 0, '& > div': { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: spacing.small, padding: '0.625rem 0', borderBottom: `1px solid ${colors.subtleBorder}` }, '& dt, & dd': { margin: 0, minWidth: 0 } },
  example: { gridColumn: '1 / -1', minWidth: 0, overflow: 'hidden' },
  exampleLabel: { display: 'block', marginBottom: spacing.extraSmall, color: colors.mutedText, fontSize: fontSizes.caption },
  typeSample: { display: 'block', lineHeight: lineHeights.heading, overflowWrap: 'anywhere' },
  lineHeightSample: { display: 'inline-block', padding: '0 0.5rem', background: colors.mutedSurface, fontSize: fontSizes.body },
  gapSample: { display: 'inline-flex', alignItems: 'center', background: colors.mutedSurface, '& > span': { width: '1rem', height: '1rem', background: colors.accent } },
  paddingSample: { display: 'inline-block', maxWidth: '100%', background: colors.mutedSurface, border: `1px solid ${colors.warmBorder}`, '& > span': { display: 'block', background: colors.white, padding: '0.25rem', fontSize: fontSizes.caption } },
  radiusSample: { display: 'block', width: '4rem', height: '4rem', background: colors.actionYellow, border: `1px solid ${colors.warmBorder}` },
  widthSampleTrack: { display: 'block', height: '1.5rem', overflow: 'hidden', background: colors.mutedSurface },
  widthSample: { display: 'block', height: '100%', background: colors.actionYellow, transform: 'scaleX(0.15)', transformOrigin: 'left center' },
  motionExample: { display: 'grid', justifyItems: 'start', gap: spacing.extraSmall, '& > span': { display: 'block' }, '& small': { color: colors.mutedText } },
  revealHeading: { marginTop: spacing.small, fontSize: fontSizes.bodyExtraLarge },
  revealFrame: { marginTop: spacing.small, width: '100%', maxWidth: '20rem', aspectRatio: '16 / 9' },
  sharedStyles: { marginTop: spacing.wide, '& > p': { marginTop: spacing.small } },
  sharedGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: spacing.large, marginTop: spacing.medium, '& h4': { marginBottom: spacing.small }, [`@media (max-width: ${breakpoints.tablet})`]: { gridTemplateColumns: 'minmax(0, 1fr)' } },
  glassSample: { padding: padding.card, marginBottom: spacing.extraSmall },
  styleDetails: { marginTop: spacing.small, '& summary': { cursor: 'pointer', color: colors.link }, '& pre': { overflowX: 'auto', padding: spacing.small, background: colors.sectionBackground, fontSize: fontSizes.caption } },
})
