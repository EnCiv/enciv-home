import React, { useEffect, useState } from 'react'
import { createUseStyles } from 'react-jss'
import parse from 'html-react-parser'
import { spacing } from '../theme'
const apiFetch = require('@wordpress/api-fetch').default

export default function WpFetch(props) {
  const { position = 0 } = props
  const [article, setArticle] = useState(null)
  const classes = useStylesFromThemeFunction()
  useEffect(() => {
    let active = true
    apiFetch({ path: 'https://enciv.org/wp-json/wp/v2/posts' }, { mode: 'no-cors' })
      .then(posts => {
        if (active && posts.length && posts[position]) setArticle(posts[position])
      })
      .catch(error => {
        logger.error('WpFetch failed to load WordPress posts:', error)
      })
    return () => {
      active = false
    }
  }, [position])
  if (!article) return null

  const rendered = article.content.rendered
  const html = rendered.replace(/\[.*?\]/g, '')
  return (
    <div className={classes.wpFetch}>
      <h1>{article.title.rendered}</h1>
      <div>{parse(html)}</div>
    </div>
  )
}

const useStylesFromThemeFunction = createUseStyles(theme => ({
  wpFetch: {
    '& img': {
      float: 'left',
      paddingRight: spacing.small,
      paddingBottom: spacing.small,
    },
  },
}))
