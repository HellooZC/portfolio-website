import type { Project, Shot } from './types'

const asset = (file: string) => `${import.meta.env.BASE_URL}work/${file}`

const desktop = (file: string, alt: string): Shot => ({
  src: asset(file),
  alt,
  kind: 'desktop',
  width: 1600,
  height: 1000,
})

const mobile = (file: string, alt: string): Shot => ({
  src: asset(file),
  alt,
  kind: 'mobile',
  width: 780,
  height: 1688,
})

const shots = {
  tradingDesktop: desktop('trading-desktop.webp', 'Trading platform home page on desktop: a star map of 23 instruments beside the order panel'),
  tradingMarket: desktop('trading-market.webp', 'Trading platform markets page on desktop: sector cards and the instrument catalogue'),
  tradingMobile: mobile('trading-mobile.webp', 'Trading platform home page on a phone'),
  marketMobile: mobile('marketplace-mobile.webp', 'Web3 marketplace home page on a phone, logged out'),
  marketDesktop: desktop('marketplace-desktop.webp', 'Web3 marketplace home page on desktop, logged out'),
  aviation: desktop('aviation-batch.webp', 'Training course enrollment page from the LMS redesign prototype, with a lifecycle stepper'),
  tacticsDesktop: desktop('tactics-desktop.webp', 'Volleyball tactics board on desktop: rotation picker, court with player positions and line-up'),
  tacticsMobile: mobile('tactics-mobile.webp', 'Volleyball tactics board on a phone: score buttons, court and rotation picker'),
}

