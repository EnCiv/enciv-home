/**
 * # home.js
 * Renders the blocks supplied by a page's iota in their configured order.
 * [App](../components/app.js) passes the iota through the web-component
 * registry for /, /home, and /national-deliberations.
 * [Home wrapper plan](../../docs/home-iota-wrapper.md)
 */
import React from 'react'
import HeroBlock from '../components/hero-block'
import TextBlock from '../components/text-block'
import Faq from '../components/frequently-asked-questions'
import BrevoCommunity from '../components/brevo-community'
import { BrevoHelmet } from '../components/brevo-join'
import MarkdownBlock from '../components/markdown-block'
import VideoBlock from '../components/video-block'
import CivilPursuitQuestionsBlock from '../components/civil-pursuit-questions-block'
import { HomeMissionBlock, HomeConcernsBlock } from '../components/home-sections'

const Blocks = {
  HeroBlock,
  TextBlock,
  VideoBlock,
  MarkdownBlock,
  Faq,
  CivilPursuitQuestionsBlock,
  HomeMissionBlock,
  HomeConcernsBlock,
}

/** ## Home(props)
 * Renders the page's configured blocks and signup integration. Keeping page
 * content in blocks allows other iotas to choose their own sections and order.
 */
export default function Home({ location, blocks }) {
  return (
    <div>
      <BrevoHelmet />
      <BrevoCommunity location={location} />
      {blocks.map((block, index) => {
        const { key, ...otherProps } = block
        const Component = Blocks[key]
        if (!Component) return null
        return <Component key={`${key}-${index}`} {...otherProps} />
      })}
    </div>
  )
}
