# vrosk-z.github.io

Personal portfolio site built with strict TypeScript, Bun, and AI assistance, with zero frontend frameworks. Deployed to GitHub Pages via GitHub Actions.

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

- EN and RU localization with browser language detection and persistence
- Dark and light themes with automatic 4-variant screenshot switching (`en/ru x dark/light`)
- Interactive keyboard-accessible screenshot lightbox
- Dedicated `#/catalog` view (single-column feed on mobile, two-column grid on desktop)
- Live elapsed-time creation line computed from `createdAtIso` (`2026-12-20`)
- Zero external font or CDN requests (local `@fontsource` bundles)

## Design system (Warm Atelier)

Built around borderless tonal surfaces instead of wireframe boxes, soft-square radii (`6px` / `8px` / `12px`), and keyboard-only `:focus-visible` outlines. All text and accent pairs pass WCAG AA (`>= 4.5:1`), verified in `tests/site.test.ts`.

### Color palette

| Role | Variable | Dark (default) | Light |
| --- | --- | --- | --- |
| Canvas | `--canvas` | `#151311` | `#F6F3EC` |
| Surface | `--surface` | `#1E1B18` | `#EFEAE0` |
| Surface elevated | `--surface-elevated` | `#26221E` | `#FCFBF8` |
| Surface muted | `--surface-muted` | `#2D2823` | `#E7E1D4` |
| Primary ink | `--ink` | `#F3EEE6` | `#1A1714` |
| Secondary ink | `--ink-secondary` | `#C1B8AA` | `#4D473E` |
| Muted ink | `--ink-muted` | `#9A9184` | `#635C51` |
| Row divider | `--divider` | `rgba(243, 238, 230, 0.08)` | `rgba(26, 23, 20, 0.08)` |
| Accent | `--accent` | `#E08462` | `#A84A2D` |
| Accent hover | `--accent-hover` | `#EC997A` | `#8F3D24` |
| Text on accent | `--accent-ink` | `#151311` | `#FCFBF8` |

### Typography

| Role | Font | Usage |
| --- | --- | --- |
| Body / UI | `Golos Text` | `16px`, `line-height: 1.6`, weights `400` / `500` |
| Display headings | `Spectral` | weights `400` / `500`, subtle negative tracking |
| Mono | `JetBrains Mono` | dates, tech tags, links, tabular numerals |

## Featured demos

| Project | Live demo | Repository | Stack |
| --- | --- | --- | --- |
| Maralys Meta | [meta.xook.duckdns.org](https://meta.xook.duckdns.org) | [maralys-meta-demo](https://github.com/vrosk-z/maralys-meta-demo) | TypeScript, Next.js 16, React 19, Web Workers |
| Argument Law | [law.xook.duckdns.org](https://law.xook.duckdns.org) | [argument-law-demo](https://github.com/vrosk-z/argument-law-demo) | Bun, Hono, SQLite, Zod, Argon2id |

Both demos are earlier projects built with AI assistance and published under MIT (Argument Law uses synthetic placeholder data).

## Commands

```bash
bun install
bun run dev     # http://localhost:4174
bun run check   # typecheck + unit tests + production build
```

## CI/CD

`.github/workflows/deploy.yml` runs `bun run check` on every push and pull request to `main`, and publishes `./dist` to GitHub Pages on pushes to `main`.

## Author and contacts

Contacts are listed on the [GitHub profile](https://github.com/vrosk-z) and live site. Licensed under [MIT](LICENSE).
