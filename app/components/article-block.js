import React, { useEffect, useState } from 'react'
import { createUseStyles } from 'react-jss'
import parse from 'html-react-parser'
import cx from 'classnames'
import {
  breakpoints,
  colors,
  padding,
  typography,
  accentDividerStyles,
  fontWeights,
  lineHeights,
  contentWidths,
  fontSizes,
  borderRadii,
  spacing,
} from '../theme'
import ActionButton from './action-button'
import { SignupForm } from './brevo-join'

const articleStyleValues = {
  textColor: '#252a2d',
  bodyBlockMargin: '0 0 1.5rem',
  previewTextWrapping: 'anywhere',
  darkSurfaceColor: '#303438',
  darkBorderColor: '#454a4d',
}
const articleLowerHeadingStyles = {
  fontWeight: fontWeights.medium,
  lineHeight: lineHeights.snug,
  margin: '2rem 0 0.75rem',
}
const previewClippingStyles = {
  display: '-webkit-box',
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
}

function getTextContent(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getTextContent).join(' ')
  if (!React.isValidElement(node) || node.type === 'img') return ''
  return getTextContent(node.props.children)
}

export default function ArticleBlock(props) {
  const { article = {}, className, mode = 'light', vState = 'article', ...otherProps } = props
  const isThumbnail = vState === 'thumbnail'
  const classes = useStylesFromThemeFunction({ mode })
  // Keep signup forms in full articles, not inside the clickable preview cards
  // rendered by ArticleThumbnailsBlock.
  const replace = domNode => {
    if (domNode.type === 'tag' && domNode.name === 'signupform') {
      return isThumbnail ? null : <SignupForm style={{ backgroundColor: 'unset' }} />
    }
  }
  const parsedContent = parse(article.content ?? '', { replace })
  const previewContent = isThumbnail ? getTextContent(parsedContent).replace(/\s+/g, ' ').trim() : parsedContent

  return (
    <div className={cx(classes.articleBlock, classes[mode], isThumbnail && classes.thumbnail, className)} {...otherProps}>
      <div className={cx(classes.wrapper, isThumbnail && classes.thumbnail)}>
        <div
          className={cx(
            classes.article,
            isThumbnail && classes.thumbnail,
            classes.surface,
            isThumbnail && classes.previewSurface,
            !isThumbnail && classes.articlePage
          )}
        >
          {article.title && <h1>{parse(article.title)}</h1>}
          {article.date && <div className={classes.date}>{new Date(article.date).toLocaleDateString()}</div>}
          <div className={classes.author}>{article.authorName}</div>
          <div className={classes.content}>
            {isThumbnail ? <p className={classes.previewExcerpt}>{previewContent}</p> : parsedContent}
          </div>
            {isThumbnail && (
            <div className={classes.elipsis}>{'...'}</div>
          )}
        </div>
          {!isThumbnail && (
            <div className={cx(classes.cta, classes.articlePageCta)}>
            <h2>Want to learn more about what EnCiv is doing to unite us?</h2>
            <ActionButton children="Join the Community" />
          </div>
        )}
      </div>
    </div>
  )
}

