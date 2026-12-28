//https://github.com/EnCiv/enciv-home/issues/41
//https://github.com/EnCiv/enciv-home/issues/42
//https://github.com/EnCiv/enciv-home/issues/43
//https://github.com/EnCiv/enciv-home/issues/45
import React from 'react'
import { createUseStyles } from 'react-jss'
import cx from 'classnames'
import ActionButton from './action-button'
import MarkDown from 'markdown-to-jsx'
import * as icons from '../svgr'
import Block from './block'
import {
  breakpoints,
  padding,
  spacing,
  headingRevealStyles,
  typography,
  colors,
  accentDividerStyles,
  fontSizes,
  fontWeights,
  lineHeights,
  borderRadii,
} from '../theme'
import { getRevealTiming, useRevealOnView } from './animated-heading'

const markdownStyleValues = {
  formLinkBottomSpacing: '0.875rem',
  formLinkBorder: '1px solid rgba(64, 54, 46, 0.12)',
  formLinkShadow: '0 0.25rem 1rem rgba(42, 34, 27, 0.06)',
  activeFormLinkBorderColor: 'rgba(190, 132, 28, 0.42)',
  activeFormLinkShadow: '0 0.75rem 1.75rem rgba(42, 34, 27, 0.12)',
  formLinkFocusOffset: '-0.25rem',
  formLinkToggleSize: '2.25rem',
}
const formLinkHeaderStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: spacing.small,
  padding: padding.row,
  fontFamily: typography.fontFamily,
  fontSize: fontSizes.emphasis,
  fontWeight: fontWeights.medium,
  lineHeight: lineHeights.snug,
}
const mobileFormLinkHeaderStyles = {
  padding: padding.rowMobile,
  fontSize: fontSizes.bodyExtraLarge,
}

function Iconify(props) {
  const { iconName, ...otherProps } = props
  const Icon = icons[iconName]
  return <Icon {...otherProps} />
}

function AnimatedMarkdownHeading({ as: Element = 'h2', className, children, ...otherProps }) {
  const { ref: headingRef, isVisible } = useRevealOnView()
  const headingClasses = useAnimatedHeadingStyles({ isVisible, ...getRevealTiming(children) })

  return (
    <Element ref={headingRef} className={cx(className, headingClasses.heading)} {...otherProps}>
      {children}
    </Element>
  )
}

/** ## MarkdownFormLink(props)
 * Turns linked headings into form links for the IRS forms page.
 * MarkdownWithImage selects it when `formLinkMode` is set, as on the
 * IRS forms page in [iotas.json](../../iotas.json).
 */
function MarkdownFormLink({ mode = 'button', className, children, ...otherProps }) {
  const classes = useFormLinkStyles()
  const link = React.Children.toArray(children).find(child => React.isValidElement(child) && child.type === 'a')
  // On the IRS forms page, leave headings without a link as headings.
  if (!link?.props.href) {
    return (
      <AnimatedMarkdownHeading as="h3" className={className} {...otherProps}>
        {children}
      </AnimatedMarkdownHeading>
    )
  }

  const label = link.props.children
  if (mode === 'dropdown') {
    return (
      <details className={cx(classes.dropdown, className)} {...otherProps}>
        <summary className={classes.summary}>
          <span>{label}</span>
          <span className={classes.toggleIcon} aria-hidden="true">
            +
          </span>
        </summary>
        <div className={classes.dropdownContent}>
          <a href={link.props.href} target="_blank" rel="noreferrer" className={classes.openLink}>
            Open form PDF
          </a>
        </div>
      </details>
    )
  }

  return (
    <a
      href={link.props.href}
      target="_blank"
      rel="noreferrer"
      className={cx(classes.button, className)}
      {...otherProps}
    >
      <span>{label}</span>
      <span className={classes.openLabel}>Open PDF</span>
    </a>
  )
}

