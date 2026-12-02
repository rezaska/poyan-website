# Poyan — Creative Video Editor

A one-page portfolio. Plain HTML, CSS and JavaScript — no build step, no
dependencies, nothing to keep up to date.

```
index.html          the page
css/styles.css      all styling
js/site.js          >>> the only file you normally edit <<<
js/main.js          rendering and behaviour
assets/work/        square cover images (WebP, ~35 KB each)
assets/originals/   the untouched 1080px PNGs, kept out of the page
```

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` by double-clicking also works.

## Before it goes live

Four placeholders in `js/site.js` are marked `TODO`:

| Field | What to put there |
|---|---|
| `email` | Poyan's real email — it's the main call to action |
| `instagram` | handle without the `@`, e.g. `poyan.edits` |
| `location` | currently guessed as Sydney from the client list |
| `reelVimeoId` | see below |

## Adding the videos

Videos are **not** stored in this repo — Git caps files at 100 MB and can't
stream. Upload each one to Vimeo, then paste its numeric id.

A Vimeo URL looks like `vimeo.com/987654321`. The id is `987654321`.

**The showreel** — set `reelVimeoId` in `js/site.js`. Until it's set, the reel
section shows a tidy placeholder panel instead of a broken player.

**A single project** — find it in the `PROJECTS` list and fill in `vimeoId`:

```js
{ client: 'Twix', format: 'Short Ad Video', year: 2022,
  cover: 'assets/work/twix-short-ad.webp', vimeoId: '987654321' },
```

A project with a `vimeoId` becomes clickable and opens in a lightbox. One
without stays a still image, with no play button — so the page never looks
broken while the uploads are in progress.

## Adding a new project

1. Export a **square** cover (1000×1000) and convert it:
   ```bash
   cwebp -q 82 -resize 1000 0 cover.png -o assets/work/my-project.webp
   ```
2. Copy a block in the `PROJECTS` list in `js/site.js` and edit it.

Order in the list is the order on the page. Put the strongest work first.

## Deploying

The repo is **private**, and GitHub Pages needs a paid plan to publish from a
private repo. Two options:

- **Netlify or Vercel** — both deploy private repos free. Connect the repo,
  leave the build command empty and set the publish directory to `/`.
- **GitHub Pages** — make the repo public first
  (`gh repo edit --visibility public`), then Settings → Pages → deploy from
  `main` / root.

Either way a custom domain can be pointed at it later.
