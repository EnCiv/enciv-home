// https://github.com/EnCiv/enciv-home/issues/79
import React from 'react'
import { createUseStyles } from 'react-jss'
import cx from 'classnames'
import { typography, borderRadii, spacing, padding, fontSizes, fontWeights, lineHeights } from '../theme'

const questionCardStyleValues = {
  hoverShift: 'translateX(0.5rem)',
}

const CivilPursuitQuestion = props => {
  const {
    className = '', // may or may not be passed. Should be applied to the outer most tag, after local classNames
    subject = '',
    path = '',
    mode = 'dark', // dark or light mode
    ...otherProps
  } = props

  const classes = useStylesFromThemeFunction()

  // Determine if it's an external link
  const isExternal = path && !path.startsWith('/')

  return (
    <a
      className={cx(classes.civilPursuitQuestion, classes[mode], className)}
      href={path}
      target={isExternal ? '_blank' : '_self'}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.click()
        }
      }}
      {...otherProps}
    >
      <svg className={classes.questionIcon} viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M14.75 15a5.25 5.25 0 1 1 8.87 3.78C22.02 20.3 20 21.07 20 23.75"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2.2"
        />
        <circle cx="20" cy="30" r="1.25" fill="currentColor" />
      </svg>
      <span className={classes.subject}>{subject}</span>
      <span className={classes.chevron}>›</span>
      <span className={classes.badge}>Deliberation</span>
    </a>
  )
}

export default CivilPursuitQuestion

const useStylesFromThemeFunction = createUseStyles(theme => ({
  civilPursuitQuestion: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.5rem 2rem',
    border: '0.125rem solid #E5E5E5',
    borderRadius: borderRadii.large,
    textDecoration: 'none',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease, background-color 0.3s ease',
    cursor: 'pointer',
    minHeight: '4.5rem',
    gap: spacing.medium,
    boxShadow: '0 0.1875rem 0 rgba(0, 0, 0, 0.2), 0 0.625rem 1.125rem rgba(0, 0, 0, 0.2), inset 0 0.0625rem 0 rgba(255, 255, 255, 0.12)',
    position: 'relative',
    '&:hover': {
      borderColor: theme.colors?.encivYellow,
      transform: questionCardStyleValues.hoverShift,
      boxShadow: '0 0.25rem 0 rgba(0, 0, 0, 0.3), 0 0.875rem 1.5rem rgba(0, 0, 0, 0.28), inset 0 0.0625rem 0 rgba(255, 255, 255, 0.16)',
    },
    '&:focus': {
      outline: theme.focusOutline || '0.1875rem solid #4A90E2',
      outlineOffset: '0.125rem',
    },
    '&:active': {
      transform: 'translateX(0.25rem) scale(0.99)',
      boxShadow: '0 0.0625rem 0 rgba(0, 0, 0, 0.22), 0 0.1875rem 0.375rem rgba(0, 0, 0, 0.2)',
    },
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      padding: padding.cardCompact,
      minHeight: '4rem',
    },
  },
  subject: {
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.lead,
    fontWeight: fontWeights.medium,
    lineHeight: '1.75rem',
    flex: 1,
    textAlign: 'left',
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      fontSize: fontSizes.bodyLarge,
      lineHeight: lineHeights.textSmall,
    },
  },
  questionIcon: {
    display: 'block',
    flex: '0 0 2.5rem',
    width: '2.5rem',
    height: '2.5rem',
  },
  badge: {
    position: 'absolute',
    top: '0.5rem',
    right: '0.875rem',
    padding: '0.2rem 0.55rem',
    borderRadius: '999px',
    backgroundColor: theme.colors?.encivYellow || '#FFC315',
    color: theme.colors.darkModeGray,
    fontFamily: typography.fontFamily,
    fontSize: '0.6875rem',
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.compact,
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
  },
  chevron: {
    fontSize: fontSizes.headingMedium,
    fontWeight: 200,
    lineHeight: 1,
    transition: 'transform 0.3s ease',
    flexShrink: 0,
    userSelect: 'none',
    '$civilPursuitQuestion:hover &': {
      transform: questionCardStyleValues.hoverShift,
      color: theme.colors?.encivYellow,
    },
  },
  dark: {
    backgroundColor: theme.colors.darkModeGray,
    color: 'white',
    '& $chevron': {
      color: 'white',
    },
    '&:hover': {
      backgroundColor: '#3A3A3A',
    },
  },
  light: {
    backgroundColor: 'white',
    color: theme.colors.darkModeGray,
    '& $chevron': {
      color: theme.colors.darkModeGray,
    },
    '&:hover': {
      backgroundColor: '#FAFAFA',
    },
  },
}))
