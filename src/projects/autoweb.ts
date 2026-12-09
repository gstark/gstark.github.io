import type { ProjectPageContent } from '../data.ts'

export const autoweb: ProjectPageContent = {
  tagline: 'A Chromium browser for coding agents on macOS. Never steals focus, driven from the shell.',
  summary: [
    'Coding agents often need a real browser, but headless browsers hide what is going on and normal browsers pop to the front and steal the keyboard while you work.',
    '`autoweb` is a single native macOS window built on Chromium Embedded Framework (CEF). Every agent works in parallel inside its own workspace from the shell while a live Dashboard shows all of their tabs at once. It is the Chromium sibling of agweb (which runs on WebKit), adding the Chrome DevTools Protocol for Playwright, Manifest V3 Chrome extensions, and full Chromium site compatibility.',
  ],
  status: 'Personal project, active',
  license: 'MIT',
  note: 'Inspired by agweb by paul-nameless. Requires macOS 15 or later on Apple Silicon. Readable article extraction uses Defuddle by Steph Ango.',
  install: 'brew install gstark/tap/autoweb',
  upstream: { name: 'agweb', url: 'https://github.com/paul-nameless/agweb' },
  media: [
    {
      kind: 'image',
      src: '/media/autoweb/dashboard.webp',
      alt: 'The Autoweb Dashboard showing four parallel agent workspaces (pr-142, e2e-checkout, docs-audit, fix-login), their profile type, last command, and an active ask handoff badge.',
      width: 1600,
      height: 400,
    },
    {
      kind: 'image',
      src: '/media/autoweb/workspace.webp',
      alt: 'The native Autoweb window with the workspace sidebar on the left listing four parallel workspaces and a preview deployments page on the right.',
      width: 1600,
      height: 1025,
    },
    {
      kind: 'image',
      src: '/media/autoweb/ask-bar.webp',
      alt: 'A sign-in page inside Autoweb with the non-activating inline Ask Bar at the bottom: "Sign in to staging with 1Password, then click Done", alongside 1Password and Done buttons.',
      width: 1600,
      height: 1025,
    },
  ],
  example: {
    file: 'terminal',
    code: `$ autoweb -w fix-login open https://app.example.com
$ autoweb -w fix-login snapshot
$ autoweb -w fix-login fill 'role=textbox[name="Email"]' "alice@example.com"
$ autoweb -w fix-login fill 'role=textbox[name="Password"]' --secret-cmd 'pass show app.example.com'
$ autoweb -w fix-login click 'role=button[name="Sign in"]'
$ autoweb -w fix-login wait --url /dashboard && autoweb -w fix-login console list error
$ autoweb -w fix-login close`,
  },
  features: [
    {
      group: 'Focus & isolation',
      title: 'Never steals focus',
      body: 'CLI commands never activate Autoweb, raise its window, or take the keyboard. File uploads and downloads bypass macOS Open and Save panels, and the CDP proxy intercepts `Page.bringToFront` so attached Playwright scripts cannot yank focus either.',
    },
    {
      group: 'Focus & isolation',
      title: 'Parallel workspaces and profiles',
      body: 'Each `-w <name>` workspace isolates its tabs and keeps a private clipboard separate from the Mac. Without `-p`, a workspace starts in a clean ephemeral profile that vanishes on `close`. Named profiles (`-p work`) persist logins, cookies, passkeys, proxies, and extensions across runs.',
    },
    {
      group: 'Focus & isolation',
      title: 'Live Dashboard',
      body: 'Press `⌘D` (or run `autoweb dashboard -o grid.png`) for a thumbnail grid of every agent tab, its last command, and any pending `ask` handoff. Idle tabs automatically unload after 30 minutes to keep memory low.',
    },
    {
      group: 'Driving pages',
      title: 'Accessibility snapshots and diffs',
      body: '`snapshot` prints a compact page tree with stable `[ref=eN]` handles across open shadow roots and cross-origin iframes. Actions auto-wait, detect occluding overlays, and return a `### Changes` diff so agents rarely need to re-snapshot.',
    },
    {
      group: 'Driving pages',
      title: 'Readable Markdown and search',
      body: '`markdown` extracts clean article text with Defuddle, and `find` searches the full accessibility tree with ancestor context. Every command supports `--raw`, `--json`, and `-o <path>`.',
    },
    {
      group: 'Logins & handoff',
      title: 'Zero-leak secrets',
      body: 'Pass `--secret-cmd` (such as `pass`, `op`, or `bw`) or `--secret-file` to `fill`, HTTP Basic auth, or per-profile proxies. Secrets stay out of the command line and agent transcript and are redacted to `<hidden>` everywhere.',
    },
    {
      group: 'Logins & handoff',
      title: 'Ask bar and 1Password autofill',
      body: 'Built-in login, MFA, and SSO detection tells agents when to run `autoweb ask`. An inline non-activating Ask Bar appears in the tab with a native 1Password button (`⌘\\`) that fills credentials via trusted CDP input and resumes the agent when Done or a wait condition matches.',
    },
    {
      group: 'Chromium & tools',
      title: 'Playwright over CDP and MV3 extensions',
      body: '`autoweb cdp url` exposes a focus-safe proxy for `chromium.connectOverCDP(url)` that coexists with CLI commands. `autoweb ext load` stages unpacked Manifest V3 Chrome extensions for persistent profiles.',
    },
    {
      group: 'Chromium & tools',
      title: 'Debugging, mocking, and video',
      body: 'Inspect console errors and network traffic, stub endpoints with `net mock`, enable per-workspace EasyList/uBO adblocking, emulate mobile devices, fake geolocation/camera/microphone, export PDFs, or record 30 fps H.264 demo videos with cursor and click rings.',
    },
    {
      group: 'Remote VMs',
      title: 'Tailscale bridge for Linux VMs',
      body: 'Run `autoweb serve install` on your Mac to expose the loopback bridge over Tailscale as `svc:autoweb`. Linux VMs use a stdlib-only Python 3 remote CLI with automatic endpoint discovery and transparent file transfer for screenshots, PDFs, uploads, and downloads.',
    },
  ],
  steps: [
    {
      title: 'Install with Homebrew',
      body: 'Needs macOS 15 or later on Apple Silicon. Installs `/Applications/Autoweb.app`, links the `autoweb` CLI, and installs the skill for Claude Code, Codex, and Antigravity.',
      code: `brew install gstark/tap/autoweb
autoweb install skill`,
    },
    {
      title: 'Or build from source',
      body: 'Needs Xcode, `cmake`, `ninja`, and `just`. Downloads prebuilt CEF into a shared cache across worktrees and builds `/Applications/Autoweb.app`.',
      code: `git clone https://github.com/gstark/autoweb.git && cd autoweb
scripts/fetch-cef.sh
just install
autoweb install skill`,
    },
    {
      title: 'Optional: expose to remote Linux VMs',
      body: 'Installs the loopback LaunchAgent and publishes `svc:autoweb` on your tailnet so remote devboxes can drive your Mac browser.',
      code: 'autoweb serve install',
    },
  ],
}
