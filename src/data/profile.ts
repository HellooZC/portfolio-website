import type { Experience } from './types'

export const profile = {
  name: 'Ho Zong Chun',
  title: 'Frontend Developer',
  location: 'Kuching, Sarawak, Malaysia',
  phone: '+60 16 525 0797',
  phoneHref: 'tel:+60165250797',
  linkedin: 'https://www.linkedin.com/in/zong-chun-ho-797648284',
  github: 'https://github.com/HellooZC',
  site: 'https://helloozc.github.io/portfolio-website/',
  resumePdf: `${import.meta.env.BASE_URL}ho-zong-chun-resume.pdf`,

  lede: 'Frontend developer working mostly in React and TypeScript. I turn Figma designs into interfaces that hold up on real devices: older phones, weak connections and many languages.',

  summary:
    'Frontend developer with 2+ years of experience building web and mobile interfaces, mostly in React and TypeScript. At Core System Technologies, I own the Safety and Audit modules of an aviation training & compliance platform used by four aviation companies, and work on its training and staff portal modules. Alongside that, I work part-time with a small product team on a real-time messaging app, a trading platform, a Web3 marketplace and an AI agent platform, turning Figma designs into interfaces that hold up on older phones, weak connections and in many languages.',

  about: [
    'At Core System Technologies, I work on an aviation training & compliance platform used by four aviation companies. I own the Safety and Audit modules, from safety reports and risk ratings to audit schedules and corrective actions, and work on the training and staff portal modules.',
    'Alongside that, I work part-time with a small product team on a real-time messaging app, a trading platform, a Web3 marketplace and an AI agent platform, mostly with React and TypeScript.',
    'I hold a Bachelor of Computer Science (Software Engineering) from Swinburne University of Technology, where I also captained the volleyball team for three years.',
  ],

  stats: [
    { value: '2+ yrs', label: 'Professional experience' },
    { value: '2', label: 'Modules owned (Safety, Audit)' },
    { value: '4', label: 'Aviation companies on one platform' },
    { value: '11', label: 'Languages in one trading UI' },
  ],

  typed: ['aviation safety systems.', 'messaging apps.', 'audit workflows.', 'trading UIs.'],

  expertise: [
    'Building UI from Figma designs, to the pixel',
    'Multi-step workflows, approvals and role-based screens',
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
      period: 'Sep 2026 – Present · Part-time',
      summary:
        'Frontend for four products: a real-time messaging app for iOS, Android and web, a trading platform, a Web3 marketplace and an AI agent platform, where I also test the frontend and backend end to end.',
      bullets: [],
      groups: [
        {
          title: 'Real-time messaging app',
          stack: 'React 19, TypeScript, Capacitor, LiveKit',
          bullets: [
            'Built chat, group and call screens from Figma for iOS, Android and web (one codebase, team of three).',
            'Built 1:1 and group call UI, including screen sharing with pinch-to-zoom and floating call windows, with native work in Swift and Kotlin.',
            'Measured screen sharing on throttled connections and tuned it from 1–6 to 13–15 frames a second on a 1 Mbps uplink. Added 100+ test files.',
            'Set up the iOS app in the Apple Developer account: app IDs and capabilities, a ReplayKit extension for sharing the whole screen, push notifications and TestFlight builds.',
          ],
        },
        {
          title: 'Trading platform',
          stack: 'JavaScript, HTML, CSS',
          bullets: [
            'Built desktop and mobile layouts from Figma that switch by screen width on one URL.',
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
        {
          title: 'AI agent platform: web client and testing',
          stack: 'React 19, TypeScript, Server-Sent Events',
          bullets: [
            'Built the web client used to test the backend: streamed replies with a live reasoning and tool view, Markdown, file upload and download, and recovery after a dropped connection.',
            'Tested frontend and backend end to end on production (6 file formats, preview limits, benchmarks, an LLM switch); reported leaked server paths and duplicate files, and re-tested the fixes.',
          ],
        },
      ],
    },
    {
      role: 'Junior Frontend Developer',
      org: 'Core System Technologies Sdn Bhd',
      period: 'Aug 2025 – Present',
      summary:
        'Own the Safety and Audit modules of an aviation training & compliance platform used by four aviation companies, and work on its training and staff portal modules.',
      bullets: [],
      groups: [
        {
          title: 'Safety module',
          stack: 'Laravel Blade, Tailwind CSS, Alpine.js, jQuery',
          bullets: [
            'Sole developer on the module since Sep 2025: the report workflow from first report to closure review, a hazard register, tasks, due-date extensions and summary reports.',
            'Rebuilt it as v2: a 59-page clickable prototype first, then about 120 views and 20 shared components.',
            'Fixed wrong risk colours by replacing a formula copied across nine screens with one ICAO risk matrix shared by server and browser, with WCAG AA contrast.',
            'Built report chat with @mentions that works by keyboard and with a screen reader.',
          ],
        },
        {
          title: 'Audit module',
          stack: 'Laravel Blade, Bootstrap, jQuery, dhtmlxGantt',
          bullets: [
            'Built almost all of it: annual audit planning and approval, a one-year Gantt schedule, a drag-to-reorder checklist builder, findings, corrective actions and a dashboard.',
            'Took it from a clickable prototype on sample data to a live, API-connected workflow, with screens that change by role and status for 10 roles.',
          ],
        },
        {
          title: 'Training & staff portal',
          stack: 'Laravel Blade, Bootstrap, jQuery',
          bullets: [
            'Fixed an e-learning course that looped on one page at its root cause: double-submitted uploads and navigation by a stale position number.',
            'Built certificates, reports, role-based access and competency sign-offs for training.',
            'Created the style guide and clickable prototype for a redesign of the learning management system.',
          ],
        },
        {
          title: 'Internal admin platform',
          stack: 'React 18, TypeScript, Inertia.js v2, shadcn/ui',
          bullets: ['Built role management, activity log and dashboard pages in a 3-person team.'],
        },
      ],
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
        'Built responsive Laravel websites with login, user roles and dashboards.',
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
    'Captain, Swinburne volleyball team (2021 – 2024): ran training, recruited a coach and secured sponsors.',
    'Vice President, Swinburne Volleyball Club (2024): built the committee and helped organise events.',
    'Represented Sarawak in state volleyball teams (U16, U19).',
  ],
}
