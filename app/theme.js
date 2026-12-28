// https://github.com/EnCiv/enciv-home/issues/5
// https://github.com/EnCiv/enciv-home/issues/41
// https://github.com/EnCiv/enciv-home/issues/80
/**
 * # theme.js
 * Holds reusable visual values and shared styles. Component-specific rules
 * stay with their components. The site also uses the civil-pursuit theme.
 * [Redesign retrospective](../docs/main-pages-redesign.md)
 */
// The tablet width changes layouts on Home, About, Civil Pursuit, and content blocks.
// Some components also use it as a maximum content width.
export const breakpoints = {
  tablet: '48rem',
}

// Shared weights keep text emphasis consistent across headings, forms, and copy.
export const fontWeights = {
  regular: 400, // Normal-weight copy and some large headings.
  medium: 500, // Moderate emphasis, such as FAQ questions.
  semibold: 600, // Stronger emphasis, such as signup form labels.
  bold: 700, // Strong emphasis, such as action button labels.
}

// Shared font settings used by App, page headings, forms, and content blocks.
const siteFontFamily = 'Inter, sans-serif'
export const typography = {
  fontFamily: siteFontFamily,
  // Preserve the original theme API for existing consumers.
  bodyFont: siteFontFamily,
  headingFont: siteFontFamily,
  headingWeight: fontWeights.bold,
}

// Shared sizes have example uses, not exclusive assignments to those components.
export const fontSizes = {
  caption: '0.875rem', // Small supporting text, such as article dates.
  smallText: '0.9375rem', // Form labels, email fields, and question-form responses.
  body: '1rem', // Standard article text and signup form text.
  bodyLarge: '1.125rem', // Larger body text, such as article author names.
  bodyExtraLarge: '1.25rem', // Larger copy and action button labels.
  lead: '1.375rem', // Introductory copy, including deliberation descriptions.
  emphasis: '1.5rem', // Prominent copy, FAQ questions, and larger button labels.
  emphasisLarge: '1.75rem', // Prominent text in articles and markdown content.
  headingSmall: '2rem', // Smaller headings, including signup and question forms.
  headingCompact: '2.125rem', // Compact headings, including Home feature titles.
  headingMedium: '2.5rem', // Mid-sized headings, including FAQ and deliberation headings.
  heading: '2.625rem', // Section headings, including Home feature titles.
  headingLarge: '3rem', // Large headings in text, video, and deliberation blocks.
  display: '3.4375rem', // Large display headings, including the FAQ title.
}

// Unitless values scale with font size; rem values keep a fixed line height.
export const lineHeights = {
  tight: 1.1, // Keeps large headings, such as the FAQ title, close together.
  heading: 1.15, // Gives Home feature and signup headings a little more room.
  compact: 1.2, // Keeps question-form headings and badges compact.
  snug: 1.3, // Separates wrapped FAQ questions without making rows too tall.
  standard: 1.4, // Spaces signup labels and article dates.
  body: 1.5, // Keeps form fields, messages, and article copy readable.
  relaxed: 1.6, // Adds breathing room to longer descriptions and signup copy.
  textSmall: '1.5rem', // Fixed line height for smaller button and deliberation text.
  textMedium: '1.8rem', // Fixed line height for larger button and article text.
  textLarge: '2.25rem', // Fixed line height for shared content and markdown copy.
  title: '3.6875rem', // Spaces lines in deliberation, text, and video block titles.
}

// Colors shared by Home, About, articles, FAQ, and the not-found page.
export const colors = {
  bodyText: '#343433', // Main dark text on light backgrounds, including signup forms.
  warmText: '#80664a', // Warm brown copy and labels in sections and articles.
  mutedText: '#5d5d5c', // Quieter supporting text, including signup and not-found copy.
  link: '#9b5b13', // Links in articles, markdown, and About content.
  linkHover: '#9a6412', // Hovered links and FAQ questions.
  linkVisited: '#413207', // Previously visited article and markdown links.
  white: '#fff', // Light text or surfaces, chosen by the component for contrast.
  actionYellow: '#ffc315', // Yellow actions in the signup and not-found pages.
  sectionBackground: '#fafaf9', // Off-white section backgrounds on Home and About.
  lightGraySurface: '#F2F2F2', // Light surfaces in blocks and markdown content.
  mutedSurface: '#f2f0ed', // Warm neutral surfaces, including FAQ and article cards.
  subtleBorder: '#e6e1d9', // Low-contrast borders between sections and around cards.
  warmBorder: '#c9b99f', // Warmer borders, including signup inputs and article cards.
  accent: '#FF9114', // Orange section dividers and Home accents.
  errorText: '#661d1d', // Text in Brevo signup errors and field validation messages.
  errorBackground: '#ffeded', // Background behind Brevo signup and validation errors.
  errorBorder: '#ff4949', // Border around Brevo signup and validation errors.
  errorTextOnLight: '#9b3328', // Question form errors on its light background.
  errorTextOnDark: '#ffb4a9', // Question form errors on its dark background.
  successText: '#085229', // Text in the Brevo signup success message.
  successBackground: '#e7faf0', // Background behind the Brevo signup success message.
  successBorder: '#13ce66', // Border around the Brevo signup success message.
}

