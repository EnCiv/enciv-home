import React from 'react'
import HeroBlock from '../components/hero-block'
import TextBlock from '../components/text-block'
import Faq from '../components/frequently-asked-questions'
import BrevoCommunity from '../components/brevo-community'
import { BrevoHelmet } from '../components/brevo-join'
import MarkdownBlock from '../components/markdown-block'
import VideoBlock from '../components/video-block'
import CivilPursuitQuestionsBlock from '../components/civil-pursuit-questions-block'

const Blocks = {
  HeroBlock: HeroBlock,
  TextBlock: TextBlock,
  VideoBlock: VideoBlock,
  MarkdownBlock: MarkdownBlock,
  Faq: Faq,
  CivilPursuitQuestionsBlock: CivilPursuitQuestionsBlock,
}
/**
 * ## Home(props) ⇒ {React.ReactElement}
 * Renders the home page from the block configuration in an iota.
 *
 * **Kind:** function  
 * **Access:** public
 *
 * ## Parameters
 * - `props` **{Object}** - Properties from the matched iota's `webComponent` object, excluding its `webComponent` selector.
 *   - `location` **{string}** - Passed to `BrevoCommunity`.
 *   - `blocks` **{Array<Object>}** - Ordered block configurations. Each block's `key` selects a component from `Blocks`; its remaining properties are passed to that component.
 *
 * ## Returns
 * **{React.ReactElement}** - The page's helmet, community component, and configured blocks.
 *
 * ## Implementation Details
 * The web-component router renders `Home` when the requested path matches an iota whose `webComponent.webComponent` is `"Home"`. `Home` renders blocks in array order and skips entries whose `key` is not in `Blocks`.
 *
 * `iotas.json` provides example iota data for initializing the model. Change home-page content and composition through the iota's props; make behavior or presentation changes in the corresponding block component, adding a block component when needed.
 *
 * **Technical Notes:**
 * - `Home` currently uses `location` and `blocks`; other iota properties are passed in but are not used by this wrapper.
 *
 * ## See Also
 * - [iotas.json](../../iotas.json) - Example iota initialization data.
 */
export default function Home(props) {
  const { subject, description, location, blocks } = props
  return (
    <div>
      <BrevoHelmet />
      <BrevoCommunity location={location} />
      {blocks.map((block, i) => {
        const { key, ...otherProps } = block
        if (!Blocks[key]) return null
        const Component = Blocks[key]
        return <Component key={block + '-' + i} {...otherProps} />
      })}
    </div>
  )
}
