# vrosk-z.github.io

Personal portfolio site built with TypeScript and Bun, with zero frontend frameworks. Published to GitHub Pages via GitHub Actions.

Live site: [vrosk-z.github.io](https://vrosk-z.github.io/)

<table>
<tr>
<td width="50%" valign="top"><img src="docs/media/home-en-dark.png" alt="Portfolio in English (dark theme)"><br><sub>EN · Dark</sub></td>
<td width="50%" valign="top"><img src="docs/media/home-en-light.png" alt="Portfolio in English (light theme)"><br><sub>EN · Light</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/media/home-ru-dark.png" alt="Portfolio in Russian (dark theme)"><br><sub>RU · Dark</sub></td>
<td width="50%" valign="top"><img src="docs/media/home-ru-light.png" alt="Portfolio in Russian (light theme)"><br><sub>RU · Light</sub></td>
</tr>
</table>

## Features

- i18n `ru/en`, light/dark modes, three color themes (`orange`, `blue`, `green`; default set by `DEFAULT_COLOR_THEME` in `src/config/theme.ts`); shareable `/#orange`, `/#blue`, `/#green` links apply the theme and redirect to a clean URL
- Keyboard-accessible screenshot lightbox
- `/catalog/` view (single column on mobile, two columns on desktop)
- Local `.woff2` fonts (`Golos Text`, `Spectral`, `JetBrains Mono`; no external font or CDN requests)

## Featured demos

| Project | Live demo | Repository | Stack |
| --- | --- | --- | --- |
| NoMeta by vrosk | [meta.xook.duckdns.org](https://meta.xook.duckdns.org) | [nometa](https://github.com/vrosk-z/nometa) | TypeScript, Next.js, React, Web Workers, Zod, Docker |
| Argument Law | [law.xook.duckdns.org](https://law.xook.duckdns.org) | [argument-law-demo](https://github.com/vrosk-z/argument-law-demo) | TypeScript, Bun, Hono, SQLite, Zod, SSR |
| avito-search-cli | CLI | [avito-search-cli](https://github.com/vrosk-z/avito-search-cli) | Python, Camoufox, Playwright, Pydantic, uv |
| lolz-bot-rs | Telegram bot | [lolz-bot-rs](https://github.com/vrosk-z/lolz-bot-rs) | Rust, tokio, reqwest, frankenstein, SQLite, Podman |

All four projects are open-source and published under MIT.

## Stack and design tokens

TypeScript, Bun, plain CSS custom properties (`Warm Atelier`), local fonts (`Golos Text`, `Spectral`, `JetBrains Mono`). Color themes `orange` (Fired Clay), `blue` (Graphite Blue), and `green` (Herbarium) swap only the color tokens; typography, radii, and spacing stay fixed. Contrast pairs for every theme and mode are checked in `tests/site.test.ts`.

| Role | Dark (orange, default) | Light (orange, default) |
| --- | --- | --- |
| Canvas (`--canvas`) | `#17130F` | `#F7F3EC` |
| Surface (`--surface`) | `#211B16` | `#F1EAE2` |
| Elevated (`--surface-elevated`) | `#2B221D` | `#FDFBF8` |
| Primary ink (`--ink`) | `#F4EEE7` | `#1D1712` |
| Secondary ink (`--ink-secondary`) | `#C5B8AB` | `#504135` |
| Muted ink (`--ink-muted`) | `#A7988D` | `#685A4E` |
| Accent (`--accent`) | `#E48854` | `#9D471B` |

## Run and checks

```bash
bun install
bun run dev     # http://localhost:4174
bun run check   # typecheck + unit tests + production build
```

`.github/workflows/deploy.yml` runs `bun run check` on pushes and pull requests to `main`, and publishes `./dist` to GitHub Pages on pushes to `main`.

## Links and license

Profile: [github.com/vrosk-z](https://github.com/vrosk-z) | License: [MIT](LICENSE).
