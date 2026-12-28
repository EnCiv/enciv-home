import React from 'react'
import { expect, userEvent, within } from 'storybook/test'
import { ThemeProvider } from 'react-jss'
import { theme } from 'civil-pursuit'
import HeroBlock from '../app/components/hero-block'

export default {
  component: HeroBlock,
  parameters: {
    layout: 'fullscreen',
  },
}

export const Primary = {
  args: {
    subject: 'Politics is dividing us - EnCiv is uniting us',
    actionText: 'Join the Community',
    imgUrl:
      'https://res.cloudinary.com/hf6mryjpf/image/upload/v1712344746/assets/deliberation-at-the-capital_pxodcm.png',
    alignContent: 'center',
  },
}

export const HighRes = {
  args: {
    subject: 'Politics is dividing us - EnCiv is uniting us',
    actionText: 'Join the Community',
    imgUrlObj: {
      highRes: 'https://res.cloudinary.com/hf6mryjpf/image/upload/v1715626901/assets/header_image_no_text_hw5vnf.png',
      lowRes:
        'https://res.cloudinary.com/hf6mryjpf/image/upload/v1716234364/assets/EnCiv__Landing_Page_Image_Mobile_xrkvci.png',
    },
    alignContent: 'center',
  },
}

export const LowRes = {
  args: {
    subject: 'Politics is dividing us - EnCiv is uniting us',
    actionText: 'Join the Community',
    imgUrlObj: {
      highRes: 'https://res.cloudinary.com/hf6mryjpf/image/upload/v1715626901/assets/header_image_no_text_hw5vnf.png',
      lowRes:
        'https://res.cloudinary.com/hf6mryjpf/image/upload/v1716234364/assets/EnCiv__Landing_Page_Image_Mobile_xrkvci.png',
    },
    alignContent: 'center',
  },
  globals: {
    viewport: 'iphonex',
  },
}
export const LeftAlign = {
  args: {
    subject: 'Politics is dividing us - EnCiv is uniting us',
    actionText: 'Join the Community',
    imgUrl:
      'https://res.cloudinary.com/hf6mryjpf/image/upload/v1712344746/assets/deliberation-at-the-capital_pxodcm.png',
    alignContent: 'left',
  },
}

export const ThemeAndStyleOverrides = {
  decorators: [
    Story => (
      <ThemeProvider theme={{ ...theme, colors: { ...theme.colors, encivYellow: '#125683' } }}>
        <Story />
      </ThemeProvider>
    ),
  ],
  args: {
    subject: 'Custom hero heading',
    subjectStyle: { backgroundColor: 'rgb(12, 34, 56)', fontSize: '100rem' },
    actionText: 'Custom action',
    action: '/about',
    actionStyle: { borderRadius: '13px' },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const headingStyle = canvas.getByRole('heading', { name: 'Custom hero heading' }).parentElement.style
    const action = canvas.getByRole('link', { name: 'Custom action' })
    expect(headingStyle.backgroundColor).toBe('rgb(12, 34, 56)')
    expect(headingStyle.fontSize).not.toBe('100rem')
    expect(action.style.borderRadius).toBe('13px')
    expect(getComputedStyle(action).backgroundColor).toBe('rgb(18, 86, 131)')
  },
}