const MarkdownWithImage = props => {
  const {
    mode = 'light',
    children = '',
    lineWidth = 'long',
    iconName = '',
    imgUrl = '',
    imgSide = 'top',
    styleVariant = 'home',
    formLinkMode,
  } = props
  const classes = useStylesFromThemeFunction({ lineWidth, iconName, imgSide, styleVariant })

  const imageComponent = imgUrl ? (
    <div className={classes.imgFlexWrapper}>
      <div className={classes.imgBorderWrapper}>
        <img className={classes.imageStyle} src={imgUrl} alt="Markdown Block" />
      </div>
    </div>
  ) : iconName && icons[iconName] ? (
    <Iconify className={classes.headerIcon} iconName={iconName} width="25%" />
  ) : null

  const overrides = {
    ActionButton: { component: ActionButton },
    ...(styleVariant === 'home'
      ? {
          h2: {
            component: AnimatedMarkdownHeading,
            props: { style: { fontFamily: typography.fontFamily } },
          },
          h3: formLinkMode
            ? { component: MarkdownFormLink, props: { mode: formLinkMode } }
            : { component: AnimatedMarkdownHeading, props: { as: 'h3' } },
        }
      : {}),
  }
  const textSection = (
    <MarkDown className={classes.mdclasses} options={{ overrides }}>
      {children}
    </MarkDown>
  )
  return (
    <div
      className={cx(
        classes.markdownBlock,
        styleVariant === 'home' ? classes.homepageMarkdown : classes[mode]
      )}
    >
      <div className={classes.wrapperTopImg}>
        {imageComponent}
        {textSection}
      </div>
    </div>
  )
}

const MarkdownBlock = props => {
  const {
    className = '',
    mode = 'light',
    children = '',
    lineWidth = 'long',
    iconName = '',
    imgUrl = '',
    imgSide = 'top',
    styleVariant = 'home',
    formLinkMode,
    ...otherProps
  } = props
  const classes = useStylesFromThemeFunction({ lineWidth, iconName, imgSide, styleVariant })

  return (
    <Block
      mode={mode}
      className={cx(styleVariant === 'home' && classes.homepageBlock, className)}
      {...otherProps}
    >
      <div
        className={cx(
          classes.markdownBlock,
          styleVariant === 'home' ? classes.homepageMarkdown : classes[mode],
          className
        )}
        {...otherProps}
      >
        <MarkdownWithImage
          mode={mode}
          iconName={iconName}
          imgUrl={imgUrl}
          imgSide={imgSide}
          lineWidth={lineWidth}
          styleVariant={styleVariant}
          formLinkMode={formLinkMode}
          children={children}
          {...otherProps}
        />
      </div>
    </Block>
  )
}

export default MarkdownBlock

