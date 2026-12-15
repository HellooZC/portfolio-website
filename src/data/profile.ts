import type { Experience } from './types'

export const profile = {
  name: 'Ho Zong Chun',
  title: 'Frontend Developer',
  location: 'Kuching, Sarawak, Malaysia',
  phone: '+60 16 525 0797',
  phoneHref: 'tel:+60165250797',
  linkedin: 'https://www.linkedin.com/in/zongchun-ho-797648284',
  github: 'https://github.com/HellooZC',
  site: 'https://helloozc.github.io/portfolio-website/',
  resumePdf: `${import.meta.env.BASE_URL}ho-zong-chun-resume.pdf`,

  lede: 'Frontend developer working mostly in React and TypeScript. I turn Figma designs into interfaces that hold up on real devices: older phones, weak connections and many languages.',

  summary:
    'Frontend developer with 2+ years of experience building web and mobile interfaces, mostly in React and TypeScript. At Core System Technologies, I own the Safety and Audit modules of a multi-module aviation training & compliance platform. Alongside that, I build the frontend of a real-time messaging app, a trading platform and a Web3 marketplace with a small product team, turning Figma designs into interfaces that hold up on older phones, weak connections and in many languages.',

  about: [
    'At Core System Technologies, I work on an aviation training & compliance platform. I own the Safety and Audit modules, from the checklists people fill in to dashboards and audit schedules.',
    'Alongside that, I work with a small product team on a real-time messaging app, a trading platform and a Web3 marketplace, mostly with React and TypeScript.',
    'I hold a Bachelor of Computer Science (Software Engineering) from Swinburne University of Technology, where I also captained the volleyball team for three years.',
  ],

  stats: [
    { value: '2+ yrs', label: 'Professional experience' },
    { value: '2', label: 'Modules owned (Safety, Audit)' },
    { value: '11', label: 'Languages in one trading UI' },
    { value: '3', label: 'Platforms from one codebase (iOS, Android, web)' },
  ],

  typed: ['messaging apps.', 'trading UIs.', 'audit dashboards.', 'React interfaces.'],

  expertise: [
    'Building UI from Figma designs, to the pixel',
    'Responsive layouts for desktop, tablet and mobile',
    'Older browsers and in-app WebViews',
    'Real-time UI: calls, screen sharing, live data',
    'Localisation (i18n), up to 11 languages',
    'Frontend loading performance',
    'Hybrid mobile apps with Capacitor',
    'AI-assisted development (Claude Code, MCP)',
  ],

  skills: [
    {
      group: 'Frontend',
      items: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'TanStack', 'Inertia.js', 'shadcn/ui', 'Alpine.js', 'Blade'],
    },
    {
      group: 'Mobile & real-time',
      items: ['Capacitor', 'LiveKit', 'WalletConnect', 'i18n', 'Swift / Kotlin (app shells)', 'Flutter'],
    },
    {
      group: 'Backend & tools',
      items: ['PHP / Laravel', 'Firebase', 'MySQL', 'C# / ASP.NET', 'Vite', 'ESLint', 'Git', 'Docker', 'Figma'],
    },
  ],

  experience: [
    {
      role: 'Frontend Developer',
      org: 'Software company (name withheld)',
      period: 'Sep 2026 – Present',
      summary:
        'Frontend for three products: a real-time messaging app for iOS, Android and web, a trading platform and a Web3 marketplace.',
      bullets: [],
      groups: [
        {
          title: 'Real-time messaging app',
          stack: 'React 19, TypeScript, Capacitor, LiveKit',
          bullets: [
            'Built chat, group and call screens from Figma for iOS, Android and web from one codebase, in a team of three.',
            'Built 1:1 and group call UI, including screen sharing with pinch-to-zoom and floating call windows, with native work in Swift and Kotlin.',
            'Measured screen sharing on throttled connections and tuned it from 1–6 to 13–15 frames a second on a 1 Mbps uplink. Added 100+ test files.',
          ],
        },
        {
          title: 'Trading platform',
          stack: 'JavaScript, HTML, CSS',
          bullets: [
            'Built responsive desktop and mobile interfaces from Figma, switching layout by screen width on the same URL.',
            'Connected market, trading and position pages to live data, and added WalletConnect sign-in.',
            'Localised the interface into 11 languages and fixed layouts for longer translated text.',
          ],
        },
        {
          title: 'Web3 marketplace',
          stack: 'React 19, TypeScript, TanStack Start, Tailwind CSS v4',
          bullets: [
            'Fixed a white screen on older Android and iOS WebViews with new build targets, a polyfill and a fallback stylesheet, tested in real Chromium 83 and 105.',
            'Reduced loading work by deferring off-screen video, preloading tabs and loading only the active language.',
            'Built the redesigned home and onboarding screens from Figma.',
          ],
        },
      ],
    },
    {
      role: 'Junior Frontend Developer',
      org: 'Core System Technologies Sdn Bhd',
      period: 'Aug 2025 – Present',
      summary:
        'Own the Safety and Audit modules of an aviation training & compliance platform, and built pages for a new internal admin platform in React and TypeScript.',
      bullets: [
        'Own the Safety and Audit modules of a multi-module aviation training & compliance platform used by several aviation clients.',
        'Built most of the Audit module: audit planning with a Gantt view, checklists, findings, dashboards and printable reports.',
        'Main contributor to the Safety module: incident reports, hazard register, risk assessments, corrective actions and closure review.',
        'Built role management, activity log and dashboard pages for a new internal admin platform with React 18, TypeScript, Inertia.js v2 and shadcn/ui, in a 3-person team.',
        'Created the style guide and clickable prototype for a redesign of the learning management system.',
      ],
      groups: [],
    },
    {
      role: 'Programmer',
      org: 'Account Soft',
      period: 'Jan – Jul 2025',
      summary: 'Built plugins for an in-house accounting platform in C#, and a stand-alone Flutter mobile app for AutoCount.',
      bullets: [
        'Built plugins for the accounting software using C# and its in-house library.',
        'Built a stand-alone mobile app in Flutter for AutoCount.',
      ],
      groups: [],
    },
    {
      role: 'Web Developer',
      org: 'Freelance',
      period: 'Aug 2024 – Present',
      summary: 'Laravel websites, ASP.NET backends and Flutter Android apps for independent clients, including login, user roles and dashboards.',
      bullets: [
        'Built Laravel websites with responsive layouts for desktop and mobile, including login, user roles and dashboards.',
        'Built ASP.NET web applications and Flutter Android apps for independent clients.',
      ],
      groups: [],
    },
    {
      role: 'Intern, Digital Operation',
      org: 'Sarawak Energy',
      period: 'Jun – Aug 2024',
      summary: 'Managed and resolved customer issues through the service desk.',
      bullets: ['Managed and resolved customer issues through the service desk.'],
      groups: [],
    },
  ] satisfies Experience[],

  sideProjects: [
    {
      title: 'Wedding photo-sharing web app',
      text: 'Guests sign in, shoot photos with film-style filters and share them to a live gallery. About 50 guests signed in and shared 117 photos at the event.',
      stack: 'TypeScript · Vite · Firebase',
    },
    {
      title: 'Volleyball court booking',
      text: 'Slot booking with guest and social login, QR and online payments, and MQTT-controlled court access.',
      stack: 'Laravel · Alpine.js · MQTT · Docker',
    },
  ],

  education: [
    { school: 'Swinburne University of Technology', detail: 'Bachelor of Computer Science (Software Engineering)', period: '2021 – 2024' },
    { school: 'Chung Hua Middle School No. 1', detail: 'UEC Certificate', period: '2015 – 2020' },
  ],

  activities: [
    'Captain, Swinburne volleyball team (2021 – 2024): planned training, recruited a coach and secured sponsorship for away tournaments.',
    'Vice President, Swinburne Volleyball Club (2024): built the committee and helped organise events.',
    'Represented Sarawak in state volleyball teams (U16, U19).',
  ],
}
