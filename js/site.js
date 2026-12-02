/* ---------------------------------------------------------------------------
   site.js — everything you will ever need to edit lives in this file.
   --------------------------------------------------------------------------- */

/* The bits that are personal to Poyan.
   >>> The four lines marked TODO are placeholders. Replace them. <<< */
const SITE = {
  name:      'Poyan Soleimani',
  role:      'Creative Video Editor',
  location:  '',                           // left blank on purpose — not shown anywhere
  email:     'hello@example.com',          // TODO his real email
  instagram: '',                           // TODO handle without the @, e.g. 'poyan.edits'
  vimeo:     '',                           // TODO vimeo.com/<this>, leave '' to hide the link

  // The showreel. Upload it to Vimeo, then paste the numeric id from the URL
  // (vimeo.com/987654321  ->  reelVimeoId: '987654321').
  // Leave it null and the page shows a tidy "reel is coming" panel instead.
  reelVimeoId: null,
  reelRuntime: '',                         // optional, e.g. '2:48'
};

/* What he does. Shown in "What I cut". */
const CUTS = [
  { title: 'Social & short form',  note: 'Reels, stories and vertical cut-downs built for sound-off viewing.' },
  { title: 'Commercial promos',    note: 'Product and brand spots from assembly through to final grade.' },
  { title: 'Motion graphics',      note: 'Titles, lower thirds and animated posts in After Effects.' },
  { title: 'Colour & sound',       note: 'Grading, mix, music selection and clean-up on footage you already have.' },
];

/* The facts list in the About section. */
const FACTS = [
  { k: 'Tools',     v: 'Premiere Pro · After Effects · DaVinci Resolve' }, // TODO confirm
  { k: 'Turnaround',v: 'Most short-form work in 3–5 days' },               // TODO confirm
  { k: 'Delivers',  v: '9:16 · 1:1 · 16:9, platform-ready' },
];

/* ---------------------------------------------------------------------------
   THE WORK.
   To add a project: drop a square cover in assets/work/ and copy a block below.
   vimeoId: null  ->  the card shows as a still, with no play button.
   vimeoId: '123' ->  the card becomes clickable and opens the video.
   --------------------------------------------------------------------------- */
const PROJECTS = [
  { client: 'Reems Jewellery',      format: 'Instagram Story Promo', year: 2022, cover: 'assets/work/reems-jewellery-story-2.webp',      vimeoId: null },
  { client: 'Twix',                 format: 'Short Ad Video',        year: 2022, cover: 'assets/work/twix-short-ad.webp',                 vimeoId: null },
  { client: 'Sydney Epoxy Company', format: 'Promotional Video',     year: 2022, cover: 'assets/work/sydney-epoxy-greenland.webp',        vimeoId: null },
  { client: 'Chocolate Factory',    format: 'Short Promo Video',     year: 2022, cover: 'assets/work/chocolate-factory-promo.webp',       vimeoId: null },
  { client: 'Life Style Product',   format: 'Commercial Video',      year: 2022, cover: 'assets/work/lifestyle-product-commercial.webp',  vimeoId: null },
  { client: 'Sydney Rug Store',     format: 'Commercial Video',      year: 2022, cover: 'assets/work/sydney-rug-store-commercial.webp',   vimeoId: null },
  { client: 'Motion Graphics',      format: 'Instagram Post',        year: 2022, cover: 'assets/work/motion-graphics-instagram-post.webp',vimeoId: null },
  { client: 'Drink and Snack',      format: 'Commercial Promo',      year: 2022, cover: 'assets/work/drink-and-snack-promo.webp',         vimeoId: null },
  { client: 'Character Intro',      format: 'Video Ad',              year: 2022, cover: 'assets/work/character-introduction-ad.webp',     vimeoId: null },
  { client: 'Sydney Epoxy Company', format: 'Promotional Video',     year: 2022, cover: 'assets/work/sydney-epoxy-level-2.webp',          vimeoId: null },
  { client: 'Chocolate Factory',    format: 'Short Promo Video',     year: 2022, cover: 'assets/work/chocolate-factory-promo-2.webp',     vimeoId: null },
  { client: 'Reems Jewellery',      format: 'Instagram Story Promo', year: 2022, cover: 'assets/work/reems-jewellery-story-1.webp',       vimeoId: null },
];
