//https://github.com/EnCiv/enciv-home/issues/6

import React from 'react'
import { createUseStyles } from 'react-jss'
import ActionButton from './action-button'
import { typography, fontWeights, fontSizes, lineHeights, spacing } from '../theme'

const VideoBlock = ({
  className = '',
  mode = 'dark',
  subject = '',
  actionText = '',
  action = '',
  videoUrl = '',
  aspectRatio = '16 / 9',
  ...otherProps
}) => {
  const classes = useStyles({ mode, aspectRatio })

  const isYouTubeUrl = url => url.includes('youtube.com') || url.includes('youtu.be')

  const getYouTubeEmbedUrl = url => {
    const videoId = url.split('v=')[1] || url.split('/').pop()
    return `https://www.youtube.com/embed/${videoId}`
  }

  return (
    <div className={`${classes.videoBlock} ${className}`} {...otherProps}>
      {subject && <div className={classes.subject}>{subject}</div>}
      <div className={classes.videoContainer}>
        {isYouTubeUrl(videoUrl) ? (
          <iframe
            className={classes.iframe}
            src={getYouTubeEmbedUrl(videoUrl)}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Embedded youtube"
          ></iframe>
        ) : (
          <video className={classes.video} controls>
            <source src={videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
      </div>
      {actionText && action && (
        <div className={classes.action}>
          <ActionButton action={action}>{actionText}</ActionButton>
        </div>
      )}
    </div>
  )
}

export default VideoBlock

const useStyles = createUseStyles(theme => ({
  videoBlock: {
    textAlign: 'center',
    paddingTop: spacing.wide,
    paddingBottom: spacing.extraWide,
    backgroundColor: ({ mode }) => (mode === 'dark' ? theme.colors.darkModeGray : 'white'),
  },
  subject: {
    color: ({ mode }) => (mode === 'dark' ? '#FFFFFF' : '#000'),
    padding: '0.625rem',
    fontFamily: typography.fontFamily,
    fontStyle: 'normal',
    fontWeight: fontWeights.bold,
    fontSize: fontSizes.headingLarge,
    lineHeight: lineHeights.title,
    textAlign: 'center',
    marginLeft: spacing.large,
    marginRight: spacing.large,
    marginTop: 0,
  },
  videoContainer: {
    position: 'relative',
    maxWidth: theme.maxPanelWidth,
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: spacing.extraLarge,
  },
  iframe: {
    position: 'relative',
    top: 0,
    left: 0,
    width: '100%',
    aspectRatio: ({ aspectRatio }) => aspectRatio,
  },
  video: {
    position: 'relative',
    top: 0,
    left: 0,
    width: '100%',
    aspectRatio: ({ aspectRatio }) => aspectRatio,
  },
  action: {
    marginTop: spacing.extraWide,
  },
  dark: {
    backgroundColor: theme.colors.darkModeGray,
    color: 'white',
  },
  light: {
    backgroundColor: 'white',
    color: theme.colors.darkModeGray,
  },
}))
