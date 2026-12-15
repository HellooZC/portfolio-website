// Prints the /resume page to public/ho-zong-chun-resume.pdf with headless Chrome.
//
//   npm run build && npm run preview      (in one terminal)
//   npm run resume:pdf [url]              (in another)
//
// CHROME can point at a Chrome or Chromium binary; the default is the macOS install.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const url = process.argv[2] ?? 'http://localhost:4173/portfolio-website/resume'
const out = fileURLToPath(new URL('../public/ho-zong-chun-resume.pdf', import.meta.url))

execFileSync(
  chrome,
  ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=5000', `--print-to-pdf=${out}`, url],
  { stdio: 'inherit' },
)
console.log(`Wrote ${out}`)
