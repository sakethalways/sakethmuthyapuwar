# Saketh Muthyapuwar — portfolio

"From Sketch to Startup". Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, animated with GSAP (ScrollTrigger, Flip), Lenis smooth scroll and two Three.js scenes.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production check
```

## Edit content

Everything you see on the page lives in **`content/content.ts`**: copy, projects, experience, skills, links.

- Leave a URL as `""` to hide it. `resumeUrl`, `linkedin` and `github` are empty for now.
- **Resume**: put the PDF in `public/` and set `site.resumeUrl` to `"/your-file.pdf"`. The "Download resume" button appears automatically.
- **Guido app screens**: add `{ src, alt }` items to `guido.screens` to replace the wireframe.
- **Instagram reels**: paste post/reel URLs into `content.instagramPosts` to embed them.
- After deploying, set `site.url` to your real domain (used for SEO and the share image).

## Contact form

"Send message" checks the fields, then opens WhatsApp with the visitor's name, email, topic and message already typed in, addressed to `site.whatsapp` in `content/content.ts`. No server or API key is needed.

## Folders

```
app/            pages, layout, SEO (sitemap, robots, OG image, favicon)
components/     one file per section + GlobeScene (Three.js globe in the Guido card)
content/        content.ts, the single source of copy
public/images/  web-optimised WebP photos, by category
public/video/   compressed travel loop
media/          original photos & video, sorted by category (git-ignored, keep a backup)
scripts/        screenshots.mjs (re-capture client sites) + shots_to_webp.py
docs/           the original brief
```

See `media/MEDIA-MAP.md` for which original file went where.

## Refresh project screenshots

```bash
npm run shots                    # all sites, or: npm run shots garthapuri awan
python scripts/shots_to_webp.py  # converts to public/images/projects/*.webp
```

## Privacy

The roll number on the Guido MSME poster is blurred in the web copy (`public/images/work/guido-msme-poster.webp`). The WhatsApp number in `content.ts` is public in the page source, because the contact form uses it.

## Deploy

Push to GitHub and import the repo in Vercel. No other configuration is needed.
