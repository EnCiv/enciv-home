// https://github.com/EnCiv/main-design/issues/97
/**
 * # nothing-here.js
 * Shows the page-not-found message when a visitor follows an unknown URL.
 * [Redesign retrospective](../../docs/main-pages-redesign.md)
 */
import React from 'react'
import { createUseStyles } from 'react-jss'
import {
  breakpoints,
  colors,
  spacing,
  contentWidths,
  padding,
  fontSizes,
  fontWeights,
  lineHeights,
  borderRadii,
} from '../theme'

const notFoundStyleValues = {
  linkFocusOutline: `0.1875rem solid ${colors.warmText}`,
  linkFocusOffset: '0.1875rem',
}

/** ## NothingHere()
 * Offers links to Home and Articles so visitors can continue browsing.
 * [App](./app.js) renders it when no page iota is found.
 */
function NothingHere() {
  const classes = useStyles()
  return (
    <main id="main-content" className={classes.notFoundMain} tabIndex="-1">
      <section className={classes.notFound} aria-labelledby="not-found-title">
        <div className={classes.copy}>
          <p className={classes.eyebrow}>
            <span>404</span>
            <span className={classes.eyebrowRule} aria-hidden="true" />
            Page not found
          </p>
          <h1 id="not-found-title">We couldn't find that page.</h1>
          <p className={classes.description}>
            The address may be outdated, or the page may have moved. Start again at Home or explore our Articles.
          </p>
          <div className={classes.actions}>
            <a className={classes.primaryLink} href="/">
              Go to Home
            </a>
            <a className={classes.secondaryLink} href="/articles">
              Browse Articles <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
        <figure className={classes.visual}>
          <img
            src="/assets/images/home-national-deliberations.webp"
            alt="Crowd gathered on the National Mall for the 1963 March on Washington"
          />
          <figcaption>There are still plenty of ways to join the conversation.</figcaption>
        </figure>
      </section>
    </main>
  )
}

const useStyles = createUseStyles({
  notFoundMain: {
    flex: '1 0 auto',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: colors.sectionBackground,
    borderTop: `1px solid ${colors.subtleBorder}`,
  },
  notFound: {
    display: 'grid',
    gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    alignItems: 'center',
    gap: spacing.extraWide,
    width: 'calc(100% - 3rem)',
    maxWidth: contentWidths.wide,
    margin: '0 auto',
    padding: '4.5rem 0 5rem',
    boxSizing: 'border-box',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      gridTemplateColumns: '1fr',
      gap: spacing.extraLarge,
      width: 'calc(100% - 2rem)',
      padding: padding.sectionCompact,
    },
  },
  copy: {
    maxWidth: '39rem',
  },
  eyebrow: {
    display: 'flex',
    alignItems: 'center',
    gap: spacing.compact,
    margin: 0,
    color: colors.warmText,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.bold,
    textTransform: 'uppercase',
  },
  eyebrowRule: {
    display: 'inline-block',
    width: '1.25rem',
    height: '0.125rem',
    backgroundColor: '#ff9114',
  },
  description: {
    maxWidth: '35rem',
    margin: '1.5rem 0 0',
    color: colors.mutedText,
    fontSize: fontSizes.bodyExtraLarge,
    lineHeight: lineHeights.relaxed,
  },
  actions: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.medium,
    marginTop: spacing.large,
  },
  primaryLink: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '3.25rem',
    padding: padding.controlWide,
    boxSizing: 'border-box',
    borderRadius: '0.375rem',
    backgroundColor: colors.actionYellow,
    color: colors.bodyText,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.bold,
    textDecoration: 'none',
    '&:hover': {
      backgroundColor: '#ffd34f',
    },
    '&:focus-visible': {
      outline: notFoundStyleValues.linkFocusOutline,
      outlineOffset: notFoundStyleValues.linkFocusOffset,
    },
  },
  secondaryLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: spacing.extraSmall,
    color: colors.bodyText,
    fontWeight: fontWeights.semibold,
    textDecoration: 'underline',
    textUnderlineOffset: '0.25rem',
    '&:focus-visible': {
      outline: notFoundStyleValues.linkFocusOutline,
      outlineOffset: notFoundStyleValues.linkFocusOffset,
    },
  },
  visual: {
    margin: 0,
    '& img': {
      display: 'block',
      width: '100%',
      aspectRatio: '5 / 4',
      objectFit: 'cover',
      objectPosition: 'center 68%',
      borderRadius: borderRadii.extraLarge,
      border: `1px solid ${colors.subtleBorder}`,
      boxSizing: 'border-box',
    },
    '& figcaption': {
      marginTop: spacing.compact,
      color: colors.warmText,
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.standard,
    },
  },
})

export default NothingHere