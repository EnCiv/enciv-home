// https://github.com/EnCiv/enciv-home/issues/5
// https://github.com/EnCiv/enciv-home/issues/41
// https://github.com/EnCiv/enciv-home/issues/80
/**
 * # animated-heading.js
 * Helps page and component headings fade in and appear from left to right
 * as visitors scroll down.
 * [Redesign retrospective](../../docs/main-pages-redesign.md)
 */
import { useEffect, useRef, useState } from 'react'
import { headingMotion } from '../theme'
export { getAnimatedHeadingStyles, titleRevealKeyframes } from '../theme'

/** ## useRevealOnView(threshold)
 * Tells a component when its attached element enters the screen. Page
 * headings use this to start their animations; the Civil Pursuit page also
 * uses it for the product steps. If the browser cannot observe scrolling,
 * the component is told to show the content without waiting.
 *
 * Used in [Home sections](./home-sections.js), [About](../web-components/about.js),
 * [Civil Pursuit](../web-components/civil-pursuit-page.js), and
 * [MarkdownBlock](./markdown-block.js).
 */
export function useRevealOnView(threshold = 0.25) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (!ref.current) return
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
      { threshold }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isVisible }
}

/** ## getRevealTiming(text)
 * Sets the pace of the heading's left-to-right reveal based on text length.
 * Minimum and maximum durations keep short headings from flashing by and
 * long headings from taking too long to appear.
 *
 * Used by the page headings listed under `useRevealOnView`, as well as
 * [HeroBlock](./hero-block.js) and
 * [CivilPursuitQuestionsBlock](./civil-pursuit-questions-block.js).
 */
export function getRevealTiming(text) {
  const steps = Math.max(Array.from(String(text)).length, 1)
  const duration = Math.min(
    headingMotion.maxTypeDuration,
    Math.max(headingMotion.minTypeDuration, steps * headingMotion.typeDurationPerCharacter)
  )
  return { steps, duration }
}