const useStylesFromThemeFunction = createUseStyles(theme => ({
  markdownBlock: props => ({ textAlign: props.styleVariant === 'home' ? 'left' : 'center' }),
  homepageBlock: {
    '&&': {
      backgroundColor: colors.sectionBackground,
      color: colors.warmText,
      borderTop: `1px solid ${colors.subtleBorder}`,
      padding: padding.pageSection,
      [`@media (max-width: ${breakpoints.tablet})`]: {
        padding: padding.pageSectionMobile,
      },
    },
  },
  homepageMarkdown: {
    backgroundColor: 'transparent',
    color: colors.warmText,
    textAlign: 'left',
  },
  imgFlexWrapper: {
    display: 'flex',
    objectFit: 'contain',
    flexBasis: '50%',
  },
  imgBorderWrapper: {
    borderRadius: borderRadii.large,
    marginTop: 'auto',
    marginBottom: 'auto',
    height: 'fit-content',
    overflow: 'hidden',
  },
  markdownBlockTopImg: {
    textAlign: 'center',
    maxWidth: theme.maxPanelWidth,
    marginRight: 'auto',
    paddingBottom: spacing.wide,
    maxWidth: '100%',
    display: 'flex',
    flexDirection: 'row',
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      flexDirection: 'column',
      maxWidth: '100%',
    },
  },
  wrapperTopImg: props => ({
    display: 'flex',
    flexDirection: props.imgSide === 'top' ? 'column' : props.imgSide === 'left' ? 'row' : 'row-reverse',
    justifyContent: 'space-between',
    gap: spacing.large,
    marginLeft: 'auto',
    marginRight: 'auto',
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      flexDirection: 'column',
      justifyContent: 'center',
    },
  }),

  wrapperWithImage: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.large,
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      flexDirection: 'column',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
    maxWidth: theme.maxPanelWidth,
    marginLeft: 'auto',
    marginRight: 'auto',
    whiteSpace: 'pre-line',
  },
  imageStyle: {
    objectFit: 'contain',
    maxWidth: '100%',
  },

  mdclasses: props => ({
    fontFamily: typography.fontFamily,
    fontStyle: 'normal',
    fontWeight: fontWeights.regular,
    fontSize: fontSizes.emphasis,
    lineHeight: lineHeights.textLarge,
    leadingTrim: 'both',
    textEdge: 'cap',
    textAlign: 'center',
    flex: 1,
    '& h1': {
      fontFamily: typography.fontFamily,
    },
    '& h2': {
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.headingLarge,
      lineHeight: '3.5rem',
      marginBlockStart: 0,
      marginBlockEnd: '2rem',
      '&:after': {
        content: '""',
        display: 'block',
        width: props.lineWidth === 'partial' ? '5dvw' : 'min(100%, 64.5rem)',
        borderBottom: `${theme.colors.encivYellow} 0.25rem solid`,
        paddingBottom: spacing.medium,
      },
    },
    '& h3': {
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.headingSmall,
      fontWeight: fontWeights.semibold,
      marginBlockStart: 0,
      marginBlockEnd: 0,
    },
    '& h4': {
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.emphasisLarge,
      fontWeight: fontWeights.semibold,
      marginBlockStart: 0,
      marginBlockEnd: 0,
    },
    '& h5': {
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.emphasis,
      fontWeight: fontWeights.semibold,
      marginBlockStart: 0,
      marginBlockEnd: 0,
    },
    '& h6': {
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.bodyExtraLarge,
      marginBlockStart: 0,
      marginBlockEnd: 0,
    },
    '& p': {
      fontFamily: 'Inter',
      fontSize: fontSizes.body,
      textAlign: 'left',
    },
    '& p:first-of-type': {
      marginTop: 0, //removes margin-top from first paragraph as per figma design in issue 43
    },
    '& a': {
      color: '#B1890F',
    },
    '& a[class*="actionButton"]': {
      color: theme.colors.darkModeGray,
    },
    '& a:visited': {
      color: colors.linkVisited,
    },
    '& hr': {
      display: 'block',
      border: 0,
      height: props.lineWidth === 'partial' ? '0.125rem' : '1px',
      backgroundColor: props.lineWidth === 'partial' ? theme.colors.encivYellow : colors.warmBorder,
      margin: props.lineWidth === 'partial' ? 'auto 0' : '2.5rem auto 3rem',
      width: props.lineWidth === 'partial' ? '5dvw' : 'min(100%, 64.5rem)',
    },
    ...(props.styleVariant === 'home'
      ? {
          color: colors.warmText,
          fontSize: fontSizes.lead,
          lineHeight: lineHeights.relaxed,
          textAlign: 'left',
          '& h2': {
            color: colors.warmText,
            fontSize: fontSizes.display,
            fontWeight: fontWeights.semibold,
            lineHeight: lineHeights.tight,
            textAlign: 'center',
            margin: '0 auto 3rem',
            '&::after': {
              content: '""',
              display: 'block',
              ...accentDividerStyles,
              margin: '2rem auto 0',
            },
          },
          '& h3': {
            color: colors.warmText,
            fontSize: fontSizes.heading,
            fontWeight: fontWeights.semibold,
            lineHeight: lineHeights.heading,
            textAlign: 'left',
            margin: '4rem 0 1.5rem',
            paddingTop: spacing.wide,
            borderTop: `1px solid ${colors.subtleBorder}`,
          },
          '& p': {
            fontSize: fontSizes.lead,
            lineHeight: lineHeights.relaxed,
            textAlign: 'left',
          },
          '& a': {
            color: colors.link,
            fontWeight: fontWeights.semibold,
          },
          '& a[class*="actionButton"]': {
            color: theme.colors.darkModeGray,
          },
          [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
            '& h2': {
              fontSize: fontSizes.headingMedium,
              marginBottom: spacing.large,
            },
            '& h3': {
              fontSize: fontSizes.headingCompact,
              marginTop: spacing.wide,
              paddingTop: spacing.extraLarge,
            },
          },
        }
      : {}),
  }),
  dark: {
    backgroundColor: theme.colors.darkModeGray,
    color: 'white',
  },
  light: {
    backgroundColor: colors.lightGraySurface,
    color: theme.colors.darkModeGray,
  },
  headerIcon: {
    margin: 'auto',
  },
}))

