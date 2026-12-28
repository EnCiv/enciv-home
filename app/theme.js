// https://github.com/EnCiv/enciv-home/issues/5
// https://github.com/EnCiv/enciv-home/issues/41
// https://github.com/EnCiv/enciv-home/issues/80
/**
 * # theme.js
 * Keeps shared font, screen-width, and title-animation settings for the
 * redesigned pages together. The site also uses the civil-pursuit theme.
 * For example, [App](./components/app.js) uses the fonts and
 * [animated-heading](./components/animated-heading.js) uses the motion settings.
 * [Redesign retrospective](../docs/main-pages-redesign.md)
 */
export const breakpoints = {
  tablet: '48rem',
}

export const typography = {
  bodyFont: 'Inter, sans-serif',
  headingFont: 'Inter, sans-serif',
  headingWeight: 700,
}

export const headingMotion = {
  fadeDuration: '600ms',
  fadeEasing: 'ease-out',
  typeDurationPerCharacter: 0.03,
  minTypeDuration: 0.9,
  maxTypeDuration: 2.4,
}