const useStylesFromThemeFunction = createUseStyles(theme => ({
  thumbnail: {},
  elipsis: {
    display: 'none',
  },
  articleBlock: {
    position: 'relative',
    textAlign: 'left',
    padding: padding.pageSection,
    minHeight: 'auto',
    borderTop: `1px solid ${colors.subtleBorder}`,
    '$thumbnail&': {
      display: 'flex',
      flexDirection: 'column',
      paddingTop: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      paddingRight: 0,
      width: '100%',
      height: '100%',
      minHeight: 'auto',
      borderTop: 'none',
      overflow: 'hidden',
      boxSizing: 'border-box',
      backgroundColor: 'transparent',
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.pageSectionMobile,
    },
  },
  wrapper: {
    maxWidth: contentWidths.wide,
    marginLeft: 'auto',
    marginRight: 'auto',
    whiteSpace: 'pre-line',
    '$thumbnail&': {
      flex: '1 1 auto',
      minHeight: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
    },
  },
  cta: {
    padding: padding.sectionCompact,
    '& $thumbnail': {
      display: 'none',
    },
    '& h2': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      fontStyle: 'normal',
      fontWeight: fontWeights.regular,
      paddingTop: spacing.large,
      paddingBottom: spacing.large,
      textAlign: 'center',
      fontSize: fontSizes.heading,
      marginBlockEnd: 0,
    },
  },
  content: {
    paddingTop: 0,
    '$thumbnail &': {
      paddingTop: 0,
    },
  },
  previewExcerpt: {
    ...previewClippingStyles,
    WebkitLineClamp: 4,
  },
  date: props => ({
    '$thumbnail &': {
      display: 'block',
      color: props.mode === 'dark' ? '#d6c6ad' : colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.standard,
      flexShrink: 0,
      textAlign: 'center',
      marginBottom: spacing.extraSmall,
    },
  }),
  author: {
    color: articleStyleValues.textColor,
    fontFamily: typography.fontFamily,
    fontSize: fontSizes.bodyLarge,
    paddingTop: spacing.extraSmall,
    fontWeight: fontWeights.semibold,
    '$thumbnail &': {
      display: 'none',
    },
  },

  article: {
    fontFamily: typography.fontFamily,
    fontStyle: 'normal',
    fontWeight: fontWeights.regular,
    leadingTrim: 'both',
    textEdge: 'cap',
    textAlign: 'left',
    margin: 0,
    '$thumbnail &': {
      margin: 0,
      textAlign: 'center',
    },
    '& h1': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      textAlign: 'center',
      fontSize: fontSizes.display,
      fontWeight: fontWeights.semibold,
      lineHeight: lineHeights.tight,
      padding: 0,
      margin: '0 auto 3rem',
      '$thumbnail &': {
        ...previewClippingStyles,
        WebkitLineClamp: 3,
        color: colors.warmText,
        fontSize: fontSizes.emphasis,
        lineHeight: lineHeights.textMedium,
        fontWeight: fontWeights.bold,
        flexShrink: 0,
        padding: 0,
        margin: 0,
        marginBottom: spacing.compact,
        overflowWrap: articleStyleValues.previewTextWrapping,
        textAlign: 'center',
      },
    },
    '& $previewExcerpt': {
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.bodyLarge,
      lineHeight: lineHeights.body,
      margin: 0,
      marginTop: spacing.small,
      fontStyle: 'italic',
      overflowWrap: articleStyleValues.previewTextWrapping,
      textAlign: 'center',
    },
    '& h2': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.headingCompact,
      fontWeight: fontWeights.regular,
      lineHeight: lineHeights.compact,
      padding: '2rem 0 0',
      borderTop: `1px solid ${colors.subtleBorder}`,
      margin: '3rem 0 1.25rem',
      '&::after': {
        content: '""',
        display: 'block',
        ...accentDividerStyles,
        marginTop: spacing.small,
      },
      '$thumbnail &': {
        fontFamily: typography.fontFamily,
        fontSize: fontSizes.body,
        fontWeight: 'normal',
        lineHeight: lineHeights.textSmall,
        padding: 0,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
        borderBottom: 'none',
      },
    },
    '& h3, & h4, & h5': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.emphasis,
      ...articleLowerHeadingStyles,
      '$thumbnail &': {
        fontSize: fontSizes.bodyExtraLarge,
        lineHeight: lineHeights.textSmall,
        padding: 0,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
      },
    },
    '& h6': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      textAlign: 'left',
      fontSize: fontSizes.bodyExtraLarge,
      ...articleLowerHeadingStyles,
      '$thumbnail &': {
        fontSize: fontSizes.bodyExtraLarge,
        lineHeight: lineHeights.textSmall,
        padding: 0,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
      },
    },
    '& p': {
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.lead,
      textAlign: 'left',
      lineHeight: lineHeights.relaxed,
      margin: articleStyleValues.bodyBlockMargin,
      '$thumbnail &': {
        color: colors.warmText,
        lineHeight: '1.5',
        fontSize: fontSizes.bodyLarge,
        padding: 0,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
      },
    },
    '& a': {
      color: colors.link,
      '$thumbnail &': {
        padding: 0,
        fontSize: fontSizes.body,
        lineHeight: lineHeights.textSmall,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
      },
    },
    '& a:visited': {
      color: colors.linkVisited,
    },
    '& img': {
      float: 'left',
      paddingRight: spacing.large,
      marginTop: '.6rem',
      '$thumbnail &': {
        display: 'none',
      },
    },
    '& ul': {
      textAlign: 'left',
      color: articleStyleValues.textColor,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.lead,
      lineHeight: lineHeights.relaxed,
      paddingLeft: spacing.medium,
      margin: articleStyleValues.bodyBlockMargin,
      '$thumbnail &': {
        padding: 0,
        margin: 0,
        overflowWrap: articleStyleValues.previewTextWrapping,
      },
    },
    '& table': {
      '$thumbnail &': {
        display: 'none',
      },
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      '& h1': {
        fontSize: fontSizes.headingMedium,
        marginBottom: spacing.large,
      },
      '& h2': {
        fontSize: fontSizes.emphasisLarge,
        marginTop: spacing.extraLarge,
        paddingTop: spacing.medium,
      },
      '& h3, & h4, & h5, & h6': {
        fontSize: fontSizes.bodyExtraLarge,
      },
      '& p, & ul': {
        fontSize: fontSizes.body,
      },
    },
  },
  surface: {
    boxSizing: 'border-box',
    width: '100%',
    backgroundColor: colors.white,
    border: '1px solid',
    borderColor: '#fff #d6d1c8 #d6d1c8 #fff',
    borderRadius: borderRadii.small,
    boxShadow: 'inset 0 0.125rem 0.25rem rgba(38, 42, 45, 0.06)',
  },
  previewSurface: {
    display: 'flex',
    flexDirection: 'column',
    flex: '1 1 auto',
    position: 'relative',
    height: '100%',
    minHeight: 0,
    padding: spacing.standard,
    overflow: 'hidden',
    '& $elipsis': {
      display: 'block',
      position: 'absolute',
      bottom: '0.25rem',
      right: '0.25rem',
      paddingLeft: spacing.extraSmall,
      paddingRight: spacing.extraSmall,
      lineHeight: '2rem',
    },
  },
  articlePage: {
    padding: '2.5rem 3rem',
    textAlign: 'left',
    '& h1': {
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.display,
      fontWeight: fontWeights.semibold,
      lineHeight: lineHeights.tight,
      margin: '0 auto 1rem',
      textAlign: 'center',
    },
    '& $date': {
      display: 'block',
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.caption,
      lineHeight: lineHeights.standard,
      textAlign: 'center',
      marginBottom: spacing.extraSmall,
    },
    '& $author': {
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.body,
      fontWeight: fontWeights.semibold,
      textAlign: 'center',
    },
    '& $content': {
      maxWidth: '64.5rem',
      margin: '3rem auto 0',
      '& p': {
        color: colors.warmText,
        fontFamily: typography.fontFamily,
        fontSize: fontSizes.lead,
        fontStyle: 'normal',
        lineHeight: lineHeights.relaxed,
        textAlign: 'left',
        margin: articleStyleValues.bodyBlockMargin,
      },
      '& h2': {
        color: colors.warmText,
        fontFamily: typography.fontFamily,
        fontSize: fontSizes.heading,
        fontWeight: fontWeights.semibold,
        lineHeight: lineHeights.heading,
        textAlign: 'left',
        padding: 0,
        margin: '4rem 0 1.5rem',
        borderTop: 'none',
      },
      '& h3, & h4, & h5, & h6': {
        color: colors.warmText,
        fontFamily: typography.fontFamily,
        fontSize: fontSizes.headingSmall,
        fontWeight: fontWeights.semibold,
        lineHeight: lineHeights.compact,
        textAlign: 'left',
        margin: '2.5rem 0 1rem',
      },
      '& ul': {
        color: colors.warmText,
        fontFamily: typography.fontFamily,
        fontSize: fontSizes.lead,
        lineHeight: lineHeights.relaxed,
        textAlign: 'left',
        listStylePosition: 'outside',
        margin: articleStyleValues.bodyBlockMargin,
      },
      '& img': {
        display: 'block',
        float: 'none',
        height: 'auto',
        maxWidth: '100%',
        margin: '2rem auto',
        paddingRight: 0,
        borderRadius: borderRadii.extraLarge,
      },
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.cardCompact,
      '& h1': {
        fontSize: fontSizes.headingMedium,
      },
      '& $content': {
        marginTop: spacing.extraLarge,
        '& p, & ul': {
          fontSize: fontSizes.bodyLarge,
        },
        '& h2': {
          fontSize: fontSizes.headingSmall,
          marginTop: spacing.wide,
        },
        '& h3, & h4, & h5, & h6': {
          fontSize: fontSizes.emphasis,
          marginTop: spacing.large,
        },
      },
    },
  },
  articlePageCta: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.small,
    marginTop: spacing.medium,
    padding: '2.5rem 1.5rem',
    borderTop: `1px solid ${colors.warmBorder}`,
    borderRadius: borderRadii.small,
    backgroundColor: colors.mutedSurface,
    textAlign: 'center',
    '& h2': {
      maxWidth: '40rem',
      color: colors.warmText,
      fontFamily: typography.fontFamily,
      fontSize: fontSizes.headingSmall,
      fontWeight: fontWeights.medium,
      lineHeight: 1.25,
      margin: 0,
      padding: 0,
    },
    [`@media (max-width: ${breakpoints.tablet})`]: {
      padding: padding.sectionMobileCompact,
      '& h2': {
        fontSize: fontSizes.emphasis,
      },
    },
  },
  dark: {
    backgroundColor: theme.colors.darkModeGray,
    color: 'white',
    '& $articlePage': {
      backgroundColor: articleStyleValues.darkSurfaceColor,
      borderColor: articleStyleValues.darkBorderColor,
    },
    '& $previewSurface': {
      backgroundColor: articleStyleValues.darkSurfaceColor,
      borderColor: articleStyleValues.darkBorderColor,
    },
    '& $articlePageCta': {
      backgroundColor: articleStyleValues.darkSurfaceColor,
      borderTopColor: articleStyleValues.darkBorderColor,
      '& h2': {
        color: 'white',
      },
    },
    '& $article': {
      color: 'white',
      '& h1, & h2, & h3, & h4, & h5, & h6, & p, & ul': {
        color: 'white',
      },
      '& a': {
        color: theme.colors.encivYellow,
      },
    },
    '& $cta h2': {
      color: 'white',
    },
  },
  light: {
    backgroundColor: colors.sectionBackground,
    color: colors.warmText,
  },
}))