export const projects: Project[] = [
  {
    slug: 'messaging-app',
    title: 'Real-time messaging app',
    kicker: 'Product team',
    personal: false,
    period: 'Sep 2026 – Present',
    tagline: 'Chat, groups and calls for iOS, Android and the web, from one React codebase.',
    role: 'Frontend developer',
    team: 'Team of 3',
    platforms: 'iOS · Android · Web',
    stack: ['React 19', 'TypeScript', 'Capacitor', 'LiveKit', 'Swift', 'Kotlin'],
    cover: [],
    gallery: [],
    built: [
      'Chat screens from the designer’s Figma: polls, pinned messages, forwarding or deleting several messages at once, archived chats and chat folders with tag colours.',
      '1:1 and group voice and video calls: the incoming-call card, call history, and a floating call window when someone leaves the app, on Android as well as iPhone.',
      'Screen sharing in calls: a small window first, a full view on demand, and pinch-to-zoom.',
      'A desktop web layout with its own dialogs for new calls, joining meetings and adding friends.',
      'Native pieces in Swift and Kotlin where the web layer couldn’t reach, such as the authenticator-code sign-in and clearing the app cache.',
      '100+ test files for UI logic, and fixes from daily QA rounds.',
    ],
    story: {
      title: 'Making a shared screen readable on a phone',
      paragraphs: [
        'When someone shares a computer screen in a call, the people watching on phones get a picture several times smaller than the original. First the picture had to arrive in good shape. On a throttled 1 Mbps uplink, viewers saw 1 to 6 frames a second.',
        'I measured it on a local stack with a shaped network link, then tuned what the sender captures and sends. Viewers got 13 to 15 frames a second on the same link. Later rounds traded smoothness for sharper text, because a shared screen is mostly text.',
        'Even a sharp picture is too small to read on a phone, so I added zoom to the full view:',
      ],
      steps: [
        'Two fingers pinch between 1× and 4× around the point between them, and the picture gives a little past either end.',
        'One finger drags a zoomed picture, no further than its edges, and a double tap zooms in around the point tapped.',
        'On phones, the video is a native view under the web page. The page’s gestures drive a new Swift and Kotlin plugin method that moves that view.',
        'When the zoom comes to rest, the native view is laid out again at the zoomed size, so small text is drawn sharp instead of stretched.',
      ],
      outro: 'The gesture rules live in small tested modules that the photo-crop screen shares.',
    },
    links: [],
  },
  {
    slug: 'web3-marketplace',
    title: 'Web3 marketplace',
    kicker: 'Product team',
    personal: false,
    period: 'Nov – Dec 2026',
    tagline: 'A mobile-first marketplace that has to work inside every wallet app’s built-in browser.',
    role: 'Frontend developer',
    team: 'Team of 2',
    platforms: 'Mobile web · Desktop · Wallet in-app browsers',
    stack: ['React 19', 'TypeScript', 'TanStack Start', 'Tailwind CSS v4', 'i18next'],
    cover: [shots.marketMobile],
    gallery: [{ shot: shots.marketDesktop, caption: 'The same home page on desktop, with the redesigned hero.' }],
    built: [
      'The redesigned home and onboarding screens from Figma, with looping video clips in the sign-in steps.',
      'One UID badge that stays on screen across every tab, and drawers that open without flashing white.',
      'Shop banners that follow the selected country and survive a reload.',
      'Less loading work: only the active language pack loads, off-screen videos wait and pause, and the next tabs are preloaded.',
      'Seven languages: English, Chinese, Japanese, Korean, Thai, Vietnamese and Indonesian.',
    ],
    story: {
      title: 'A white screen on older phones',
      paragraphs: [
        'The site worked on every phone we tested. Some users only saw a white screen. They were opening it inside wallet apps on older Android phones and on iPhones before iOS 15.4, where the built-in browser can be years out of date.',
        'There were two causes. The build shipped JavaScript syntax those engines couldn’t parse, so the app never started. And Tailwind CSS v4 relies on CSS features those browsers ignore, so even working pages lost their layout.',
      ],
      steps: [
        'Lowered the build target to ES2019, Chrome 70 and Safari 13, and polyfilled the missing replaceChildren DOM method.',
        'Wrote a Vite plugin that emits a legacy copy of every stylesheet; older browsers load it instead.',
        'Tested in real Chromium 83 and 105, which exposed more bugs: flex gap and focus rings in Chrome before 84 and 86.',
        'Added a readable error page with diagnostics, shown only when the site’s own code fails to load.',
      ],
      outro: 'Now I ask which browsers users really have before choosing the tools.',
    },
    links: [],
  },
  {
    slug: 'trading-platform',
    title: 'Trading platform interface',
    kicker: 'Product team',
    personal: false,
    period: 'Oct – Nov 2026',
    tagline: 'Nine features on desktop and phone, in eleven languages, on live market data.',
    role: 'Frontend developer',
    team: 'Team of 2',
    platforms: 'Desktop · Mobile web · Wallet in-app browsers',
    stack: ['JavaScript', 'HTML', 'CSS', 'WalletConnect', 'Python build scripts'],
    cover: [shots.tradingDesktop, shots.tradingMobile],
    gallery: [{ shot: shots.tradingMarket, caption: 'Markets: sector cards and the instrument catalogue on live quotes.' }],
    built: [
      'The desktop and phone screens for nine features from Figma, matched to the pixel: fonts, digits and line heights.',
      'One URL per feature. The page picks the desktop or phone layout by width and switches live when the window crosses 768px.',
      'Market, trade and position pages on live quotes and real positions from the API.',
      'Wallet sign-in through TokenPocket, and WalletConnect with a QR code on desktop.',
      'The interface in 11 languages.',
    ],
    story: {
      title: 'Eleven languages in boxes drawn for two',
      paragraphs: [
        'The designs were drawn with Chinese and English labels. Translated labels in languages like Russian and Portuguese run much longer, and they spilled out of their boxes.',
      ],
      steps: [
        'Generated the 11 language dictionaries from the string files in the design source.',
        'Made translated text fit inside its boxes in every language.',
        'Kept the desktop header and the market rows aligned whatever the language.',
        'Showed the current language beside the globe icon on the language button.',
      ],
    },
    links: [],
  },
  {
    slug: 'aviation-compliance',
    title: 'Aviation training & compliance platform',
    kicker: 'Core System Technologies',
    personal: false,
    period: 'Aug 2025 – Present',
    tagline: 'The Safety and Audit modules of an enterprise platform used by several aviation companies.',
    role: 'Junior Frontend Developer',
    team: 'Engineering team at Core System Technologies',
    platforms: 'Desktop web',
    stack: ['Laravel Blade', 'Tailwind CSS', 'Bootstrap', 'Alpine.js', 'jQuery', 'React', 'TypeScript'],
    cover: [shots.aviation],
    gallery: [],
    built: [
      'Audit, which I built most of: audit planning with a Gantt view from the schedule API, checklist templates, findings, comments with notifications, a dashboard and printable reports.',
      'Safety, where I’m the main contributor: incident reports, the hazard register, risk assessments, corrective and preventive actions, invitations to comment and closure reports.',
      'List pages with filters, sorting and searchable dropdowns.',
      'An internal admin platform: role management, activity log and dashboard pages in React 18, TypeScript, Inertia.js and shadcn/ui, with a 3-person team.',
      'A style guide and clickable prototype for the learning management system redesign (pictured).',
    ],
    story: {
      title: 'Designing the next version in the browser',
      paragraphs: [
        'The learning management system was getting a redesign in the Safety module’s newer look. Instead of static mock-ups, I built the redesign as a clickable HTML and Tailwind prototype that the team could review page by page.',
      ],
      steps: [
        'A screen map of all 100 pages, each linked to the old route it replaces and to the states to review: validation errors, lockouts, empty lists.',
        'A prototype panel on every page to switch its state, mode and the role it is viewed as.',
        'Four design options for the enrollment workflow, built side by side so the team chose by clicking, not by imagining.',
        'A style guide and shared pieces, so pages built later look the same.',
      ],
    },
    links: [],
  },
  {
    slug: 'volleyball-tactics-board',
    title: 'Volleyball tactics board',
    kicker: 'Personal',
    personal: true,
    period: 'Nov 2026',
    tagline: 'A courtside tool for coaches: keep score, rotate and set formations on a phone.',
    role: 'Design and code',
    team: 'Solo',
    platforms: 'Phone · Tablet · Desktop',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Firebase'],
    cover: [shots.tacticsDesktop, shots.tacticsMobile],
    gallery: [],
    built: [
      'Scoring with automatic rotation for both teams.',
      'Six receive formations per team, plus serving and defence formations, placed on the court when the opponent serves.',
      'Movement lines drawn on the court, substitutions and a record of every rally.',
      'Syncs across devices through Firestore without signing in, and keeps working offline.',
      'Built and deployed to GitHub Pages by GitHub Actions on every push.',
    ],
    links: [
      { label: 'Live site', href: 'https://helloozc.github.io/volleyball-board/' },
      { label: 'Code', href: 'https://github.com/HellooZC/volleyball-board' },
    ],
  },
]

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug)