// Each distance can be a margin, inset, or gap; examples identify current uses.
export const spacing = {
  extraSmall: '0.5rem', // Space above signup field errors and below article dates.
  compact: '0.75rem', // Space between elements in the not-found page's eyebrow label.
  small: '1rem', // Gap between FAQ question text and its control.
  standard: '1.25rem', // Space above Home concern content and inside article previews.
  medium: '1.5rem', // Gap between Civil Pursuit question card contents.
  large: '2rem', // Gap between article thumbnail cards and around section content.
  extraLarge: '2.5rem', // Gap between Home mission elements and below the FAQ heading.
  wide: '3rem', // Space below the Home concerns title on mobile and between mission elements.
  extraWide: '4rem', // Space above and below article thumbnails and below the hero.
}

// Corner radii shared by controls, cards, and image surfaces.
export const borderRadii = {
  small: '0.25rem', // Subtle rounding on the skip link and article surfaces.
  medium: '0.5rem', // Rounds buttons, signup inputs, FAQ rows, and thumbnails.
  large: '1rem', // Rounds Civil Pursuit question cards and markdown image frames.
  extraLarge: '1.5rem', // Rounds larger surfaces, including Home concern images.
}

// Content widths keep page sections and signup surfaces aligned.
export const contentWidths = {
  standard: '72.8rem', // Limits the width of FAQ, Home, and deliberation content.
  wide: '80rem', // Allows wider article, About, and not-found content areas.
  form: '33.75rem', // Limits the width of signup messages and subscription notices.
}

// Insets add space inside sections and controls; mobile variants use less room.
export const padding = {
  pageSection: '5.25rem 2rem 8rem', // Top, sides, and bottom of Home, About, and article sections.
  pageSectionMobile: '4rem 1.5rem 5rem', // Smaller-screen inset for those sections and the FAQ.
  sectionNarrow: '4rem 1.5rem', // Vertical and side space inside About and Civil Pursuit sections.
  sectionCompact: '3rem 0 4rem', // Top and bottom space in article calls to action and not-found pages.
  sectionMobileCompact: '2rem 1rem', // Compact mobile inset for blocks and article calls to action.
  row: '1.375rem 1.5rem', // Vertical and side space inside FAQ and markdown rows.
  rowMobile: '1.125rem 1rem', // Smaller inset for those rows on narrow screens.
  card: spacing.medium, // Space inside signup notices and Civil Pursuit process cards.
  cardCompact: '1.25rem 1.5rem', // Vertical and side inset for article and question cards.
  cardRoomy: spacing.large, // Extra space inside signup notices and deliberation cards.
  control: '0.75rem 1rem', // Vertical and side space inside the skip link and signup inputs.
  controlWide: '0.75rem 1.25rem', // Wider horizontal space inside question and not-found actions.
}

// Heading reveal settings used by animated-heading, HeroBlock, and page headings.
export const headingMotion = {
  fadeDuration: '600ms', // How long the heading takes to fade in.
  fadeEasing: 'ease-out', // Slows the fade as the heading becomes fully visible.
  typeDurationPerCharacter: 0.03, // Seconds of left-to-right reveal per character.
  minTypeDuration: 0.9, // Keeps short headings from revealing too quickly, in seconds.
  maxTypeDuration: 2.4, // Keeps long headings from taking too long to reveal, in seconds.
}

/**
 * Reveals HeroBlock, Home, About, Civil Pursuit, and markdown headings.
 * Reduced motion shows the full heading immediately instead of animating it.
 */
