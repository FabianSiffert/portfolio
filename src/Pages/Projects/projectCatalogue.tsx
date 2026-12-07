import type { ReactNode } from 'react'
import ExternalLink from '../../ui/components/ExternalLink'
import { ColorVariant } from './project/colorVariant'

interface ProjectLink {
  title: string
  url: string
}

export interface Project {
  technologies: string[]
  title: string
  description: ReactNode[]
  links: ProjectLink[]
  color: ColorVariant
}

export const projectCatalogue: Project[] = [
  {
    technologies: ['React', 'TypeScript', 'SCSS', 'Vite', 'Firebase'],
    title: 'inv',
    description: [
      'A Pokémon TCG card browser that started as a portfolio redesign and grew into a tool for selling my childhood collection at fair prices. Pick an era and a set, or browse by Pokémon or by illustrator, and every card shows its current Cardmarket and TCGplayer prices, in English or with German card names.',
      'Prices come from a daily snapshot of the whole TCGdex catalogue, cached in IndexedDB so a revisit is instant. Search finds any card across every set, down to holo patterns like cosmos or cracked ice. Every set and card has its own URL, and the zoomed card tilts toward the mouse with a glare highlight.',
      'Starred cards form a favorites list with priorities and a running total value. It works offline, syncs across devices through Firebase once you sign in with Google, and can be shared as a live read-only link. Shopping lists split one Cardmarket order between friends to save on shipping, tracking who wants which card and how many copies have arrived, and can be shared live the same way.'
    ],
    links: [
      { title: 'Link', url: 'https://inv.siffert.io' },
      { title: 'Github', url: 'https://github.com/FabianSiffert/inv' }
    ],
    color: ColorVariant.elementBlue
  },
  {
    technologies: ['Kotlin', 'Spring Boot', 'PostgreSQL'],
    title: 'nestegg',
    description: [
      'A personal investment tracker for any asset class — securities, collectibles, real estate, cash. Prices are entered by hand and their history is shown as a chart.',
      "This is the project I'm currently working on. The backend is a REST API whose OpenAPI contract the web and mobile clients generate their API code from. Prices are exact decimals, errors follow RFC 9457 ProblemDetail, and integration tests run against a real database via Testcontainers.",
      <>
        It's still early: the asset and price API works, authentication and deployment are not in place yet. Next up are holdings with cost
        basis and a one-click card import from <ExternalLink href='https://inv.siffert.io'>inv</ExternalLink>.
      </>,
      "Coming from Android, it's how I'm broadening my skill set beyond mobile and into backend development."
    ],
    links: [{ title: 'Github', url: 'https://github.com/FabianSiffert/nestegg-backend' }],
    color: ColorVariant.elementGreenVariant
  },
  {
    technologies: ['Python', 'Docker', 'Badger 2040'],
    title: 'docker-hud',
    description: [
      'A hud for the docker containers running on my local server',
      <>
        Built with a{' '}
        <ExternalLink href='https://shop.pimoroni.com/products/badger-2040?srsltid=AfmBOoqCMb0tOkZMvyGG12VLJ3naDkMUR3sO43zKV-8ED-8Im-PhuvR2'>
          Badger 2040
        </ExternalLink>{' '}
        in mind. It displays a randomly selected logo each day when everything is fine and a warning screen when a docker container is down.
        Also contains an overview screen of the health of my server and one for the containers. The Buttons are mapped to refresh, view
        switching and restarting docker containers.
      </>,
      'Vibecoded in Python.'
    ],
    links: [{ title: 'Github', url: 'https://github.com/FabianSiffert/docker-hud' }],
    color: ColorVariant.elementPink
  },
  {
    technologies: ['Kotlin', 'Jetpack Compose', 'Koin', 'Room'],
    title: 'Inventory',
    description: [
      'A simple, Android-only investment tracker.',
      <>
        Abandoned, but a great project for learning how to structure a modular Android app. Built using best practices recommended by
        Google's <ExternalLink href='https://github.com/android/nowinandroid'>NowInAndroid</ExternalLink> and informed by my professional
        experience.
      </>,
      'It runs on a local database and was never deployed.'
    ],
    links: [{ title: 'Github', url: 'https://github.com/FabianSiffert/inventory' }],
    color: ColorVariant.elementRose
  },
  {
    technologies: ['ESPHome', 'YAML', 'ESP32-S3', 'Home Assistant'],
    title: 'DIY Electronics & Home Assistant',
    description: [
      'Learning electronics hands-on — multimeter, soldering iron, cheap ESP32-S3 boards — by building things that plug into my Home Assistant setup. Everything runs on ESPHome, which turns a microcontroller into a native Home Assistant device from a few lines of YAML.',
      <>
        <b>Sunrise Alarm</b> — an alarm clock that wakes me with light instead of noise. Currently pulls time, temperature and the alarm
        state from Home Assistant. Next: driving the lamp and leaving the breadboard behind.
      </>,
      <>
        <b>Grundig Micro-Boy 300</b> — a shortwave pocket radio from the analogue era, brought back to life. The original electronics work
        again, the corroded battery holder is gone, and it now runs off my own power module.
      </>,
      <>
        But no German station broadcasts on shortwave anymore, so the receiver has nothing left to receive. It gets a second job instead: a
        Home Assistant voice satellite for switching the lights, with a NeoPixel behind the dial to signal <i>I'm listening</i>.
      </>
    ],
    links: [
      { title: 'ESPHome', url: 'https://esphome.io' },
      { title: 'Github', url: 'https://github.com/FabianSiffert/esphome-devices' }
    ],
    color: ColorVariant.elementLavender
  },
  {
    technologies: ['Home Assistant', 'YAML', 'Jinja', 'Mushroom'],
    title: 'plant-care-ha',
    description: [
      "I'm busy setting up my Home Assistant nicely right now, and my plants are the first to benefit.",
      "A tiny Home Assistant plant calendar that keeps me from killing (or forgetting) them. One tap logs watering, fertilizing or pest spraying, and a single status icon tells me what's next: green when they're happy, orange when something's due, red when I'm late. Watering and fertilizing intervals are adjustable right from the UI.",
      <>
        Built with YAML and Jinja templates, plus <ExternalLink href='https://github.com/piitaya/lovelace-mushroom'>Mushroom</ExternalLink>{' '}
        cards for the dashboard.
      </>
    ],
    links: [{ title: 'Github', url: 'https://github.com/FabianSiffert/plant-care-ha' }],
    color: ColorVariant.elementGreen
  },
  {
    technologies: ['React', 'TypeScript', 'SCSS', 'Vite'],
    title: 'siffert.io 2.0',
    description: ['This is my current portfolio—more minimalistic in design and built with responsiveness in mind.'],
    links: [
      { title: 'Link', url: 'https://siffert.io' },
      { title: 'Github', url: 'https://github.com/FabianSiffert/portfolio' }
    ],
    color: ColorVariant.elementPeach
  },
  {
    technologies: ['React', 'TypeScript', 'Redux', 'SCSS'],
    title: 'siffert.io 1.0',
    description: [
      'This is the first of two personal portfolios I’ve created.',
      'Built during my apprenticeship, it reflects my early exploration of web development with a focus on simplicity.'
    ],
    links: [
      { title: 'Link', url: 'https://old.siffert.io' },
      { title: 'Github', url: 'https://github.com/FabianSiffert/siffertio' }
    ],
    color: ColorVariant.elementPistachio
  }
]
