# Tapout

Tapout is a polished, single-page static marketing site used to validate Savvie’s GitHub integration, dependency installation, Vite production builds, artifact validation, and TapeOut / DeWEB publishing on X Layer.

It is a self-contained static website: no backend, no SSR, and no runtime server after `dist/` is published.

## Technology stack

- **Vite** — build tool and dev server
- **React** — UI
- **TypeScript** — typed source
- **CSS** — global styles (no CSS framework, no external fonts)
- **npm** — package manager (`package-lock.json` committed for `npm ci`)

## Local development

```bash
npm install
npm run dev
```

Open the URL printed by Vite (typically `http://127.0.0.1:5173`).

## Production build

```bash
npm ci
npm run build
```

Output is written to **`dist/`**.

The Vite config sets **`base: "./"`** so HTML, JavaScript, CSS, and public assets use relative URLs. That layout is suitable for DeWEB containers and non–domain-root static hosting.

## Previewing the production build

```bash
npm run preview
```

Serves **`dist/`** locally so you can verify the same files that Savvie / DeWEB will publish.

## Output directory

After a successful build, `dist/` includes at minimum:

| Path | Purpose |
|------|---------|
| `index.html` | Entry page |
| `assets/*` | Bundled JS, CSS, and imported SVGs |
| `favicon.svg` | Favicon |
| `og-image.svg` | Open Graph image |
| `deweb-test.json` | DeWEB compatibility metadata fixture |
| `deweb-verify.svg` | SVG MIME / asset handling fixture |
| `404.html` | Static not-found page (no server rewrites required) |

## Savvie deployment configuration

Use these settings when connecting the repository in Savvie (repo root = this project):

| Setting | Value |
|---------|--------|
| **Framework** | Vite (detected as `react-vite`) |
| **Root directory** | `.` |
| **Install command** | `npm ci` |
| **Build command** | `npm run build` |
| **Output directory** | `dist` |
| **Node version** | `20` (Savvie default) |

Savvie runs install + build in CI; DeWEB receives only the validated contents of `dist/`. No server process is deployed with the site.

## DeWEB compatibility

- **Static only** — one SPA bundle plus copied public files; all routing is in-page (`#section` anchors).
- **Relative asset base** — `base: "./"` in `vite.config.ts`.
- **No external runtime deps** — no CDN fonts, scripts, stylesheets, or APIs at runtime.
- **No SSR** — client-side React after load; no server-side execution.
- **No rewrite rules** — `index.html` at artifact root; deep links to other HTML paths are optional (`404.html` only).
- **Fixtures** — `deweb-test.json` and `deweb-verify.svg` verify JSON and SVG MIME handling after publish.

### X Layer testnet upload limit

The public X Layer Testnet practice registry enforces a **maximum single-file size of 8,400,000 bytes** per upload. All Tapout `dist/` files are well below that limit, but other DeWEB networks may use different caps.

### What not to publish

`dist/` must not contain `.env` files, keys, credentials, `.git`, or `node_modules`. Savvie’s pipeline should publish only the build output directory.

## Project layout

```
tapout/
├── public/          # Copied verbatim into dist/
├── src/
│   ├── components/  # Page sections
│   ├── assets/      # SVG illustrations (bundled)
│   ├── data/
│   └── hooks/
├── index.html
├── vite.config.ts
└── package.json
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Development server with HMR |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Serve `dist/` locally |
| `npm run lint` | Oxlint (optional) |

## License / demo notice

Tapout is a demonstration site. Contact uses a placeholder `mailto:hello@tapout.example` address.