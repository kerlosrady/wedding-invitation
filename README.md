# Wedding Invitation Website

A modern, elegant digital wedding invitation in **English and Arabic**, built with **React + TypeScript + Vite**. Designed mobile-first for sharing via WhatsApp.

## Languages & Share Links

Share **two separate links** with your guests:

| Audience | Link | Notes |
|----------|------|-------|
| English guests | `https://your-site.com/` | Opens in English. **عربي** button in the corner switches to Arabic. |
| Arabic guests | `https://your-site.com/ar` | Opens directly in Egyptian Arabic. No language button. |

Locally:
- English: [http://localhost:5173/](http://localhost:5173/)
- Arabic: [http://localhost:5173/ar](http://localhost:5173/ar)

All Arabic wording uses formal, elegant language — edit in `src/config/translations.ts` under `ar`. The Bible verse is kept exactly as written in Scripture.

## Project Structure

```
wedding-invitation/
├── public/
│   ├── images/              ← Place your 3 photos here
│   │   ├── photo-1.jpg      ← Hero carousel (main couple photo)
│   │   ├── photo-2.jpg      ← Gallery
│   │   ├── photo-3.jpg      ← Gallery
│   │   ├── photo-1.svg      ← Placeholder (remove after adding real photos)
│   │   ├── photo-2.svg
│   │   └── photo-3.svg
│   └── favicon.svg
├── src/
│   ├── config/
│   │   ├── wedding.ts       ← Names, photos, countdown, maps link
│   │   └── translations.ts  ← All EN + AR text (invitation, Bible verse, labels)
│   ├── context/
│   │   └── LanguageContext.tsx
│   ├── components/
│   │   ├── Hero.tsx         ← Names + photo carousel
│   │   ├── Invitation.tsx   ← Opening invitation text
│   │   ├── Countdown.tsx    ← Live countdown timer
│   │   ├── PhotoGallery.tsx ← Photo grid
│   │   ├── EventDetails.tsx ← Date, time, location + map button
│   │   ├── Closing.tsx      ← Romantic closing message
│   │   ├── Particles.tsx    ← Subtle floating particles
│   │   └── FloralDivider.tsx
│   ├── hooks/
│   │   └── usePhotoSrc.ts   ← Falls back to SVG if .jpg not found
│   ├── styles/
│   │   └── global.css       ← Design tokens & base styles
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Adding Your Photos

1. Copy your 3 photos into `public/images/`
2. Name them exactly:
   - `photo-1.jpg` — used in the hero carousel (your best couple portrait)
   - `photo-2.jpg` — gallery
   - `photo-3.jpg` — gallery
3. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`
4. Photos use `object-fit: cover` so they won't be distorted — use portrait-oriented images for best results

Until you add the `.jpg` files, elegant SVG placeholders are shown automatically.

## Personalizing Names & Details

Open `src/config/wedding.ts` and edit:

```ts
groomName: 'Your Name',
brideName: 'Partner Name',
```

All wedding details, invitation wording, Google Maps link, and photo paths are in this single file.

## Run Locally

**Prerequisites:** [Node.js](https://nodejs.org/) 18+ (includes npm)

```bash
cd wedding-invitation
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

The static files are output to the `dist/` folder.

---

## Deploy as a Shareable Link

### Option 1: Vercel (Recommended — easiest)

1. Push the project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **Add New Project** → import your repo
4. Vercel auto-detects Vite — click **Deploy**
5. You get a link like `https://your-wedding.vercel.app`

**Or deploy from CLI:**

```bash
npm install -g vercel
npm run build
vercel
```

### Option 2: Netlify

1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import from Git**
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy — you get a link like `https://your-wedding.netlify.app`

**Or drag & drop:** Run `npm run build`, then drag the `dist/` folder to [app.netlify.com/drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. In `vite.config.ts`, set `base` to your repo name:

```ts
base: '/your-repo-name/',
```

2. Install the deploy helper:

```bash
npm install -D gh-pages
```

3. Add to `package.json` scripts:

```json
"deploy": "npm run build && gh-pages -d dist"
```

4. Push to GitHub, then run:

```bash
npm run deploy
```

5. Enable GitHub Pages in repo Settings → Pages → source: `gh-pages` branch
6. Your link: `https://yourusername.github.io/your-repo-name/`

---

## Share with Guests

Once deployed, copy your link and share it on WhatsApp. The site is optimized for mobile screens and loads fast on phones.

## Tech Stack

- **Vite** — fast dev server & optimized production build
- **React 19** — component-based UI
- **TypeScript** — type-safe configuration
- **CSS** — custom properties, animations, no heavy UI libraries
- **Google Fonts** — Cormorant Garamond + Montserrat
