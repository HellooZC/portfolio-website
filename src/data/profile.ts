import type { Experience, LearningProject } from './types'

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
    'Frontend developer with 2+ years of experience building web and mobile interfaces, mostly in React and TypeScript. At Core System Technologies, I own the Safety and Audit modules of an aviation training & compliance platform used by four aviation companies, and work on its training and staff portal modules. Alongside that, I build the frontend of a real-time messaging app, a trading platform and a Web3 marketplace with a small product team, turning Figma designs into interfaces that hold up on older phones, weak connections and in many languages.',

  about: [
    'At Core System Technologies, I work on an aviation training & compliance platform used by four aviation companies. I own the Safety and Audit modules, from safety reports and risk ratings to audit schedules and corrective actions, and work on the training and staff portal modules.',
    'Alongside that, I work with a small product team on a real-time messaging app, a trading platform and a Web3 marketplace, mostly with React and TypeScript.',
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
            'Set up the iOS app in the Apple Developer account: app IDs and capabilities, a ReplayKit extension for sharing the whole screen, push notifications and TestFlight builds.',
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
            'Built certificates, reports and role-based access for training, and sign-off steps for competency assessments.',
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

  learningIntro:
    'Projects I build on my own time to learn something new. There is no client or brief behind them; each one is built to work end to end.',
  learning: [
    {
      title: 'AI agent chat',
      period: 'Dec 2026',
      goal: 'Streaming AI answers, and keeping them alive on a bad connection',
      text: 'A chat frontend for a personal AI agent, on an existing API. Answers stream in over SSE with a live view of the agent’s reasoning and tool calls, a stop button, and Markdown replies rendered without raw HTML. When the connection drops or iOS kills a background tab, the answer reattaches and replays without repeating text.',
      stack: ['React 19', 'TypeScript', 'SSE', 'react-markdown'],
    },
    {
      title: 'Lorry fleet management',
      period: 'May – Jun 2026',
      goal: 'Designing a REST API and its data model',
      text: 'A REST API for a lorry fleet: lorries, drivers, regions and sites, projects, tickets with attachments, maintenance and spare parts, behind token sign-in and roles. Admin pages for the dashboard, roles and users sit on top.',
      stack: ['Laravel 13', 'PHP 8.3', 'Sanctum', 'MySQL'],
    },
  ] satisfies LearningProject[],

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
