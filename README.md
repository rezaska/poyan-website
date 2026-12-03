# Poyan Soleimani — Creative Video Editor

A one-page portfolio. Plain HTML, CSS and JavaScript — no build step, no
dependencies, nothing to keep up to date.

```
index.html          the page
css/styles.css      all styling
js/site.js          >>> the only file you normally edit <<<
js/main.js          rendering and behaviour
assets/work/        square cover images (WebP, ~35 KB each)
assets/preview/     silent hover loops (MP4, ~45 KB each)
assets/originals/   the untouched source PNGs, text and all, kept out of the page
tools/              one-off scripts, not used by the site
```

## A note on the covers

The source images each had the client name burned into them in white outlined
text. That made the grid look like twelve title cards rather than a body of
work, so the text was painted out with `tools/remove-burned-in-text.py`.

It finds white letter fills that sit inside a darker stroke, then inpaints over
them. It works as well as it does because the backgrounds were already blurred
— smooth gradients are easy to reconstruct. A couple of covers have slight
smudging where the text used to be; replacing them with real frame grabs from
the videos would fix that for good.

```bash
python3 tools/remove-burned-in-text.py in.png out.png [mask-preview.png]
```

Needs `opencv-python-headless` and `numpy`. The originals are untouched in
`assets/originals/` if you ever need to start over.

## Colour theme

The page ships dark and follows the visitor's system setting on first visit.
The toggle in the top bar overrides that and remembers the choice in
`localStorage`. Both palettes are defined as CSS custom properties at the top
of `css/styles.css` — `:root` is dark, `:root[data-theme="light"]` is light.
Nothing else in the stylesheet hard-codes a colour.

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

Each project needs **two** assets, because they do different jobs:

| | Where it lives | What it's for |
|---|---|---|
| **preview** | `assets/preview/*.mp4` | 4–5s silent loop, plays on hover. Ships in the repo. ~80 KB each |
| **full video** | Vimeo | the real thing, loaded only when a card is opened |

Hover-preview can't use a Vimeo embed — twelve iframes on one page would crawl.
That's why the small local loop exists.

### The previews are currently placeholders

Every file in `assets/preview/` is a slow zoom generated from the cover image,
so the hover effect can be seen working. Replace each with a real cut from the
actual video:

```bash
ffmpeg -i source.mp4 -ss 3 -t 5 -an \
  -vf "scale=640:640:force_original_aspect_ratio=increase,crop=640:640" \
  -c:v libx264 -crf 30 -preset slow -movflags +faststart \
  assets/preview/<slug>.mp4
```

Pick five seconds that sell the edit — movement, a cut, a reveal. Keep it
silent; it plays without a click, so it must never make noise.

### The full videos

Upload to Vimeo, then paste the numeric id. `vimeo.com/987654321` → `'987654321'`.

```js
vimeoId: '987654321',
```

Until an id is set, opening a card shows the preview loop large with a note.
Nothing looks broken while uploads are in progress.

### The descriptions are placeholders too

Every `description` in `js/site.js` describes the *format*, not the actual
brief — they were written from the cover images, not from knowledge of the job.
Poyan should rewrite them.

## Adding a new project

1. Export a **square** cover (1000×1000) and convert it:
   ```bash
   cwebp -q 82 -resize 1000 0 cover.png -o assets/work/my-project.webp
   ```
2. Generate a preview loop (see above) into `assets/preview/`.
3. Copy a block in the `PROJECTS` list in `js/site.js` and edit it.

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
