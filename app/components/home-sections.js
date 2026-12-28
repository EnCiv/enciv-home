/**
 * # home-sections.js
 * Displays the mission and concern sections configured for Home pages.
 * [Home wrapper plan](../../docs/home-iota-wrapper.md)
 */
import React, { useEffect, useId, useRef, useState } from 'react'
import { createUseStyles } from 'react-jss'
import cx from 'classnames'
import ActionButton from './action-button'
import {
  breakpoints,
  colors,
  spacing,
  padding,
  typography,
  headingRevealStyles,
  sharedRevealImageStyles,
  accentDividerStyles,
  contentWidths,
  fontSizes,
  borderRadii,
  lineHeights,
  fontWeights,
} from '../theme'
import { getRevealTiming, useRevealOnView } from './animated-heading'

const homeStyleValues = {
  copyParagraphMargin: '0 0 1.5rem',
  outerCircleOpacity: '0.1',
  middleCircleStrokeWidth: '3.48084',
}

/** ## AnimatedHeading(props)
 * Reveals section headings as visitors scroll through a Home page.
 */
function AnimatedHeading({ as: Element = 'h2', className, children, ...otherProps }) {
  const { ref: headingRef, isVisible } = useRevealOnView()
  const headingClasses = useAnimatedHeadingStyles({ isVisible, ...getRevealTiming(children) })

  return (
    <Element ref={headingRef} className={cx(headingClasses.heading, className)} {...otherProps}>
      {children}
    </Element>
  )
}

/** ## RevealImage(props)
 * Reveals concern and feature images as visitors scroll through a Home page.
 */
function RevealImage({ className, src, alt = '' }) {
  const classes = useRevealImageStyles()
  const imageRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!imageRef.current) return
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      // Keep images visible when the browser cannot observe their position.
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(imageRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={imageRef}
      className={cx(classes.imageFrame, className, { [classes.visible]: isVisible })}
    >
      <img className={classes.image} src={src} alt={alt} loading="lazy" />
    </div>
  )
}

/** ## HomeMissionBlock(props)
 * Shows the mission and signup action on pages configured in iotas.json.
 * [Home](../web-components/home.js) renders this block in the requested order.
 */
