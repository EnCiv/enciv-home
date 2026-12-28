// https://github.com/EnCiv/enciv-home/issues/80
import React, { useEffect, useRef, useState } from 'react'
import { createUseStyles } from 'react-jss'
import cx from 'classnames'
import {
  breakpoints,
  sharedRevealImageStyles,
  typography,
  contentCopyStyles,
  fontSizes,
  padding,
  spacing,
  fontWeights,
  lineHeights,
  contentWidths,
} from '../theme'
import Block from './block'
import CivilPursuitQuestion from './civil-pursuit-question'
import { getAnimatedHeadingStyles, getRevealTiming, titleRevealKeyframes } from './animated-heading'

const GET_ERROR_MSG = 'Nothing available at this time'
const deliberationStyleValues = {
  homepageTextColor: '#4A463F',
}

const questionStatusStyles = {
  textAlign: 'center',
  fontSize: fontSizes.bodyExtraLarge,
  fontFamily: typography.fontFamily,
  padding: padding.cardRoomy,
}

export default function CivilPursuitQuestionsBlock(props) {
  const {
    className,
    mode = 'dark',
    subject = '',
    description = '',
    imageUrl = '/assets/images/home-national-deliberations.webp',
    variant = 'default',
    ...otherProps
  } = props
  const [questions, setQuestions] = useState(undefined)
  const [isVisible, setIsVisible] = useState(false)
  const contentRef = useRef(null)
  const imageRef = useRef(null)
  const [isImageVisible, setIsImageVisible] = useState(false)
  const { steps: subjectCharacterCount, duration: subjectRevealDuration } = getRevealTiming(subject)
  const classes = useStylesFromThemeFunction({
    variant,
    isVisible,
    subjectCharacterCount,
    subjectRevealDuration,
  })

  useEffect(() => {
    // Fetch questions from socket API
    if (typeof window !== 'undefined' && window.socket) {
      window.socket.emit('get-civil-pursuit-questions', response => {
        if (response && Array.isArray(response)) {
          setQuestions(response)
        } else setQuestions(GET_ERROR_MSG)
      })
    }
  }, [])

  useEffect(() => {
    if (variant !== 'homepage' || !contentRef.current) return
    if (!('IntersectionObserver' in window)) {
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
    observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [variant])

  useEffect(() => {
    if (variant !== 'homepage' || !imageRef.current) return
    if (!('IntersectionObserver' in window)) {
      setIsImageVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsImageVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(imageRef.current)
    return () => observer.disconnect()
  }, [variant])

  return (
    <Block mode={mode} className={cx(variant === 'homepage' && classes.homepageBlock, className)} {...otherProps}>
      <div ref={contentRef} className={classes.civilPursuitQuestionsBlock}>
        {subject && <h2 className={classes.subject}>{subject}</h2>}
        {variant === 'homepage' && (
          <div
            ref={imageRef}
            className={cx(classes.homepageImageFrame, isImageVisible && classes.homepageImageVisible)}
          >
            <img
              className={classes.homepageImage}
              src={imageUrl}
              alt="Crowd gathered on the National Mall for the 1963 March on Washington"
              loading="lazy"
            />
          </div>
        )}
        {description && <div className={classes.description}>{description}</div>}
        {!questions ? (
          <div className={classes.loading}>Loading ...</div>
        ) : questions === GET_ERROR_MSG ? (
            <div className={classes.empty}>{GET_ERROR_MSG}</div>
          ) : questions.length === 0 ? (
            <div className={classes.empty}>Nothing available at this time</div>
          ) : (
            questions.map(question => (
              <CivilPursuitQuestion
                key={question._id}
                subject={question.subject}
                path={question.path}
                mode={mode}
                className={classes.question}
              />
            ))
          )}
      </div>
    </Block>
  )
}

const useStylesFromThemeFunction = createUseStyles(theme => ({
  homepageBlock: {
    backgroundColor: '#E4E6E3',
    borderBottom: '0.375rem solid #fff',
  },
  civilPursuitQuestionsBlock: props => ({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.medium,
    width: '100%',
    boxSizing: 'border-box',
    textAlign: 'center',
    ...(props.variant === 'homepage'
      ? {
          textAlign: 'left',
          paddingTop: spacing.large,
          opacity: props.isVisible ? 1 : 0,
          transform: props.isVisible ? 'translateY(0)' : 'translateY(1.5rem)',
          transition: 'opacity 650ms ease, transform 650ms cubic-bezier(0.2, 0.7, 0.2, 1)',
          [`@media (max-width: ${breakpoints.tablet})`]: {
            paddingLeft: spacing.extraSmall,
            paddingRight: spacing.extraSmall,
          },
          '@media (prefers-reduced-motion: reduce)': {
            opacity: 1,
            transform: 'none',
            transition: 'none',
          },
        }
      : {}),
  }),
  homepageImageFrame: {
    ...sharedRevealImageStyles.imageFrame,
    width: '100%',
    aspectRatio: '16 / 9',
  },
  homepageImageVisible: sharedRevealImageStyles.visible,
  homepageImage: sharedRevealImageStyles.image,
  subject: props => ({
    fontSize: fontSizes.headingLarge,
    fontFamily: typography.fontFamily,
    fontStyle: 'normal',
    fontWeight: fontWeights.bold,
    lineHeight: lineHeights.title,
    marginTop: 0,
    marginBottom: spacing.small,
    ...(props.variant === 'homepage'
      ? {
          color: deliberationStyleValues.homepageTextColor,
          textAlign: 'center',
          fontSize: fontSizes.display,
          fontWeight: fontWeights.regular,
          lineHeight: lineHeights.tight,
          ...getAnimatedHeadingStyles({
            isVisible: props.isVisible,
            duration: props.subjectRevealDuration,
            steps: props.subjectCharacterCount,
          }),
        }
      : {}),
    [`@media (max-width: ${theme.condensedWidthBreakPoint})`]: {
      textAlign: 'center',
    },
    ...(props.variant === 'homepage'
      ? {
          [`@media (max-width: ${breakpoints.tablet})`]: {
            fontSize: fontSizes.headingMedium,
            marginBottom: spacing.large,
          },
        }
      : {}),
  }),
  description: props => ({
    ...contentCopyStyles,
    textAlign: 'left',
    whiteSpace: 'pre-line',
    marginBottom: spacing.large,
    ...(props.variant === 'homepage'
      ? {
          color: deliberationStyleValues.homepageTextColor,
          fontSize: fontSizes.lead,
          lineHeight: lineHeights.relaxed,
          maxWidth: contentWidths.standard,
          margin: '0 0 1rem',
        }
      : {}),
  }),
  question: {
    // Additional styling for individual questions within the block if needed
  },
  loading: questionStatusStyles,
  empty: {
    ...questionStatusStyles,
    fontStyle: 'italic',
  },
  ...titleRevealKeyframes,
}))
