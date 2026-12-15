export type Shot = {
  src: string
  alt: string
  /** desktop shots are 16:10 browser captures, mobile shots are 390pt phone captures */
  kind: 'desktop' | 'mobile'
  width: number
  height: number
}

export type Story = {
  title: string
  paragraphs: string[]
  steps?: string[]
  outro?: string
}

export type Project = {
  slug: string
  title: string
  /** who it was for: a team, an employer or a personal project */
  kicker: string
  personal: boolean
  period: string
  tagline: string
  role: string
  team: string
  platforms: string
  stack: string[]
  /** shots shown on the card and at the top of the case study; empty means a coded illustration */
  cover: Shot[]
  /** which coded illustration stands in when there are no shots */
  illustration?: 'chat' | 'gantt'
  gallery: { shot: Shot; caption: string }[]
  built: string[]
  story?: Story
  links: { label: string; href: string }[]
}

export type ExperienceGroup = { title: string; stack: string; bullets: string[] }

export type Experience = {
  role: string
  org: string
  period: string
  summary: string
  bullets: string[]
  groups: ExperienceGroup[]
}