export function HomeMissionBlock({ title, paragraphs, actionText, titleId }) {
  const classes = useStyles()
  const generatedId = useId()
  const headingId = titleId || `home-mission-${generatedId.replace(/:/g, '')}`
  return (
    <section className={classes.mission} aria-labelledby={headingId}>
      <div className={classes.missionInner}>
        <div className={classes.missionArtwork} aria-hidden="true">
          <svg className={classes.missionCircles} width="365" height="365" viewBox="0 0 365 365" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle opacity={homeStyleValues.outerCircleOpacity} cx="182.5" cy="182.5" r="181.34" fill={colors.accent} strokeWidth="2.32056" stroke={colors.accent} />
            <circle opacity={homeStyleValues.outerCircleOpacity} cx="183" cy="182.625" r="136.13" fill={colors.accent} strokeWidth="1.74042" stroke={colors.accent} />
            <circle opacity="0.2" cx="183" cy="182.63" r="107.169" fill={colors.accent} strokeWidth="2.61063" stroke={colors.accent} />
            <circle opacity="0.3" cx="183.375" cy="182.997" r="80.8349" fill={colors.accent} strokeWidth={homeStyleValues.middleCircleStrokeWidth} stroke={colors.accent} />
            <circle opacity="0.5" cx="183" cy="182.624" r="57.1884" fill={colors.accent} strokeWidth={homeStyleValues.middleCircleStrokeWidth} stroke={colors.accent} />
            <circle opacity="0.6" cx="183.375" cy="182.999" r="39.8628" fill={colors.accent} strokeWidth="4.35105" stroke={colors.accent} />
            <circle opacity="0.7" cx="183.375" cy="183" r="22.9127" fill={colors.accent} strokeWidth="5.22125" stroke={colors.accent} />
          </svg>
        </div>
        <div className={classes.missionCopy}>
          <AnimatedHeading className={classes.missionTitle} id={headingId}>
            {title}
          </AnimatedHeading>
          {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <ActionButton>{actionText}</ActionButton>
        </div>
      </div>
    </section>
  )
}

/** ## HomeConcernsBlock(props)
 * Shows the concern cards and community invitation from the page's iota.
 * [Home](../web-components/home.js) renders this block in the requested order.
 */
export function HomeConcernsBlock({ title, concerns, feature, titleId }) {
  const classes = useStyles()
  const generatedId = useId()
  const headingId = titleId || `home-speak-${generatedId.replace(/:/g, '')}`
  return (
    <section className={classes.speakSection} aria-labelledby={headingId}>
      <AnimatedHeading className={classes.speakTitle} id={headingId}>
        {title}
      </AnimatedHeading>
      <div className={classes.concerns}>
        {concerns.map(({ text, image }) => (
          <article className={classes.concern} key={text}>
            <RevealImage className={classes.concernImage} src={image} />
            <div className={classes.concernRule} aria-hidden="true" />
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className={classes.rule} />
      <div className={classes.feature}>
        <RevealImage
          className={classes.featureImage}
          src={feature.image}
        />
        <div className={classes.featureCopy}>
          <AnimatedHeading as="h3" className={classes.featureTitle}>
            {feature.title}
          </AnimatedHeading>
          <div className={classes.shortRule} />
          <div className={classes.featureDescription}>
            {feature.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <ActionButton>{feature.actionText}</ActionButton>
        </div>
      </div>
    </section>
  )
}

const useStyles = createUseStyles({
  mission: {
    padding: '9rem 2rem',
    backgroundColor: colors.white,
    borderTop: `1px solid ${colors.subtleBorder}`,
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: '5rem 1.5rem',
    },
  },
  missionInner: {
    maxWidth: contentWidths.standard,
    minHeight: '22.8rem',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'minmax(18rem, 0.9fr) minmax(0, 1fr)',
    gap: spacing.wide,
    alignItems: 'center',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      gridTemplateColumns: '1fr',
      gap: spacing.extraLarge,
    },
  },
  missionArtwork: {
    minHeight: '22rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '& svg': {
      display: 'block',
      width: 'min(100%, 22.8125rem)',
      height: 'auto',
      aspectRatio: '1',
      overflow: 'visible',
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      minHeight: '8rem',
    },
  },
  missionCircles: {
    '& circle': {
      transformBox: 'fill-box',
      transformOrigin: 'center',
      animation: '$circleWave 4s ease-in-out infinite',
    },
    '& circle:nth-child(6)': { animationDelay: '0.35s' },
    '& circle:nth-child(5)': { animationDelay: '0.7s' },
    '& circle:nth-child(4)': { animationDelay: '1.05s' },
    '& circle:nth-child(3)': { animationDelay: '1.4s' },
    '& circle:nth-child(2)': { animationDelay: '1.75s' },
    '& circle:nth-child(1)': { animationDelay: '2.1s' },
    '@media (prefers-reduced-motion: reduce)': {
      '& circle': {
        animation: 'none',
      },
    },
  },
  missionCopy: {
    color: colors.warmText,
    textAlign: 'center',
    fontSize: fontSizes.emphasis,
    lineHeight: lineHeights.body,
    '& p': {
      margin: homeStyleValues.copyParagraphMargin,
    },
    '& p:last-of-type': {
      marginBottom: 0,
    },
    '& > button': {
      marginTop: spacing.large,
    },
  },
  missionTitle: {
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.display,
    lineHeight: lineHeights.tight,
    fontWeight: fontWeights.regular,
    margin: '0 0 2rem',
  },
  speakSection: {
    backgroundColor: colors.sectionBackground,
    padding: padding.pageSection,
    borderTop: `1px solid ${colors.subtleBorder}`,
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.pageSectionMobile,
    },
  },
  speakTitle: {
    color: colors.warmText,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.display,
    lineHeight: lineHeights.tight,
    fontWeight: fontWeights.regular,
    textAlign: 'center',
    margin: '0 auto 5.5rem',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      fontSize: fontSizes.headingMedium,
      marginBottom: spacing.wide,
    },
  },
  concerns: {
    maxWidth: '77.75rem',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: spacing.large,
    [`@media (max-width: 64rem)`]: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: spacing.medium,
    },
    [`@media (max-width: 36rem)`]: {
      gridTemplateColumns: '1fr',
    },
  },
  concern: {
    color: colors.warmText,
    fontSize: fontSizes.lead,
    lineHeight: lineHeights.body,
    textAlign: 'left',
    '& p': {
      minHeight: '11.5rem',
      margin: '1.75rem 0 0',
      [`@media (max-width: 36rem)`]: {
        minHeight: 0,
        marginTop: spacing.standard,
      },
    },
  },
  concernImage: {
    display: 'block',
    width: '100%',
    aspectRatio: '252 / 232',
    borderRadius: borderRadii.extraLarge,
    backgroundColor: colors.mutedSurface,
    border: `1px solid ${colors.subtleBorder}`,
    boxSizing: 'border-box',
  },
  concernRule: {
    ...accentDividerStyles,
    marginTop: spacing.small,
  },
  rule: {
    width: 'min(100%, 64.5rem)',
    height: '1px',
    backgroundColor: colors.warmBorder,
    margin: '2rem auto 5rem',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      margin: '2rem auto 3rem',
    },
  },
  feature: {
    maxWidth: contentWidths.wide,
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    alignItems: 'center',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      gridTemplateColumns: '1fr',
      gap: spacing.large,
    },
  },
  featureImage: {
    display: 'block',
    width: '100%',
    aspectRatio: '635 / 730',
    borderRadius: '2.25rem',
    backgroundColor: colors.mutedSurface,
    border: `1px solid ${colors.subtleBorder}`,
    boxSizing: 'border-box',
  },
  featureCopy: {
    padding: '2rem 0 2rem 3rem',
    color: colors.warmText,
    textAlign: 'left',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: 0,
    },
    '& > a, & > button': {
      marginTop: spacing.wide,
    },
  },
  featureTitle: {
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.heading,
    lineHeight: lineHeights.heading,
    fontWeight: fontWeights.regular,
    margin: 0,
    [`@media (max-width: ${breakpoints.tablet})`]: {
      fontSize: fontSizes.headingCompact,
    },
  },
  shortRule: {
    ...accentDividerStyles,
    margin: '2.5rem 0',
  },
  featureDescription: {
    fontSize: fontSizes.lead,
    lineHeight: lineHeights.relaxed,
    '& p': {
      margin: homeStyleValues.copyParagraphMargin,
    },
    '& p:first-child': {
      fontWeight: fontWeights.semibold,
    },
    '& p:last-child': {
      marginBottom: 0,
    },
  },
  '@keyframes circleWave': {
    '0%, 100%': { transform: 'scale(1)' },
    '50%': { transform: 'scale(1.1)' },
  },
})

const useAnimatedHeadingStyles = createUseStyles(headingRevealStyles)

const useRevealImageStyles = createUseStyles(sharedRevealImageStyles)
