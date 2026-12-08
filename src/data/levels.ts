export type Level = {
  id: number
  slug: string
  title: string
  quest: string
  plan: string[]
  status: 'ready' | 'planned'
}

export const levels: Level[] = [
  {
    id: 1,
    slug: 'level-1',
    title: 'First Motion',
    quest: 'Hero that animates on load — letter reveal refined into a rolling-number metric.',
    plan: [
      'Build a full-bleed hero with brand-first hierarchy.',
      'Ship a letter-by-letter headline reveal on load.',
      'Refine in-chat: swap the reveal for a rolling-number fake metric.',
      'Deploy the level output and link it from this route.',
    ],
    status: 'planned',
  },
  {
    id: 2,
    slug: 'level-2',
    title: 'Hover Mechanics',
    quest: 'Micro-interactions that respond to pointer without feeling gimmicky.',
    plan: [
      'Define one primary interactive surface (button, card, or media).',
      'Animate hover/focus with transform + opacity only.',
      'Add a press state and keyboard-visible focus ring.',
      'Document timing tokens used so later levels can reuse them.',
    ],
    status: 'planned',
  },
  {
    id: 3,
    slug: 'level-3',
    title: 'Entrance Reveals',
    quest: 'Elements that arrive as the page mounts or as sections enter view.',
    plan: [
      'Stagger a short list of content blocks on first paint.',
      'Add a scroll-into-view reveal for below-the-fold content.',
      'Respect prefers-reduced-motion with an instant final state.',
      'Keep the JS bundle lean — prefer CSS where interruption is not needed.',
    ],
    status: 'planned',
  },
  {
    id: 4,
    slug: 'level-4',
    title: 'Timeline Choreography',
    quest: 'A sequenced scene where multiple motions share one timeline.',
    plan: [
      'Storyboard a 3–5 beat entrance (logo, headline, proof, CTA).',
      'Drive the sequence from one timeline or coordinated delays.',
      'Ensure the story still reads if motion is reduced.',
      'Export reusable timing so Level 5+ can extend the scene.',
    ],
    status: 'planned',
  },
  {
    id: 5,
    slug: 'level-5',
    title: 'Parallax Depth',
    quest: 'Layered depth from flat assets — near layers move more than far ones.',
    plan: [
      'Assemble 3+ layered cutouts or planes around a focal subject.',
      'Map pointer or scroll to unequal layer offsets for fake depth.',
      'Smooth the follow so motion glides instead of snapping.',
      'Watch CLS: reserve space and avoid layout thrash.',
    ],
    status: 'planned',
  },
  {
    id: 6,
    slug: 'level-6',
    title: 'Scroll Cinema',
    quest: 'Scroll-linked camera moves, zooms, and scene transitions.',
    plan: [
      'Write a scroll-based cinematic plan before coding.',
      'Pin a scene and scrub zoom/scale/opacity from scroll progress.',
      'Add one clear scene transition with easing that feels continuous.',
      'Test on mobile scroll and reduced-motion fallbacks.',
    ],
    status: 'planned',
  },
  {
    id: 7,
    slug: 'level-7',
    title: '3D Scene',
    quest: 'A finished WebGL or deep-illusion scene that feels like one continuous shot.',
    plan: [
      'Choose either Three.js geometry or layered 3D illusion.',
      'Add lighting, shadow, and one signature material/shader moment.',
      'Wire scroll or pointer as the camera director.',
      'Polish performance: texture sizes, draw calls, and graceful fallback.',
    ],
    status: 'planned',
  },
]

export function getLevel(slug: string) {
  return levels.find((level) => level.slug === slug)
}