const useFormLinkStyles = createUseStyles(theme => ({
  button: {
    ...formLinkHeaderStyles,
    width: '100%',
    boxSizing: 'border-box',
    marginBottom: markdownStyleValues.formLinkBottomSpacing,
    border: markdownStyleValues.formLinkBorder,
    borderRadius: borderRadii.medium,
    backgroundColor: colors.white,
    boxShadow: markdownStyleValues.formLinkShadow,
    color: theme.colors.textBrown,
    textAlign: 'left',
    textDecoration: 'none',
    transition: 'box-shadow 250ms ease, border-color 250ms ease, color 200ms ease',
    '&:hover': {
      borderColor: markdownStyleValues.activeFormLinkBorderColor,
      boxShadow: markdownStyleValues.activeFormLinkShadow,
      color: colors.linkHover,
    },
    '&:focus-visible': {
      outline: `0.125rem solid ${theme.colors.encivYellow}`,
      outlineOffset: markdownStyleValues.formLinkFocusOffset,
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      ...mobileFormLinkHeaderStyles,
    },
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
  openLabel: {
    flex: '0 0 auto',
    color: colors.warmText,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.caption,
    fontWeight: fontWeights.semibold,
  },
  dropdown: {
    marginBottom: markdownStyleValues.formLinkBottomSpacing,
    overflow: 'hidden',
    border: markdownStyleValues.formLinkBorder,
    borderRadius: borderRadii.medium,
    backgroundColor: colors.white,
    boxShadow: markdownStyleValues.formLinkShadow,
    '&[open]': {
      borderColor: markdownStyleValues.activeFormLinkBorderColor,
      boxShadow: markdownStyleValues.activeFormLinkShadow,
    },
  },
  summary: {
    ...formLinkHeaderStyles,
    color: theme.colors.textBrown,
    listStyle: 'none',
    cursor: 'pointer',
    '&::-webkit-details-marker': {
      display: 'none',
    },
    '&:focus-visible': {
      outline: `0.125rem solid ${theme.colors.encivYellow}`,
      outlineOffset: markdownStyleValues.formLinkFocusOffset,
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      ...mobileFormLinkHeaderStyles,
    },
  },
  toggleIcon: {
    display: 'grid',
    placeItems: 'center',
    flex: `0 0 ${markdownStyleValues.formLinkToggleSize}`,
    width: markdownStyleValues.formLinkToggleSize,
    height: markdownStyleValues.formLinkToggleSize,
    borderRadius: '50%',
    backgroundColor: theme.colors.encivYellow,
    color: theme.colors.darkModeGray,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.emphasis,
    fontWeight: fontWeights.regular,
    lineHeight: 1,
  },
  dropdownContent: {
    padding: '0 1.5rem 1.5rem',
  },
  openLink: {
    color: colors.link,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.body,
    fontWeight: fontWeights.semibold,
  },
}))

const useAnimatedHeadingStyles = createUseStyles(headingRevealStyles)
