/* ---------------------------------------------------------------------------
   site.js — everything you will ever need to edit lives in this file.
   --------------------------------------------------------------------------- */

const SITE = {
  name:      'Poyan Soleimani',
  role:      'Creative Video Editor',
  email:     'hello@example.com',          // TODO his real email
  instagram: '',                           // TODO handle without the @, e.g. 'poyan.edits'
  vimeo:     '',                           // TODO vimeo.com/<this>, leave '' to hide

  // The line under the headline.
  // Alternates, if this one doesn't sound like him — swap in whichever fits:
  //   'I cut short-form social video, commercial promos and motion graphics — work that has to earn its first two seconds.'
  //   'Short-form social, commercial promos, motion graphics. Made for a phone, a thumb, and about two seconds.'
  lede: 'I cut short-form social video, commercial promos and motion graphics. Work that gets two seconds to earn the rest.',

  // One string per paragraph. Add or remove freely.
  about: [
    'I handle the back half of a shoot — assembly, pacing, sound, titles and colour. Most of that work is meant to go unnoticed: a cut moved two frames, music sitting properly under a voice, a grade that still reads on a phone in daylight.',
    'Short-form gets watched closely and judged fast, so the detail is the whole job. Send footage and a brief, and you get back something worth putting your name on.',
  ],
};

/* ---------------------------------------------------------------------------
   THE WORK

   Each project has three pieces:

     cover    a square still, shown before you hover            (assets/work/)
     preview  a short silent loop, played on hover              (assets/preview/)
     vimeoId  the full video, loaded only when the card is opened

   >>> Every `preview` below is PLACEHOLDER motion — a slow zoom generated
   >>> from the cover image, so the hover effect can be seen working. Replace
   >>> each one with a real 4-5 second silent cut from the actual video:
   >>>
   >>>   ffmpeg -i source.mp4 -ss 3 -t 5 -an -vf "scale=640:640:force_original_
   >>>     aspect_ratio=increase,crop=640:640" -c:v libx264 -crf 30 out.mp4
   >>>
   >>> `description` is also placeholder — it describes the format, not the
   >>> actual brief. Poyan should rewrite each one.
   --------------------------------------------------------------------------- */
const PROJECTS = [
  {
    client: 'Reems Jewellery', format: 'Instagram Story Promo', year: 2022,
    cover: 'assets/work/reems-jewellery-story-2.webp',
    preview: 'assets/preview/reems-jewellery-story-2.mp4',
    vimeoId: null, role: 'Edit · Colour · Sound',
    description: 'A vertical story promo built for sound-off viewing. Product-led, with on-screen type carrying the message and cuts timed to the track.',
  },
  {
    client: 'Twix', format: 'Short Ad Video', year: 2022,
    cover: 'assets/work/twix-short-ad.webp',
    preview: 'assets/preview/twix-short-ad.mp4',
    vimeoId: null, role: 'Edit · Colour',
    description: 'A short product ad cut around texture and pour shots, kept tight enough to hold through to the end card.',
  },
  {
    client: 'Sydney Epoxy Company', format: 'Promotional Video', year: 2022,
    cover: 'assets/work/sydney-epoxy-greenland.webp',
    preview: 'assets/preview/sydney-epoxy-greenland.mp4',
    vimeoId: null, role: 'Edit · Titles',
    description: 'A promotional piece for a commercial flooring job, moving from the building exterior down into the finished space.',
  },
  {
    client: 'Chocolate Factory', format: 'Short Promo Video', year: 2022,
    cover: 'assets/work/chocolate-factory-promo.webp',
    preview: 'assets/preview/chocolate-factory-promo.mp4',
    vimeoId: null, role: 'Edit · Colour · Sound',
    description: 'Close-up food photography cut to a rhythm, leaning on sound design to carry the texture of the product.',
  },
  {
    client: 'Life Style Product', format: 'Commercial Video', year: 2022,
    cover: 'assets/work/lifestyle-product-commercial.webp',
    preview: 'assets/preview/lifestyle-product-commercial.mp4',
    vimeoId: null, role: 'Edit · Colour',
    description: 'A lifestyle commercial placing the product in use rather than in isolation, graded warm to match the location.',
  },
  {
    client: 'Sydney Rug Store', format: 'Commercial Video', year: 2022,
    cover: 'assets/work/sydney-rug-store-commercial.webp',
    preview: 'assets/preview/sydney-rug-store-commercial.mp4',
    vimeoId: null, role: 'Edit · Colour',
    description: 'An in-store commercial for a rug retailer, cut to show range and detail without turning into a catalogue.',
  },
  {
    client: 'Motion Graphics', format: 'Instagram Post', year: 2022,
    cover: 'assets/work/motion-graphics-instagram-post.webp',
    preview: 'assets/preview/motion-graphics-instagram-post.mp4',
    vimeoId: null, role: 'Animation · Design',
    description: 'An animated square post built in After Effects, designed to read at a glance in a crowded feed.',
  },
  {
    client: 'Drink and Snack', format: 'Commercial Promo', year: 2022,
    cover: 'assets/work/drink-and-snack-promo.webp',
    preview: 'assets/preview/drink-and-snack-promo.mp4',
    vimeoId: null, role: 'Edit · Colour · Sound',
    description: 'An outdoor product promo cut around steam, light and movement, with the brand held back until the final beat.',
  },
  {
    client: 'Character Intro', format: 'Video Ad', year: 2022,
    cover: 'assets/work/character-introduction-ad.webp',
    preview: 'assets/preview/character-introduction-ad.mp4',
    vimeoId: null, role: 'Edit · Titles',
    description: 'A character-led ad opening on gesture and prop rather than a face, using titles to set up the premise.',
  },
  {
    client: 'Sydney Epoxy Company', format: 'Promotional Video', year: 2022,
    cover: 'assets/work/sydney-epoxy-level-2.webp',
    preview: 'assets/preview/sydney-epoxy-level-2.mp4',
    vimeoId: null, role: 'Edit · Titles',
    description: 'A second cut for the same client, this one documenting the resurfacing work floor by floor.',
  },
  {
    client: 'Chocolate Factory', format: 'Short Promo Video', year: 2022,
    cover: 'assets/work/chocolate-factory-promo-2.webp',
    preview: 'assets/preview/chocolate-factory-promo-2.mp4',
    vimeoId: null, role: 'Edit · Colour',
    description: 'An alternate cut of the chocolate promo, graded darker and paced slower for a different placement.',
  },
  {
    client: 'Reems Jewellery', format: 'Instagram Story Promo', year: 2022,
    cover: 'assets/work/reems-jewellery-story-1.webp',
    preview: 'assets/preview/reems-jewellery-story-1.mp4',
    vimeoId: null, role: 'Edit · Colour · Sound',
    description: 'A second story promo for the same jeweller, built around a single hero product against a flat backdrop.',
  },
];
