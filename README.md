# MD Sabbir Hossain — SOC Engineer Portfolio

A single-page portfolio built around security operations work: SIEM engineering,
threat detection and detection-rule development.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Motion ·
lucide-react. Output is a fully static export, so it hosts anywhere.

---

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # static site is written to ./out
npx serve out      # preview the production build
```

---

## Editing the content

**Almost everything lives in one file: [`src/data/profile.ts`](src/data/profile.ts).**
Name, role, summary, skills, projects, experience, education, certifications, CTF
placements and navigation all come from there — no component edits needed.

Two values must be set before going live:

```ts
export const GITHUB_URL   = "https://github.com/<your-username>";
export const LINKEDIN_URL = "https://www.linkedin.com/in/<your-handle>";
```

The sample numbers behind the embedded SOC console are in
[`src/data/socDemo.ts`](src/data/socDemo.ts). They are **illustrative only** and
the page says so on screen — the real dashboard runs against a live Wazuh +
OpenSearch stack on an internal Docker host and is not publicly exposed. Keep
that label in place unless the figures are replaced with data you are allowed to
publish.

### Files

| Path | What it holds |
|---|---|
| `src/data/profile.ts` | All written content and links |
| `src/data/socDemo.ts` | Sample telemetry for the SOC console |
| `src/app/globals.css` | Design tokens — colours, grid, animations |
| `src/components/` | Page sections |
| `src/components/soc/` | The console's charts and alert feed |
| `public/covers/` | Project cover artwork (SVG) |
| `public/` | CV, certificate, portrait and project covers |
| `assets/` | The original CV and photo as supplied |

### Replacing the CV

Drop the new files into `public/` using the same names
(`MD_Sabbir_Hossain_CV.pdf`, `sabbir.webp`), or change the `cv` / `photo` paths
in `src/data/profile.ts`.

### Project covers

Each project in `src/data/profile.ts` has a `cover` field pointing at an SVG in
`public/covers/`. These are purpose-drawn, theme-matched illustrations, not
screenshots. To use a real screenshot instead, drop the image into `public/` and
change that one field.

### Certificate

`public/ECC-CSA-Certificate.pdf` is the original credential; the card shows
`public/csa-certificate.webp`, a rendering of page 1, and links to the PDF.
Regenerate the image after replacing the PDF with:

```bash
pdftoppm -png -r 160 -f 1 -l 1 public/ECC-CSA-Certificate.pdf /tmp/cert
# then resize /tmp/cert-1.png to 1400px wide and save as public/csa-certificate.webp
```

### Portrait

`sabbir.webp` is the supplied portrait with its black studio backdrop removed,
so it sits directly on the page with no frame. A replacement photo needs the
same treatment (a transparent PNG/WebP) or it will show as a rectangle. The
untouched original is kept in `assets/sab.jpeg`.

---

## Deploying

### Vercel (simplest)

Push the repository to GitHub, import it at [vercel.com/new](https://vercel.com/new)
and accept the defaults. Nothing else to configure.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. **Settings → Pages → Source**: *GitHub Actions*.
2. If the repo is **not** named `<your-username>.github.io`, add a repository
   variable **`NEXT_PUBLIC_BASE_PATH`** set to `/<repo-name>`
   (Settings → Secrets and variables → Actions → Variables). Without it, CSS and
   images 404 on a project site.

### Anywhere else

`npm run build` produces a plain static `out/` directory — upload it to Netlify,
Cloudflare Pages, S3, or any web server.

---

## Design notes

- Dark-only "SOC console" theme; colour tokens are defined once in `globals.css`.
- Severity colours (critical / high / medium / low) are reserved for severity and
  never reused decoratively. Every severity carries a **word and a glyph** beside
  the colour, so the meaning survives colour-blindness and greyscale printing.
- Chart colours were validated for contrast and colour-vision separation against
  the dark surface before use.
- Charts ship with hover tooltips, keyboard-focusable bars and a "View as table"
  fallback.
- `prefers-reduced-motion` disables the typing terminal, the scanning sweep and
  the rotating alert feed.
