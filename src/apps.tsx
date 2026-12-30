import type { ReactNode } from 'react'
import cast from './assets/knocked-out/cast.webp'
import bubble from './assets/apps/korean-coach.svg'
import house from './assets/apps/home-asset-keeper.svg'
import camera from './assets/apps/scene-ruler.svg'

export type App = {
  route: string
  name: string
  tagline: string
  privacy: string
  /** Picks the colours and art layout: .strip--<look> in AppLanding.css */
  look: string
  art: ReactNode
}

/** Newest first. Add an app here and the landing page makes room for it. */
export const APPS: App[] = [
  {
    route: '/scene-ruler',
    name: 'SceneRuler',
    tagline: 'A camera that helps you frame the shot',
    privacy: 'Photos are analysed on your phone only. No ads.',
    look: 'sr',
    art: <img src={camera} alt="" />,
  },
  {
    route: '/knocked-out',
    name: 'Knocked Out of Nowhere',
    tagline: '一言不合就X, a platform fighter for friends on the same Wi-Fi',
    privacy: 'No data collected. No ads.',
    look: 'ko',
    art: <img src={cast} alt="" />,
  },
  {
    route: '/korean-coach',
    name: 'Korean Coach',
    tagline: 'Learn to speak Korean',
    privacy: 'Progress stays on your device. No analytics.',
    look: 'kc',
    art: <img src={bubble} alt="" />,
  },
  {
    route: '/home-asset-keeper',
    name: 'Home Asset Keeper',
    tagline: 'Home inventory and warranty tracker',
    privacy: 'Works offline. No data collected.',
    look: 'hak',
    art: <img src={house} alt="" />,
  },
]