export function getAnimatedHeadingStyles({ isVisible, duration, steps, enabled = true }) {
  const shouldAnimate = enabled && isVisible
  return {
    opacity: enabled && !isVisible ? 0 : 1,
    clipPath: shouldAnimate ? 'inset(0)' : 'none',
    animation: shouldAnimate
      ? `$titleFade ${headingMotion.fadeDuration} ${headingMotion.fadeEasing} both, $titleType ${duration}s steps(${steps}, end) both`
      : 'none',
    '@media (prefers-reduced-motion: reduce)': {
      opacity: 1,
      clipPath: 'none',
      animation: 'none',
    },
  }
}

/**
 * Supplies the fade and left-to-right reveal used by animated page headings.
 * HeroBlock and deliberation styles include these keyframes in their JSS sheets.
 */
export const titleRevealKeyframes = {
  '@keyframes titleFade': {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  '@keyframes titleType': {
    from: { clipPath: 'inset(0 100% 0 0)' },
    to: { clipPath: 'inset(0)' },
  },
}

/**
 * Gives Brevo's signup form and subscription notices their shared glass surface.
 * Both BrevoJoin and BrevoCommunity use it to keep those surfaces consistent.
 */
export const brevoGlassSurfaceStyles = {
  backgroundColor: 'rgba(255, 255, 255, 0.78)',
  backgroundImage:
    'linear-gradient(135deg, rgba(255,195,21,.18) 0%, transparent 34%), linear-gradient(45deg, transparent 50%, rgba(79,151,145,.12) 50.5%, transparent 78%), linear-gradient(115deg, transparent 61%, rgba(223,111,85,.10) 61.5%, transparent 88%)',
  backgroundClip: 'padding-box',
  backdropFilter: 'blur(14px) saturate(135%)',
  border: '1px solid rgba(255,255,255,.72)',
  borderRadius: '0.75rem',
  boxShadow: '0 0.75rem 2rem rgba(38,42,45,.16), inset 0 0.0625rem 0 rgba(255,255,255,.8)',
  overflow: 'hidden',
}

/**
 * Draws the small orange divider used by Home, About, article, and markdown sections.
 * The surrounding sections supply their own positioning and spacing.
 */
export const accentDividerStyles = {
  width: '1.25rem',
  height: '0.125rem',
  backgroundColor: colors.accent,
}

/**
 * Keeps TextBlock copy and deliberation descriptions readable at the same size.
 * The font intentionally preserves their existing Inter-only fallback behavior.
 */
export const contentCopyStyles = {
  fontFamily: 'Inter',
  fontStyle: 'normal',
  fontWeight: fontWeights.regular,
  fontSize: fontSizes.emphasis,
  lineHeight: lineHeights.textLarge,
  leadingTrim: 'both',
  textEdge: 'cap',
}

/**
 * Reveals headings on Home, About, Civil Pursuit, and markdown sections.
 * The helper respects visitors who prefer reduced motion.
 */
export const headingRevealStyles = {
  heading: props => getAnimatedHeadingStyles(props),
  ...titleRevealKeyframes,
}

/**
 * Reveals Home concern and deliberation images and Civil Pursuit page images.
 * Shared hover and reduced-motion rules keep their behavior consistent.
 */
export const sharedRevealImageStyles = {
  // The frame starts below its resting place and clips the image as it zooms.
  imageFrame: {
    position: 'relative',
    overflow: 'hidden',
    opacity: 0,
    transform: 'translateY(1.5rem)',
    transition: 'opacity 650ms ease, transform 650ms cubic-bezier(0.2, 0.7, 0.2, 1)',
    // The inset shadow makes the image edge more visible, especially on hover.
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      boxShadow: 'inset 0 0 0.75rem rgba(0, 0, 0, 0.12)',
      transition: 'box-shadow 350ms ease',
    },
    '&:hover img, &:focus-within img': {
      transform: 'scale(1.06)',
    },
    '&:hover::after, &:focus-within::after': {
      boxShadow: 'inset 0 0 1.5rem rgba(0, 0, 0, 0.24)',
    },
    // Show the image immediately without movement for reduced-motion preferences.
    '@media (prefers-reduced-motion: reduce)': {
      opacity: 1,
      transform: 'none',
      transition: 'none',
      '& img, &:hover img, &:focus-within img': {
        transform: 'none',
        transition: 'none',
      },
      '&::after': {
        transition: 'none',
      },
    },
  },
  // Applied when the image enters view, moving the frame into its resting place.
  visible: {
    opacity: 1,
    transform: 'translateY(0)',
  },
  // Fill the frame without distorting the source image; hover scales it smoothly.
  image: {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 600ms cubic-bezier(0.2, 0.7, 0.2, 1)',
  },
}
