import React, { useEffect, useRef } from 'react'
import { createUseStyles } from 'react-jss'
import cx from 'classnames'
import HeroBlock from '../components/hero-block'
import ActionButton from '../components/action-button'
import { BrevoHelmet } from '../components/brevo-join'
import MarkDown from 'markdown-to-jsx'
import {
  breakpoints,
  colors,
  padding,
  headingRevealStyles,
  typography,
  accentDividerStyles,
  fontSizes,
  lineHeights,
  contentWidths,
  fontWeights,
  spacing,
  borderRadii,
} from '../theme'
import { getRevealTiming, useRevealOnView } from '../components/animated-heading'


function ToolsActionButton({ style = {}, ...props }) {
  return (
    <ActionButton
      {...props}
      style={{
        ...style,
        minHeight: '3.5rem',
        padding: '1rem 1.75rem',
        fontSize: fontSizes.lead,
        lineHeight: lineHeights.textSmall,
        marginTop: spacing.medium,
        boxSizing: 'border-box',
      }}
    />
  )

}

function AnimatedMarkdownHeading({ as: Element = 'h2', className, children, ...otherProps }) {
  const { ref: headingRef, isVisible } = useRevealOnView()
  const headingClasses = useAnimatedHeadingStyles({ isVisible, ...getRevealTiming(children) })

  return (
    <Element
      ref={headingRef}
      className={[className, headingClasses.heading].filter(Boolean).join(' ')}
      {...otherProps}
    >
      {children}
    </Element>
  )
}

export default function About(props) {
  const {
    subject,
    description,
    location,
    imgUrl,
    height = '32rem',
    textColor = colors.white,
    textShadow = '0 0.125rem 0.5rem rgba(0, 0, 0, 0.45)',
  } = props
  const classes = useStyles()
  const isToolsPage = subject === 'Our Tools'
  const contentRef = useRef(null)
  const [toolsIntro = '', ...toolSections] = isToolsPage ? (description || '').split(/(?=^###\s)/m) : []
  const markdownOptions = {
    overrides: {
      h2: { component: AnimatedMarkdownHeading },
      h3: { component: AnimatedMarkdownHeading, props: { as: 'h3' } },
      ActionButton: { component: isToolsPage ? ToolsActionButton : ActionButton },
    },
  }
  const renderMarkdown = content => <MarkDown options={markdownOptions}>{content}</MarkDown>

  useEffect(() => {
    const images = contentRef.current?.querySelectorAll('img')
    if (!images?.length) return

    const reveal = image => {
      image.dataset.visible = 'true'
    }
    if (!('IntersectionObserver' in window)) {
      images.forEach(reveal)
      return
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reveal(entry.target)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    images.forEach(image => observer.observe(image))
    return () => observer.disconnect()
  }, [description])

  return (
    <div className={classes.about}>
      <BrevoHelmet />
      <HeroBlock
        mode="dark"
        variant="homepage"
        featherBottomColor={colors.sectionBackground}
        subject={subject}
        actionText=""
        height={height}
        textColor={textColor}
        textShadow={textShadow}
        showScrollCue={false}
        imgUrl={
          imgUrl ||
          'https://res.cloudinary.com/hf6mryjpf/image/upload/v1712344746/assets/deliberation-at-the-capital_pxodcm.png'
        }
      />
      <div ref={contentRef}>
        {isToolsPage ? (
          <>
            <section className={classes.toolsIntroSection}>
              <div className={classes.aboutContent}>{renderMarkdown(toolsIntro)}</div>
            </section>
            {[...toolSections].reverse().map((toolSection, index) => (
              <section
                className={cx(classes.toolsSection, index % 2 === 1 && classes.toolsSectionAlternate)}
                key={toolSection.slice(0, 40)}
              >
                <div className={cx(classes.aboutContent, classes.toolsContent)}>{renderMarkdown(toolSection)}</div>
              </section>
            ))}
          </>
        ) : (
          <section className={classes.aboutSection}>
            <div className={classes.aboutContent}>{renderMarkdown(description)}</div>
          </section>
        )}
      </div>
    </div>
  )
}

const useStyles = createUseStyles({
  about: {
    backgroundColor: colors.white,
  },
  aboutSection: {
    backgroundColor: colors.sectionBackground,
    borderTop: `1px solid ${colors.subtleBorder}`,
    padding: padding.pageSection,
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.pageSectionMobile,
    },
  },
  toolsIntroSection: {
    backgroundColor: colors.sectionBackground,
    borderTop: `1px solid ${colors.subtleBorder}`,
    padding: '5.25rem 2rem',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.sectionNarrow,
    },
  },
  toolsSection: {
    backgroundColor: colors.white,
    borderTop: `1px solid ${colors.subtleBorder}`,
    padding: '5rem 2rem 6rem',
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.pageSectionMobile,
    },
  },
  toolsSectionAlternate: {
    backgroundColor: colors.sectionBackground,
  },
  aboutContent: {
    maxWidth: contentWidths.wide,
    margin: '0 auto',
    color: colors.warmText,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.lead,
    lineHeight: lineHeights.relaxed,
    '& p': {
      margin: '0 0 1.5rem',
    },
    '& p:last-child': {
      marginBottom: 0,
    },
    '& b, & strong': {
      fontWeight: fontWeights.semibold,
    },
    '& a': {
      color: colors.link,
    },
    '& a[class*="actionButton"]': {
      color: colors.bodyText,
      fontWeight: fontWeights.bold,
      opacity: 1,
      '&:active, &:visited': {
        color: colors.bodyText,
        opacity: 1,
      },
    },
    '& h2': {
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.display,
      lineHeight: lineHeights.tight,
      fontWeight: fontWeights.regular,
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
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.heading,
      lineHeight: lineHeights.heading,
      fontWeight: fontWeights.regular,
      textAlign: 'left',
      margin: '4rem 0 1.5rem',
      paddingTop: spacing.wide,
      borderTop: `1px solid ${colors.subtleBorder}`,
    },
    '& div:has(> img)': {
      display: 'grid',
      gridTemplateColumns: '8rem minmax(0, 1fr)',
      alignItems: 'start',
      gap: spacing.medium,
      clear: 'both !important',
      overflow: 'visible !important',
      margin: '2.5rem 0 !important',
    },
    '& div:has(> img) p': {
      margin: 0,
    },
    '& img': {
      display: 'block',
      width: '8rem !important',
      height: '8rem !important',
      aspectRatio: '1',
      objectFit: 'cover',
      float: 'none !important',
      margin: '0 !important',
      borderRadius: borderRadii.extraLarge,
      border: `1px solid ${colors.subtleBorder}`,
      boxSizing: 'border-box',
      opacity: 0,
      transform: 'translateY(1.5rem)',
      transition: 'opacity 650ms ease, transform 650ms cubic-bezier(0.2, 0.7, 0.2, 1)',
    },
    '& img[data-visible="true"]': {
      opacity: 1,
      transform: 'translateY(0)',
    },
    '& img[data-visible="true"]:hover': {
      transform: 'scale(1.06)',
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      '& h2': {
        fontSize: fontSizes.headingMedium,
        marginBottom: spacing.large,
      },
      '& h3': {
        fontSize: fontSizes.headingCompact,
        marginTop: spacing.wide,
        paddingTop: spacing.extraLarge,
      },
      '& div:has(> img)': {
        gap: spacing.small,
      },
    },
    [`@media (max-width: 36rem)`]: {
      fontSize: fontSizes.bodyLarge,
      '& div:has(> img)': {
        gridTemplateColumns: '1fr',
      },
    },
    '@media (prefers-reduced-motion: reduce)': {
      '& img': {
        opacity: 1,
        transform: 'none',
        animation: 'none',
        transition: 'none',
      },
    },
  },
  toolsContent: {
    maxWidth: contentWidths.standard,
    '& h3': {
      fontSize: fontSizes.heading,
      margin: '0 0 1.25rem',
      paddingTop: 0,
      borderTop: 0,
      '&::after': {
        content: '""',
        display: 'block',
        ...accentDividerStyles,
        marginTop: spacing.small,
      },
    },
    '& h3 + p': {
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.emphasis,
      fontWeight: fontWeights.medium,
      lineHeight: lineHeights.snug,
      marginBottom: spacing.medium,
    },
    '& hr': {
      width: 'min(100%, 64.5rem)',
      height: '1px',
      border: 0,
      backgroundColor: colors.warmBorder,
      margin: '2.5rem auto 3rem',
    },
    '& p b, & p strong': {
      color: '#5f523f',
      fontWeight: fontWeights.semibold,
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      '& h3': {
        fontSize: fontSizes.headingCompact,
        marginTop: spacing.wide,
        paddingTop: spacing.extraLarge,
      },
      '& h3 + p': {
        fontSize: fontSizes.bodyExtraLarge,
      },
    },
  },
})

const useAnimatedHeadingStyles = createUseStyles(headingRevealStyles)
